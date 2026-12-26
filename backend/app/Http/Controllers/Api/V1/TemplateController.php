<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\LetterTemplate;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\DB;
use Symfony\Component\Process\Process;

class TemplateController extends Controller
{
    public function index(Request $request)
    {
        $query = LetterTemplate::query()->withCount(['applications as printed_count' => fn ($applications) => $applications
            ->join('application_events', 'applications.id', '=', 'application_events.application_id')
            ->where('application_events.event', 'downloaded')])->latest();
        if (! $request->user()->isAdmin()) {
            $query->where('active', true);
        }

        return response()->json(['data' => $query->get()->map(fn (LetterTemplate $template) => [
            'id' => $template->id,
            'name' => $template->name,
            'description' => $template->description,
            'type' => $template->type,
            'fields' => $template->fields ?? [],
            'original_name' => $template->original_name,
            'url' => Storage::disk('public')->url($template->file_path),
            'active' => $template->active,
            'printed_count' => $template->printed_count,
            'created_at' => $template->created_at?->toISOString(),
        ])]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:160'],
            'description' => ['required', 'string', 'max:300'],
            'type' => ['required', 'in:internship,active_student,research'],
            'file' => ['required', 'file', 'mimes:docx', 'max:10240'],
        ]);
        $file = $data['file'];
        $fields = $this->extractFields($file->getRealPath(), strtolower($file->getClientOriginalExtension()));
        $template = LetterTemplate::create([
            'name' => $data['name'],
            'description' => $data['description'],
            'type' => $data['type'],
            'fields' => $fields,
            'file_path' => $file->store('letter-templates', 'public'),
            'original_name' => $file->getClientOriginalName(),
            'uploaded_by' => $request->user()->id,
        ]);

        return response()->json(['data' => [
            'id' => $template->id,
            'name' => $template->name,
            'description' => $template->description,
            'type' => $template->type,
            'fields' => $template->fields ?? [],
            'original_name' => $template->original_name,
            'url' => Storage::disk('public')->url($template->file_path),
            'active' => $template->active,
            'created_at' => $template->created_at?->toISOString(),
        ]], 201);
    }

    public function update(Request $request, LetterTemplate $template)
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:160'],
            'description' => ['required', 'string', 'max:300'],
            'type' => ['required', 'in:internship,active_student,research'],
            'file' => ['nullable', 'file', 'mimes:docx', 'max:10240'],
        ]);
        $oldPath = $template->file_path;
        if (isset($data['file'])) {
            $data['fields'] = $this->extractFields($data['file']->getRealPath(), strtolower($data['file']->getClientOriginalExtension()));
            $data['file_path'] = $data['file']->store('letter-templates', 'public');
            $data['original_name'] = $data['file']->getClientOriginalName();
            unset($data['file']);
        }
        $template->update($data);
        if ($template->file_path !== $oldPath) Storage::disk('public')->delete($oldPath);

        return response()->json(['data' => $this->serialize($template->fresh())]);
    }

    public function destroy(LetterTemplate $template)
    {
        $path = $template->file_path;
        DB::transaction(fn () => $template->delete());
        Storage::disk('public')->delete($path);

        return response()->json(['message' => 'Template berhasil dihapus.']);
    }

    private function serialize(LetterTemplate $template): array
    {
        return [
            'id' => $template->id,
            'name' => $template->name,
            'description' => $template->description,
            'type' => $template->type,
            'fields' => $template->fields ?? [],
            'original_name' => $template->original_name,
            'url' => Storage::disk('public')->url($template->file_path),
            'active' => $template->active,
            'created_at' => $template->created_at?->toISOString(),
        ];
    }

    private function extractFields(string $path, string $extension): array
    {
        $text = '';
        if ($extension === 'docx' && class_exists(\ZipArchive::class)) {
            $zip = new \ZipArchive();
            if ($zip->open($path) === true) {
                $xml = $zip->getFromName('word/document.xml') ?: '';
                $text = html_entity_decode(strip_tags(str_replace(['</w:p>', '</w:tr>', '</w:tc>'], "\n", $xml)));
                $zip->close();
            }
        } elseif ($extension === 'pdf') {
            $text = @file_get_contents($path) ?: '';
            try {
                $process = new Process(['pdftotext', '-layout', $path, '-']);
                $process->run();
                if ($process->isSuccessful()) $text = $process->getOutput();
            } catch (\Throwable) {
                // Raw PDF text still works when markers are stored as plain text.
            }
        } else {
            try {
                $process = new Process(['antiword', $path]);
                $process->run();
                if ($process->isSuccessful()) $text = $process->getOutput();
            } catch (\Throwable) {
                $text = @file_get_contents($path) ?: '';
            }
        }

        preg_match_all('/\{\{\s*([^{}?]+?)\s*(\?)?\s*\}\}/u', $text, $matches, PREG_SET_ORDER);
        $fields = [];
        $used = [];
        foreach ($matches as $match) {
            $label = trim($match[1]);
            $key = trim(preg_replace('/[^a-z0-9]+/i', '_', iconv('UTF-8', 'ASCII//TRANSLIT//IGNORE', $label) ?: $label), '_');
            $key = strtolower($key);
            if ($label === '' || $key === '' || isset($used[$key]) || count($fields) >= 20) continue;
            $used[$key] = true;
            $fields[] = ['key' => $key, 'label' => $label, 'required' => empty($match[2])];
        }

        return $fields;
    }
}
