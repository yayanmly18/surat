<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\ApplicationResource;
use App\Models\Application;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Symfony\Component\Process\Process;
use Symfony\Component\HttpKernel\Exception\ConflictHttpException;

class ApplicationController extends Controller
{
    public function index(Request $request)
    {
        $query = Application::query()->with(['student', 'reviewer', 'template'])->latest();
        if (! $request->user()->isAdmin()) {
            $query->where('user_id', $request->user()->id);
        }

        $query->when($request->string('status')->isNotEmpty(), fn (Builder $builder) => $builder->where('status', $request->string('status')))
            ->when($request->string('type')->isNotEmpty(), fn (Builder $builder) => $builder->where('type', $request->string('type')))
            ->when($request->string('q')->isNotEmpty(), function (Builder $builder) use ($request) {
                $search = '%'.$request->string('q')->trim().'%';
                $builder->where(fn (Builder $where) => $where
                    ->where('reference', 'like', $search)
                    ->orWhereHas('student', fn (Builder $student) => $student->where('name', 'like', $search)->orWhere('npm', 'like', $search)));
            });

        $perPage = min(100, max(1, $request->integer('per_page', 15)));

        return ApplicationResource::collection($query->paginate($perPage)->withQueryString());
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'type' => ['required', Rule::in(['internship', 'active_student', 'research'])],
            'target' => ['nullable', 'string', 'max:180'],
            'purpose' => ['nullable', 'string', 'max:3000'],
            'template_id' => ['required', 'integer', 'exists:letter_templates,id'],
            'input_data' => ['nullable', 'array', 'max:20'],
        ]);
        $template = \App\Models\LetterTemplate::query()->whereKey($data['template_id'])->where('active', true)->firstOrFail();
        abort_if($template->type && $template->type !== $data['type'], 422, 'Template tidak sesuai dengan jenis surat yang dipilih.');
        foreach ($template->fields ?? [] as $field) {
            if ($this->isAutomaticTemplateField($field['key'] ?? '')) continue;
            $rules = [$field['required'] ? 'required' : 'nullable', 'string', 'max:2000'];
            validator($data['input_data'] ?? [], [$field['key'] => $rules])->validate();
        }
        $allowedKeys = collect($template->fields ?? [])->reject(fn (array $field) => $this->isAutomaticTemplateField($field['key'] ?? ''))->pluck('key')->all();
        $data['input_data'] = array_intersect_key($data['input_data'] ?? [], array_flip($allowedKeys));

        $application = DB::transaction(function () use ($request, $data) {
            $latest = Application::query()
                ->where('user_id', $request->user()->id)
                ->where('type', $data['type'])
                ->latest('id')
                ->lockForUpdate()
                ->first();

            if ($latest?->status === 'pending') {
                throw new ConflictHttpException('Pengajuan untuk jenis surat ini masih diproses.');
            }
            if ($latest?->status === 'rejected') {
                if (! $latest->resubmission_allowed || $latest->resubmission_used_at) {
                    throw new ConflictHttpException('Pengajuan ulang jenis surat ini belum diizinkan admin.');
                }
                $latest->update(['resubmission_used_at' => now()]);
            }

            $application = Application::create([
                ...$data,
                'user_id' => $request->user()->id,
                'status' => 'pending',
            ]);
            $application->update(['reference' => 'DL-'.str_pad((string) $application->id, 6, '0', STR_PAD_LEFT)]);
            $application->events()->create([
                'actor_id' => $request->user()->id,
                'event' => 'submitted',
                'status' => 'pending',
                'note' => 'Pengajuan dibuat oleh mahasiswa.',
            ]);

            return $application;
        });

        return (new ApplicationResource($application->load(['student', 'template'])))->response()->setStatusCode(201);
    }

    public function show(Request $request, Application $application): ApplicationResource
    {
        abort_unless($request->user()->isAdmin() || $application->user_id === $request->user()->id, 404);

        return new ApplicationResource($application->load(['student', 'reviewer', 'template', 'events.actor']));
    }

    public function downloadDocument(Request $request, Application $application)
    {
        abort_unless($request->user()->isAdmin() || $application->user_id === $request->user()->id, 404);
        abort_unless($application->status === 'approved', 404, 'Dokumen belum tersedia.');
        abort_unless($application->template, 404, 'Admin belum memilih template Word untuk surat ini.');

        $template = $application->template;
        $extension = strtolower(pathinfo($template->original_name, PATHINFO_EXTENSION));
        abort_unless($extension === 'docx', 422, 'Surat ini memerlukan template Word DOCX.');
        abort_unless(class_exists(\ZipArchive::class), 503, 'Ekstensi ZIP PHP belum aktif di server.');

        $source = Storage::disk('public')->path($template->file_path);
        $directory = storage_path('app/private/generated');
        if (! is_dir($directory)) mkdir($directory, 0775, true);
        $base = 'surat-'.$application->reference;
        $cacheKey = hash('sha256', implode('|', [
            'original-docx-format-v1',
            $application->reference,
            $application->updated_at?->format('U.u') ?? '',
            $template->id,
            $template->updated_at?->format('U.u') ?? '',
        ]));
        $docxPath = $directory.DIRECTORY_SEPARATOR.$base.'-'.$cacheKey.'.docx';
        $pdfPath = substr($docxPath, 0, -5).'.pdf';
        $htmlPath = substr($docxPath, 0, -5).'.html';
        $scriptPath = substr($docxPath, 0, -5).'-render.vbs';
        $profile = null;
        if (is_file($pdfPath) && filesize($pdfPath) >= 100) {
            return $this->downloadResponse($request, $application, $pdfPath, $base.'.pdf', 'application/pdf');
        }
        if (is_file($docxPath) && filesize($docxPath) >= 100) {
            return $this->downloadResponse($request, $application, $docxPath, $base.'.docx', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
        }
        abort_unless(copy($source, $docxPath), 500, 'Template tidak dapat disalin untuk diproses.');

        try {
            $zip = new \ZipArchive();
            abort_unless($zip->open($docxPath) === true, 500, 'Template DOCX tidak dapat dibaca.');
            $xmlEntries = [];
            for ($index = 0; $index < $zip->numFiles; $index++) {
                $entry = $zip->getNameIndex($index);
                if ($entry && preg_match('#^word/(?!_rels/).*\.xml$#', $entry)) {
                    $xmlEntries[$entry] = $zip->getFromIndex($index);
                }
            }
            $values = $application->input_data ?? [];
            $valuesByLabel = [];
            $automaticValues = $this->automaticLetterValues($application);
            foreach ($template->fields ?? [] as $field) {
                $label = strtolower(trim($field['label']));
                $key = strtolower(trim($field['key']));
                $automaticValue = $automaticValues[$this->normalizeTemplateField($key)] ?? $automaticValues[$this->normalizeTemplateField($label)] ?? null;
                $value = $automaticValue ?? (string) ($values[$field['key']] ?? '');
                $valuesByLabel[$label] = $value;
                $valuesByLabel[$key] = $value;
            }
            $valuesByLabel = array_merge($valuesByLabel, $automaticValues);
            foreach ($xmlEntries as $entry => $xml) {
                $xmlEntries[$entry] = $this->fillDocxXml($xml, $valuesByLabel);
            }
            foreach ($xmlEntries as $entry => $xml) $zip->addFromString($entry, $xml);
            $documentXml = $xmlEntries['word/document.xml'] ?? '';
            $zip->close();

            return $this->downloadResponse($request, $application, $docxPath, $base.'.docx', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');

            $word = null;
            // Use LibreOffice for predictable headless conversion; Word COM may block PHP web workers.
            $rendered = false;
            if ($word) {
                $script = <<<'VBSCRIPT'
On Error Resume Next
Dim word, document, inputPath, outputPath
inputPath = WScript.Arguments(0)
outputPath = WScript.Arguments(1)
Set word = CreateObject("Word.Application")
If Err.Number <> 0 Then
    WScript.StdErr.WriteLine "Word COM: " & Err.Description
    WScript.Quit 1
End If
word.Visible = False
word.DisplayAlerts = 0
word.AutomationSecurity = 3
Set document = word.Documents.Open(inputPath, False, True)
If Err.Number = 0 Then document.ExportAsFixedFormat outputPath, 17
If Err.Number <> 0 Then WScript.StdErr.WriteLine "Word PDF: " & Err.Description
If Not document Is Nothing Then document.Close False
word.Quit
Set document = Nothing
Set word = Nothing
If Err.Number <> 0 Then WScript.Quit 1
VBSCRIPT;
                file_put_contents($scriptPath, $script);
                $process = new Process(['C:\\Windows\\System32\\cscript.exe', '//B', '//NoLogo', $scriptPath, $docxPath, $pdfPath]);
                $process->setTimeout(120);
                $process->run();
                $rendered = $process->isSuccessful() && is_file($pdfPath) && filesize($pdfPath) >= 100;
            }
            if (! $rendered) {
                @unlink($pdfPath);
                $office = null;
                foreach (array_filter([
                    env('LIBREOFFICE_PATH'),
                    'C:\\Program Files\\LibreOffice\\program\\soffice.com',
                    'C:\\Program Files\\LibreOffice\\program\\soffice.exe',
                    'C:\\Program Files (x86)\\LibreOffice\\program\\soffice.com',
                    'C:\\Program Files (x86)\\LibreOffice\\program\\soffice.exe',
                    '/usr/bin/libreoffice',
                    '/usr/bin/soffice',
                    '/usr/local/bin/libreoffice',
                    '/usr/local/bin/soffice',
                ]) as $candidate) {
                    if (is_file($candidate)) { $office = $candidate; break; }
                }
                if ($office) {
                    $profile = $directory.DIRECTORY_SEPARATOR.'libreoffice-profile-'.uniqid();
                    $profileUrl = 'file:///'.str_replace(' ', '%20', str_replace('\\', '/', $profile));
                    $process = new Process([$office, '-env:UserInstallation='.$profileUrl, '--headless', '--convert-to', 'pdf', '--outdir', $directory, $docxPath]);
                    $process->setTimeout(5);
                    try {
                        $process->run();
                        $rendered = is_file($pdfPath) && filesize($pdfPath) >= 100;
                    } catch (\Throwable) {
                        $rendered = false;
                    }
                }
                if (! $rendered) {
                    @unlink($pdfPath);
                    // Browser rendering uses simplified HTML and can lose template layout.
                    $browser = null;
                    foreach (array_filter([$browser]) as $candidate) {
                        if (is_file($candidate)) { $browser = $candidate; break; }
                    }
                    if ($browser) {
                        $fallbackZip = new \ZipArchive();
                        abort_unless($fallbackZip->open($docxPath) === true, 500, 'Template DOCX tidak dapat dibaca ulang.');
                        $html = $this->docxToHtml($fallbackZip, $documentXml);
                        $fallbackZip->close();
                        file_put_contents($htmlPath, $html);
                        $profile = $directory.DIRECTORY_SEPARATOR.'chrome-profile-'.uniqid();
                        $fileUrl = 'file:///'.str_replace('\\', '/', $htmlPath);
                        $process = new Process([$browser, '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check', '--user-data-dir='.$profile, '--print-to-pdf='.$pdfPath, $fileUrl]);
                        $process->setTimeout(60);
                        $process->run();
                        $rendered = $process->isSuccessful() && is_file($pdfPath) && filesize($pdfPath) >= 100;
                    }
                }
            }
            // Keep the filled DOCX available if Word and LibreOffice cannot render a faithful PDF.
        } catch (\Throwable $error) {
            @unlink($docxPath);
            @unlink($pdfPath);
            @unlink($htmlPath);
            @unlink($scriptPath);
            if ($profile && is_dir($profile)) \Illuminate\Support\Facades\File::deleteDirectory($profile);
            if ($error->getCode() === 503) abort(503, $error->getMessage());
            throw $error;
        }

        if (! is_file($pdfPath) || filesize($pdfPath) < 100) {
            @unlink($pdfPath);
            @unlink($htmlPath);
            @unlink($scriptPath);
            if ($profile && is_dir($profile)) \Illuminate\Support\Facades\File::deleteDirectory($profile);

            return $this->downloadResponse($request, $application, $docxPath, $base.'.docx', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
        }

        @unlink($docxPath);
        @unlink($htmlPath);
        @unlink($scriptPath);
        if ($profile && is_dir($profile)) \Illuminate\Support\Facades\File::deleteDirectory($profile);
        return $this->downloadResponse($request, $application, $pdfPath, $base.'.pdf', 'application/pdf');
    }

    private function downloadResponse(Request $request, Application $application, string $path, string $filename, string $contentType)
    {
        $application->events()->create([
            'actor_id' => $request->user()->id,
            'event' => 'downloaded',
            'status' => $application->status,
            'note' => 'Dokumen diunduh untuk dicetak.',
        ]);

        return response()->download($path, $filename, ['Content-Type' => $contentType]);
    }

    private function automaticTemplateFieldKeys(): array
    {
        return ['hal', 'hal_surat', 'perihal', 'subject', 'nomor', 'no', 'no_surat', 'nomor_surat', 'letter_number', 'tanggal', 'tgl', 'tanggal_surat', 'tgl_surat', 'tanggal_bulan_tahun', 'date', 'letter_date'];
    }

    private function normalizeTemplateField(string $value): string
    {
        return trim(strtolower(preg_replace('/[^a-z0-9]+/i', '_', $value) ?? ''), '_');
    }

    private function isAutomaticTemplateField(string $value): bool
    {
        return in_array($this->normalizeTemplateField($value), $this->automaticTemplateFieldKeys(), true);
    }

    private function automaticLetterValues(Application $application): array
    {
        $title = [
            'internship' => 'Surat Pengantar Magang',
            'active_student' => 'Surat Keterangan Aktif',
            'research' => 'Surat Pengantar Penelitian',
        ][$application->type] ?? 'Surat';
        $number = (string) $application->reference;
        $date = now()->locale('id')->translatedFormat('d F Y');

        return [
            'hal' => $title,
            'hal_surat' => $title,
            'perihal' => $title,
            'subject' => $title,
            'nomor' => $number,
            'no' => $number,
            'no_surat' => $number,
            'nomor_surat' => $number,
            'letter_number' => $number,
            'tanggal' => $date,
            'tgl' => $date,
            'tanggal_surat' => $date,
            'tgl_surat' => $date,
            'tanggal_bulan_tahun' => $date,
            'date' => $date,
            'letter_date' => $date,
        ];
    }

    private function fillDocxXml(string $xml, array $valuesByLabel): string
    {
        $document = new \DOMDocument('1.0', 'UTF-8');
        if (! @$document->loadXML($xml, LIBXML_NONET | LIBXML_NOBLANKS)) return $xml;
        $paragraphs = $document->getElementsByTagNameNS('http://schemas.openxmlformats.org/wordprocessingml/2006/main', 'p');
        for ($paragraphIndex = 0; $paragraphIndex < $paragraphs->length; $paragraphIndex++) {
            $paragraph = $paragraphs->item($paragraphIndex);
            $textNodes = $paragraph->getElementsByTagNameNS('http://schemas.openxmlformats.org/wordprocessingml/2006/main', 't');
            $nodes = [];
            $joined = '';
            foreach ($textNodes as $textNode) {
                $nodes[] = ['node' => $textNode, 'start' => strlen($joined), 'text' => $textNode->textContent];
                $joined .= $textNode->textContent;
            }
            preg_match_all('/\{\{\s*([^{}?]+?)\s*(\?)?\s*\}\}/u', $joined, $matches, PREG_SET_ORDER | PREG_OFFSET_CAPTURE);
            foreach (array_reverse($matches) as $match) {
                $label = strtolower(trim($match[1][0]));
                if (! array_key_exists($label, $valuesByLabel)) continue;
                $start = $match[0][1];
                $end = $start + strlen($match[0][0]);
                $replacement = $valuesByLabel[$label];
                $first = true;
                foreach ($nodes as $segment) {
                    $segmentStart = $segment['start'];
                    $segmentEnd = $segmentStart + strlen($segment['text']);
                    $overlapStart = max($start, $segmentStart);
                    $overlapEnd = min($end, $segmentEnd);
                    if ($overlapStart >= $overlapEnd) continue;
                    $localStart = $overlapStart - $segmentStart;
                    $localEnd = $overlapEnd - $segmentStart;
                    $before = substr($segment['text'], 0, $localStart);
                    $after = substr($segment['text'], $localEnd);
                    $segment['node']->nodeValue = $first ? $before.$replacement.$after : $before.$after;
                    $first = false;
                }
            }
        }

        return $document->saveXML() ?: $xml;
    }

    private function renderWordNode(\DOMNode $node, \ZipArchive $zip, array $relationships): string
    {
        if ($node->nodeType === XML_TEXT_NODE) return htmlspecialchars($node->nodeValue ?? '', ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
        if (! $node instanceof \DOMElement) return '';
        $wordNs = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main';
        $name = $node->localName;
        if (in_array($name, ['pPr', 'rPr', 'tblPr', 'tblGrid', 'sectPr', 'proofErr', 'bookmarkStart', 'bookmarkEnd'], true)) return '';
        if ($name === 't') return htmlspecialchars($node->textContent, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
        if ($name === 'tab') return '&emsp;';
        if (in_array($name, ['br', 'cr'], true)) return '<br>';
        if ($name === 'drawing') {
            $blips = $node->getElementsByTagNameNS('http://schemas.openxmlformats.org/drawingml/2006/main', 'blip');
            if ($blips->length) {
                $id = $blips->item(0)->getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'embed');
                $target = $relationships[$id] ?? '';
                $entry = str_starts_with($target, '/') ? ltrim($target, '/') : 'word/'.ltrim($target, './');
                $image = $zip->getFromName($entry);
                if ($image !== false) {
                    $extension = strtolower(pathinfo($entry, PATHINFO_EXTENSION));
                    $mime = ['jpg' => 'image/jpeg', 'jpeg' => 'image/jpeg', 'png' => 'image/png', 'gif' => 'image/gif', 'bmp' => 'image/bmp'][$extension] ?? 'application/octet-stream';
                    return '<img src="data:'.$mime.';base64,'.base64_encode($image).'">';
                }
            }
            return '';
        }
        $children = '';
        foreach ($node->childNodes as $child) $children .= $this->renderWordNode($child, $zip, $relationships);
        if ($name === 'r') {
            $properties = $node->getElementsByTagNameNS($wordNs, 'rPr')->item(0);
            if ($properties) {
                if ($properties->getElementsByTagNameNS($wordNs, 'b')->length) $children = '<strong>'.$children.'</strong>';
                if ($properties->getElementsByTagNameNS($wordNs, 'i')->length) $children = '<em>'.$children.'</em>';
                if ($properties->getElementsByTagNameNS($wordNs, 'u')->length) $children = '<u>'.$children.'</u>';
            }
            return $children;
        }
        if ($name === 'p') {
            $style = '';
            $alignment = $node->getElementsByTagNameNS($wordNs, 'jc')->item(0)?->getAttributeNS($wordNs, 'val');
            if (in_array($alignment, ['center', 'right', 'both'], true)) $style = ' style="text-align:'.($alignment === 'both' ? 'justify' : $alignment).'"';
            return '<p'.$style.'>'.$children.'</p>';
        }
        if ($name === 'tbl') return '<table>'.$children.'</table>';
        if ($name === 'tr') return '<tr>'.$children.'</tr>';
        if ($name === 'tc') return '<td>'.$children.'</td>';

        return $children;
    }

    public function decide(Request $request, Application $application): ApplicationResource
    {
        $data = $request->validate([
            'status' => ['required', Rule::in(['approved', 'rejected'])],
            'reason' => ['nullable', 'required_if:status,rejected', 'string', 'max:3000'],
            'allow_resubmission' => ['sometimes', 'boolean'],
        ]);

        $application = DB::transaction(function () use ($application, $request, $data) {
            $locked = Application::query()->lockForUpdate()->findOrFail($application->id);
            if ($locked->status !== 'pending') {
                throw new ConflictHttpException('Pengajuan ini sudah pernah diputuskan.');
            }

            $locked->update([
                'status' => $data['status'],
                'rejection_reason' => $data['status'] === 'rejected' ? trim($data['reason']) : null,
                'resubmission_allowed' => $data['status'] === 'rejected' && (bool) ($data['allow_resubmission'] ?? false),
                'resubmission_used_at' => null,
                'reviewed_by' => $request->user()->id,
                'reviewed_at' => now(),
            ]);
            $locked->events()->create([
                'actor_id' => $request->user()->id,
                'event' => 'reviewed',
                'status' => $data['status'],
                'note' => $data['status'] === 'rejected' ? trim($data['reason']) : 'Pengajuan disetujui.',
            ]);

            return $locked;
        });

        return new ApplicationResource($application->load(['student', 'reviewer', 'template', 'events.actor']));
    }
}
