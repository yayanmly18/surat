import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { apiRequest } from './lib/api'

const paths = {
  logo: '',
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  plus: 'M12 5v14M5 12h14',
  file: 'M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6',
  history: 'M3 12a9 9 0 1 1 2.6 6.4M3 5v7h7m2-5v5l3 2',
  help: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm-3-13a3 3 0 1 1 4 2.8c-.7.3-1 1-1 2.2m0 3h.01',
  chevron: 'm9 18 6-6-6-6',
  down: 'm6 9 6 6 6-6',
  bell: 'M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12a2 2 0 0 0 4 0',
  calendar: 'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm3-3v6m8-6v6M3 11h18',
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  exit: 'M10 17l5-5-5-5m5 5H3m9-9h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6',
  pause: 'M8 5v14m8-14v14',
  play: 'm7 4 13 8-13 8z',
  back: 'M20 12H5m6-6-6 6 6 6',
  clock: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-15v5l3 2',
  check: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm-4-10 2.5 2.5L16 9',
  reject: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM9 9l6 6m0-6-6 6',
  brief: 'M3 7h18v13H3zM8 7V4h8v3M3 12c4 3 14 3 18 0m-9 1v3',
  grad: 'm2 9 10-5 10 5-10 5-10-5Zm4 2v5c3 3 9 3 12 0v-5m4-2v7',
  paper: 'M5 3h10l4 4v14H5zM14 3v5h5M8 12h8m-8 4h5',
  download: 'M12 3v12m-4-4 4 4 4-4M4 16v4h16v-4',
  upload: 'M12 16V4m-5 5 5-5 5 5M4 16v4h16v-4',
  trash: 'M3 6h18m-2 0-1 14H6L5 6m4 0V4h6v2m-5 4v6m4-6v6',
  edit: 'm15 5 4 4M4 20l4-.8L19 8a2.1 2.1 0 0 0-3-3L5 16l-1 4Z',
  eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
  eyeOff: 'M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 5.2A10.8 10.8 0 0 1 12 5c6 0 10 7 10 7s-.8 1.5-2.3 3M6.2 6.2C3.6 8 2 12 2 12s4 7 10 7a10.5 10.5 0 0 0 4-.8',
  search: 'M10.5 18a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15ZM16 16l5 5',
  close: 'm6 6 12 12M18 6 6 18',
  menu: 'M3 6h18M3 12h18M3 18h18',
  info: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-11v6m0-10h.01',
  chart: 'M3 3v18h18M8 16v-5m5 5V6m5 10V9',
} as const
type IconName = keyof typeof paths
function Icon({ name, size = 20, className = '' }: { name: IconName; size?: number; className?: string }) {
  if (name === 'logo') return <img aria-hidden="true" className={`shrink-0 object-contain ${className}`} src="/Logo-Universitas-Singaperbangsa-Dianisa.com_.png" width={size} height={size} alt="" />
  return <svg aria-hidden="true" className={`shrink-0 ${className}`} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>
}

function OrganizationLogo({ className = '' }: { className?: string }) {
  return <img className={`h-auto w-[174px] shrink-0 object-contain ${className}`} src="/Logo%20Teknik%20Lingkungan%20UNSIKA.png" alt="Program Studi Teknik Lingkungan Universitas Singaperbangsa Karawang" />
}

const services = [
  { name: 'Surat Pengantar Magang', short: 'Pengantar Magang', desc: 'Untuk keperluan magang atau PKL', icon: 'brief', color: 'bg-brand-soft text-brand' },
  { name: 'Surat Keterangan Aktif', short: 'Keterangan Aktif', desc: 'Bukti status mahasiswa aktif', icon: 'grad', color: 'bg-[#eef0e2] text-[#505f2f]' },
  { name: 'Surat Pengantar Penelitian', short: 'Pengantar Penelitian', desc: 'Untuk izin riset atau tugas akhir', icon: 'paper', color: 'bg-[#e3f6f1] text-[#0b725b]' },
] as const
type Status = 'Disetujui' | 'Diproses' | 'Ditolak'
type Page = 'Dashboard' | 'Buat Surat' | 'Riwayat Surat' | 'Template Surat' | 'Pusat Bantuan' | 'Panel Admin' | 'Kelola Pengajuan' | 'Data Mahasiswa' | 'Laporan'
type Letter = { id: string; type: number; date: Date; status: Status; updated?: Date; name: string; npm: string; prodi: string; target?: string; purpose?: string; inputData?: Record<string, string>; reason?: string; templateUrl?: string; templateName?: string; resubmissionAllowed?: boolean; resubmissionUsedAt?: Date }
type Draft = Pick<Letter, 'type' | 'name' | 'npm' | 'prodi' | 'target' | 'purpose'> & { template_id?: number; input_data?: Record<string, string> }
type LoginRole = 'student' | 'admin'
type AuthMode = 'login' | 'register' | 'forgot'
const profile = { name: '', npm: '', prodi: '' }
const serviceApiTypes = ['internship', 'active_student', 'research'] as const
const applicationDocumentUrl = (id: string) => `${(import.meta.env.VITE_API_URL ?? 'http://localhost:8000/api/v1').replace(/\/+$/, '')}/applications/${encodeURIComponent(id)}/document`
const statusApiMap: Record<string, Status> = { pending: 'Diproses', approved: 'Disetujui', rejected: 'Ditolak' }
function letterFromApi(item: { id: string; type: string; status: string; target?: string; purpose?: string; input_data?: Record<string, string>; reason?: string; resubmission_allowed?: boolean; resubmission_used_at?: string | null; created_at: string; reviewed_at?: string; student?: { name?: string; npm?: string; study_program?: string }; template?: { name?: string; url?: string } | null }): Letter {
  return { id: item.id, type: Math.max(0, serviceApiTypes.indexOf(item.type as typeof serviceApiTypes[number])), status: statusApiMap[item.status] ?? 'Diproses', date: new Date(item.created_at), updated: item.reviewed_at ? new Date(item.reviewed_at) : undefined, name: item.student?.name ?? '', npm: item.student?.npm ?? '', prodi: item.student?.study_program ?? 'Teknik Lingkungan', target: item.target, purpose: item.purpose, inputData: item.input_data, reason: item.reason, templateUrl: item.template?.url, templateName: item.template?.name, resubmissionAllowed: item.resubmission_allowed ?? false, resubmissionUsedAt: item.resubmission_used_at ? new Date(item.resubmission_used_at) : undefined }
}
type TemplateField = { key: string; label: string; required: boolean }
type Template = { id: number; name: string; description: string; type: string | null; fields: TemplateField[]; original_name: string; url: string; active: boolean; printed_count?: number; created_at: string }
const automaticTemplateFieldKeys = new Set(['hal', 'hal_surat', 'perihal', 'subject', 'nomor', 'no', 'no_surat', 'nomor_surat', 'letter_number', 'tanggal', 'tgl', 'tanggal_surat', 'tgl_surat', 'tanggal_bulan_tahun', 'date', 'letter_date'])
function isAutomaticTemplateField(item: TemplateField) {
  const normalize = (value: string) => value.toLowerCase().trim().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '')
  return automaticTemplateFieldKeys.has(normalize(item.key)) || automaticTemplateFieldKeys.has(normalize(item.label))
}
function defaultTemplateInputData(fields: TemplateField[]): Record<string, string> {
  const today = new Date()
  const date = `Karawang, ${new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }).format(today)}`
  return Object.fromEntries(fields.map(item => {
    const label = `${item.key} ${item.label}`.toLowerCase()
    const isDate = /tanggal|date|hari ini/.test(label)
    return [item.key, isDate ? date : '']
  }))
}
type UserProfile = { name: string; npm: string | null; study_program: string | null; email: string; role: LoginRole; phone?: string | null; avatar_url?: string | null; cover_url?: string | null }
type StudentRecord = { name: string; npm: string; prodi: string; applications_count?: number }
const statusStyle = { Diproses: 'bg-[#fff3db] text-[#865212]', Disetujui: 'bg-[#e7f7ee] text-[#146747]', Ditolak: 'bg-danger-soft text-danger-ink' }
const dateText = (date: Date, full = false) => new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: full ? 'long' : 'short', year: 'numeric', ...(full && { weekday: 'long' }) }).format(date)
function fieldDisplayName(value: string) {
  const normalized = value.replace(/[_-]+/g, ' ').trim().replace(/\s+/g, ' ').toLowerCase()
  const known: Record<string, string> = { nim: 'NIM', npm: 'NPM', email: 'Email', 'no hp': 'No. HP', 'no hp email': 'No. HP / Email' }
  return known[normalized] ?? normalized.replace(/\b\p{L}/gu, letter => letter.toUpperCase())
}
const solidButton = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold text-white transition-colors'
const primary = `${solidButton} bg-brand hover:bg-brand-deep`
const secondary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-line bg-white px-4 text-sm font-semibold text-ink transition-colors hover:bg-surface'
const reviewButton = 'inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-[#b9d2c2] bg-white px-3.5 text-sm font-semibold text-brand-deep shadow-[0_1px_2px_#122d2608] transition-colors hover:border-brand hover:bg-[#eef6f0] active:bg-brand-soft'
const iconButton = 'inline-flex size-11 shrink-0 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface hover:text-brand'
const field = 'min-h-11 w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm text-ink shadow-[0_1px_2px_#102a4b08] placeholder:text-muted transition-[border-color,box-shadow] focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/10'
const panel = 'rounded-2xl border border-line/90 bg-white shadow-[0_5px_20px_-16px_#102a4b45]'

function Modal({ title, children, onClose, wide = false }: { title: string; children: ReactNode; onClose: () => void; wide?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current
    const trigger = document.activeElement
    dialog?.showModal()
    return () => { dialog?.close(); if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus() }
  }, [])
  return <dialog ref={ref} aria-labelledby="modal-title" onCancel={event => { event.preventDefault(); onClose() }} onClick={event => { if (event.target === event.currentTarget) onClose() }} className={`fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] ${wide ? 'max-w-2xl' : 'max-w-lg'} overflow-auto rounded-2xl bg-white p-0 text-ink shadow-2xl backdrop:bg-night/55`}>
    <div className="p-5 sm:p-6"><div className="mb-4 flex items-center justify-between gap-2"><h2 id="modal-title" className="font-display text-xl font-bold">{title}</h2><button autoFocus className={iconButton} onClick={onClose} aria-label="Tutup dialog"><Icon name="close" /></button></div>{children}</div>
  </dialog>
}

function EditTemplateModal({ template, onClose, onSave }: { template: Template; onClose: () => void; onSave: (body: FormData) => Promise<void> }) {
  const [name, setName] = useState(template.name)
  const [description, setDescription] = useState(template.description)
  const [file, setFile] = useState<File | null>(null)
  const [saving, setSaving] = useState(false)
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSaving(true)
    const body = new FormData()
    body.append('_method', 'PATCH')
    body.append('name', name.trim())
    body.append('description', description.trim())
    if (template.type) body.append('type', template.type)
    if (file) body.append('file', file)
    try { await onSave(body) } finally { setSaving(false) }
  }
  return <Modal title="Edit template surat" onClose={onClose}>
    <form onSubmit={submit} className="grid gap-3">
      <label className="grid gap-1.5 text-sm font-semibold">Judul<input required maxLength={160} className={field} value={name} onChange={event => setName(event.target.value)} /></label>
      <label className="grid gap-1.5 text-sm font-semibold">Keterangan (maksimal 300 karakter)<textarea required maxLength={300} rows={3} className={field} value={description} onChange={event => setDescription(event.target.value)} /></label>
      <label className="grid gap-1.5 text-sm font-semibold">Ganti template Word (.docx)<span className="relative flex h-12 min-w-0 items-center gap-3 rounded-xl border border-line bg-white px-2.5 shadow-[0_1px_2px_#102a4b08] transition-colors hover:border-brand-edge focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/10"><span className="grid size-9 shrink-0 place-items-center rounded-lg bg-brand-soft text-brand"><Icon name="upload" size={18} /></span><span className="min-w-0 flex-1 truncate text-sm font-normal text-muted" title={file?.name ?? template.original_name}>{file?.name ?? template.original_name}</span><input type="file" accept=".docx" aria-label="Pilih template Word pengganti" onChange={event => setFile(event.target.files?.[0] ?? null)} className="absolute inset-0 h-full w-full cursor-pointer opacity-0" /></span></label>
      {file && <p className="text-xs text-muted">Kolom isian akan dibaca ulang dari berkas baru.</p>}
      <div className="mt-2 flex justify-end gap-2"><button type="button" className={secondary} onClick={onClose}>Batal</button><button className={primary} disabled={saving}>{saving ? 'Menyimpan…' : 'Simpan perubahan'}</button></div>
    </form>
  </Modal>
}

async function downloadReport(letters: Letter[]) {
  const XLSX = await import('xlsx-js-style')
  const typeCounts = services.map((service, index) => letters.filter(letter => letter.type === index).length)
  const statusCounts = ['Diproses', 'Disetujui', 'Ditolak'].map(status => letters.filter(letter => letter.status === status).length)
  const date = new Date()
  const workbook = XLSX.utils.book_new()
  workbook.Props = { Title: 'Laporan Persuratan Teknik Lingkungan', Subject: 'Ringkasan dan rincian pengajuan surat', Author: 'Persuratan Teknik Lingkungan', CreatedDate: date }

  const summaryRows: (string | number)[][] = [
    ['LAPORAN PERSURATAN TEKNIK LINGKUNGAN'],
    [`Ringkasan pengajuan surat · Dicetak ${dateText(date, true)}`],
    [],
    ['RINGKASAN HASIL VERIFIKASI'],
    ['Indikator', 'Jumlah'],
    ['Total Pengajuan', letters.length],
    ['Diproses', statusCounts[0]],
    ['Disetujui', statusCounts[1]],
    ['Ditolak', statusCounts[2]],
    [],
    ['PENGAJUAN PER JENIS SURAT'],
    ['Jenis Surat', 'Jumlah', 'Persentase'],
    ...services.map((service, index) => [service.name, typeCounts[index], letters.length ? typeCounts[index] / letters.length : 0]),
  ]
  const summary = XLSX.utils.aoa_to_sheet(summaryRows)
  summary['!cols'] = [{ wch: 38 }, { wch: 18 }, { wch: 18 }]
  summary['!rows'] = [{ hpt: 34 }, { hpt: 24 }, { hpt: 10 }, { hpt: 24 }, { hpt: 22 }, ...Array.from({ length: 4 }, () => ({ hpt: 24 })), { hpt: 10 }, { hpt: 24 }, { hpt: 22 }, ...services.map(() => ({ hpt: 25 }))]
  summary['!merges'] = [
    { s: { r: 0, c: 0 }, e: { r: 0, c: 2 } },
    { s: { r: 1, c: 0 }, e: { r: 1, c: 2 } },
    { s: { r: 3, c: 0 }, e: { r: 3, c: 2 } },
    { s: { r: 10, c: 0 }, e: { r: 10, c: 2 } },
  ]
  const titleStyle = { font: { name: 'Aptos Display', sz: 18, bold: true, color: { rgb: 'FFFFFF' } }, fill: { fgColor: { rgb: '17385F' } }, alignment: { vertical: 'center', horizontal: 'left' } }
  const subtitleStyle = { font: { name: 'Aptos', sz: 10, color: { rgb: '536477' } }, fill: { fgColor: { rgb: 'F4F7F8' } }, alignment: { vertical: 'center', horizontal: 'left' } }
  const sectionStyle = { font: { name: 'Aptos', sz: 11, bold: true, color: { rgb: 'FFFFFF' } }, fill: { fgColor: { rgb: '006E7F' } }, alignment: { vertical: 'center', horizontal: 'left' } }
  const headerStyle = { font: { name: 'Aptos', sz: 10, bold: true, color: { rgb: '17385F' } }, fill: { fgColor: { rgb: 'E4F1F2' } }, alignment: { vertical: 'center', horizontal: 'left', wrapText: true }, border: { bottom: { style: 'thin', color: { rgb: 'B9D6D9' } } } }
  const bodyStyle = { font: { name: 'Aptos', sz: 10, color: { rgb: '17283C' } }, alignment: { vertical: 'center' }, border: { bottom: { style: 'hair', color: { rgb: 'DCE5E8' } } } }
  const totalStyle = { ...bodyStyle, font: { name: 'Aptos', sz: 10, bold: true, color: { rgb: '17385F' } }, fill: { fgColor: { rgb: 'EDF5EF' } } }
  for (const address of ['A1', 'A2', 'A4', 'A11']) summary[address].s = address === 'A1' ? titleStyle : address === 'A2' ? subtitleStyle : sectionStyle
  for (const address of ['A5', 'B5', 'A12', 'B12', 'C12']) summary[address].s = headerStyle
  for (const row of [5, 6, 7, 8]) {
    summary[`A${row + 1}`].s = row === 5 ? totalStyle : bodyStyle
    summary[`B${row + 1}`].s = { ...(row === 5 ? totalStyle : bodyStyle), alignment: { horizontal: 'center', vertical: 'center' }, numFmt: '#,##0' }
  }
  for (let row = 13; row <= 15; row++) {
    for (const column of ['A', 'B', 'C']) summary[`${column}${row}`].s = bodyStyle
    summary[`B${row}`].s = { ...bodyStyle, alignment: { horizontal: 'center', vertical: 'center' }, numFmt: '#,##0' }
    summary[`C${row}`].s = { ...bodyStyle, alignment: { horizontal: 'center', vertical: 'center' }, numFmt: '0%' }
  }
  XLSX.utils.book_append_sheet(workbook, summary, 'Ringkasan')

  const detailRows: (string | number)[][] = [
    ['RINCIAN PENGAJUAN SURAT'],
    [`Dicetak ${dateText(date, true)} · ${letters.length} pengajuan tercatat`],
    [],
    ['No.', 'Nomor Pengajuan', 'Jenis Surat', 'Nama Mahasiswa', 'NPM', 'Program Studi', 'Tanggal Pengajuan', 'Status', 'Instansi Tujuan', 'Keperluan', 'Alasan Penolakan'],
    ...[...letters].sort((a, b) => +b.date - +a.date).map((letter, index) => [index + 1, letter.id, services[letter.type].name, letter.name || '', letter.npm || '', letter.prodi || '', dateText(letter.date), letter.status, letter.target || '', letter.purpose || '', letter.reason || '']),
  ]
  const details = XLSX.utils.aoa_to_sheet(detailRows)
  details['!cols'] = [{ wch: 7 }, { wch: 20 }, { wch: 32 }, { wch: 28 }, { wch: 18 }, { wch: 25 }, { wch: 20 }, { wch: 16 }, { wch: 30 }, { wch: 42 }, { wch: 46 }]
  details['!rows'] = [{ hpt: 34 }, { hpt: 24 }, { hpt: 10 }, { hpt: 30 }, ...letters.map(() => ({ hpt: 28 }))]
  details['!merges'] = [{ s: { r: 0, c: 0 }, e: { r: 0, c: 10 } }, { s: { r: 1, c: 0 }, e: { r: 1, c: 10 } }]
  details['!autofilter'] = { ref: `A4:K${Math.max(4, detailRows.length)}` }
  details['A1'].s = titleStyle
  details['A2'].s = subtitleStyle
  for (let column = 0; column < 11; column++) details[XLSX.utils.encode_cell({ r: 3, c: column })].s = headerStyle
  for (let row = 4; row < detailRows.length; row++) {
    const isAlternate = row % 2 === 1
    for (let column = 0; column < 11; column++) {
      const address = XLSX.utils.encode_cell({ r: row, c: column })
      details[address].s = { ...bodyStyle, ...(isAlternate ? { fill: { fgColor: { rgb: 'F8FAFC' } } } : {}), alignment: { vertical: 'center', horizontal: column === 0 ? 'center' : 'left', wrapText: column >= 2 } }
    }
    const statusCell = XLSX.utils.encode_cell({ r: row, c: 7 })
    const status = detailRows[row][7]
    const statusColors = status === 'Disetujui' ? ['E3F6EE', '146747'] : status === 'Ditolak' ? ['FCE9EE', 'A52744'] : ['FFF4E0', '87500E']
    details[statusCell].s = { font: { name: 'Aptos', sz: 10, bold: true, color: { rgb: statusColors[1] } }, fill: { fgColor: { rgb: statusColors[0] } }, alignment: { vertical: 'center', horizontal: 'center' } }
  }
  XLSX.utils.book_append_sheet(workbook, details, 'Rincian Pengajuan')

  const fileDate = new Intl.DateTimeFormat('en-CA').format(date)
  XLSX.writeFile(workbook, `Laporan-Persuratan-${fileDate}.xlsx`, { bookType: 'xlsx', compression: true })
}

const faq = [
  ['Bagaimana cara mengajukan surat?', 'Pilih Buat Surat, tentukan jenis surat, lalu isi data mahasiswa dan keperluan pengajuan. Setelah diajukan, surat baru akan muncul di Riwayat Surat dengan status Diproses.'],
  ['Kapan surat bisa diunduh?', 'Setelah admin menyetujui pengajuan, mahasiswa dapat mengunduh template surat yang terhubung dengan pengajuan tersebut.'],
  ['Apa yang harus dilakukan jika surat ditolak?', 'Buka pemberitahuan penolakan untuk membaca alasannya. Perbaiki data yang diminta, lalu kirim pengajuan baru.'],
  ['Apakah data pengajuan tersimpan?', 'Ya. Pengajuan dan hasil verifikasi disimpan di server dan dapat dilihat kembali setelah masuk ke akun.'],
]

function LetterList({ letters, onDetail, onDownload, downloadingId, admin = false }: { letters: Letter[]; onDetail: (letter: Letter) => void; onDownload: (letter: Letter) => void; downloadingId: string | null; admin?: boolean }) {
  if (!letters.length) return <div className="grid justify-items-center gap-2 border-t border-line px-4 py-12 text-center"><div className="mb-2 rounded-xl bg-surface p-3 text-muted"><Icon name="search" /></div><p className="font-semibold">Tidak ada surat yang ditemukan</p><p className="text-sm text-muted">Coba ubah kata pencarian atau filter status.</p></div>
  const actions = (letter: Letter) => admin ? <div className="flex justify-end"><button className={letter.status === 'Diproses' ? reviewButton : secondary} onClick={() => onDetail(letter)} aria-label={`${letter.status === 'Diproses' ? 'Tinjau pengajuan' : 'Lihat detail'} ${letter.id}`}><Icon name="eye" size={17} />{letter.status === 'Diproses' ? 'Tinjau' : 'Detail'}</button></div> : <div className="flex justify-end">
    {letter.status === 'Disetujui' && <button className={`${primary} px-3.5 disabled:cursor-wait disabled:opacity-70`} disabled={downloadingId !== null} onClick={() => onDownload(letter)} aria-label={downloadingId === letter.id ? 'Sedang menyiapkan surat' : `Unduh surat ${letter.id}`}>{downloadingId === letter.id ? <><span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />Menyiapkan…</> : <><Icon name="download" size={16} />Unduh</>}</button>}
  </div>
  return <>
    <table className="hidden w-full text-left text-sm md:table">
      <thead className="border-y border-line bg-[#f7f9f7] text-xs tracking-[.035em] text-muted uppercase"><tr>{['Jenis Surat', ...(admin ? ['Pemohon'] : []), 'Tanggal Pengajuan', 'Status', 'Aksi'].map(name => <th key={name} scope="col" className={`px-4 py-3.5 font-bold xl:px-5 ${name === 'Aksi' ? 'text-right' : ''}`}>{name}</th>)}</tr></thead>
      <tbody>{letters.map(letter => <tr key={letter.id} className="border-b border-line last:border-b-0 transition-colors hover:bg-[#f8faf8]"><td className="px-4 py-4 xl:px-5"><div className="min-w-0"><p className="font-semibold leading-5 text-ink">{services[letter.type].name}</p><p className="mt-1 text-xs font-medium tracking-wide text-muted">{letter.id}</p></div></td>{admin && <td className="px-4 py-4 xl:px-5"><p className="font-medium wrap-anywhere">{letter.name}</p><p className="mt-1 text-xs text-muted wrap-anywhere">{letter.npm}</p></td>}<td className="whitespace-nowrap px-4 py-4 text-muted xl:px-5">{dateText(letter.date)}</td><td className="px-4 py-4 xl:px-5"><StatusBadge status={letter.status} /></td><td className="px-3 py-2 xl:px-4">{actions(letter)}</td></tr>)}</tbody>
    </table>
    <ul className="divide-y divide-line border-t border-line md:hidden">{letters.map(letter => <li key={letter.id} className="px-5 py-4"><div className="flex items-start justify-between gap-3"><div className="min-w-0"><p className="text-sm leading-5 font-semibold text-ink">{services[letter.type].name}</p><p className="mt-1 text-xs font-medium text-muted">{letter.id} · {dateText(letter.date)}</p>{admin && <p className="mt-1 text-sm text-muted wrap-anywhere">{letter.name} · {letter.npm}</p>}</div><StatusBadge status={letter.status} /></div><div className="mt-2">{actions(letter)}</div></li>)}</ul>
  </>
}
function StatusBadge({ status }: { status: Status }) {
  return <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyle[status]}`}><span className="size-1.5 rounded-full bg-current" />{status}</span>
}

function Pagination({ page, totalItems, pageSize, onChange }: { page: number; totalItems: number; pageSize: number; onChange: (page: number) => void }) {
  const totalPages = Math.ceil(totalItems / pageSize)
  if (totalPages < 2) return null
  const firstPage = Math.max(1, Math.min(page - 2, totalPages - 4))
  const visiblePages = Array.from({ length: Math.min(5, totalPages) }, (_, index) => firstPage + index)
  return <nav aria-label="Navigasi halaman riwayat" className="flex items-center gap-1.5">
    <button type="button" disabled={page === 1} onClick={() => onChange(page - 1)} aria-label="Halaman sebelumnya" className="inline-flex size-10 items-center justify-center rounded-xl border border-line bg-white text-ink transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:opacity-40"><Icon name="back" size={17} /></button>
    <div className="flex items-center gap-1" aria-label="Pilih halaman">
      {visiblePages.map(number => <button key={number} type="button" aria-current={number === page ? 'page' : undefined} aria-label={`Halaman ${number}`} onClick={() => onChange(number)} className={`inline-flex size-10 items-center justify-center rounded-xl text-sm font-semibold transition-colors ${number === page ? 'bg-brand text-white shadow-sm' : 'text-muted hover:bg-surface hover:text-ink'}`}>{number}</button>)}
    </div>
    <button type="button" disabled={page === totalPages} onClick={() => onChange(page + 1)} aria-label="Halaman berikutnya" className="inline-flex size-10 items-center justify-center rounded-xl border border-line bg-white text-ink transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:opacity-40"><Icon name="chevron" size={17} /></button>
  </nav>
}

function Dropdown({ label, value, options, onChange, error }: { label: string; value: string; options: string[]; onChange: (value: string) => void; error?: string }) {
  const [open, setOpen] = useState(false)
  const container = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([])
  const selectedIndex = Math.max(0, options.indexOf(value))
  useEffect(() => {
    if (!open) return
    requestAnimationFrame(() => optionRefs.current[selectedIndex]?.focus())
    function dismiss(event: Event) {
      if (event.target instanceof Node && !container.current?.contains(event.target)) setOpen(false)
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      event.preventDefault()
      setOpen(false)
      trigger.current?.focus()
    }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
      document.removeEventListener('keydown', escape)
    }
  }, [open, selectedIndex])
  function moveFocus(event: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    const nextIndex = event.key === 'ArrowDown' ? Math.min(index + 1, options.length - 1) : event.key === 'ArrowUp' ? Math.max(index - 1, 0) : event.key === 'Home' ? 0 : event.key === 'End' ? options.length - 1 : index
    if (nextIndex !== index) {
      event.preventDefault()
      optionRefs.current[nextIndex]?.focus()
    }
  }
  function choose(option: string) {
    onChange(option)
    setOpen(false)
    trigger.current?.focus()
  }
  return <div ref={container} className="relative min-w-[145px]">
    <span className="mb-1.5 block text-xs font-semibold text-muted">{label}</span>
    <button ref={trigger} type="button" aria-label={label} aria-haspopup="listbox" aria-expanded={open} aria-invalid={Boolean(error)} aria-describedby={error ? `dropdown-error-${label.replaceAll(' ', '-')}` : undefined} aria-controls={`dropdown-${label.replaceAll(' ', '-')}`} onClick={() => setOpen(current => !current)} onKeyDown={event => { if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); setOpen(true) } }} className={`flex min-h-11 w-full items-center justify-between gap-4 rounded-xl border bg-white px-3.5 text-left text-sm font-semibold text-ink shadow-[0_1px_2px_#122d2608] transition-colors ${error ? 'border-danger ring-2 ring-danger/10' : open ? 'border-brand ring-2 ring-brand/10' : 'border-line hover:border-brand-edge'}`}>
      <span>{value}</span><Icon name="down" size={16} className={`shrink-0 text-muted transition-transform ${open ? 'rotate-180 text-brand' : ''}`} />
    </button>
    {open && <div id={`dropdown-${label.replaceAll(' ', '-')}`} role="listbox" aria-label={label} className="absolute top-full right-0 left-0 z-20 mt-2 grid gap-1 overflow-hidden rounded-xl border border-line bg-white p-2 shadow-[0_14px_32px_-16px_#122d2650]">
      {options.map((option, index) => <button key={option} ref={element => { optionRefs.current[index] = element }} type="button" role="option" aria-selected={option === value} onClick={() => choose(option)} onKeyDown={event => moveFocus(event, index)} className={`flex min-h-10 w-full items-center justify-between gap-3 rounded-lg px-3 text-left text-sm transition-colors ${option === value ? 'bg-brand-soft font-bold text-brand-deep' : 'font-medium text-ink hover:bg-[#eef5f0] hover:text-brand-deep'}`}>
        {option}{option === value && <Icon name="check" size={17} className="text-brand" />}
      </button>)}
    </div>}
    {error && <p id={`dropdown-error-${label.replaceAll(' ', '-')}`} className="mt-1 text-xs font-medium text-danger-ink">{error}</p>}
  </div>
}

const draftFields = [
  { key: 'name', label: 'Nama lengkap' },
  { key: 'npm', label: 'NPM' },
  { key: 'prodi', label: 'Program studi' },
  { key: 'target', label: 'Instansi tujuan' },
  { key: 'purpose', label: 'Keperluan' },
] as const

function Wizard({ initialType, blockedTypes, templates, student, onCancel, onSubmit }: { initialType?: number; blockedTypes: number[]; templates: Template[]; student: { name: string; npm: string; prodi: string }; onCancel: () => void; onSubmit: (draft: Draft) => Promise<void> }) {
  const [step, setStep] = useState(0)
  const [submitting, setSubmitting] = useState(false)
  const [direction, setDirection] = useState<'forward' | 'back' | null>(null)
  const [draft, setDraft] = useState<Draft>({ ...student, type: initialType ?? 0, target: '', purpose: '' })
  const availableTemplates = templates.filter(template => template.active && template.type && (initialType === undefined || serviceApiTypes[initialType] === template.type) && !blockedTypes.includes(serviceApiTypes.indexOf(template.type as typeof serviceApiTypes[number])))
  const selectedTemplate = templates.find(template => template.id === draft.template_id)
  const inputFields = (selectedTemplate?.fields ?? []).filter(item => !isAutomaticTemplateField(item))
  const heading = useRef<HTMLHeadingElement>(null)
  const next = (index: number) => {
    setDirection(index > step ? 'forward' : 'back')
    setStep(index)
    requestAnimationFrame(() => heading.current?.focus())
  }
  const labels = ['Pilih Surat', 'Lengkapi Data', 'Tinjau & Ajukan']
  return <div className="w-full max-w-none space-y-5">
    <ol aria-label="Progres pengajuan surat" className={`${panel} grid grid-cols-3 gap-3 rounded-2xl p-4 sm:gap-5 sm:p-5`}>{labels.map((label, index) =>
      <li key={label} aria-current={index === step ? 'step' : undefined} className={`relative flex min-h-[68px] min-w-0 flex-col items-start gap-2 border-b-2 px-1 pb-3 motion-safe:transition-colors sm:min-h-[58px] sm:flex-row sm:items-center sm:gap-3 sm:px-2 sm:pb-3 ${index <= step ? 'border-brand' : 'border-line'}`}>
        <span className={`grid size-9 shrink-0 place-items-center rounded-full text-xs font-bold ${index < step ? 'bg-brand-soft text-brand' : index === step ? 'bg-brand text-white shadow-[0_3px_8px_#16634c35]' : 'bg-surface text-muted'}`}>{index < step ? <Icon name="check" size={17} /> : String(index + 1).padStart(2, '0')}</span><span className={`min-w-0 text-[13px] leading-5 font-semibold sm:text-sm ${index === step ? 'text-brand-deep' : index < step ? 'text-ink' : 'text-muted'}`}><span className="mb-0.5 block text-[9px] leading-3 font-bold tracking-[.12em] text-muted uppercase sm:text-[10px]">Langkah {index + 1}</span>{label}</span>
      </li>)}</ol>
    <section key={step} className={`${panel} rounded-2xl p-5 sm:p-7 ${direction ? 'motion-safe:animate-step-enter [--enter-y:0px]' : ''} ${direction === 'back' ? '[--enter-x:-6px]' : '[--enter-x:6px]'}`} aria-labelledby="wizard-heading">
      <div className="mb-5"><p className="text-xs font-bold tracking-[.12em] text-brand uppercase">Langkah {step + 1} dari 3</p><h2 ref={heading} tabIndex={-1} id="wizard-heading" className="mt-1 font-display text-xl font-extrabold tracking-[-.025em] sm:text-2xl">{labels[step]}</h2>
      <p className="mt-1.5 max-w-2xl text-sm leading-6 text-muted">{['Pilih surat yang tersedia.', 'Identitas terisi otomatis dari akun. Lengkapi data sesuai surat.', 'Periksa kembali data sebelum mengirim.'][step]}</p></div>
      {step === 0 && (availableTemplates.length ? <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{availableTemplates.map(template => {
        const index = serviceApiTypes.indexOf(template.type as typeof serviceApiTypes[number])
        const service = services[index]
        return <button key={template.id} type="button" onClick={() => { setDraft(current => ({ ...current, type: index, template_id: template.id, input_data: defaultTemplateInputData(template.fields ?? []) })); next(1) }} className="group flex min-h-[170px] flex-col items-start gap-4 rounded-2xl border border-[#cbd9d0] bg-white p-5 text-left shadow-[0_2px_8px_#17365c0a] transition-all duration-200 hover:-translate-y-0.5 hover:border-brand hover:bg-[#fbfdfb] hover:shadow-[0_12px_24px_-16px_#17365c35] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:p-6">
          <span className="min-w-0 flex-1"><span className="block text-base leading-6 font-bold text-ink wrap-anywhere sm:text-lg">{template.name}</span><span className="mt-2 block text-sm leading-6 text-muted wrap-anywhere">{template.description}</span></span><span className="flex w-full items-center justify-between border-t border-line pt-3 text-sm font-bold text-brand"><span>Pilih surat</span><span className="grid size-8 place-items-center rounded-full bg-brand-soft transition-colors group-hover:bg-brand group-hover:text-white"><Icon name="arrow" size={16} className="transition-transform group-hover:translate-x-0.5" /></span></span>
        </button>
      })}</div> : <div className="rounded-xl border border-dashed border-line bg-surface p-6 text-center"><p className="font-semibold text-ink">Belum ada surat yang tersedia</p><p className="mt-1 text-sm text-muted">Template surat akan tersedia setelah admin mengunggah template Word.</p></div>)}
      {step === 1 && <form className="mt-5" onSubmit={event => { event.preventDefault(); next(2) }}>
        <p className="mb-4 flex items-center gap-2 rounded-lg bg-surface px-3 py-2 text-sm font-semibold"><Icon name="file" size={18} />{selectedTemplate?.name}</p>
        {inputFields.length ? <fieldset className="rounded-xl border border-line p-4"><legend className="px-1 text-sm font-bold">Lengkapi data surat</legend><div className="grid gap-4 sm:grid-cols-2">{inputFields.map(item => <label key={item.key} className="grid gap-1.5 text-sm font-semibold">{item.label}{item.required ? ' *' : ' (opsional)'}<input className={field} required={item.required} maxLength={2000} value={draft.input_data?.[item.key] ?? ''} onChange={event => setDraft(current => ({ ...current, input_data: { ...current.input_data, [item.key]: event.target.value } }))} /></label>)}</div></fieldset> : <p className="rounded-lg bg-brand-soft p-4 text-sm text-brand-deep">Data umum surat akan diisi otomatis dari template dan pengajuan.</p>}
        <div className="mt-5 flex flex-wrap justify-between gap-3"><button type="button" className={secondary} onClick={() => next(0)}><Icon name="back" size={17} />Ganti Jenis Surat</button><button className={primary} type="submit">Tinjau Pengajuan<Icon name="arrow" size={17} /></button></div>
      </form>}
      {step === 2 && <>
        <dl className="mt-5 grid gap-4 rounded-xl bg-surface p-4 sm:grid-cols-2">{[{ key: 'type', label: 'Jenis surat', value: services[draft.type].name }, { key: 'template', label: 'Surat', value: selectedTemplate?.name ?? '-' }, { key: 'number', label: 'Nomor surat', value: 'Dibuat otomatis setelah pengajuan' }, ...inputFields.map(item => ({ key: item.key, label: item.label, value: draft.input_data?.[item.key] ?? '-' }))].map(({ key, label, value }) =>
          <div key={key} className="min-w-0"><dt className="text-sm text-muted">{label}</dt><dd className="mt-1 text-sm font-semibold wrap-anywhere">{value || 'Belum diisi'}</dd></div>)}</dl>
        <div className="mt-5 flex flex-wrap justify-between gap-3"><button type="button" disabled={submitting} className={`${secondary} disabled:opacity-60`} onClick={() => next(1)}><Icon name="back" size={17} />Ubah Data</button><button type="button" disabled={submitting} className={`${primary} disabled:cursor-wait disabled:opacity-70`} onClick={async () => { if (submitting) return; setSubmitting(true); try { await onSubmit({ ...draft, name: draft.name.trim(), npm: draft.npm.trim(), prodi: draft.prodi.trim(), target: draft.target?.trim(), purpose: draft.purpose?.trim() }) } finally { setSubmitting(false) } }}>{submitting ? <><span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />Mengirim pengajuan…</> : <><Icon name="logo" size={17} />Kirim Pengajuan</>}</button></div>
      </>}
    </section>
  </div>
}

function AdminDecision({ onDecision }: { onDecision: (status: 'Disetujui' | 'Ditolak', reason?: string, allowResubmission?: boolean) => Promise<void> }) {
  const [choice, setChoice] = useState<'Disetujui' | 'Ditolak' | null>(null)
  const [reason, setReason] = useState('')
  const [allowResubmission, setAllowResubmission] = useState(false)
  const [saving, setSaving] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  function select(status: typeof choice) { setChoice(status); setReason(''); setAllowResubmission(false); requestAnimationFrame(() => heading.current?.focus()) }
  function confirm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (choice && !saving && (choice !== 'Ditolak' || reason.trim())) {
      setSaving(true)
      void onDecision(choice, reason.trim() || undefined, allowResubmission).finally(() => setSaving(false))
    }
  }
  return <section aria-labelledby="admin-decision-title" className="mt-5 rounded-2xl border border-line bg-[#f8fafc] p-4 sm:p-5">
    <div>
      <div className="min-w-0"><h3 ref={heading} tabIndex={-1} id="admin-decision-title" className="font-display text-base font-extrabold text-ink">{choice ? choice === 'Disetujui' ? 'Konfirmasi persetujuan' : 'Konfirmasi penolakan' : 'Keputusan Admin'}</h3><p className="mt-1 text-sm leading-5 text-muted">{choice ? choice === 'Disetujui' ? 'Surat akan ditandai disetujui dan mahasiswa dapat mengunduh dokumennya.' : 'Sampaikan alasan agar mahasiswa mengetahui hal yang perlu diperbaiki.' : 'Pilih hasil pemeriksaan untuk pengajuan ini.'}</p></div>
    </div>
    {choice ? <form onSubmit={confirm} className="mt-4 space-y-3">
      {choice === 'Ditolak' && <label className="grid gap-1.5 text-sm font-semibold text-ink">Alasan penolakan<textarea className={`${field} min-h-24 resize-y`} rows={3} required value={reason} onChange={event => { const text = event.currentTarget.value; event.currentTarget.setCustomValidity(text.trim() ? '' : 'Isi alasan penolakan.'); setReason(text) }} placeholder="Jelaskan bagian yang perlu diperbaiki mahasiswa." /></label>}
      {choice === 'Ditolak' && <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-line bg-white p-3 text-sm leading-5 text-ink"><input type="checkbox" className="mt-0.5 size-4 accent-[#146747]" checked={allowResubmission} onChange={event => setAllowResubmission(event.target.checked)} /><span><span className="block font-semibold">Izinkan pengajuan ulang</span><span className="mt-0.5 block text-xs font-normal text-muted">Mahasiswa boleh mengirim satu kali lagi untuk jenis surat ini.</span></span></label>}
      <div className="flex flex-col-reverse gap-2 border-t border-line pt-3 sm:flex-row sm:justify-end"><button type="button" disabled={saving} className={`${secondary} disabled:cursor-wait disabled:opacity-60`} onClick={() => select(null)}>Kembali</button><button type="submit" disabled={saving} className={`${choice === 'Ditolak' ? 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-danger px-4 text-sm font-semibold text-white transition-colors hover:bg-danger-hover' : 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#146747] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#105438]'} disabled:cursor-wait disabled:opacity-70`}>{saving && <span className="size-4 animate-spin rounded-full border-2 border-current/30 border-t-current" />}{saving ? 'Menyimpan keputusan…' : choice === 'Ditolak' ? 'Konfirmasi penolakan' : 'Konfirmasi persetujuan'}</button></div>
    </form> : <div className="mt-4 grid gap-2 sm:grid-cols-2"><button type="button" className="group flex min-h-14 items-center gap-2.5 rounded-xl border border-[#146747] bg-white px-3 text-left text-[#146747] transition-colors hover:border-[#105438] hover:bg-[#146747] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#146747]" onClick={() => select('Disetujui')}><span className="text-xs font-semibold leading-4">Setujui</span><Icon name="chevron" size={15} className="ml-auto transition-transform group-hover:translate-x-0.5" /></button><button type="button" className="group flex min-h-14 items-center gap-2.5 rounded-xl border border-danger bg-white px-3 text-left text-danger-ink transition-colors hover:border-danger-hover hover:bg-danger hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-danger" onClick={() => select('Ditolak')}><span className="text-xs font-semibold leading-4">Tolak</span><Icon name="chevron" size={15} className="ml-auto transition-transform group-hover:translate-x-0.5" /></button></div>}
  </section>
}

function ProfileEditor({ profile, onCancel, onSave }: { profile: UserProfile; onCancel: () => void; onSave: (body: FormData) => Promise<void> }) {
  const [name, setName] = useState(profile.name)
  const [phone, setPhone] = useState(profile.phone ?? '')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (saving) return
    const body = new FormData()
    body.append('name', name.trim())
    body.append('phone', phone.trim())
    setSaving(true)
    setError('')
    try { await onSave(body) } catch (saveError) { setError(saveError instanceof Error ? saveError.message : 'Profil gagal disimpan.') } finally { setSaving(false) }
  }
  return <form onSubmit={submit} className="mt-5 space-y-4 rounded-2xl border border-line bg-[#fbfcfb] p-4 sm:p-5">
    <div><h3 className="font-display text-base font-extrabold">Edit profil</h3><p className="mt-1 text-sm text-muted">Perbarui nama dan nomor kontak. Klik foto profil atau foto latar untuk menggantinya langsung.</p></div>
    <label className="grid gap-1.5 text-sm font-semibold">Nama<input className={field} required maxLength={120} value={name} onChange={event => setName(event.target.value)} /></label>
    <label className="grid gap-1.5 text-sm font-semibold">Nomor kontak / WhatsApp<input className={field} type="tel" maxLength={32} value={phone} onChange={event => setPhone(event.target.value)} placeholder="Contoh: 081234567890" /></label>
    {error && <p role="alert" className="rounded-lg bg-danger-soft px-3 py-2 text-sm text-danger-ink">{error}</p>}
    <div className="flex flex-col-reverse justify-end gap-2 border-t border-line pt-3 sm:flex-row"><button type="button" disabled={saving} className={`${secondary} disabled:opacity-60`} onClick={onCancel}>Batal</button><button type="submit" disabled={saving} className={`${primary} disabled:cursor-wait disabled:opacity-70`}>{saving ? <><span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />Menyimpan…</> : 'Simpan profil'}</button></div>
  </form>
}

function NotificationDropdown({ notifications, read, onRead, onDetail, onHistory, admin = false }: { notifications: Letter[]; read: boolean; onRead: () => void; onDetail: (letter: Letter) => void; onHistory: () => void; admin?: boolean }) {
  const [open, setOpen] = useState(false)
  const container = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!open) return
    function dismissOutside(event: Event) {
      if (event.target instanceof Node && !container.current?.contains(event.target)) setOpen(false)
    }
    function dismissWithEscape(event: KeyboardEvent) {
      if (event.key !== 'Escape' || event.defaultPrevented) return
      event.preventDefault()
      trigger.current?.focus()
      setOpen(false)
    }
    document.addEventListener('pointerdown', dismissOutside)
    document.addEventListener('focusin', dismissOutside)
    document.addEventListener('keydown', dismissWithEscape)
    return () => {
      document.removeEventListener('pointerdown', dismissOutside)
      document.removeEventListener('focusin', dismissOutside)
      document.removeEventListener('keydown', dismissWithEscape)
    }
  }, [open])
  return <div ref={container}>
    <button ref={trigger} type="button" className={`${iconButton} relative size-10 rounded-xl border border-line bg-white hover:border-brand-edge ${open ? 'bg-brand-soft text-brand' : ''}`} aria-label={read ? 'Notifikasi' : `Notifikasi, ada ${notifications.length} ${admin ? 'pengajuan menunggu tinjauan' : 'pembaruan surat'}`} aria-expanded={open} aria-controls="notification-dropdown" onClick={() => { if (!open) onRead(); setOpen(!open) }}>
      <Icon name="bell" size={19} />{!read && <span className="absolute top-2 right-2 size-2.5 rounded-full border-2 border-white bg-[#e44a61]" />}
    </button>
    <section id="notification-dropdown" hidden={!open} aria-labelledby="notification-title" className="absolute top-full right-4 left-4 z-30 mt-2 overflow-hidden rounded-xl border border-line bg-white shadow-[0_16px_36px_-16px_#122d2640] motion-safe:transition-[translate,opacity] motion-safe:duration-150 motion-safe:starting:-translate-y-2 motion-safe:starting:opacity-0 sm:right-7 sm:left-auto sm:w-[360px] lg:right-8">
      <header className="flex items-center gap-2.5 border-b border-line bg-[#f7faf7] px-3.5 py-3 sm:px-4">
        <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-brand-soft text-brand"><Icon name="bell" size={17} /></span>
        <div className="min-w-0 flex-1"><h2 id="notification-title" className="font-display text-sm font-extrabold text-ink">Notifikasi</h2><p className="mt-0.5 text-[11px] text-muted">{notifications.length ? admin ? `${notifications.length} pengajuan menunggu tinjauan` : `${notifications.length} pembaruan status pengajuan` : admin ? 'Tidak ada pengajuan yang menunggu tinjauan.' : 'Pembaruan status pengajuan surat.'}</p></div>
        {notifications.length > 0 && <span className="rounded-full border border-line bg-white px-2 py-0.5 text-[11px] font-bold text-brand-deep">{notifications.length}</span>}
      </header>
      {notifications.length ? <ul className="max-h-[min(21rem,60dvh)] space-y-0.5 overflow-auto overscroll-contain p-1.5">
        {notifications.map(letter => <li key={letter.id}>
          <button type="button" className="flex min-h-[60px] w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left transition-colors hover:bg-surface focus-visible:outline-offset-[-2px]" onClick={() => { trigger.current?.focus(); setOpen(false); onDetail(letter) }}>
            <span className={`grid size-9 shrink-0 place-items-center rounded-lg ${services[letter.type].color}`}><Icon name={services[letter.type].icon} size={17} /></span>
            <span className="min-w-0 flex-1"><span className="block text-[13px] leading-[18px] font-semibold text-ink">{services[letter.type].name}</span><span className="mt-0.5 block text-[11px] font-medium text-muted">{letter.id}<span aria-hidden="true"> · </span>{dateText(admin ? letter.date : letter.updated ?? letter.date)}</span></span>
            <span className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-1 text-[10px] leading-3 font-bold ${statusStyle[letter.status]}`}><span className="size-1 rounded-full bg-current" />{admin ? 'Tinjau' : letter.status}</span>
          </button>
        </li>)}
      </ul> : <div className="grid justify-items-center gap-1 px-4 py-6 text-center"><span className="grid size-9 place-items-center rounded-full bg-surface text-muted"><Icon name="bell" size={17} /></span><p className="mt-1.5 text-xs font-semibold text-ink">{admin ? 'Antrean tinjauan kosong' : 'Belum ada pembaruan'}</p><p className="text-[11px] text-muted">{admin ? 'Pengajuan baru akan muncul di sini.' : 'Status surat terbaru akan muncul di sini.'}</p></div>}
      <footer className="border-t border-line bg-white p-1.5"><button type="button" onClick={() => { setOpen(false); onHistory() }} className="flex min-h-9 w-full items-center justify-center gap-1.5 rounded-lg text-xs font-bold text-brand transition-colors hover:bg-brand-soft">{admin ? 'Lihat antrean pengajuan' : 'Lihat riwayat surat'}<Icon name="arrow" size={14} /></button></footer>
    </section>
  </div>
}

function LiveClock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(timer)
  }, [])
  const time = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).format(now)
  return <span className="inline-flex h-10 min-w-[116px] items-center justify-center gap-2 rounded-xl border border-[#cfe1d4] bg-[#edf5ef] px-3 font-mono text-[13px] font-bold tracking-[.035em] tabular-nums text-brand-deep shadow-[0_1px_2px_#122d2608] sm:text-sm"><Icon name="clock" size={17} className="text-brand" /><time dateTime={now.toISOString()}>{time}</time></span>
}

const campusSlides = [
  { image: 'https://assets.kbeonline.id/main/2025/10/unsika-1200x675.webp', alt: 'Gedung utama Universitas Singaperbangsa Karawang' },
  { image: 'https://assets.kbeonline.id/main/2025/06/FIKES.webp', alt: 'Gedung Fakultas Ilmu Kesehatan Universitas Singaperbangsa Karawang' },
  { image: 'https://assets.kbeonline.id/main/2025/06/KAMPUS-UNSIKA.webp', alt: 'Suasana kampus Universitas Singaperbangsa Karawang' },
]

function PasswordField({ label, value, onChange, placeholder, autoComplete, visible, onToggle, minLength = 4 }: { label: string; value: string; onChange: (value: string) => void; placeholder: string; autoComplete: string; visible: boolean; onToggle: () => void; minLength?: number }) {
  return <label className="grid gap-1.5 text-xs font-medium text-white/80">{label}<span className="relative block"><input type={visible ? 'text' : 'password'} autoComplete={autoComplete} className="min-h-11 w-full rounded-[10px] border border-white/10 bg-white px-4 pr-12 text-sm font-medium text-ink placeholder:text-[#8a928d] focus:border-[#42b582] focus:outline-none focus:ring-2 focus:ring-[#42b582]/30" required minLength={minLength} value={value} onChange={event => onChange(event.target.value)} placeholder={placeholder} /><button type="button" aria-label={visible ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'} aria-pressed={visible} onClick={onToggle} className="absolute inset-y-0 right-1 inline-flex w-10 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface hover:text-brand"><Icon name={visible ? 'eyeOff' : 'eye'} size={18} /></button></span></label>
}

function LoginScreen({ role, mode, onLogin, onRegister, onNavigate }: { role: LoginRole; mode: AuthMode; onLogin: (identity: string, password: string, role: LoginRole) => Promise<void>; onRegister: (details: { name: string; npm: string; email: string; password: string; password_confirmation: string }) => Promise<void>; onNavigate: (mode: AuthMode) => void }) {
  const [authLoading, setAuthLoading] = useState(false)
  const [identity, setIdentity] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [passwordVisible, setPasswordVisible] = useState(false)
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false)
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [notice, setNotice] = useState('')
  const [slide, setSlide] = useState(0)
  const [interactionPaused, setInteractionPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const adminLogin = role === 'admin'
  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updateMotionPreference = () => setReducedMotion(motionQuery.matches)
    updateMotionPreference()
    motionQuery.addEventListener('change', updateMotionPreference)
    return () => motionQuery.removeEventListener('change', updateMotionPreference)
  }, [])
  useEffect(() => {
    if (interactionPaused || reducedMotion) return
    const timer = window.setInterval(() => setSlide(current => (current + 1) % campusSlides.length), 5000)
    return () => window.clearInterval(timer)
  }, [interactionPaused, reducedMotion])
  const title = mode === 'register' ? 'Buat akun mahasiswa' : mode === 'forgot' ? 'Lupa kata sandi?' : adminLogin ? 'Masuk sebagai Admin' : 'Masuk ke Portal Mahasiswa'
  const description = mode === 'register' ? 'Lengkapi data berikut untuk membuat akun portal.' : mode === 'forgot' ? 'Masukkan NPM atau email akun untuk memulai pemulihan.' : adminLogin ? 'Please enter your account details' : 'Please enter your account details'
  function submitAuth(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (mode === 'login') {
      setAuthLoading(true)
      setNotice('')
      void onLogin(identity, password, role).catch(error => {
        setNotice(error instanceof Error ? error.message : 'Login gagal. Silakan coba lagi.')
        setAuthLoading(false)
      })
      return
    }
    if (mode === 'register') {
      if (password !== confirmPassword) { setNotice('Konfirmasi kata sandi belum sama.'); return }
      setAuthLoading(true)
      setNotice('')
      void onRegister({ name: fullName.trim(), npm: identity.trim(), email: email.trim(), password, password_confirmation: confirmPassword }).then(() => {
        setAuthLoading(false)
        setPassword('')
        setConfirmPassword('')
        setNotice('Pendaftaran berhasil. Silakan masuk menggunakan NPM dan kata sandi yang baru dibuat.')
      }).catch(error => {
        setNotice(error instanceof Error ? error.message : 'Pendaftaran gagal. Silakan coba lagi.')
        setAuthLoading(false)
      })
      return
    }
    setNotice('Data pemulihan valid. Pengiriman email belum tersambung ke server.')
  }
  return <main className="login-canvas flex h-dvh min-h-0 items-center justify-center overflow-hidden p-3 sm:p-5 lg:p-6">
    <section className="login-shell relative isolate grid h-full max-h-[900px] min-h-0 w-full max-w-[1200px] overflow-hidden rounded-[22px] border border-white/10 bg-[#0b1d35] text-white shadow-[0_30px_80px_-35px_#07162a] sm:rounded-[28px] lg:grid-cols-2" aria-label="Login Persuratan Teknik Lingkungan">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_42%_55%,rgba(94,184,119,.2),transparent_43%)]" />
      <section className="relative z-10 flex min-h-0 w-full items-center justify-center px-5 py-5 sm:px-10 sm:py-8" aria-label="Form masuk">
        <div key={mode} className="mx-auto w-full max-w-[390px] motion-safe:animate-step-enter [--enter-y:10px]">
          <a href="/" className="mb-7 inline-flex items-center text-white sm:mb-10"><span className="inline-flex rounded-2xl border border-white/70 bg-white px-3 py-2 shadow-[0_8px_24px_-8px_#0008] ring-1 ring-black/5"><OrganizationLogo className="w-[190px]" /></span></a>
          <div className="mb-5"><p className="text-xs font-medium text-white/65">{description}</p><h1 className="mt-2 font-display text-[26px] font-extrabold tracking-[-.035em] sm:text-3xl">{title}</h1></div>
          <form className="space-y-3.5" onSubmit={submitAuth}>
            {mode === 'register' ? <div className="grid grid-cols-2 gap-3">
              <label className="col-span-2 grid gap-1.5 text-xs font-medium text-white/80">Nama lengkap<input autoComplete="name" className="min-h-10 w-full rounded-[10px] border border-white/10 bg-white px-3 text-sm font-medium text-ink placeholder:text-[#8a928d] focus:border-[#42b582] focus:outline-none focus:ring-2 focus:ring-[#42b582]/30" required value={fullName} onChange={event => setFullName(event.target.value)} placeholder="Nama sesuai data kampus" /></label>
              <label className="grid gap-1.5 text-xs font-medium text-white/80">NPM<input autoComplete="username" inputMode="numeric" className="min-h-10 w-full rounded-[10px] border border-white/10 bg-white px-3 text-sm font-medium text-ink placeholder:text-[#8a928d] focus:border-[#42b582] focus:outline-none focus:ring-2 focus:ring-[#42b582]/30" required pattern="[0-9]+" value={identity} onChange={event => setIdentity(event.target.value)} placeholder="NPM" /></label>
              <label className="grid gap-1.5 text-xs font-medium text-white/80">Email<input type="email" autoComplete="email" className="min-h-10 w-full rounded-[10px] border border-white/10 bg-white px-3 text-sm font-medium text-ink placeholder:text-[#8a928d] focus:border-[#42b582] focus:outline-none focus:ring-2 focus:ring-[#42b582]/30" required value={email} onChange={event => setEmail(event.target.value)} placeholder="nama@email.com" /></label>
              <PasswordField label="Kata sandi" autoComplete="new-password" value={password} onChange={setPassword} placeholder="Minimal 8 karakter, huruf dan angka" visible={passwordVisible} onToggle={() => setPasswordVisible(value => !value)} minLength={8} />
              <PasswordField label="Ulangi kata sandi" autoComplete="new-password" value={confirmPassword} onChange={setConfirmPassword} placeholder="Ulangi kata sandi" visible={confirmPasswordVisible} onToggle={() => setConfirmPasswordVisible(value => !value)} minLength={8} />
            </div> : <div className="space-y-3.5">
              <label className="grid gap-2 text-xs font-medium text-white/80">{mode === 'forgot' ? 'NPM atau email' : adminLogin ? 'Email atau nama pengguna' : 'NPM'}<input autoComplete={mode === 'forgot' ? 'username' : 'username'} className="min-h-11 w-full rounded-[10px] border border-white/10 bg-white px-4 text-sm font-medium text-ink placeholder:text-[#8a928d] focus:border-[#42b582] focus:outline-none focus:ring-2 focus:ring-[#42b582]/30" required value={identity} onChange={event => setIdentity(event.target.value)} placeholder={mode === 'forgot' ? 'Masukkan NPM atau email' : adminLogin ? 'nama@kampus.ac.id' : 'Masukkan NPM Anda'} /></label>
              {mode === 'login' && <PasswordField label="Password" autoComplete="current-password" value={password} onChange={setPassword} placeholder="Masukkan kata sandi" visible={passwordVisible} onToggle={() => setPasswordVisible(value => !value)} />}
            </div>}
            {mode === 'login' && <div className="flex justify-end"><a href={`/forgot-password${adminLogin ? '?role=admin' : ''}`} onClick={event => { event.preventDefault(); onNavigate('forgot') }} className="min-h-8 text-xs font-medium text-white/75 underline underline-offset-4 hover:text-white">Lupa kata sandi?</a></div>}
            {notice && <p role="status" className="rounded-lg bg-white/10 px-3 py-2 text-xs leading-5 text-white/90">{notice}</p>}
            <button type="submit" disabled={authLoading} aria-busy={authLoading} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[10px] bg-[#a8e6b7] px-4 text-sm font-bold text-[#102a4b] shadow-[0_8px_20px_-12px_#a8e6b780] transition-colors hover:bg-[#c1efca] disabled:cursor-wait disabled:opacity-80">{authLoading && <span aria-hidden="true" className="size-4 rounded-full border-2 border-[#102a4b]/25 border-t-[#102a4b] motion-safe:animate-spin" />}{authLoading ? (mode === 'register' ? 'Mendaftarkan akun...' : 'Sedang masuk...') : mode === 'login' ? 'Sign in' : mode === 'register' ? 'Daftar akun' : 'Kirim permintaan reset'}</button>
          </form>
          {mode === 'login' && !adminLogin && <p className="mt-5 text-center text-xs text-white/65 sm:text-sm">Belum punya akun? <a href="/register" onClick={event => { event.preventDefault(); onNavigate('register') }} className="font-bold text-[#5ac495] underline underline-offset-4 hover:text-[#8bdbb6]">Daftar akun</a></p>}
          {mode === 'register' && <p className="mt-5 text-center text-xs text-white/65 sm:text-sm">Sudah punya akun? <a href="/login" onClick={event => { event.preventDefault(); onNavigate('login') }} className="font-bold text-[#5ac495] underline underline-offset-4 hover:text-[#8bdbb6]">Masuk di sini</a></p>}
          {mode === 'forgot' && <p className="mt-5 text-center text-xs text-white/65 sm:text-sm">Ingat kata sandi? <a href={adminLogin ? '/admin/login' : '/login'} onClick={event => { event.preventDefault(); onNavigate('login') }} className="font-bold text-[#5ac495] underline underline-offset-4 hover:text-[#8bdbb6]">Kembali ke login</a></p>}
        </div>
      </section>
      <aside className="relative z-10 hidden min-h-0 p-4 lg:block xl:p-5" aria-label="Foto kampus UNSIKA">
        <div className="relative h-full min-h-0 overflow-hidden rounded-[22px] bg-[#18352c] xl:rounded-[26px]" onMouseEnter={() => setInteractionPaused(true)} onMouseLeave={() => setInteractionPaused(false)} onFocusCapture={() => setInteractionPaused(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setInteractionPaused(false) }}>
          {campusSlides.map((item, index) => <img key={item.image} src={item.image} alt={item.alt} aria-hidden={index !== slide} className={`absolute inset-0 h-full w-full object-cover brightness-[.88] contrast-[1.08] saturate-[.78] transition-[opacity,filter] duration-1000 ${index === slide ? 'opacity-100' : 'opacity-0'}`} onError={event => { event.currentTarget.style.display = 'none' }} />)}
          <div className="absolute inset-0 bg-linear-to-tr from-[#17385f]/30 via-transparent to-[#d5f0df]/15 mix-blend-multiply" />
          <div className="absolute inset-0 bg-linear-to-t from-[#07162a]/85 via-[#10233d]/25 to-[#10233d]/15" />
          <div className="relative z-10 flex h-full items-end justify-center p-6 xl:p-8">
            <div className="flex items-center gap-1.5 rounded-full border border-white/20 bg-black/20 px-2 py-1.5 backdrop-blur-md">
              {campusSlides.map((item, index) => <button key={item.image} type="button" aria-label={`Tampilkan foto ${index + 1}`} aria-current={slide === index ? 'true' : undefined} onClick={() => setSlide(index)} className={`h-2.5 rounded-full transition-[width,background-color] duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${slide === index ? 'w-6 bg-white' : 'w-2.5 bg-white/55 hover:bg-white/85'}`} />)}
            </div>
          </div>
        </div>
      </aside>
    </section>
  </main>
}

function DashboardSkeleton({ admin }: { admin: boolean }) {
  return <div className="min-h-screen lg:grid lg:grid-cols-[260px_minmax(0,1fr)]" role="status" aria-label="Memuat dashboard" aria-busy="true">
    <aside className="hidden flex-col border-r border-line bg-white p-5 text-ink lg:flex"><div className="flex h-[54px] items-center border-b border-line pb-3"><OrganizationLogo className="w-[220px]" /></div><div className="mt-7 space-y-3">{Array.from({ length: admin ? 4 : 3 }, (_, index) => <div key={index} className={`h-11 rounded-lg ${index === 0 ? 'bg-[#e7edf4]' : 'bg-[#f1f4f6]'} motion-safe:animate-pulse`} />)}</div><div className="mt-auto h-10 rounded-lg bg-[#f1f4f6] motion-safe:animate-pulse" /></aside>
    <div className="min-w-0"><header className="flex min-h-[74px] items-center justify-between border-b border-line bg-white px-4 sm:px-7 lg:px-10"><div className="h-4 w-40 rounded bg-[#e5ebe7] motion-safe:animate-pulse" /><div className="flex items-center gap-3"><div className="hidden h-10 w-28 rounded-xl bg-[#e5ebe7] motion-safe:animate-pulse sm:block" /><div className="size-10 rounded-full bg-[#e5ebe7] motion-safe:animate-pulse" /></div></header><main className="mx-auto max-w-[1536px] px-4 pt-7 sm:px-7 sm:pt-8 lg:px-10"><div className="mb-7"><div className="h-9 w-56 max-w-full rounded-lg bg-[#dfe8e2] motion-safe:animate-pulse" /><div className="mt-3 h-4 w-[min(420px,80%)] rounded bg-[#e5ebe7] motion-safe:animate-pulse" /></div><div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">{Array.from({ length: 4 }, (_, index) => <div key={index} className="min-h-36 rounded-2xl border border-line bg-white p-4 sm:p-5"><div className="size-10 rounded-xl bg-[#e5ebe7] motion-safe:animate-pulse" /><div className="mt-5 h-5 w-3/4 rounded bg-[#e5ebe7] motion-safe:animate-pulse" /><div className="mt-2 h-3 w-1/2 rounded bg-[#edf1ee] motion-safe:animate-pulse" /></div>)}</div><div className="grid gap-5 xl:grid-cols-2"><div className="h-64 rounded-2xl border border-line bg-white p-5"><div className="h-5 w-44 rounded bg-[#e5ebe7] motion-safe:animate-pulse" /><div className="mt-6 h-40 rounded-xl bg-[#f1f4f2] motion-safe:animate-pulse" /></div><div className="h-64 rounded-2xl border border-line bg-white p-5"><div className="h-5 w-40 rounded bg-[#e5ebe7] motion-safe:animate-pulse" /><div className="mt-6 space-y-3">{Array.from({ length: 3 }, (_, index) => <div key={index} className="h-12 rounded-lg bg-[#f1f4f2] motion-safe:animate-pulse" />)}</div></div></div></main></div>
    <span className="sr-only">Dashboard sedang dimuat.</span>
  </div>
}

function App() {
  const pathname = window.location.pathname
  const [authMode, setAuthMode] = useState<AuthMode>(() => pathname === '/register' ? 'register' : pathname === '/forgot-password' ? 'forgot' : 'login')
  const [page, setPage] = useState<Page>(() => pathname === '/admin' ? 'Panel Admin' : 'Dashboard')
  const [appLoading, setAppLoading] = useState(false)
  const [loginRole, setLoginRole] = useState<LoginRole | null>(() => {
    const access = sessionStorage.getItem('digiletter-role')
    if (pathname === '/admin' && access === 'admin') return null
    if (pathname === '/mahasiswa' && access === 'student') return null
    const adminRecovery = pathname === '/forgot-password' && new URLSearchParams(window.location.search).get('role') === 'admin'
    return pathname === '/admin/login' || pathname === '/admin' || adminRecovery ? 'admin' : 'student'
  })
  useEffect(() => {
    function syncAuthRoute() {
      const path = window.location.pathname
      if (path === '/register' || path === '/forgot-password' || path === '/login' || path === '/admin/login' || path === '/') {
        setAuthMode(path === '/register' ? 'register' : path === '/forgot-password' ? 'forgot' : 'login')
        const adminRecovery = path === '/forgot-password' && new URLSearchParams(window.location.search).get('role') === 'admin'
        setLoginRole(path === '/admin/login' || adminRecovery ? 'admin' : 'student')
      } else if (path === '/admin' && sessionStorage.getItem('digiletter-role') === 'admin') {
        setPage('Panel Admin')
        setLoginRole(null)
      } else if (path === '/mahasiswa' && sessionStorage.getItem('digiletter-role') === 'student') {
        setPage('Dashboard')
        setLoginRole(null)
      }
    }
    window.addEventListener('popstate', syncAuthRoute)
    return () => window.removeEventListener('popstate', syncAuthRoute)
  }, [])
  const [letters, setLetters] = useState<Letter[]>([])
  const [templates, setTemplates] = useState<Template[]>([])
  const [dataLoading, setDataLoading] = useState(false)
  const [templateName, setTemplateName] = useState('')
  const [templateDescription, setTemplateDescription] = useState('')
  const [templateType, setTemplateType] = useState('')
  const [templateTypeError, setTemplateTypeError] = useState(false)
  const [templateFile, setTemplateFile] = useState<File | null>(null)
  const [uploadingTemplate, setUploadingTemplate] = useState(false)
  const [deletingTemplateId, setDeletingTemplateId] = useState<number | null>(null)
  const [signingOut, setSigningOut] = useState(false)
  const [editingTemplate, setEditingTemplate] = useState<Template | null>(null)
  const [templateToDelete, setTemplateToDelete] = useState<Template | null>(null)
  const [currentProfile, setCurrentProfile] = useState<UserProfile | null>(null)
  const [profileEditing, setProfileEditing] = useState(false)
  const [profileImageSaving, setProfileImageSaving] = useState<'avatar' | 'cover' | null>(null)
  const [profileImageError, setProfileImageError] = useState('')
  const [studentRecords, setStudentRecords] = useState<StudentRecord[]>([])
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<Status | 'Semua status'>('Semua status')
  const [order, setOrder] = useState('Terbaru')
  const [historyPage, setHistoryPage] = useState(1)
  const [initialType, setInitialType] = useState<number>()
  const [wizardKey, setWizardKey] = useState(0)
  const [mobile, setMobile] = useState(false)
  const [modal, setModal] = useState<'profile' | Letter | null>(null)
  const [read, setRead] = useState(false)
  const [alert, setAlert] = useState('')
  const [downloadingId, setDownloadingId] = useState<string | null>(null)
  const [downloadProgress, setDownloadProgress] = useState('')
  const downloadLock = useRef(false)
  const [reportExporting, setReportExporting] = useState(false)
  const reportExportLock = useRef(false)
  const admin = page === 'Panel Admin' || page === 'Kelola Pengajuan' || page === 'Data Mahasiswa' || page === 'Laporan' || sessionStorage.getItem('digiletter-role') === 'admin'
  useEffect(() => {
    if (loginRole) return
    let active = true
    setDataLoading(true)
    const isAdmin = sessionStorage.getItem('digiletter-role') === 'admin'
    const reportError = (error: unknown) => {
      if (active) setAlert(error instanceof Error ? error.message : 'Data server gagal dimuat.')
    }
    const requests = [
      apiRequest<Array<{ id: string; type: string; status: string; target?: string; purpose?: string; reason?: string; created_at: string; reviewed_at?: string; student?: { name?: string; npm?: string; study_program?: string }; template?: { name?: string; url?: string } | null }>>(isAdmin ? '/admin/applications?per_page=100' : '/applications?per_page=100')
        .then(applications => { if (active) setLetters(applications.map(letterFromApi)) })
        .catch(reportError),
      apiRequest<Template[]>('/templates')
        .then(availableTemplates => { if (active) setTemplates(availableTemplates) })
        .catch(reportError),
      apiRequest<UserProfile>('/auth/me')
        .then(user => { if (active) setCurrentProfile(user) })
        .catch(reportError),
    ]
    if (isAdmin) requests.push(
      apiRequest<Array<{ name: string; npm: string; study_program: string; applications_count?: number }>>('/admin/students?per_page=100')
        .then(studentsFromServer => { if (active) setStudentRecords(studentsFromServer.map(student => ({ name: student.name, npm: student.npm, prodi: student.study_program, applications_count: student.applications_count }))) })
        .catch(reportError),
    )
    Promise.all(requests).finally(() => { if (active) setDataLoading(false) })
    return () => { active = false }
  }, [loginRole])
  useEffect(() => {
    const expireSession = () => {
      const role = sessionStorage.getItem('digiletter-role') as LoginRole | null
      if (!role) return
      sessionStorage.removeItem('digiletter-role')
      sessionStorage.removeItem('digiletter-token')
      window.history.pushState({}, '', role === 'admin' ? '/admin/login' : '/login')
      setAuthMode('login')
      setLoginRole(role)
      setAlert('')
    }
    window.addEventListener('digiletter:session-expired', expireSession)
    return () => window.removeEventListener('digiletter:session-expired', expireSession)
  }, [])
  useEffect(() => {
    if (loginRole || sessionStorage.getItem('digiletter-role') !== 'admin') return
    let active = true
    const refreshQueue = () => {
      apiRequest<Array<Parameters<typeof letterFromApi>[0]>>('/admin/applications?per_page=100')
        .then(items => { if (active) setLetters(items.map(letterFromApi)) })
        .catch(() => undefined)
    }
    const timer = window.setInterval(refreshQueue, 15000)
    window.addEventListener('focus', refreshQueue)
    return () => { active = false; window.clearInterval(timer); window.removeEventListener('focus', refreshQueue) }
  }, [loginRole])
  const profileFields = admin
    ? [['Nama', currentProfile?.name ?? 'Memuat…'], ['Email', currentProfile?.email ?? 'Belum tersedia'], ['Role', 'Administrator'], ['Unit', 'Administrasi Persuratan'], ['Status Akun', 'Aktif']]
    : [['Nama Lengkap', currentProfile?.name ?? 'Memuat…'], ['NPM', currentProfile?.npm ?? 'Belum tersedia'], ['Email', currentProfile?.email ?? 'Belum tersedia'], ['Prodi', currentProfile?.study_program ?? 'Teknik Lingkungan'], ['Role', 'Mahasiswa'], ['Status', 'Aktif']]
  function navigateAuth(nextMode: AuthMode) {
    const role = loginRole ?? 'student'
    const target = nextMode === 'register' ? '/register' : nextMode === 'forgot' ? `/forgot-password${role === 'admin' ? '?role=admin' : ''}` : role === 'admin' ? '/admin/login' : '/login'
    window.history.pushState({}, '', target)
    setAuthMode(nextMode)
    setLoginRole(role)
  }
  async function signIn(identity: string, password: string, role: LoginRole) {
    const user = await apiRequest<{ role: LoginRole; token: string }>('/auth/login', { method: 'POST', body: { identity, password, role } })
    const authenticatedRole = user.role
    sessionStorage.setItem('digiletter-token', user.token)
    sessionStorage.setItem('digiletter-role', authenticatedRole)
    window.history.pushState({}, '', authenticatedRole === 'admin' ? '/admin' : '/mahasiswa')
    setPage(authenticatedRole === 'admin' ? 'Panel Admin' : 'Dashboard')
    setLoginRole(null)
    setAppLoading(false)
  }
  async function saveProfile(body: FormData) {
    body.append('_method', 'PATCH')
    const updated = await apiRequest<UserProfile>('/auth/me', { method: 'POST', body })
    setCurrentProfile(updated)
    setProfileEditing(false)
    setAlert('Profil berhasil diperbarui.')
  }
  async function uploadProfileImage(kind: 'avatar' | 'cover', file?: File) {
    if (!file || !currentProfile || profileImageSaving) return
    const maxSize = kind === 'avatar' ? 5 : 8
    if (file.size > maxSize * 1024 * 1024) {
      setProfileImageError(`Ukuran gambar maksimal ${maxSize} MB.`)
      return
    }
    const body = new FormData()
    body.append('_method', 'PATCH')
    body.append('name', currentProfile.name)
    body.append('phone', currentProfile.phone ?? '')
    body.append(kind, file)
    setProfileImageSaving(kind)
    setProfileImageError('')
    try {
      const updated = await apiRequest<UserProfile>('/auth/me', { method: 'POST', body })
      setCurrentProfile(updated)
    } catch (error) {
      setProfileImageError(error instanceof Error ? error.message : 'Foto profil gagal diperbarui.')
    } finally {
      setProfileImageSaving(null)
    }
  }
  async function removeProfileImage(kind: 'avatar' | 'cover') {
    if (!currentProfile || profileImageSaving) return
    const body = new FormData()
    body.append('_method', 'PATCH')
    body.append('name', currentProfile.name)
    body.append('phone', currentProfile.phone ?? '')
    body.append(kind === 'avatar' ? 'remove_avatar' : 'remove_cover', '1')
    setProfileImageSaving(kind)
    setProfileImageError('')
    try {
      const updated = await apiRequest<UserProfile>('/auth/me', { method: 'POST', body })
      setCurrentProfile(updated)
      setAlert(kind === 'avatar' ? 'Foto profil dihapus.' : 'Foto latar dihapus.')
    } catch (error) {
      setProfileImageError(error instanceof Error ? error.message : 'Foto gagal dihapus.')
    } finally {
      setProfileImageSaving(null)
    }
  }
  async function signUp(details: { name: string; npm: string; email: string; password: string; password_confirmation: string }) {
    await apiRequest('/auth/register', { method: 'POST', body: details })
    window.history.pushState({}, '', '/login')
    setAuthMode('login')
    setLoginRole('student')
  }
  async function signOut() {
    if (signingOut) return
    setSigningOut(true)
    try {
      await apiRequest('/auth/logout', { method: 'POST' })
    } catch {
      setAlert('Sesi server gagal diakhiri. Silakan muat ulang halaman.')
    }
    sessionStorage.removeItem('digiletter-role')
    sessionStorage.removeItem('digiletter-token')
    window.history.pushState({}, '', admin ? '/admin/login' : '/login')
    setLoginRole(admin ? 'admin' : 'student')
    setMobile(false)
    setSigningOut(false)
  }
  const notifications = letters.filter(letter => admin ? letter.status === 'Diproses' : Boolean(letter.updated)).sort((a, b) => admin ? +b.date - +a.date : +(b.updated ?? b.date) - +(a.updated ?? a.date)).slice(0, 5)
  const adminHeading = useRef<HTMLHeadingElement>(null)
  const pageHeading = useRef<HTMLHeadingElement>(null)
  const previousPage = useRef(page)
  const pending = letters.filter(letter => letter.status === 'Diproses').length
  async function handleDownload(letter: Letter) {
    if (downloadLock.current) return
    downloadLock.current = true
    setDownloadingId(letter.id)
    setDownloadProgress('Sedang membuat surat…')
    try {
      const token = sessionStorage.getItem('digiletter-token')
      const response = await fetch(applicationDocumentUrl(letter.id), { credentials: token ? 'omit' : 'include', headers: { Accept: 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) } })
      if (!response.ok) {
        const payload = await response.json().catch(() => ({})) as { message?: string }
        if (response.status === 401) window.dispatchEvent(new Event('digiletter:session-expired'))
        throw new Error(payload.message ?? 'Surat belum dapat dibuat.')
      }
      setDownloadProgress('Dokumen siap, mengunduh…')
      const total = Number(response.headers.get('content-length'))
      let blob: Blob
      if (response.body && total > 0) {
        const reader = response.body.getReader()
        const chunks: Uint8Array[] = []
        let loaded = 0
        while (true) {
          const { done, value } = await reader.read()
          if (done) break
          chunks.push(value)
          loaded += value.byteLength
          setDownloadProgress(`Mengunduh ${Math.min(100, Math.round(loaded / total * 100))}%`)
        }
        blob = new Blob(chunks)
      } else {
        blob = await response.blob()
      }
      const blobUrl = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = blobUrl
      const contentType = response.headers.get('content-type') ?? ''
      const extension = contentType.includes('wordprocessingml') ? 'docx' : contentType.includes('text/html') ? 'html' : 'pdf'
      link.download = `${letter.id}.${extension}`
      link.click()
      window.setTimeout(() => URL.revokeObjectURL(blobUrl), 1000)
    } catch (error) {
      setAlert(error instanceof Error ? error.message : 'Surat belum dapat diunduh.')
    } finally {
      downloadLock.current = false
      setDownloadingId(null)
      setDownloadProgress('')
    }
  }
  async function handleReportDownload() {
    if (reportExportLock.current) return
    reportExportLock.current = true
    setReportExporting(true)
    try {
      await downloadReport(letters)
    } catch {
      setAlert('Laporan Excel gagal dibuat. Silakan coba lagi.')
    } finally {
      reportExportLock.current = false
      setReportExporting(false)
    }
  }
  useEffect(() => {
    if (previousPage.current === page) return
    previousPage.current = page
    pageHeading.current?.focus({ preventScroll: true })
  }, [page])
  useEffect(() => { setHistoryPage(1) }, [query, filter, order, page])
  const go = (next: Page) => { setPage(next); setMobile(false); setAlert(''); window.scrollTo(0, 0) }
  const create = (index?: number) => {
    if (index !== undefined && !admin) {
      const latest = [...letters].filter(letter => letter.type === index).sort((a, b) => +b.date - +a.date)[0]
      if (latest?.status === 'Diproses') {
        setAlert('Pengajuan untuk jenis surat ini masih diproses.')
        return
      }
      if (latest?.status === 'Ditolak' && (!latest.resubmissionAllowed || latest.resubmissionUsedAt)) {
        setAlert('Pengajuan ulang jenis surat ini belum diizinkan admin.')
        return
      }
    }
    setInitialType(index); setWizardKey(key => key + 1); go('Buat Surat')
  }
  const history = (status: typeof filter = 'Semua status') => { setFilter(status); setQuery(''); setOrder('Terbaru'); go('Riwayat Surat') }
  const openAdmin = () => { setFilter('Diproses'); setQuery(''); setOrder('Terlama'); go('Kelola Pengajuan') }
  const stats: { title: string; icon: IconName; color: string; caption: string; status: typeof filter }[] = [
    { title: 'Total Pengajuan', icon: 'file', color: 'bg-[#edf0e7] text-[#4e5f41]', caption: 'Semua surat diajukan', status: 'Semua status' },
    { title: 'Diproses', icon: 'clock', color: 'bg-[#fff4e0] text-[#87500e]', caption: 'Menunggu verifikasi', status: 'Diproses' },
    { title: 'Disetujui', icon: 'check', color: 'bg-[#e3f6ee] text-[#146747]', caption: 'Surat siap diunduh', status: 'Disetujui' },
    { title: 'Ditolak', icon: 'reject', color: 'bg-danger-soft text-danger-ink', caption: 'Perlu ditinjau kembali', status: 'Ditolak' },
  ]
  const weeklySubmissions = Array.from({ length: 7 }, (_, index) => {
    const date = new Date()
    date.setDate(date.getDate() - (6 - index))
    return { date, label: new Intl.DateTimeFormat('id-ID', { weekday: 'short' }).format(date), count: letters.filter(letter => letter.date.toDateString() === date.toDateString()).length }
  })
  const weeklyMax = Math.max(1, ...weeklySubmissions.map(item => item.count))
  const reviewQueue = letters.filter(letter => letter.status === 'Diproses').sort((a, b) => +a.date - +b.date).slice(0, 5)
  const blockedTypes = admin ? [] : services.map((_, index) => {
    const latest = [...letters].filter(letter => letter.type === index).sort((a, b) => +b.date - +a.date)[0]
    return latest?.status === 'Diproses' || (latest?.status === 'Ditolak' && (!latest.resubmissionAllowed || latest.resubmissionUsedAt)) ? index : -1
  }).filter(index => index >= 0)
  const nav: { name: Page; icon: IconName }[] = [{ name: 'Dashboard', icon: 'grid' }, { name: 'Buat Surat', icon: 'file' }, { name: 'Riwayat Surat', icon: 'history' }]
  const adminNav: { name: Page; label: string; icon: IconName }[] = [{ name: 'Panel Admin', label: 'Ringkasan', icon: 'grid' }, { name: 'Kelola Pengajuan', label: 'Kelola Pengajuan', icon: 'file' }, { name: 'Data Mahasiswa', label: 'Data Mahasiswa', icon: 'grad' }, { name: 'Template Surat', label: 'Template Surat', icon: 'file' }, { name: 'Laporan', label: 'Laporan', icon: 'chart' }]
  const results = letters.filter(letter => (filter === 'Semua status' || letter.status === filter) && `${services[letter.type].name} ${letter.id} ${letter.name} ${letter.npm}`.toLowerCase().includes(query.trim().toLowerCase())).sort((a, b) => order === 'Terbaru' ? +b.date - +a.date : +a.date - +b.date)
  const pageSize = 4
  const totalPages = Math.max(1, Math.ceil(results.length / pageSize))
  const visiblePage = Math.min(historyPage, totalPages)
  const visibleResults = results.slice((visiblePage - 1) * pageSize, visiblePage * pageSize)
  const students = studentRecords.filter(student => `${student.name} ${student.npm} ${student.prodi}`.toLowerCase().includes(query.trim().toLowerCase()))
  async function submit(draft: Draft) {
    try {
      const saved = await apiRequest<Parameters<typeof letterFromApi>[0]>('/applications', { method: 'POST', body: { type: serviceApiTypes[draft.type], target: draft.target, purpose: draft.purpose, template_id: draft.template_id, input_data: draft.input_data ?? {} } })
      const entry = letterFromApi(saved)
      setLetters(current => [entry, ...current]); history(); setAlert(`Pengajuan ${entry.id} tersimpan di server dan menunggu peninjauan admin.`)
    } catch (error) {
      setAlert(error instanceof Error ? error.message : 'Pengajuan gagal disimpan.')
    }
  }
  async function decide(letter: Letter, status: 'Disetujui' | 'Ditolak', reason?: string, allowResubmission = false) {
    try {
      const saved = await apiRequest<Parameters<typeof letterFromApi>[0]>(`/admin/applications/${encodeURIComponent(letter.id)}/decision`, { method: 'PATCH', body: { status: status === 'Disetujui' ? 'approved' : 'rejected', reason, allow_resubmission: status === 'Ditolak' && allowResubmission } })
      setLetters(current => current.map(entry => entry.id === letter.id ? letterFromApi(saved) : entry))
      setModal(null); setRead(false); setAlert(`Pengajuan ${letter.id} telah ${status.toLowerCase()} dan tersimpan di server.`)
      requestAnimationFrame(() => adminHeading.current?.focus())
    } catch (error) {
      setAlert(error instanceof Error ? error.message : 'Keputusan gagal disimpan.')
    }
  }
  async function uploadTemplate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (uploadingTemplate) return
    const formElement = event.currentTarget
    if (!templateType) { setTemplateTypeError(true); return }
    if (!templateFile) return
    setUploadingTemplate(true)
    const form = new FormData()
    form.append('name', templateName.trim())
    form.append('description', templateDescription.trim())
    if (templateType) form.append('type', templateType)
    form.append('file', templateFile)
    try {
      const created = await apiRequest<Template>('/admin/templates', { method: 'POST', body: form })
      setTemplates(current => [created, ...current])
      setTemplateName(''); setTemplateDescription(''); setTemplateType(''); setTemplateTypeError(false); setTemplateFile(null)
      formElement.reset()
      setAlert('Template surat berhasil diunggah dan tersedia bagi mahasiswa.')
    } catch (error) {
      setAlert(error instanceof Error ? error.message : 'Template gagal diunggah.')
    } finally {
      setUploadingTemplate(false)
    }
  }

  async function saveTemplate(body: FormData) {
    if (!editingTemplate) return
    try {
      const updated = await apiRequest<Template>(`/admin/templates/${editingTemplate.id}`, { method: 'POST', body })
      setTemplates(current => current.map(item => item.id === updated.id ? updated : item))
      setEditingTemplate(null)
      setAlert('Template surat berhasil diperbarui.')
    } catch (error) {
      setAlert(error instanceof Error ? error.message : 'Template gagal diperbarui.')
      throw error
    }
  }

  function deleteTemplate(template: Template) {
    setTemplateToDelete(template)
  }
  async function performDeleteTemplate(template: Template) {
    if (deletingTemplateId !== null) return
    setDeletingTemplateId(template.id)
    try {
      await apiRequest(`/admin/templates/${template.id}`, { method: 'DELETE' })
      setTemplates(current => current.filter(item => item.id !== template.id))
      setTemplateToDelete(null)
      setAlert('Template surat berhasil dihapus.')
    } catch (error) {
      setAlert(error instanceof Error ? error.message : 'Template gagal dihapus.')
      setTemplateToDelete(null)
    } finally {
      setDeletingTemplateId(null)
    }
  }
  const popularTemplates = templates
    .filter(template => template.active && template.type && serviceApiTypes.includes(template.type as typeof serviceApiTypes[number]))
    .sort((a, b) => (b.printed_count ?? 0) - (a.printed_count ?? 0))
    .slice(0, 3)
  if (loginRole) return <LoginScreen role={loginRole} mode={authMode} onLogin={signIn} onRegister={signUp} onNavigate={navigateAuth} />
  if (appLoading) return <DashboardSkeleton admin={admin} />
  return <div className="min-h-screen lg:grid lg:grid-cols-[260px_minmax(0,1fr)]">
    <a href="#main-content" className="sr-only z-[100] rounded-lg bg-white px-4 py-3 font-semibold text-brand focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus-visible:outline-2">Lewati ke konten utama</a>
    {mobile && <button type="button" aria-label="Tutup navigasi" onClick={() => setMobile(false)} className="fixed inset-0 z-40 bg-night/55 backdrop-blur-[2px] lg:hidden" />}
    <aside id="navigation" className={`${mobile ? 'fixed inset-y-0 left-0 z-50 flex w-[min(86vw,280px)] shadow-2xl' : 'hidden'} flex-col border-r border-line bg-white text-ink lg:sticky lg:top-0 lg:z-auto lg:flex lg:h-dvh lg:w-auto lg:shadow-none`}>
      <div className="flex h-[74px] shrink-0 items-center gap-3 border-b border-line px-5 lg:px-5">
        <OrganizationLogo className="w-[160px] md:w-[180px] lg:w-[220px]" />
        <button onClick={() => setMobile(false)} className={`${iconButton} ml-auto text-muted hover:bg-surface hover:text-brand lg:hidden`} aria-label="Tutup navigasi"><Icon name="close" /></button>
      </div>
      <nav aria-label="Menu utama" className="px-4 pt-6 pb-4 motion-safe:[&_button]:transition-colors">
        <p className="mb-3 px-3 text-xs font-semibold tracking-[.13em] text-muted uppercase">Menu utama</p>
        {admin ? adminNav.map(({ name, label, icon }) => <button key={name} aria-current={page === name ? 'page' : undefined} onClick={() => name === 'Kelola Pengajuan' ? openAdmin() : go(name)} className={`mb-1 flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-left text-sm font-medium transition-colors ${page === name ? 'bg-nav-active text-white' : 'text-muted hover:bg-surface hover:text-brand-deep'}`}><Icon name={icon} size={19} className={page === name ? 'text-nav-accent' : ''} />{label}</button>) : <>
          {nav.slice(0, 4).map(({ name, icon }) => <button key={name} aria-current={page === name ? 'page' : undefined} onClick={() => name === 'Buat Surat' ? page === name ? setMobile(false) : create() : name === 'Riwayat Surat' ? history() : go(name)} className={`mb-1 flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-left text-sm font-medium ${page === name ? 'bg-nav-active text-white' : 'text-muted hover:bg-surface hover:text-brand-deep'}`}><Icon name={icon} size={19} className={page === name ? 'text-nav-accent' : ''} />{name}</button>)}
        </>}
      </nav>
      <div className="mt-auto px-4 pb-5"><div className="border-t border-line pt-4"><button disabled={signingOut} onClick={signOut} aria-busy={signingOut} className="flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-left text-sm font-semibold text-danger-ink transition-colors hover:bg-danger-soft hover:text-danger-hover disabled:cursor-wait disabled:opacity-60">{signingOut && <span className="size-4 animate-spin rounded-full border-2 border-danger/25 border-t-danger" />}{signingOut ? 'Keluar…' : 'Keluar'}<Icon name="exit" size={18} className="ml-auto" /></button></div></div>
    </aside>
    <div className="min-w-0">
      <header className="sticky top-0 z-30 flex min-h-[74px] items-center justify-between gap-2 border-b border-line/80 bg-white/95 px-4 shadow-[0_3px_12px_-12px_#122d2680] backdrop-blur-md sm:px-7 lg:px-10">
        <div className="flex min-w-0 items-center gap-2 text-sm"><button className={`${iconButton} lg:hidden`} aria-label={mobile ? 'Tutup navigasi' : 'Buka navigasi'} aria-controls="navigation" aria-expanded={mobile} onClick={() => setMobile(!mobile)}><Icon name="menu" /></button><span className="hidden text-muted sm:inline">{admin ? 'Ruang Admin' : 'Portal Mahasiswa'}</span><Icon name="chevron" size={14} className="hidden text-muted sm:block" /><span className="font-semibold">{admin ? page === 'Panel Admin' ? 'Ringkasan' : page : page}</span></div>
        {admin ? <div className="flex shrink-0 items-center gap-2 sm:gap-3"><LiveClock /><NotificationDropdown key={`${page}-admin-notifications`} notifications={notifications} read={read} onRead={() => setRead(true)} onDetail={setModal} onHistory={openAdmin} admin /><span aria-hidden="true" className="mx-0.5 hidden h-8 w-px bg-line sm:block" /><button className="flex min-h-11 items-center gap-2.5 rounded-xl px-1.5 text-left transition-colors hover:bg-surface sm:gap-3 sm:px-2" aria-label="Lihat profil admin" onClick={() => { setProfileEditing(false); setModal('profile') }}><span className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-full border border-[#d5e6da] bg-linear-to-br from-[#e8f3eb] to-[#dcece1] text-sm font-extrabold text-brand-deep shadow-[0_1px_2px_#122d2608]">{currentProfile?.avatar_url ? <img src={currentProfile.avatar_url} alt="" className="h-full w-full object-cover" /> : 'AD'}</span><span className="hidden sm:block"><span className="block max-w-48 text-sm font-bold leading-5 text-ink">{currentProfile?.name ?? 'Admin Persuratan Teknik Lingkungan'}</span><span className="mt-0.5 block text-xs font-medium text-muted">Administrator</span></span><Icon name="down" size={15} className="hidden text-muted sm:block" /></button></div> : <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <LiveClock />
          <NotificationDropdown key={page} notifications={notifications} read={read} onRead={() => setRead(true)} onDetail={setModal} onHistory={() => history()} />
          <span aria-hidden="true" className="mx-0.5 hidden h-8 w-px bg-line sm:block" />
          <button className="flex min-h-11 items-center gap-2.5 rounded-xl px-1.5 text-left transition-colors hover:bg-surface sm:gap-3 sm:px-2" aria-label="Lihat profil mahasiswa" onClick={() => { setProfileEditing(false); setModal('profile') }}><span className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-full border border-[#d5e6da] bg-linear-to-br from-[#e8f3eb] to-[#dcece1] text-sm font-extrabold text-brand-deep shadow-[0_1px_2px_#122d2608]">{currentProfile?.avatar_url ? <img src={currentProfile.avatar_url} alt="" className="h-full w-full object-cover" /> : (currentProfile?.name ?? 'M').split(' ').map(part => part[0]).slice(0, 2).join('').toUpperCase()}</span><span className="hidden sm:block"><span className="block text-sm font-bold leading-5 text-ink">{currentProfile?.name ?? 'Memuat profil…'}</span><span className="mt-0.5 block text-xs font-medium text-muted">Mahasiswa</span></span><Icon name="down" size={15} className="hidden text-muted sm:block" /></button>
        </div>}
      </header>
    <main id="main-content" key={page} aria-busy={dataLoading} className="relative mx-auto max-w-[1440px] px-4 pt-6 pb-10 motion-safe:animate-page-enter sm:px-6 sm:pt-7 lg:px-8 lg:pt-8 xl:px-10">
        <div className={`mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5 ${admin ? 'mb-7' : ''}`}>
          <div className="max-w-3xl"><h1 ref={pageHeading} tabIndex={-1} className={`font-display font-bold tracking-[-.035em] text-dashboard-black ${admin ? 'text-[28px] leading-tight sm:text-[32px]' : 'text-[26px] sm:text-[30px]'}`}>{page === 'Dashboard' ? 'Dashboard Persuratan' : page === 'Buat Surat' ? 'Buat Pengajuan Surat' : page === 'Panel Admin' ? 'Ringkasan Admin' : page}</h1><p className="mt-1.5 leading-6 text-muted">{{ Dashboard: 'Status dan aktivitas pengajuan surat Anda.', 'Buat Surat': 'Pilih jenis surat dan lengkapi data pengajuan.', 'Riwayat Surat': 'Periksa status pengajuan dan unduh surat yang disetujui.', 'Pusat Bantuan': 'Jawaban untuk proses pengajuan surat.', 'Panel Admin': 'Ringkasan pengajuan dan antrean verifikasi.', 'Kelola Pengajuan': 'Periksa data pemohon dan tetapkan hasil verifikasi.', 'Data Mahasiswa': 'Mahasiswa yang tercatat melalui pengajuan surat.', Laporan: 'Ringkasan pengajuan berdasarkan jenis dan hasil verifikasi.' }[page]}</p></div>
          {(page === 'Dashboard' || admin) && <span className="flex min-h-10 items-center gap-2 rounded-lg border border-line bg-white px-3 text-sm font-medium text-muted"><Icon name="calendar" size={17} />{dateText(new Date(), true)}</span>}
          {page === 'Riwayat Surat' && <button className={`${primary} rounded-lg`} onClick={() => create()}><Icon name="plus" size={18} />Buat Surat</button>}
        </div>
        {dataLoading && <div role="status" aria-label="Memuat data" className="absolute inset-x-0 top-[106px] bottom-0 z-20 mx-4 space-y-5 bg-[#f7f9f7] pb-8 sm:top-[112px] sm:mx-6 lg:mx-8 xl:mx-10"><span className="sr-only">Memuat data…</span><div aria-hidden="true" className="h-36 rounded-2xl bg-[#dfe8e2] motion-safe:animate-pulse sm:h-40" /><div className={`grid gap-3 ${admin ? 'grid-cols-2 md:grid-cols-3' : 'grid-cols-2 xl:grid-cols-4'}`}>{Array.from({ length: admin ? 6 : 4 }, (_, index) => <div key={index} className="min-h-28 rounded-2xl border border-line bg-white p-4"><div className="size-10 rounded-xl bg-[#e5ebe7] motion-safe:animate-pulse" /><div className="mt-4 h-4 w-2/3 rounded bg-[#e5ebe7] motion-safe:animate-pulse" /><div className="mt-2 h-6 w-1/3 rounded bg-[#dfe8e2] motion-safe:animate-pulse" /></div>)}</div><div className="grid gap-5 xl:grid-cols-2">{Array.from({ length: 2 }, (_, index) => <div key={index} className="min-h-56 rounded-2xl border border-line bg-white p-5"><div className="h-5 w-2/5 rounded bg-[#e5ebe7] motion-safe:animate-pulse" /><div className="mt-5 space-y-3">{Array.from({ length: 4 }, (_, row) => <div key={row} className="h-10 rounded-lg bg-[#edf1ee] motion-safe:animate-pulse" />)}</div></div>)}</div></div>}
        {alert && <div role="status" className="mb-4 flex items-center gap-2 rounded-lg border border-line bg-white px-4 text-sm text-ink"><Icon name="info" className="text-brand" />{alert}<button className={`${iconButton} ml-auto`} aria-label="Tutup pemberitahuan" onClick={() => setAlert('')}><Icon name="close" size={17} /></button></div>}
        {page === 'Dashboard' && <>
          <div className="mb-6">
            <section aria-labelledby="welcome" className="relative isolate overflow-hidden rounded-2xl bg-brand px-5 py-6 text-white sm:px-7 sm:py-7">
              <div aria-hidden="true" className="pointer-events-none absolute -right-12 -bottom-20 size-64 rounded-full bg-white/10 blur-3xl sm:-right-8 sm:-bottom-24 sm:size-80" />
              <img aria-hidden="true" src="/Logo%20Teknik%20Lingkungan%20UNSIKA.png" alt="" className="pointer-events-none absolute top-1/2 right-5 z-0 hidden w-48 -translate-y-1/2 brightness-0 opacity-[.22] invert drop-shadow-[0_8px_22px_#092f2440] sm:block sm:right-7 sm:w-56 lg:right-9 lg:w-72" />
              <div className="relative z-10 flex h-full items-center justify-between gap-5">
              <div className="max-w-2xl lg:pr-28">
                <p className="text-sm font-semibold text-white/75">Portal Persuratan Teknik Lingkungan</p>
                <h2 id="welcome" className="mt-3 font-display text-[26px] leading-tight font-extrabold tracking-[-.035em] sm:text-[34px]">Selamat datang, {currentProfile?.name?.split(' ')[0] ?? 'mahasiswa'}.</h2>
                <p className="mt-2 max-w-[540px] text-[15px] leading-6 text-white/80">Ajukan surat akademik dan pantau prosesnya dari akun Anda.</p>
                <button onClick={() => create()} className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-white px-4 text-sm font-bold text-brand-deep transition-colors hover:bg-brand-soft"><Icon name="plus" size={18} />Ajukan surat</button>
              </div>
              </div>
            </section>
          </div>
          <section aria-labelledby="summary" className="mb-6">
            <h2 id="summary" className="mb-3 font-display text-lg font-bold tracking-[-.02em] text-dashboard-black">Status pengajuan</h2>
            <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
              {stats.map(stat => <button key={stat.title} onClick={() => history(stat.status)} className={`${panel} group relative isolate flex min-h-28 min-w-0 overflow-hidden rounded-xl p-3.5 text-left transition-colors hover:border-brand-edge hover:bg-[#fbfdfb] sm:p-4`}><Icon aria-hidden="true" name={stat.icon} size={54} className={`pointer-events-none absolute top-[44%] right-2 z-0 -translate-y-1/2 opacity-[.10] ${stat.status === 'Diproses' ? 'text-dashboard-orange' : stat.status === 'Ditolak' ? 'text-danger' : 'text-dashboard-teal'}`} /><span className="relative z-10 min-w-0 flex-1"><span className="block max-w-[78%] text-xs leading-5 font-semibold text-muted sm:text-sm">{stat.title}</span><span className="mt-2 block font-display text-2xl font-extrabold tabular-nums text-dashboard-black">{letters.filter(letter => stat.status === 'Semua status' || letter.status === stat.status).length}</span></span><Icon name="chevron" size={15} className="absolute right-3 bottom-3 z-10 text-muted transition-transform group-hover:translate-x-0.5" /></button>)}
            </div>
          </section>
          <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1.75fr)_minmax(310px,.9fr)]">
            <section aria-labelledby="recent" className={`${panel} overflow-hidden rounded-2xl`}><div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 px-5 py-4 sm:px-6"><div><h2 id="recent" className="font-display text-xl font-extrabold tracking-[-.025em] text-dashboard-black">Pengajuan Terbaru</h2><p className="mt-1 text-sm text-muted">Pantau status surat terakhir Anda.</p></div><button onClick={() => history()} className="inline-flex min-h-10 items-center gap-1.5 rounded-lg px-2 text-sm font-bold text-dashboard-teal transition-colors hover:bg-dashboard-teal-soft">Lihat riwayat <Icon name="arrow" size={16} /></button></div><LetterList letters={letters.slice(0, 4)} onDetail={setModal} onDownload={handleDownload} downloadingId={downloadingId} /></section>
            <section aria-labelledby="quick" className={`${panel} rounded-2xl p-5 sm:p-6`}><h2 id="quick" className="font-display text-xl font-extrabold tracking-[-.025em] text-dashboard-black">Pilihan Surat</h2><p className="mt-1 text-sm text-muted">3 surat yang paling sering diunduh untuk dicetak.</p>
              <div className="mt-4 space-y-2.5">{popularTemplates.length ? popularTemplates.map(template => { const index = serviceApiTypes.indexOf(template.type as typeof serviceApiTypes[number]); return <button key={template.id} onClick={() => create(index)} className="group flex min-h-[78px] w-full items-center gap-3 rounded-xl border border-[#d5e1d9] bg-[#fbfdfb] px-3.5 py-3 text-left shadow-[0_1px_3px_#17365c08] transition-all hover:border-brand hover:bg-white hover:shadow-[0_8px_18px_-14px_#17365c40] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"><span className="min-w-0 flex-1"><span className="block text-sm leading-5 font-extrabold text-ink">{template.name}</span><span className="mt-1 block text-[13px] leading-5 text-muted">{template.description}</span></span><span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-soft text-brand transition-colors group-hover:bg-brand group-hover:text-white"><Icon name="chevron" size={16} /></span></button>}) : <p className="rounded-xl border border-dashed border-line px-3.5 py-5 text-sm leading-6 text-muted">Belum ada template surat aktif.</p>}</div>
            </section>
          </div>
        </>}
        {admin && page === 'Panel Admin' && <>
           <section className="mb-6 grid gap-4 rounded-2xl border border-line bg-white p-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:p-6" aria-label="Antrean tinjauan"><div className="min-w-0"><p className="text-sm font-semibold text-muted">Antrean tinjauan</p><p className="mt-1 font-display text-xl font-bold tracking-[-.02em] text-dashboard-black sm:text-2xl">{pending} pengajuan menunggu keputusan</p><p className="mt-1 text-sm leading-6 text-muted">Buka pengajuan untuk memeriksa data dan memberi keputusan.</p></div><button className={`${primary} w-full rounded-xl sm:w-auto`} onClick={openAdmin}>Buka antrean<Icon name="arrow" size={17} /></button></section>
          <div className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4" aria-label="Ringkasan persuratan">{stats.map(stat => <div key={stat.status} className={`${panel} relative isolate min-h-[148px] overflow-hidden p-4 sm:min-h-[152px] sm:p-5`}><Icon aria-hidden="true" name={stat.icon} size={60} className={`pointer-events-none absolute top-1/2 right-3 z-0 -translate-y-1/2 opacity-[.10] ${stat.status === 'Diproses' ? 'text-dashboard-orange' : stat.status === 'Ditolak' ? 'text-danger' : 'text-dashboard-teal'}`} /><div className="relative z-10 flex min-h-[112px] flex-col items-start"><span className="max-w-[72%] text-xs leading-5 font-semibold text-muted sm:text-sm">{stat.title}</span><span className="mt-2 font-display text-3xl leading-none font-extrabold tabular-nums text-dashboard-black">{letters.filter(letter => stat.status === 'Semua status' || letter.status === stat.status).length}</span><p className="mt-auto pt-2 text-[11px] leading-4 text-muted sm:text-xs">{stat.caption}</p></div></div>)}<button type="button" onClick={() => go('Data Mahasiswa')} className={`${panel} group relative isolate min-h-[148px] overflow-hidden p-4 text-left transition-all hover:border-dashboard-teal hover:shadow-[0_10px_24px_-18px_#006e7f50] sm:min-h-[152px] sm:p-5`}><Icon aria-hidden="true" name="grad" size={64} className="pointer-events-none absolute top-1/2 right-3 z-0 -translate-y-1/2 text-brand opacity-[.10] transition-opacity group-hover:opacity-[.16]" /><span className="relative z-10 block max-w-[72%] text-xs leading-5 font-semibold text-muted sm:text-sm">Mahasiswa tercatat</span><span className="relative z-10 mt-2 block font-display text-3xl leading-none font-extrabold tabular-nums text-dashboard-black">{studentRecords.length}</span><p className="relative z-10 mt-auto pt-2 text-[11px] leading-4 text-muted sm:text-xs">Lihat data mahasiswa</p></button><button type="button" onClick={() => go('Template Surat')} className={`${panel} group relative isolate min-h-[148px] overflow-hidden p-4 text-left transition-all hover:border-dashboard-teal hover:shadow-[0_10px_24px_-18px_#006e7f50] sm:min-h-[152px] sm:p-5`}><Icon aria-hidden="true" name="file" size={64} className="pointer-events-none absolute top-1/2 right-3 z-0 -translate-y-1/2 text-dashboard-orange opacity-[.12] transition-opacity group-hover:opacity-[.18]" /><span className="relative z-10 block max-w-[72%] text-xs leading-5 font-semibold text-muted sm:text-sm">Template aktif</span><span className="relative z-10 mt-2 block font-display text-3xl leading-none font-extrabold tabular-nums text-dashboard-black">{templates.filter(template => template.active).length}</span><p className="relative z-10 mt-auto pt-2 text-[11px] leading-4 text-muted sm:text-xs">Tersedia untuk pengajuan</p></button></div>
          <div className="mb-6 grid items-start gap-5 xl:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)]">
            <section className={`${panel} rounded-2xl p-4 sm:p-5`} aria-labelledby="weekly-title"><div className="flex flex-wrap items-start justify-between gap-3"><div><h2 id="weekly-title" className="font-display text-lg font-extrabold tracking-[-.02em] text-dashboard-black">Aktivitas Pengajuan</h2><p className="mt-1 text-sm text-muted">Volume surat masuk selama 7 hari terakhir.</p></div><span className="inline-flex items-center gap-1.5 rounded-full bg-dashboard-teal-soft px-2.5 py-1.5 text-xs font-semibold text-dashboard-teal"><span className="size-2 rounded-full bg-dashboard-teal" />Pengajuan</span></div><div className="mt-5 grid h-40 grid-cols-7 items-end gap-2 border-b border-line px-1 sm:gap-3" role="img" aria-label={`Grafik pengajuan tujuh hari terakhir. Total ${weeklySubmissions.reduce((sum, item) => sum + item.count, 0)} pengajuan.`}>{weeklySubmissions.map(item => <div key={item.date.toISOString()} title={`${dateText(item.date, true)} · ${item.count} pengajuan`} aria-label={`${dateText(item.date, true)}: ${item.count} pengajuan`} className="group relative flex h-full min-w-0 cursor-help flex-col items-center justify-end gap-2"><span className="text-xs font-semibold tabular-nums text-muted">{item.count || ''}</span><div className={`w-full max-w-8 rounded-t-lg transition-[height,filter] group-hover:brightness-90 ${item.count ? 'bg-dashboard-teal' : 'bg-dashboard-teal-soft'}`} style={{ height: `${item.count ? Math.max(12, item.count / weeklyMax * 72) : 4}%` }} /><span className="pb-2 text-[11px] font-medium text-muted">{item.label}</span><span aria-hidden="true" className="pointer-events-none absolute bottom-9 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-lg bg-[#102a4b] px-2.5 py-1.5 text-[11px] font-semibold text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100">{item.label} · {item.count} pengajuan</span></div>)}</div><p className="mt-3 text-xs text-muted">Total minggu ini: <strong className="text-dashboard-black">{weeklySubmissions.reduce((sum, item) => sum + item.count, 0)} pengajuan</strong></p></section>
            <section className={`${panel} overflow-hidden rounded-2xl`} aria-labelledby="queue-title"><div className="flex flex-wrap items-center justify-between gap-2 px-4 py-4 sm:px-5"><div><h2 id="queue-title" className="font-display text-lg font-extrabold tracking-[-.02em]">Perlu Ditinjau</h2><p className="mt-1 text-sm text-muted">Pengajuan yang masih menunggu keputusan.</p></div><button className="inline-flex min-h-10 items-center gap-1.5 rounded-lg px-2 text-sm font-bold text-brand transition-colors hover:bg-brand-soft" onClick={openAdmin}>Semua antrean<Icon name="arrow" size={16} /></button></div>{reviewQueue.length ? <><table className="hidden w-full text-left text-sm md:table"><thead className="border-y border-line bg-[#f7f9f7] text-xs tracking-[.035em] text-muted uppercase"><tr><th scope="col" className="px-5 py-3 font-bold">Pengajuan</th><th scope="col" className="px-4 py-3 font-bold">Pemohon</th><th scope="col" className="px-4 py-3 font-bold">Tanggal</th><th scope="col" className="px-5 py-3 text-right font-bold">Aksi</th></tr></thead><tbody>{reviewQueue.map(letter => <tr key={letter.id} className="border-b border-line last:border-b-0"><td className="px-5 py-3.5"><p className="font-semibold text-ink">{services[letter.type].name}</p><p className="mt-0.5 text-xs font-medium text-muted">{letter.id}</p></td><td className="px-4 py-3.5"><p className="font-medium text-ink">{letter.name}</p><p className="mt-0.5 text-xs text-muted">{letter.npm}</p></td><td className="whitespace-nowrap px-4 py-3.5 text-muted">{dateText(letter.date)}</td><td className="px-5 py-2 text-right"><button className={reviewButton} onClick={() => setModal(letter)}><Icon name="eye" size={16} />Tinjau</button></td></tr>)}</tbody></table><ul className="divide-y divide-line border-t border-line md:hidden">{reviewQueue.map(letter => <li key={letter.id} className="flex items-center justify-between gap-3 px-4 py-3.5"><div className="min-w-0"><p className="truncate text-sm font-semibold text-ink">{services[letter.type].name}</p><p className="mt-1 text-xs text-muted">{letter.id} · {letter.name} · {dateText(letter.date)}</p></div><button className={`${reviewButton} shrink-0`} onClick={() => setModal(letter)}><Icon name="eye" size={16} />Tinjau</button></li>)}</ul></> : <div className="border-t border-line px-5 py-8 text-center"><span className="mx-auto grid size-10 place-items-center rounded-full bg-[#e7f7ee] text-[#146747]"><Icon name="check" size={20} /></span><p className="mt-2 text-sm font-semibold text-ink">Semua pengajuan sudah ditinjau</p><p className="mt-1 text-xs text-muted">Pengajuan baru akan muncul di antrean ini.</p></div>}</section>
          </div>
        </>}
        {(page === 'Riwayat Surat' || page === 'Kelola Pengajuan') && <section aria-label="Daftar pengajuan" className={panel}>
          {admin && <div className="flex flex-wrap items-center justify-between gap-2 px-4 pt-5 sm:px-6 sm:pt-6"><div><h2 ref={adminHeading} tabIndex={-1} className="font-display text-xl font-extrabold tracking-[-.025em] sm:text-2xl">Daftar Pengajuan</h2><p className="mt-1 text-sm text-muted">Cari dan tinjau pengajuan surat mahasiswa.</p></div><span className="rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-semibold text-muted">{results.length} pengajuan</span></div>}
          <div className="grid gap-3 p-4 sm:grid-cols-2 sm:items-end sm:p-5 lg:grid-cols-[minmax(200px,1fr)_minmax(180px,auto)_minmax(145px,auto)] lg:px-6">
            <label className="relative min-w-0 sm:col-span-2 lg:col-span-1"><span className="mb-1.5 block text-xs font-semibold text-muted">Cari surat</span><span className="relative block"><Icon name="search" size={18} className="pointer-events-none absolute top-3.5 left-3 text-muted" /><input type="search" className={`${field} pl-10`} placeholder={admin ? 'Cari surat, nama, atau NPM...' : 'Cari jenis atau nomor surat...'} value={query} onChange={event => setQuery(event.target.value)} /></span></label>
            <Dropdown label="Filter status" value={filter} options={stats.map(stat => stat.status)} onChange={value => setFilter(value as typeof filter)} />
            <Dropdown label="Urutkan pengajuan" value={order} options={['Terbaru', 'Terlama']} onChange={setOrder} />
          </div>
          <div key={`${visiblePage}-${query}-${filter}-${order}`} className="motion-safe:animate-history-enter">
            <LetterList letters={visibleResults} onDetail={setModal} onDownload={handleDownload} downloadingId={downloadingId} admin={admin} />
          </div>
          <div className="flex flex-col gap-3 border-t border-line px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <p aria-live="polite" className="text-sm text-muted">Menampilkan <span className="font-semibold text-ink">{results.length ? (visiblePage - 1) * pageSize + 1 : 0}–{Math.min(visiblePage * pageSize, results.length)}</span> dari <span className="font-semibold text-ink">{results.length}</span> pengajuan</p>
            <Pagination page={visiblePage} totalItems={results.length} pageSize={pageSize} onChange={setHistoryPage} />
          </div>
        </section>}
        {page === 'Buat Surat' && <Wizard key={wizardKey} initialType={initialType} blockedTypes={blockedTypes} templates={templates} student={{ name: currentProfile?.name ?? '', npm: currentProfile?.npm ?? '', prodi: currentProfile?.study_program ?? 'Teknik Lingkungan' }} onCancel={() => go('Dashboard')} onSubmit={submit} />}
        {admin && page === 'Template Surat' && <section className={`${panel} overflow-hidden rounded-2xl`} aria-label="Template surat">
          <div className="border-b border-line px-4 py-4 sm:px-6"><h2 className="font-display text-xl font-extrabold tracking-[-.025em]">Template Surat</h2><p className="mt-1 text-sm text-muted">Template resmi yang tersedia untuk kebutuhan pengajuan mahasiswa.</p></div>
          {admin && <form onSubmit={uploadTemplate} className="grid gap-3 border-b border-line bg-[#fbfcfb] p-4 sm:grid-cols-2 sm:p-6">
            <label className="grid gap-1.5 text-xs font-semibold text-muted">Nama template<input required maxLength={160} value={templateName} onChange={event => setTemplateName(event.target.value)} className={field} placeholder="Contoh: Template Surat Aktif" /></label>
            <Dropdown label="Jenis surat" value={services[serviceApiTypes.indexOf(templateType as typeof serviceApiTypes[number])]?.name ?? 'Pilih jenis surat'} options={['Pilih jenis surat', ...services.map(service => service.name)]} error={templateTypeError ? 'Pilih jenis surat.' : undefined} onChange={value => { setTemplateType(value === 'Pilih jenis surat' ? '' : serviceApiTypes[services.findIndex(service => service.name === value)]); setTemplateTypeError(false) }} />
            <label className="grid gap-1.5 text-xs font-semibold text-muted sm:col-span-2">Keterangan untuk mahasiswa (maksimal 300 karakter)<textarea required maxLength={300} value={templateDescription} onChange={event => setTemplateDescription(event.target.value)} className={field} rows={2} placeholder="Jelaskan kegunaan dan syarat surat ini." /></label>
            <p className="rounded-lg bg-brand-soft p-3 text-xs leading-5 text-brand-deep sm:col-span-2">Kolom mahasiswa dibuat otomatis dari penanda di dokumen. Tulis <code className="font-bold">{'{{Nama Perusahaan}}'}</code> di bagian yang perlu diisi. Untuk data otomatis, gunakan <code className="font-bold">{'{{nomor_surat}}'}</code>, <code className="font-bold">{'{{hal_surat}}'}</code>, dan <code className="font-bold">{'{{tanggal_surat}}'}</code>. Tambahkan tanda tanya untuk kolom opsional: <code className="font-bold">{'{{Catatan?}}'}</code>.</p>
            <label className="grid gap-1.5 text-xs font-semibold text-muted">Template Word (.docx, maksimal 10 MB)<span className="relative flex h-12 min-w-0 items-center gap-3 rounded-xl border border-line bg-white px-2.5 shadow-[0_1px_2px_#102a4b08] transition-colors hover:border-brand-edge focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/10"><span className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg bg-brand-soft px-3 text-sm font-semibold text-brand-deep"><Icon name="upload" size={16} />Pilih file</span><span className="min-w-0 flex-1 truncate text-sm font-normal text-muted" title={templateFile?.name}>{templateFile?.name ?? 'Belum ada file dipilih'}</span><input required type="file" accept=".docx" aria-label="Pilih template Word DOCX" onChange={event => setTemplateFile(event.target.files?.[0] ?? null)} className="absolute inset-0 h-full w-full cursor-pointer opacity-0" /></span></label>
            <div className="flex items-end"><button type="submit" disabled={uploadingTemplate} aria-busy={uploadingTemplate} className={`${primary} min-h-12 w-full sm:w-auto disabled:cursor-wait disabled:opacity-70`}>{uploadingTemplate ? <><span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />Mengunggah template…</> : <><Icon name="file" size={17} />Unggah template</>}</button></div>
          </form>}
          {dataLoading ? <p className="px-5 py-10 text-center text-sm text-muted">Memuat template dari server…</p> : templates.length ? <ul className="divide-y divide-line">{templates.map(template => <li key={template.id} className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6"><div className="flex min-w-0 items-center gap-3"><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand"><Icon name="file" size={19} /></span><div className="min-w-0 flex-1"><p className="font-semibold text-ink wrap-anywhere">{template.name}</p><p className="mt-1 text-sm text-muted wrap-anywhere">{template.description}</p><p className="mt-1 text-xs text-muted wrap-anywhere">{template.original_name} · {template.type ? services[serviceApiTypes.indexOf(template.type as typeof serviceApiTypes[number])]?.name : 'Semua jenis surat'}</p></div></div><div className="flex flex-wrap gap-2 sm:shrink-0 sm:flex-nowrap"><a href={new URL(template.url, import.meta.env.VITE_API_URL ?? 'http://localhost:8000/api/v1').toString()} target="_blank" rel="noreferrer" className={secondary}><Icon name="eye" size={16} />Lihat berkas</a><button type="button" disabled={deletingTemplateId !== null} className={`${secondary} disabled:opacity-60`} onClick={() => setEditingTemplate(template)}><Icon name="edit" size={16} />Edit</button><button type="button" disabled={deletingTemplateId !== null} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-danger-border bg-white px-4 text-sm font-semibold text-danger-ink transition-colors hover:border-danger hover:bg-danger-soft disabled:cursor-wait disabled:opacity-60" onClick={() => setTemplateToDelete(template)}><Icon name="trash" size={16} />Hapus</button></div></li>)}</ul> : <p className="px-5 py-10 text-center text-sm text-muted">Belum ada template yang diunggah admin.</p>}
        </section>}
        {page === 'Data Mahasiswa' && <section className={`${panel} overflow-hidden rounded-2xl`} aria-label="Data mahasiswa">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-4 sm:px-6"><div><h2 className="font-display text-xl font-extrabold tracking-[-.025em]">Daftar Mahasiswa</h2><p className="mt-1 text-sm text-muted">Mahasiswa yang tercatat pada pengajuan surat.</p></div><span className="rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-semibold text-muted">{students.length} mahasiswa</span></div>
          <label className="relative block p-4 sm:px-6"><span className="mb-1.5 block text-xs font-semibold text-muted">Cari mahasiswa</span><span className="relative block max-w-xl"><Icon name="search" size={18} className="pointer-events-none absolute top-3.5 left-3 text-muted" /><input type="search" className={`${field} pl-10`} placeholder="Cari nama, NPM, atau program studi..." value={query} onChange={event => setQuery(event.target.value)} /></span></label>
          {students.length ? <div className="divide-y divide-line border-t border-line">{students.map(student => { const studentLetters = letters.filter(letter => letter.npm === student.npm); const latest = [...studentLetters].sort((a, b) => +b.date - +a.date)[0]; return <div key={student.npm} className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6"><div className="flex min-w-0 items-center gap-3"><span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand-soft text-sm font-extrabold text-brand-deep">{student.name.split(' ').map(part => part[0]).slice(0, 2).join('')}</span><div className="min-w-0"><p className="font-semibold text-ink">{student.name}</p><p className="mt-0.5 text-sm text-muted">{student.npm} · {student.prodi}</p></div></div><div className="flex flex-wrap items-center gap-3 sm:gap-5"><span className="text-sm text-muted"><strong className="text-ink">{student.applications_count ?? studentLetters.length}</strong> pengajuan</span>{latest && <StatusBadge status={latest.status} />}<button className={secondary} onClick={() => { setQuery(student.npm); setFilter('Semua status'); go('Kelola Pengajuan') }}>Lihat pengajuan<Icon name="arrow" size={16} /></button></div></div> })}</div> : <p className="border-t border-line px-6 py-12 text-center text-sm text-muted">Tidak ada mahasiswa yang cocok dengan pencarian.</p>}
        </section>}
        {page === 'Laporan' && <div className="grid gap-5 xl:grid-cols-[minmax(0,1.2fr)_minmax(300px,.8fr)]">
          <section className={`${panel} rounded-2xl p-4 sm:p-6`} aria-labelledby="report-types"><div className="mb-5"><h2 id="report-types" className="font-display text-xl font-extrabold tracking-[-.025em]">Pengajuan per Jenis Surat</h2><p className="mt-1 text-sm text-muted">Distribusi seluruh pengajuan yang tercatat.</p></div><div className="space-y-5">{services.map((service, index) => { const count = letters.filter(letter => letter.type === index).length; const percent = letters.length ? Math.round(count / letters.length * 100) : 0; return <div key={service.name}><div className="mb-2 flex items-center justify-between gap-3 text-sm"><span className="font-semibold text-ink">{service.name}</span><span className="shrink-0 font-semibold tabular-nums text-muted">{count} <span className="font-normal">({percent}%)</span></span></div><div className="h-2.5 overflow-hidden rounded-full bg-surface"><div className="h-full rounded-full bg-brand transition-[width]" style={{ width: `${percent}%` }} /></div></div> })}</div></section>
          <section className={`${panel} rounded-2xl p-4 sm:p-6`} aria-labelledby="report-status"><div className="mb-4"><h2 id="report-status" className="font-display text-xl font-extrabold tracking-[-.025em]">Hasil Verifikasi</h2><p className="mt-1 text-sm text-muted">Ringkasan status semua pengajuan.</p></div><div className="space-y-2.5">{stats.map(stat => { const count = letters.filter(letter => stat.status === 'Semua status' || letter.status === stat.status).length; return <div key={stat.status} className="flex items-center justify-between gap-3 rounded-xl border border-line/80 bg-[#fbfcfb] px-3.5 py-3"><span className="flex items-center gap-2.5"><span className={`grid size-9 place-items-center rounded-lg ${stat.color}`}><Icon name={stat.icon} size={17} /></span><span className="text-sm font-semibold text-ink">{stat.title}</span></span><span className="font-display text-xl font-extrabold tabular-nums">{count}</span></div> })}</div><button type="button" disabled={reportExporting} aria-busy={reportExporting} className={`${primary} mt-5 w-full rounded-xl disabled:cursor-wait disabled:opacity-70`} onClick={() => void handleReportDownload()}>{reportExporting ? <><span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />Menyiapkan Excel…</> : <><Icon name="download" size={17} />Unduh Excel</>}</button></section>
        </div>}
        {page === 'Pusat Bantuan' && <section className="w-full" aria-label="Pertanyaan umum">
          <div className="mb-4 flex items-end justify-between gap-3"><div><h2 className="font-display text-xl font-extrabold tracking-[-.025em]">Pertanyaan umum</h2><p className="mt-1 text-sm text-muted">Pilih pertanyaan untuk melihat panduan lengkap.</p></div><span className="hidden rounded-full bg-brand-soft px-3 py-1.5 text-xs font-semibold text-brand-deep sm:inline-flex">{faq.length} panduan</span></div>
          <div className="grid gap-3">{faq.map(([question, answer], index) => <details key={question} open={index === 0} className="group overflow-hidden rounded-2xl border border-line bg-white shadow-[0_2px_5px_#122d2607] transition-colors open:border-brand-edge">
            <summary className="flex min-h-[72px] cursor-pointer list-none items-center gap-3 px-4 py-4 sm:gap-4 sm:px-5 [&::-webkit-details-marker]:hidden">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-soft text-xs font-bold text-brand-deep">{String(index + 1).padStart(2, '0')}</span>
              <span className="min-w-0 flex-1 text-sm leading-5 font-bold text-ink sm:text-base">{question}</span>
              <span className="grid size-9 shrink-0 place-items-center rounded-xl text-muted transition-colors group-open:bg-brand-soft group-open:text-brand"><Icon name="plus" size={18} className="transition-transform duration-200 group-open:rotate-45" /></span>
            </summary>
            <div className="border-t border-line px-4 py-4 sm:px-5 sm:py-5"><p className="max-w-[68ch] text-sm leading-6 text-muted sm:text-[15px] sm:leading-7">{answer}</p></div>
          </details>)}</div>
        </section>}
      </main>
    </div>
    {modal && <Modal title={modal === 'profile' ? admin ? 'Profil Admin' : 'Profil Mahasiswa' : 'Detail Pengajuan'} wide={modal === 'profile'} onClose={() => setModal(null)}>
      {modal === 'profile' ? <div>
        <section className="overflow-hidden rounded-2xl border border-line bg-white" aria-label={admin ? 'Informasi admin' : 'Informasi mahasiswa'}>
          <div className="group relative block h-32 overflow-hidden bg-linear-to-br from-[#1b5945] via-[#4b8a6b] to-[#c7dfcd] sm:h-40"><span className="absolute inset-0">{currentProfile?.cover_url && <img src={currentProfile.cover_url} alt="" className="h-full w-full object-cover" />}</span><label className="absolute inset-0 z-10 flex cursor-pointer items-center justify-center gap-2 bg-black/0 text-sm font-bold text-white opacity-0 transition-all group-hover:bg-black/35 group-hover:opacity-100 focus-within:bg-black/35 focus-within:opacity-100">{profileImageSaving === 'cover' ? 'Menyimpan foto latar…' : <><Icon name="edit" size={17} />Ganti foto latar</>}<input aria-label="Ganti foto latar profil" type="file" accept="image/jpeg,image/png,image/webp" disabled={profileImageSaving !== null} className="absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-wait" onChange={event => { void uploadProfileImage('cover', event.currentTarget.files?.[0]); event.currentTarget.value = '' }} /></label>{currentProfile?.cover_url && <button type="button" title="Hapus foto latar" aria-label="Hapus foto latar" disabled={profileImageSaving !== null} className="absolute right-3 top-3 z-20 grid size-10 place-items-center rounded-full border border-white/80 bg-white/95 text-danger shadow-md transition-transform hover:scale-105 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 disabled:cursor-wait disabled:opacity-60" onClick={() => void removeProfileImage('cover')}><Icon name={profileImageSaving === 'cover' ? 'clock' : 'trash'} size={17} /></button>}</div>
          <div className="px-4 pb-5 sm:px-6"><div className="group relative z-20 -mt-10 mb-3 grid size-20 place-items-center overflow-visible font-display text-xl font-extrabold text-brand-deep sm:size-24"><div className="relative grid size-full place-items-center overflow-hidden rounded-full border-4 border-white bg-brand-soft shadow-md">{currentProfile?.avatar_url ? <img src={currentProfile.avatar_url} alt="" className="h-full w-full object-cover" /> : admin ? 'AD' : (currentProfile?.name ?? 'M').split(' ').map(part => part[0]).slice(0, 2).join('').toUpperCase()}<label className="absolute inset-0 z-10 grid cursor-pointer place-items-center bg-black/55 text-[11px] font-bold text-white opacity-0 transition-opacity group-hover:opacity-100 focus-within:opacity-100">{profileImageSaving === 'avatar' ? 'Menyimpan…' : 'Ganti foto'}<input aria-label="Ganti foto profil" type="file" accept="image/jpeg,image/png,image/webp" disabled={profileImageSaving !== null} className="absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-wait" onChange={event => { void uploadProfileImage('avatar', event.currentTarget.files?.[0]); event.currentTarget.value = '' }} /></label></div>{currentProfile?.avatar_url && <button type="button" title="Hapus foto profil" aria-label="Hapus foto profil" disabled={profileImageSaving !== null} className="absolute right-0 bottom-0 z-20 grid size-7 place-items-center rounded-full border-2 border-white bg-danger text-white shadow-sm transition-transform hover:scale-105 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 disabled:cursor-wait disabled:opacity-60" onClick={() => void removeProfileImage('avatar')}><Icon name={profileImageSaving === 'avatar' ? 'clock' : 'trash'} size={13} /></button>}</div><h3 className="font-display text-xl font-extrabold tracking-[-.025em]">{currentProfile?.name ?? (admin ? 'Admin Persuratan Teknik Lingkungan' : 'Memuat profil…')}</h3><div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-muted"><span className="inline-flex items-center gap-1.5"><Icon name={admin ? 'brief' : 'grad'} size={16} className="text-brand" />{admin ? 'Administrator' : 'Mahasiswa'}</span><span className="inline-flex items-center gap-1.5"><Icon name="brief" size={16} className="text-brand" />Universitas Singaperbangsa Karawang</span>{!admin && <span className="inline-flex items-center gap-1.5"><Icon name="calendar" size={16} className="text-brand" />Akun terdaftar</span>}</div>{profileImageError && <p role="alert" className="mt-3 rounded-lg bg-danger-soft px-3 py-2 text-sm text-danger-ink">{profileImageError}</p>}<button type="button" className={`${secondary} mt-4`} onClick={() => setProfileEditing(value => !value)}><Icon name="edit" size={16} />{profileEditing ? 'Tutup edit profil' : 'Edit profil'}</button></div>
        </section>
        {profileEditing && currentProfile && <ProfileEditor key={`${currentProfile.email}-${currentProfile.avatar_url ?? ''}-${currentProfile.cover_url ?? ''}`} profile={currentProfile} onCancel={() => setProfileEditing(false)} onSave={saveProfile} />}
        <section className="mt-5" aria-labelledby="profile-about"><div className="mb-3 flex items-center gap-2"><span className="h-5 w-1 rounded-full bg-brand" /><h3 id="profile-about" className="font-display text-base font-extrabold">Tentang</h3></div><dl className="grid gap-2.5 sm:grid-cols-2">{profileFields.map(([label, value]) => <div key={label} className="rounded-xl border border-line/80 bg-[#fbfcfb] px-3.5 py-3"><dt className="text-[11px] font-bold tracking-[.08em] text-muted uppercase">{label}</dt><dd className="mt-1 text-sm font-semibold text-ink">{value}</dd></div>)}</dl></section>
        <section className="mt-5" aria-labelledby="profile-contact"><div className="mb-3 flex items-center gap-2"><span className="h-5 w-1 rounded-full bg-brand" /><h3 id="profile-contact" className="font-display text-base font-extrabold">Kontak</h3></div><dl className="grid gap-2.5 sm:grid-cols-2"><div className="rounded-xl border border-line/80 bg-[#fbfcfb] px-3.5 py-3"><dt className="text-[11px] font-bold tracking-[.08em] text-muted uppercase">Email</dt><dd className="mt-1 text-sm font-semibold text-ink">{currentProfile?.email ?? 'Belum tersedia'}</dd></div><div className="rounded-xl border border-line/80 bg-[#fbfcfb] px-3.5 py-3"><dt className="text-[11px] font-bold tracking-[.08em] text-muted uppercase">Nomor kontak / WhatsApp</dt><dd className="mt-1 text-sm font-semibold text-ink">{currentProfile?.phone || 'Belum ditambahkan'}</dd></div></dl></section>
      </div>
        : <><section className="mb-5 rounded-2xl border border-[#d7e7dc] bg-linear-to-br from-[#f2f8f3] to-white p-4 sm:p-5" aria-label="Ringkasan surat"><div className="min-w-0"><div className="flex flex-wrap items-center justify-between gap-2"><p className="text-xs font-bold tracking-[.1em] text-muted uppercase">Status pengajuan</p><StatusBadge status={modal.status} /></div><h3 className="mt-2 font-display text-lg leading-6 font-extrabold tracking-[-.02em] text-ink">{services[modal.type].name}</h3><p className="mt-2 inline-flex rounded-lg border border-line bg-white px-2.5 py-1 font-mono text-xs font-semibold tracking-wide text-muted">{modal.id}</p></div></section>
        <section aria-labelledby="detail-student-heading" className="mb-4 rounded-2xl border border-line/90 bg-white p-4 shadow-[0_5px_20px_-16px_#102a4b45] sm:p-5"><div className="mb-3"><h3 id="detail-student-heading" className="text-[13px] font-semibold text-ink">Data mahasiswa</h3></div><dl className="grid gap-3 sm:grid-cols-3 sm:divide-x sm:divide-line">{[['Nama Mahasiswa', modal.name], ['NPM', modal.npm], ['Program Studi', modal.prodi]].map(([label, value]) => <div key={label} className="min-w-0 sm:px-3 first:sm:pl-0 last:sm:pr-0"><dt className="text-[11px] font-semibold tracking-[.04em] text-muted uppercase">{label}</dt><dd className="mt-1 text-[13px] leading-5 font-medium text-ink wrap-break-word">{value || 'Belum tersedia'}</dd></div>)}</dl></section>
        {modal.reason && <div className="mt-4 rounded-xl border border-danger-border bg-danger-soft p-4 text-sm text-danger-ink"><p className="font-bold">Alasan penolakan</p><p className="mt-2 leading-6 wrap-anywhere">{modal.reason}</p></div>}
        {admin && modal.status === 'Diproses' && <AdminDecision key={modal.id} onDecision={(status, reason, allowResubmission) => decide(modal, status, reason, allowResubmission)} />}
        {modal.status === 'Disetujui' && <>{modal.templateUrl ? <button className={`${primary} mt-5 min-h-12 w-full rounded-xl text-base disabled:cursor-wait disabled:opacity-70`} disabled={downloadingId !== null} onClick={() => void handleDownload(modal)}>{downloadingId === modal.id ? <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" /> : null}{downloadingId === modal.id ? downloadProgress : `Unduh surat${modal.templateName ? ` · ${modal.templateName}` : ''}`}</button> : <p className="mt-5 rounded-lg bg-surface p-3 text-sm text-muted">Admin belum memilih template Word untuk surat ini.</p>}</>}
        </>}
    </Modal>}
    {editingTemplate && <EditTemplateModal template={editingTemplate} onClose={() => setEditingTemplate(null)} onSave={saveTemplate} />}
    {templateToDelete && <Modal title="Konfirmasi penghapusan" onClose={() => { if (deletingTemplateId === null) setTemplateToDelete(null) }}>
      <div className="flex items-start gap-3 rounded-xl border border-line bg-[#fbfcfb] p-4">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand"><Icon name="file" size={20} /></span>
        <div className="min-w-0 pt-0.5"><p className="font-display text-base font-bold leading-5 text-ink wrap-anywhere">{templateToDelete.name}</p><p className="mt-1.5 text-xs leading-5 text-muted">{services[serviceApiTypes.indexOf(templateToDelete.type as typeof serviceApiTypes[number])]?.name ?? 'Semua jenis surat'}</p><p className="mt-1 text-xs text-muted wrap-anywhere">{templateToDelete.original_name}</p></div>
      </div>
      <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-danger-soft px-3.5 py-3 text-sm leading-5 text-danger-ink"><Icon name="info" size={17} className="mt-0.5 shrink-0 text-danger" /><p>Template akan dihapus dari daftar dan tidak dapat dipilih untuk pengajuan baru.</p></div>
      <div className="mt-6 flex flex-col-reverse gap-2 border-t border-line pt-4 sm:flex-row sm:justify-end">
        <button type="button" disabled={deletingTemplateId !== null} className={`${secondary} disabled:cursor-wait disabled:opacity-60`} onClick={() => setTemplateToDelete(null)}>Batal</button>
        <button type="button" disabled={deletingTemplateId !== null} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-danger-border bg-danger-soft px-4 text-sm font-semibold text-danger-ink transition-colors hover:border-danger-hover hover:bg-danger-hover hover:text-white disabled:cursor-wait disabled:opacity-70" onClick={() => void performDeleteTemplate(templateToDelete)}>{deletingTemplateId === templateToDelete.id ? <><span className="size-4 animate-spin rounded-full border-2 border-danger/25 border-t-danger" />Menghapus…</> : <><Icon name="trash" size={16} />Hapus template</>}</button>
      </div>
    </Modal>}
  </div>
}

export default App
