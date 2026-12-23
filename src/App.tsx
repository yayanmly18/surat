import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'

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
  eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
  search: 'M10.5 18a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15ZM16 16l5 5',
  close: 'm6 6 12 12M18 6 6 18',
  menu: 'M3 6h18M3 12h18M3 18h18',
  info: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-11v6m0-10h.01',
  spark: 'M12 2c0 6-4 10-10 10 6 0 10 4 10 10 0-6 4-10 10-10-6 0-10-4-10-10Z',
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
type Page = 'Dashboard' | 'Buat Surat' | 'Riwayat Surat' | 'Pusat Bantuan' | 'Panel Admin' | 'Kelola Pengajuan' | 'Data Mahasiswa' | 'Laporan'
type Letter = { id: string; type: number; date: Date; status: Status; updated?: Date; name: string; npm: string; prodi: string; target?: string; purpose?: string; reason?: string }
type Draft = Pick<Letter, 'type' | 'name' | 'npm' | 'prodi' | 'target' | 'purpose'>
type LoginRole = 'student' | 'admin'
type AuthMode = 'login' | 'register' | 'forgot'
const profile = { name: 'Yayan Mulyana', npm: '2310631170057', prodi: 'Informatika' }
const ago = (days: number) => { const date = new Date(); date.setDate(date.getDate() - days); return date }
const seed: Letter[] = [
  { id: 'DL-0008', type: 0, date: ago(1), status: 'Diproses', target: 'PT Cipta Digital' },
  { id: 'DL-0007', type: 1, date: ago(3), status: 'Disetujui', updated: ago(2), purpose: 'Keperluan beasiswa' },
  { id: 'DL-0006', type: 0, date: ago(6), status: 'Disetujui', updated: ago(5), target: 'PT Nusantara Teknologi' },
  { id: 'DL-0005', type: 2, date: ago(8), status: 'Ditolak', updated: ago(7), reason: 'Tujuan penelitian belum dijelaskan. Lengkapi informasi sebelum mengajukan kembali.' },
  { id: 'DL-0004', type: 1, date: ago(12), status: 'Disetujui', updated: ago(10) },
  { id: 'DL-0003', type: 0, date: ago(16), status: 'Diproses' },
  { id: 'DL-0002', type: 2, date: ago(21), status: 'Disetujui', updated: ago(18) },
  { id: 'DL-0001', type: 1, date: ago(26), status: 'Disetujui', updated: ago(23) },
].map(item => ({ ...profile, ...item })) as Letter[]
const statusStyle = { Diproses: 'bg-[#fff3db] text-[#865212]', Disetujui: 'bg-[#e7f7ee] text-[#146747]', Ditolak: 'bg-[#fce9ed] text-[#a52744]' }
const dateText = (date: Date, full = false) => new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: full ? 'long' : 'short', year: 'numeric', ...(full && { weekday: 'long' }) }).format(date)
const solidButton = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold text-white transition-colors'
const primary = `${solidButton} bg-brand hover:bg-brand-deep`
const secondary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-line bg-white px-4 text-sm font-semibold text-ink transition-colors hover:bg-surface'
const reviewButton = 'inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-[#b9d2c2] bg-white px-3.5 text-sm font-semibold text-brand-deep shadow-[0_1px_2px_#122d2608] transition-colors hover:border-brand hover:bg-[#eef6f0] active:bg-brand-soft'
const iconButton = 'inline-flex size-11 shrink-0 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface hover:text-brand'
const field = 'min-h-11 w-full rounded-lg border border-brand-edge bg-white px-3 py-2 text-sm text-ink placeholder:text-muted'
const panel = 'rounded-xl border border-line bg-white shadow-[0_2px_5px_#122d2607]'

function Art() {
  return <svg viewBox="0 0 420 222" fill="none" aria-hidden="true" className="pointer-events-none absolute right-0 bottom-0 hidden h-full w-[47%] overflow-visible object-contain lg:block" preserveAspectRatio="xMaxYMid meet">
    <defs>
      <pattern id="dots" width="13" height="13" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#b0dbc2" opacity=".6" /></pattern>
      <linearGradient id="mail" x1="190" y1="98" x2="340" y2="207" gradientUnits="userSpaceOnUse"><stop stopColor="#c1e6cf"/><stop offset="1" stopColor="#70b49a"/></linearGradient>
      <linearGradient id="page" x1="230" y1="38" x2="321" y2="179" gradientUnits="userSpaceOnUse"><stop stopColor="#fff"/><stop offset="1" stopColor="#d2ebdc"/></linearGradient>
      <filter id="shadow" x="-40%" y="-40%" width="180%" height="200%"><feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#072d20" floodOpacity=".36"/></filter>
    </defs>
    <circle cx="282" cy="113" r="106" fill="#7fc7a4" fillOpacity=".19" />
    <circle cx="282" cy="113" r="86" stroke="#b1ddc3" strokeOpacity=".42" />
    <circle cx="282" cy="113" r="119" stroke="#b1ddc3" strokeOpacity=".32" />
    <circle cx="282" cy="113" r="137" stroke="#b1ddc3" strokeOpacity=".22" />
    <path d="M93 157h84v57H93zM338 23h71v54h-71z" fill="url(#dots)" />
    <path d="M122 78c0 10 5 15 15 15-10 0-15 5-15 15 0-10-5-15-15-15 10 0 15-5 15-15ZM370 139c0 8 4 12 12 12-8 0-12 4-12 12 0-8-4-12-12-12 8 0 12-4 12-12ZM163 39c0 6 3 9 9 9-6 0-9 3-9 9 0-6-3-9-9-9 6 0 9-3 9-9Z" fill="#dbedd3" />
    <g transform="rotate(-10 263 113)" filter="url(#shadow)">
      <path d="M181 111l73-52a14 14 0 0 1 17 0l73 52v66a11 11 0 0 1-11 11H192a11 11 0 0 1-11-11z" fill="#75b89d" />
      <path d="M212 42a9 9 0 0 1 9-9h65l32 32v99H212z" fill="url(#page)" />
      <path d="M286 33v25a7 7 0 0 0 7 7h25z" fill="#b0dbc1" />
      <rect x="228" y="63" width="29" height="27" rx="6" fill="#e1f1e7" />
      <path d="M236 81h14m-13-7 6-4 6 4m-11 2v3m5-3v3m5-3v3" stroke="#398366" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M229 104h69m-69 11h55m-55 11h61" stroke="#80b99f" strokeWidth="3" strokeLinecap="round" />
      <path d="M181 109l82 53 81-53v68a11 11 0 0 1-11 11H192a11 11 0 0 1-11-11z" fill="url(#mail)" />
      <path d="m185 183 58-49a29 29 0 0 1 39 0l58 49c-2 3-5 5-9 5H194c-4 0-7-2-9-5Z" fill="#a4d3b9" />
    </g>
    <g transform="rotate(10 341 157)" filter="url(#shadow)"><rect x="314" y="134" width="49" height="49" rx="14" fill="#f2f8f4" /><circle cx="338.5" cy="158.5" r="14" fill="#16634c"/><path d="m332 158.5 4.4 4.4 8-8" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></g>
  </svg>
}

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

function download(letter: Letter) {
  if (letter.status !== 'Disetujui') return
  const escape = (value: string) => value.replace(/[^\x20-\x7E]/g, ' ').replace(/[\\()]/g, '\\$&')
  const lines = ['PERSURATAN TEKNIK LINGKUNGAN', 'CONTOH DOKUMEN - BUKAN SURAT RESMI', '', services[letter.type].name, `Nomor pengajuan: ${letter.id}`, `Nama: ${letter.name}`, `NPM: ${letter.npm}`, `Program studi: ${letter.prodi}`, `Tanggal pengajuan: ${dateText(letter.date)}`, `Tanggal persetujuan: ${letter.updated ? dateText(letter.updated) : '-'}`, `Status: ${letter.status}`]
  const content = `BT /F1 12 Tf 50 785 Td 22 TL ${lines.map((line, i) => `${i ? 'T* ' : ''}(${escape(line)}) Tj`).join('\n')} ET\n`
  const objects = ['<< /Type /Catalog /Pages 2 0 R >>', '<< /Type /Pages /Kids [3 0 R] /Count 1 >>', '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>', '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>', `<< /Length ${content.length} >>\nstream\n${content}endstream`]
  let pdf = '%PDF-1.4\n'
  const offsets = objects.map((object, i) => { const start = pdf.length; pdf += `${i + 1} 0 obj\n${object}\nendobj\n`; return start })
  const xref = pdf.length
  pdf += `xref\n0 6\n0000000000 65535 f \n${offsets.map(offset => `${String(offset).padStart(10, '0')} 00000 n \n`).join('')}trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`
  const url = URL.createObjectURL(new Blob([pdf], { type: 'application/pdf' }))
  const link = document.createElement('a'); link.href = url; link.download = `Contoh-${letter.id}.pdf`; link.click()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}

const faq = [
  ['Bagaimana cara mengajukan surat?', 'Pilih Buat Surat, tentukan jenis surat, lalu isi data mahasiswa dan keperluan pengajuan. Setelah diajukan, surat baru akan muncul di Riwayat Surat dengan status Diproses.'],
  ['Kapan surat bisa diunduh?', 'Tombol unduh hanya tersedia untuk surat berstatus Disetujui. Pada versi demo ini, dokumen yang diunduh adalah contoh PDF, bukan surat resmi.'],
  ['Apa yang harus dilakukan jika surat ditolak?', 'Buka detail surat di Riwayat Surat untuk melihat alasan penolakan. Perbaiki informasi yang diminta lalu buat pengajuan baru.'],
  ['Apakah data pengajuan tersimpan?', 'Belum. Ini adalah prototipe frontend. Pengajuan hanya tersedia selama halaman ini terbuka dan akan kembali ke data contoh saat dimuat ulang.'],
]

function LetterList({ letters, onDetail, admin = false }: { letters: Letter[]; onDetail: (letter: Letter) => void; admin?: boolean }) {
  if (!letters.length) return <div className="grid justify-items-center gap-2 border-t border-line px-4 py-12 text-center"><div className="mb-2 rounded-xl bg-surface p-3 text-muted"><Icon name="search" /></div><p className="font-semibold">Tidak ada surat yang ditemukan</p><p className="text-sm text-muted">Coba ubah kata pencarian atau filter status.</p></div>
  const actions = (letter: Letter) => admin ? <div className="flex justify-end"><button className={letter.status === 'Diproses' ? reviewButton : secondary} onClick={() => onDetail(letter)} aria-label={`${letter.status === 'Diproses' ? 'Tinjau pengajuan' : 'Lihat detail'} ${letter.id}`}><Icon name="eye" size={17} />{letter.status === 'Diproses' ? 'Tinjau' : 'Detail'}</button></div> : <div className="flex justify-end gap-0.5">
    <button className={iconButton} onClick={() => onDetail(letter)} aria-label={`Lihat detail ${letter.id}`} title="Lihat detail"><Icon name="eye" size={18} /></button>
    {letter.status === 'Disetujui' && <button className={`${iconButton} text-brand`} onClick={() => download(letter)} aria-label={`Unduh PDF contoh ${letter.id}`} title="Unduh PDF contoh"><Icon name="download" size={18} /></button>}
  </div>
  return <>
    <table className="hidden w-full text-left text-sm md:table">
      <thead className="border-y border-line bg-[#f7f9f7] text-xs tracking-[.035em] text-muted uppercase"><tr>{['Jenis Surat', ...(admin ? ['Pemohon'] : []), 'Tanggal Pengajuan', 'Status', 'Aksi'].map(name => <th key={name} scope="col" className={`px-4 py-3.5 font-bold xl:px-5 ${name === 'Aksi' ? 'text-right' : ''}`}>{name}</th>)}</tr></thead>
      <tbody>{letters.map(letter => <tr key={letter.id} className="border-b border-line last:border-b-0 transition-colors hover:bg-[#f8faf8]"><td className="px-4 py-4 xl:px-5"><div className="flex min-w-0 items-center gap-3"><span className={`hidden size-9 shrink-0 place-items-center rounded-lg xl:grid ${services[letter.type].color}`}><Icon name="file" size={17} /></span><div className="min-w-0"><p className="font-semibold leading-5 text-ink">{services[letter.type].name}</p><p className="mt-1 text-xs font-medium tracking-wide text-muted">{letter.id}</p></div></div></td>{admin && <td className="px-4 py-4 xl:px-5"><p className="font-medium wrap-anywhere">{letter.name}</p><p className="mt-1 text-xs text-muted wrap-anywhere">{letter.npm}</p></td>}<td className="whitespace-nowrap px-4 py-4 text-muted xl:px-5">{dateText(letter.date)}</td><td className="px-4 py-4 xl:px-5"><StatusBadge status={letter.status} /></td><td className="px-3 py-2 xl:px-4">{actions(letter)}</td></tr>)}</tbody>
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

function Dropdown({ label, value, options, onChange }: { label: string; value: string; options: string[]; onChange: (value: string) => void }) {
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
    <button ref={trigger} type="button" aria-label={label} aria-haspopup="listbox" aria-expanded={open} aria-controls={`dropdown-${label.replaceAll(' ', '-')}`} onClick={() => setOpen(current => !current)} onKeyDown={event => { if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); setOpen(true) } }} className={`flex min-h-11 w-full items-center justify-between gap-4 rounded-xl border bg-white px-3.5 text-left text-sm font-semibold text-ink shadow-[0_1px_2px_#122d2608] transition-colors ${open ? 'border-brand ring-2 ring-brand/10' : 'border-line hover:border-brand-edge'}`}>
      <span>{value}</span><Icon name="down" size={16} className={`shrink-0 text-muted transition-transform ${open ? 'rotate-180 text-brand' : ''}`} />
    </button>
    {open && <div id={`dropdown-${label.replaceAll(' ', '-')}`} role="listbox" aria-label={label} className="absolute top-full right-0 left-0 z-20 mt-2 grid gap-1 overflow-hidden rounded-xl border border-line bg-white p-2 shadow-[0_14px_32px_-16px_#122d2650]">
      {options.map((option, index) => <button key={option} ref={element => { optionRefs.current[index] = element }} type="button" role="option" aria-selected={option === value} onClick={() => choose(option)} onKeyDown={event => moveFocus(event, index)} className={`flex min-h-10 w-full items-center justify-between gap-3 rounded-lg px-3 text-left text-sm transition-colors ${option === value ? 'bg-brand-soft font-bold text-brand-deep' : 'font-medium text-ink hover:bg-[#eef5f0] hover:text-brand-deep'}`}>
        {option}{option === value && <Icon name="check" size={17} className="text-brand" />}
      </button>)}
    </div>}
  </div>
}

const draftFields = [
  { key: 'name', label: 'Nama lengkap' },
  { key: 'npm', label: 'NPM' },
  { key: 'prodi', label: 'Program studi' },
  { key: 'target', label: 'Instansi tujuan' },
  { key: 'purpose', label: 'Keperluan' },
] as const

function Wizard({ initialType, onCancel, onSubmit }: { initialType?: number; onCancel: () => void; onSubmit: (draft: Draft) => void }) {
  const [step, setStep] = useState(initialType === undefined ? 0 : 1)
  const [direction, setDirection] = useState<'forward' | 'back' | null>(null)
  const [draft, setDraft] = useState<Draft>({ ...profile, type: initialType ?? 0, target: '', purpose: '' })
  const heading = useRef<HTMLHeadingElement>(null)
  const next = (index: number) => {
    setDirection(index > step ? 'forward' : 'back')
    setStep(index)
    requestAnimationFrame(() => heading.current?.focus())
  }
  const labels = ['Pilih Surat', 'Lengkapi Data', 'Tinjau & Ajukan']
  return <div className="max-w-5xl space-y-5">
    <ol aria-label="Progres pengajuan surat" className={`${panel} grid grid-cols-3 gap-3 rounded-2xl p-4 sm:gap-5 sm:p-5`}>{labels.map((label, index) =>
      <li key={label} aria-current={index === step ? 'step' : undefined} className={`relative flex min-h-[68px] min-w-0 flex-col items-start gap-2 border-b-2 px-1 pb-3 motion-safe:transition-colors sm:min-h-[58px] sm:flex-row sm:items-center sm:gap-3 sm:px-2 sm:pb-3 ${index <= step ? 'border-brand' : 'border-line'}`}>
        <span className={`grid size-9 shrink-0 place-items-center rounded-full text-xs font-bold ${index < step ? 'bg-brand-soft text-brand' : index === step ? 'bg-brand text-white shadow-[0_3px_8px_#16634c35]' : 'bg-surface text-muted'}`}>{index < step ? <Icon name="check" size={17} /> : String(index + 1).padStart(2, '0')}</span><span className={`min-w-0 text-[13px] leading-5 font-semibold sm:text-sm ${index === step ? 'text-brand-deep' : index < step ? 'text-ink' : 'text-muted'}`}><span className="mb-0.5 block text-[9px] leading-3 font-bold tracking-[.12em] text-muted uppercase sm:text-[10px]">Langkah {index + 1}</span>{label}</span>
      </li>)}</ol>
    <section key={step} className={`${panel} rounded-2xl p-5 sm:p-7 ${direction ? 'motion-safe:animate-step-enter [--enter-y:0px]' : ''} ${direction === 'back' ? '[--enter-x:-6px]' : '[--enter-x:6px]'}`} aria-labelledby="wizard-heading">
      <div className="mb-5"><p className="text-xs font-bold tracking-[.12em] text-brand uppercase">Langkah {step + 1} dari 3</p><h2 ref={heading} tabIndex={-1} id="wizard-heading" className="mt-1 font-display text-xl font-extrabold tracking-[-.025em] sm:text-2xl">{labels[step]}</h2>
      <p className="mt-1.5 max-w-2xl text-sm leading-6 text-muted">{['Pilih layanan sesuai keperluan Anda.', 'Identitas sudah terisi. Periksa datanya, lalu lengkapi keperluan surat.', 'Periksa kembali data sebelum mengirim. Ini adalah pengajuan demo.'][step]}</p></div>
      {step === 0 && <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">{services.map((service, index) =>
        <button key={service.name} type="button" onClick={() => { setDraft(current => ({ ...current, type: index })); next(1) }} className="group flex min-h-[112px] items-center gap-3 rounded-2xl border border-line bg-white p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-edge hover:bg-[#fbfdfb] hover:shadow-[0_10px_22px_-18px_#122d2650] sm:min-h-[196px] sm:flex-col sm:items-start sm:p-5">
          <span className={`grid size-11 shrink-0 place-items-center rounded-xl ${service.color} sm:size-12`}><Icon name={service.icon} size={21} /></span><span className="min-w-0 flex-1 sm:flex-none"><span className="block text-sm leading-5 font-bold text-ink sm:text-base">{service.name}</span><span className="mt-1 block text-[13px] leading-5 text-muted sm:mt-2 sm:text-sm">{service.desc}</span></span><span className="flex shrink-0 items-center gap-1 text-xs font-bold text-brand sm:mt-auto sm:pt-4 sm:text-sm">Pilih<Icon name="arrow" size={16} className="transition-transform group-hover:translate-x-0.5" /></span>
        </button>)}</div>}
      {step === 1 && <form className="mt-5" onSubmit={event => { event.preventDefault(); next(2) }}>
        <p className="mb-4 flex items-center gap-2 rounded-lg bg-surface px-3 py-2 text-sm font-semibold"><Icon name="file" size={18} />{services[draft.type].name}</p>
        <div className="grid gap-4 sm:grid-cols-2">{draftFields.map(({ key, label }) => {
          const optional = key === 'target' && draft.type === 1
          const props = { name: key, value: draft[key] ?? '', required: !optional, className: field, onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
            const value = event.currentTarget.value
            event.currentTarget.setCustomValidity(value && !value.trim() ? 'Masukkan teks yang valid.' : '')
            setDraft(current => ({ ...current, [key]: value }))
          } }
          return <label key={key} className={`grid gap-1.5 text-sm font-semibold ${key === 'purpose' ? 'sm:col-span-2' : ''}`}>{label}{optional ? ' (opsional)' : ''}{key === 'purpose' ? <textarea {...props} rows={3} placeholder="Contoh: syarat pendaftaran magang" /> : <input {...props} pattern={key === 'npm' ? '[0-9]+' : '.*\\S.*'} inputMode={key === 'npm' ? 'numeric' : undefined} placeholder={key === 'target' ? 'Nama perusahaan atau instansi' : undefined} />}</label>
        })}</div>
        <div className="mt-5 flex flex-wrap justify-between gap-3"><button type="button" className={secondary} onClick={() => next(0)}><Icon name="back" size={17} />Ganti Jenis Surat</button><button className={primary} type="submit">Tinjau Pengajuan<Icon name="arrow" size={17} /></button></div>
      </form>}
      {step === 2 && <>
        <dl className="mt-5 grid gap-4 rounded-xl bg-surface p-4 sm:grid-cols-2">{[{ key: 'type', label: 'Jenis surat', value: services[draft.type].name }, ...draftFields.map(({ key, label }) => ({ key, label, value: draft[key] }))].map(({ key, label, value }) =>
          <div key={key} className="min-w-0"><dt className="text-sm text-muted">{label}</dt><dd className="mt-1 text-sm font-semibold wrap-anywhere">{value || '—'}</dd></div>)}</dl>
        <div className="mt-5 flex flex-wrap justify-between gap-3"><button className={secondary} onClick={() => next(1)}><Icon name="back" size={17} />Ubah Data</button><button className={primary} onClick={() => onSubmit({ ...draft, name: draft.name.trim(), npm: draft.npm.trim(), prodi: draft.prodi.trim(), target: draft.target?.trim(), purpose: draft.purpose?.trim() })}><Icon name="logo" size={17} />Kirim Pengajuan</button></div>
      </>}
    </section>
    <button className="inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold text-muted transition-colors hover:bg-red-50 hover:text-red-700" onClick={onCancel}>Batalkan Pengajuan</button>
  </div>
}

function AdminDecision({ onDecision }: { onDecision: (status: 'Disetujui' | 'Ditolak', reason?: string) => void }) {
  const [choice, setChoice] = useState<'Disetujui' | 'Ditolak' | null>(null)
  const [reason, setReason] = useState('')
  const heading = useRef<HTMLHeadingElement>(null)
  function select(status: typeof choice) { setChoice(status); setReason(''); requestAnimationFrame(() => heading.current?.focus()) }
  function confirm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (choice && (choice !== 'Ditolak' || reason.trim())) onDecision(choice, reason.trim() || undefined)
  }
  return <div className="mt-5 border-t border-line pt-4">
    <h3 ref={heading} tabIndex={-1} className="font-display font-extrabold">{choice ? choice === 'Disetujui' ? 'Konfirmasi persetujuan' : 'Konfirmasi penolakan' : 'Keputusan Admin'}</h3>
    {choice ? <form onSubmit={confirm} className="mt-2 space-y-3">
      {choice === 'Ditolak' ? <label className="grid gap-1.5 text-sm font-semibold">Alasan penolakan<textarea className={field} rows={3} required value={reason} onChange={event => { const text = event.currentTarget.value; event.currentTarget.setCustomValidity(text.trim() ? '' : 'Isi alasan penolakan.'); setReason(text) }} placeholder="Jelaskan apa yang perlu diperbaiki mahasiswa." /></label> : <p className="text-sm text-muted">Mahasiswa akan melihat status Disetujui dan dapat mengunduh PDF contoh.</p>}
      <div className="flex flex-wrap gap-2"><button type="button" className={secondary} onClick={() => select(null)}>Kembali</button><button type="submit" className={choice === 'Ditolak' ? `${solidButton} bg-[#a52744] hover:bg-[#851b36]` : primary}>{choice === 'Ditolak' ? 'Konfirmasi Penolakan' : 'Konfirmasi Persetujuan'}</button></div>
    </form> : <div className="mt-3 flex flex-wrap gap-2"><button className={primary} onClick={() => select('Disetujui')}><Icon name="check" size={17} />Setujui</button><button className={`${secondary} text-[#a52744]`} onClick={() => select('Ditolak')}><Icon name="reject" size={17} />Tolak</button></div>}
  </div>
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

function LoginScreen({ role, mode, onLogin, onNavigate }: { role: LoginRole; mode: AuthMode; onLogin: () => void; onNavigate: (mode: AuthMode) => void }) {
  const [authLoading, setAuthLoading] = useState(false)
  const [identity, setIdentity] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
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
    if (mode === 'login') { setAuthLoading(true); window.setTimeout(onLogin, 450); return }
    if (mode === 'register' && password !== confirmPassword) { setNotice('Konfirmasi kata sandi belum sama.'); return }
    setNotice(mode === 'register' ? 'Data pendaftaran valid. Pengiriman akun belum tersambung ke server.' : 'Data pemulihan valid. Pengiriman email belum tersambung ke server.')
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
              <label className="grid gap-1.5 text-xs font-medium text-white/80">Kata sandi<input type="password" autoComplete="new-password" className="min-h-10 w-full rounded-[10px] border border-white/10 bg-white px-3 text-sm font-medium text-ink placeholder:text-[#8a928d] focus:border-[#42b582] focus:outline-none focus:ring-2 focus:ring-[#42b582]/30" required minLength={4} value={password} onChange={event => setPassword(event.target.value)} placeholder="Minimal 4 karakter" /></label>
              <label className="grid gap-1.5 text-xs font-medium text-white/80">Ulangi kata sandi<input type="password" autoComplete="new-password" className="min-h-10 w-full rounded-[10px] border border-white/10 bg-white px-3 text-sm font-medium text-ink placeholder:text-[#8a928d] focus:border-[#42b582] focus:outline-none focus:ring-2 focus:ring-[#42b582]/30" required minLength={4} value={confirmPassword} onChange={event => setConfirmPassword(event.target.value)} placeholder="Ulangi kata sandi" /></label>
            </div> : <div className="space-y-3.5">
              <label className="grid gap-2 text-xs font-medium text-white/80">{mode === 'forgot' ? 'NPM atau email' : adminLogin ? 'Email atau nama pengguna' : 'NPM'}<input autoComplete={mode === 'forgot' ? 'username' : 'username'} className="min-h-11 w-full rounded-[10px] border border-white/10 bg-white px-4 text-sm font-medium text-ink placeholder:text-[#8a928d] focus:border-[#42b582] focus:outline-none focus:ring-2 focus:ring-[#42b582]/30" required value={identity} onChange={event => setIdentity(event.target.value)} placeholder={mode === 'forgot' ? 'Masukkan NPM atau email' : adminLogin ? 'nama@kampus.ac.id' : 'Masukkan NPM Anda'} /></label>
              {mode === 'login' && <label className="grid gap-2 text-xs font-medium text-white/80">Password<input type="password" autoComplete="current-password" className="min-h-11 w-full rounded-[10px] border border-white/10 bg-white px-4 text-sm font-medium text-ink placeholder:text-[#8a928d] focus:border-[#42b582] focus:outline-none focus:ring-2 focus:ring-[#42b582]/30" required minLength={4} value={password} onChange={event => setPassword(event.target.value)} placeholder="Masukkan kata sandi" /></label>}
            </div>}
            {mode === 'login' && <div className="flex justify-end"><a href={`/forgot-password${adminLogin ? '?role=admin' : ''}`} onClick={event => { event.preventDefault(); onNavigate('forgot') }} className="min-h-8 text-xs font-medium text-white/75 underline underline-offset-4 hover:text-white">Lupa kata sandi?</a></div>}
            {notice && <p role="status" className="rounded-lg bg-white/10 px-3 py-2 text-xs leading-5 text-white/90">{notice}</p>}
            <button type="submit" disabled={authLoading} aria-busy={authLoading} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[10px] bg-[#a8e6b7] px-4 text-sm font-bold text-[#102a4b] shadow-[0_8px_20px_-12px_#a8e6b780] transition-colors hover:bg-[#c1efca] disabled:cursor-wait disabled:opacity-80">{authLoading && <span aria-hidden="true" className="size-4 rounded-full border-2 border-[#102a4b]/25 border-t-[#102a4b] motion-safe:animate-spin" />}{authLoading ? 'Sedang masuk...' : mode === 'login' ? 'Sign in' : mode === 'register' ? 'Daftar akun' : 'Kirim permintaan reset'}</button>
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
  const [letters, setLetters] = useState(seed)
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
  const admin = page === 'Panel Admin' || page === 'Kelola Pengajuan' || page === 'Data Mahasiswa' || page === 'Laporan' || sessionStorage.getItem('digiletter-role') === 'admin'
  const profileFields = admin
    ? [['Nama', 'Admin Persuratan Teknik Lingkungan'], ['Role', 'Administrator'], ['Unit', 'Administrasi Persuratan'], ['Status Akun', 'Aktif']]
    : [['Nama Lengkap', profile.name], ['NPM', profile.npm], ['Semester', 'Belum diisi'], ['Prodi', profile.prodi], ['Domisili', 'Belum diisi'], ['Jenis Kelamin', 'Belum diisi'], ['Role', 'Mahasiswa'], ['Status', 'Belum diisi']]
  function navigateAuth(nextMode: AuthMode) {
    const role = loginRole ?? 'student'
    const target = nextMode === 'register' ? '/register' : nextMode === 'forgot' ? `/forgot-password${role === 'admin' ? '?role=admin' : ''}` : role === 'admin' ? '/admin/login' : '/login'
    window.history.pushState({}, '', target)
    setAuthMode(nextMode)
    setLoginRole(role)
  }
  function signIn() {
    const role = loginRole ?? 'student'
    sessionStorage.setItem('digiletter-role', role)
    window.history.pushState({}, '', role === 'admin' ? '/admin' : '/mahasiswa')
    setPage(role === 'admin' ? 'Panel Admin' : 'Dashboard')
    setLoginRole(null)
    setAppLoading(true)
    window.setTimeout(() => setAppLoading(false), 850)
  }
  function signOut() {
    sessionStorage.removeItem('digiletter-role')
    window.history.pushState({}, '', admin ? '/admin/login' : '/login')
    setLoginRole(admin ? 'admin' : 'student')
    setMobile(false)
  }
  const notifications = letters.filter(letter => admin ? letter.status === 'Diproses' : Boolean(letter.updated)).sort((a, b) => admin ? +b.date - +a.date : +(b.updated ?? b.date) - +(a.updated ?? a.date)).slice(0, 5)
  const adminHeading = useRef<HTMLHeadingElement>(null)
  const pageHeading = useRef<HTMLHeadingElement>(null)
  const previousPage = useRef(page)
  const pending = letters.filter(letter => letter.status === 'Diproses').length
  useEffect(() => {
    if (previousPage.current === page) return
    previousPage.current = page
    pageHeading.current?.focus({ preventScroll: true })
  }, [page])
  useEffect(() => { setHistoryPage(1) }, [query, filter, order, page])
  const go = (next: Page) => { setPage(next); setMobile(false); setAlert(''); window.scrollTo(0, 0) }
  const create = (index?: number) => { setInitialType(index); setWizardKey(key => key + 1); go('Buat Surat') }
  const history = (status: typeof filter = 'Semua status') => { setFilter(status); setQuery(''); setOrder('Terbaru'); go('Riwayat Surat') }
  const openAdmin = () => { setFilter('Diproses'); setQuery(''); setOrder('Terlama'); go('Kelola Pengajuan') }
  const stats: { title: string; icon: IconName; color: string; caption: string; status: typeof filter }[] = [
    { title: 'Total Pengajuan', icon: 'file', color: 'bg-[#edf0e7] text-[#4e5f41]', caption: 'Semua surat diajukan', status: 'Semua status' },
    { title: 'Diproses', icon: 'clock', color: 'bg-[#fff4e0] text-[#87500e]', caption: 'Menunggu verifikasi', status: 'Diproses' },
    { title: 'Disetujui', icon: 'check', color: 'bg-[#e3f6ee] text-[#146747]', caption: 'Surat siap diunduh', status: 'Disetujui' },
    { title: 'Ditolak', icon: 'reject', color: 'bg-[#fce9ee] text-[#a52744]', caption: 'Perlu ditinjau kembali', status: 'Ditolak' },
  ]
  const weeklySubmissions = Array.from({ length: 7 }, (_, index) => {
    const date = new Date()
    date.setDate(date.getDate() - (6 - index))
    return { date, label: new Intl.DateTimeFormat('id-ID', { weekday: 'short' }).format(date), count: letters.filter(letter => letter.date.toDateString() === date.toDateString()).length }
  })
  const weeklyMax = Math.max(1, ...weeklySubmissions.map(item => item.count))
  const reviewQueue = letters.filter(letter => letter.status === 'Diproses').sort((a, b) => +a.date - +b.date).slice(0, 5)
  const nav: { name: Page; icon: IconName }[] = [{ name: 'Dashboard', icon: 'grid' }, { name: 'Buat Surat', icon: 'file' }, { name: 'Riwayat Surat', icon: 'history' }, { name: 'Pusat Bantuan', icon: 'help' }]
  const adminNav: { name: Page; label: string; icon: IconName }[] = [{ name: 'Panel Admin', label: 'Ringkasan', icon: 'grid' }, { name: 'Kelola Pengajuan', label: 'Kelola Pengajuan', icon: 'file' }, { name: 'Data Mahasiswa', label: 'Data Mahasiswa', icon: 'grad' }, { name: 'Laporan', label: 'Laporan', icon: 'chart' }]
  const results = letters.filter(letter => (filter === 'Semua status' || letter.status === filter) && `${services[letter.type].name} ${letter.id} ${letter.name} ${letter.npm}`.toLowerCase().includes(query.trim().toLowerCase())).sort((a, b) => order === 'Terbaru' ? +b.date - +a.date : +a.date - +b.date)
  const pageSize = 5
  const totalPages = Math.max(1, Math.ceil(results.length / pageSize))
  const visiblePage = Math.min(historyPage, totalPages)
  const visibleResults = results.slice((visiblePage - 1) * pageSize, visiblePage * pageSize)
  const students = Array.from(new Map(letters.map(letter => [letter.npm, letter])).values()).filter(student => `${student.name} ${student.npm} ${student.prodi}`.toLowerCase().includes(query.trim().toLowerCase()))
  function submit(draft: Draft) {
    const entry: Letter = { ...draft, id: `DL-${String(letters.length + 1).padStart(4, '0')}`, date: new Date(), status: 'Diproses' }
    setLetters(current => [entry, ...current]); history(); setAlert(`Pengajuan ${entry.id} berhasil dikirim dan menunggu peninjauan admin.`)
  }
  function decide(letter: Letter, status: 'Disetujui' | 'Ditolak', reason?: string) {
    setLetters(current => current.map(entry => entry.id === letter.id && entry.status === 'Diproses' ? { ...entry, status, reason, updated: new Date() } : entry))
    setModal(null); setRead(false); setAlert(`Pengajuan ${letter.id} telah ${status.toLowerCase()}.`)
    requestAnimationFrame(() => adminHeading.current?.focus())
  }
  if (loginRole) return <LoginScreen role={loginRole} mode={authMode} onLogin={signIn} onNavigate={navigateAuth} />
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
          {nav.slice(0, 3).map(({ name, icon }) => <button key={name} aria-current={page === name ? 'page' : undefined} onClick={() => name === 'Buat Surat' ? page === name ? setMobile(false) : create() : name === 'Riwayat Surat' ? history() : go(name)} className={`mb-1 flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-left text-sm font-medium ${page === name ? 'bg-nav-active text-white' : 'text-muted hover:bg-surface hover:text-brand-deep'}`}><Icon name={icon} size={19} className={page === name ? 'text-nav-accent' : ''} />{name}</button>)}
          <div className="mt-6 border-t border-line pt-5"><p className="mb-3 px-3 text-xs font-semibold tracking-[.13em] text-muted uppercase">Dukungan</p><button aria-current={page === 'Pusat Bantuan' ? 'page' : undefined} onClick={() => go('Pusat Bantuan')} className={`flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-left text-sm font-medium ${page === 'Pusat Bantuan' ? 'bg-nav-active text-white' : 'text-muted hover:bg-surface hover:text-brand-deep'}`}><Icon name="help" size={19} />Pusat Bantuan</button></div>
        </>}
      </nav>
      <div className="mt-auto px-4 pb-5"><div className="border-t border-line pt-4"><button onClick={signOut} className="flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-left text-sm font-semibold text-red-700 transition-colors hover:bg-red-50 hover:text-red-800">Keluar<Icon name="exit" size={18} className="ml-auto" /></button></div></div>
    </aside>
    <div className="min-w-0">
      <header className="sticky top-0 z-30 flex min-h-[74px] items-center justify-between gap-2 border-b border-line/80 bg-white/95 px-4 shadow-[0_3px_12px_-12px_#122d2680] backdrop-blur-md sm:px-7 lg:px-10">
        <div className="flex min-w-0 items-center gap-2 text-sm"><button className={`${iconButton} lg:hidden`} aria-label={mobile ? 'Tutup navigasi' : 'Buka navigasi'} aria-controls="navigation" aria-expanded={mobile} onClick={() => setMobile(!mobile)}><Icon name="menu" /></button><span className="hidden text-muted sm:inline">{admin ? 'Ruang Admin' : 'Portal Mahasiswa'}</span><Icon name="chevron" size={14} className="hidden text-muted sm:block" /><span className="font-semibold">{admin ? page === 'Panel Admin' ? 'Ringkasan' : page : page}</span></div>
        {admin ? <div className="flex shrink-0 items-center gap-2 sm:gap-3"><LiveClock /><NotificationDropdown key={`${page}-admin-notifications`} notifications={notifications} read={read} onRead={() => setRead(true)} onDetail={setModal} onHistory={openAdmin} admin /><span aria-hidden="true" className="mx-0.5 hidden h-8 w-px bg-line sm:block" /><button className="flex min-h-11 items-center gap-2.5 rounded-xl px-1.5 text-left transition-colors hover:bg-surface sm:gap-3 sm:px-2" aria-label="Lihat profil admin" onClick={() => setModal('profile')}><span className="grid size-10 shrink-0 place-items-center rounded-full border border-[#d5e6da] bg-linear-to-br from-[#e8f3eb] to-[#dcece1] text-sm font-extrabold text-brand-deep shadow-[0_1px_2px_#122d2608]">AD</span><span className="hidden sm:block"><span className="block max-w-48 text-sm font-bold leading-5 text-ink">Admin Persuratan Teknik Lingkungan</span><span className="mt-0.5 block text-xs font-medium text-muted">Administrator</span></span><Icon name="down" size={15} className="hidden text-muted sm:block" /></button></div> : <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <LiveClock />
          <NotificationDropdown key={page} notifications={notifications} read={read} onRead={() => setRead(true)} onDetail={setModal} onHistory={() => history()} />
          <span aria-hidden="true" className="mx-0.5 hidden h-8 w-px bg-line sm:block" />
          <button className="flex min-h-11 items-center gap-2.5 rounded-xl px-1.5 text-left transition-colors hover:bg-surface sm:gap-3 sm:px-2" aria-label="Lihat profil mahasiswa" onClick={() => setModal('profile')}><span className="grid size-10 shrink-0 place-items-center rounded-full border border-[#d5e6da] bg-linear-to-br from-[#e8f3eb] to-[#dcece1] text-sm font-extrabold text-brand-deep shadow-[0_1px_2px_#122d2608]">YM</span><span className="hidden sm:block"><span className="block text-sm font-bold leading-5 text-ink">{profile.name}</span><span className="mt-0.5 block text-xs font-medium text-muted">Mahasiswa</span></span><Icon name="down" size={15} className="hidden text-muted sm:block" /></button>
        </div>}
      </header>
      <main id="main-content" key={page} className="mx-auto max-w-[1536px] px-4 pt-7 pb-12 motion-safe:animate-page-enter sm:px-7 sm:pt-8 lg:px-10">
        <div className={`mb-6 flex flex-wrap items-end justify-between gap-4 ${page === 'Dashboard' ? '' : 'rounded-2xl bg-linear-to-br from-[#102a4b] via-[#17385f] to-[#284d70] px-5 py-5 text-white shadow-[0_10px_28px_-20px_#102a4b80] sm:px-6'} ${admin ? 'mb-7' : ''}`}>
          <div className="max-w-3xl"><h1 ref={pageHeading} tabIndex={-1} className={`font-display font-extrabold tracking-[-.04em] ${page === 'Dashboard' ? 'text-ink' : 'text-white'} ${admin ? 'text-[30px] leading-tight sm:text-[36px]' : 'text-[28px] sm:text-[32px]'}`}>{page === 'Dashboard' ? 'Dashboard Persuratan' : page === 'Buat Surat' ? 'Buat Pengajuan Surat' : page === 'Panel Admin' ? 'Ringkasan Admin' : page}</h1><p className={`mt-2 leading-6 ${page === 'Dashboard' ? 'text-muted' : 'text-white/75'} ${admin ? 'text-base' : 'text-[15px]'}`}>{{ Dashboard: 'Kelola dan pantau pengajuan surat akademik Anda dalam satu tempat.', 'Buat Surat': 'Pilih surat, lengkapi data, lalu tinjau sebelum mengirim.', 'Riwayat Surat': 'Temukan pengajuan, pantau status, dan unduh surat yang telah disetujui.', 'Pusat Bantuan': 'Panduan untuk menggunakan layanan persuratan mahasiswa.', 'Panel Admin': 'Pantau kondisi persuratan dan pengajuan yang perlu ditinjau.', 'Kelola Pengajuan': 'Tinjau pengajuan mahasiswa dan tentukan hasil verifikasinya.', 'Data Mahasiswa': 'Lihat daftar mahasiswa yang mengajukan surat melalui Persuratan Teknik Lingkungan.', Laporan: 'Pantau volume pengajuan dan hasil verifikasi surat.' }[page]}</p></div>
          {(page === 'Dashboard' || admin) && <span className={`flex min-h-10 items-center gap-2 rounded-lg px-3 text-sm font-medium ${page === 'Dashboard' ? 'border border-line bg-white text-muted' : 'border border-white/20 bg-white/10 text-white'}`}><Icon name="calendar" size={17} />{dateText(new Date(), true)}</span>}
          {page === 'Riwayat Surat' && <button className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-white px-4 text-sm font-semibold text-brand-deep transition-colors hover:bg-[#e7f3e9]" onClick={() => create()}><Icon name="plus" size={18} />Buat Surat</button>}
        </div>
        {alert && <div role="status" className="mb-4 flex items-center gap-2 rounded-lg border border-[#bce6d3] bg-[#e7f7ee] px-4 text-sm text-[#146747]"><Icon name="check" />{alert}<button className={`${iconButton} ml-auto`} aria-label="Tutup pemberitahuan" onClick={() => setAlert('')}><Icon name="close" size={17} /></button></div>}
        {page === 'Dashboard' && <>
          <section aria-labelledby="welcome" className="welcome-panel relative isolate mb-8 overflow-hidden rounded-[22px] bg-linear-to-br from-[#103d32] via-brand to-[#28765b] px-5 py-7 text-white shadow-[0_18px_40px_-24px_#103d3270] sm:px-8 sm:py-8 lg:min-h-[236px] lg:px-9">
            <Art />
            <div className="relative max-w-[530px] lg:max-w-[51%]">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-semibold tracking-[.08em]"><Icon name="spark" size={13} /> LAYANAN AKADEMIK DIGITAL</span>
              <h2 id="welcome" className="mt-4 font-display text-[26px] leading-tight font-extrabold tracking-[-.035em] sm:text-[34px]">Selamat datang, Yayan!</h2>
              <p className="mt-2 max-w-[415px] text-[15px] leading-[1.7] text-white/80">Ajukan surat akademik, pantau statusnya, dan unduh dokumen yang sudah disetujui.</p>
              <button onClick={() => create()} className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-xl bg-white px-4 text-sm font-bold text-brand-deep shadow-[0_4px_12px_#082c1f30] transition-all hover:-translate-y-0.5 hover:bg-brand-soft"><Icon name="plus" size={18} />Buat Pengajuan Baru</button>
            </div>
          </section>
          <section aria-labelledby="summary" className="mb-6">
            <h2 id="summary" className="mb-4 font-display text-xl font-extrabold tracking-[-.025em]">Ringkasan Pengajuan</h2>
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
              {stats.map(stat => <button key={stat.title} onClick={() => history(stat.status)} className={`${panel} group flex min-h-[154px] min-w-0 flex-col rounded-2xl p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-edge hover:shadow-[0_10px_24px_-18px_#122d2650] sm:p-5`}><div className="flex items-center justify-between gap-1"><span className={`grid size-11 shrink-0 place-items-center rounded-xl ${stat.color}`}><Icon name={stat.icon} size={20} /></span><Icon name="chevron" size={16} className="text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-brand" /></div><div className="mt-auto pt-3"><p className="text-sm font-semibold text-muted">{stat.title}</p><p className="mt-0.5 font-display text-[30px] leading-tight font-extrabold tabular-nums">{letters.filter(letter => stat.status === 'Semua status' || letter.status === stat.status).length}</p><p className="mt-1 text-xs leading-4 text-muted">{stat.caption}</p></div></button>)}
            </div>
          </section>
          <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1.75fr)_minmax(310px,.9fr)]">
            <section aria-labelledby="recent" className={`${panel} overflow-hidden rounded-2xl`}><div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 px-5 py-4 sm:px-6"><div><h2 id="recent" className="font-display text-xl font-extrabold tracking-[-.025em]">Pengajuan Terbaru</h2><p className="mt-1 text-sm text-muted">Pantau status surat terakhir Anda.</p></div><button onClick={() => history()} className="inline-flex min-h-10 items-center gap-1.5 rounded-lg px-2 text-sm font-bold text-brand transition-colors hover:bg-brand-soft">Lihat riwayat <Icon name="arrow" size={16} /></button></div><LetterList letters={letters.slice(0, 4)} onDetail={setModal} /></section>
            <section aria-labelledby="quick" className={`${panel} rounded-2xl p-5 sm:p-6`}><h2 id="quick" className="font-display text-xl font-extrabold tracking-[-.025em]">Layanan Cepat</h2><p className="mt-1 text-sm text-muted">Pilih surat yang Anda perlukan.</p>
              <div className="mt-4 divide-y divide-line">{services.map((service, index) => <button key={service.name} onClick={() => create(index)} className="flex min-h-[76px] w-full items-center gap-3 rounded-lg px-2 py-3 text-left transition-colors hover:bg-surface"><span className={`grid size-11 shrink-0 place-items-center rounded-xl ${service.color}`}><Icon name={service.icon} size={19} /></span><span className="min-w-0 flex-1"><span className="block text-sm font-bold leading-5">{service.short}</span><span className="mt-1 block text-[13px] leading-5 text-muted">{service.desc}</span></span><Icon name="chevron" size={16} className="text-muted" /></button>)}</div>
            </section>
          </div>
        </>}
        {admin && page === 'Panel Admin' && <>
          <section className="relative mb-6 grid gap-5 overflow-hidden rounded-2xl border border-[#cbded0] bg-white p-5 shadow-[0_4px_16px_-12px_#122d2640] sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:p-6 lg:p-7" aria-label="Antrean tinjauan"><div className="pointer-events-none absolute inset-y-0 left-0 w-1.5 bg-brand" /><div className="min-w-0 pl-1"><div className="flex flex-wrap items-center gap-2"><span className="inline-flex items-center gap-2 rounded-full bg-[#eaf4ed] px-3 py-1.5 text-xs font-bold tracking-[.08em] text-brand-deep"><Icon name="clock" size={15} />ANTREAN TINJAUAN</span><span className="inline-flex min-w-7 items-center justify-center rounded-full bg-[#fff0d7] px-2 py-1 text-xs font-extrabold text-[#865212]">{pending}</span></div><p className="mt-3 font-display text-xl font-extrabold tracking-[-.025em] text-ink sm:text-2xl">{pending} pengajuan menunggu keputusan</p><p className="mt-1 text-sm leading-6 text-muted">Tinjau dan perbarui status pengajuan mahasiswa.</p></div><button className={`${primary} min-h-12 w-full rounded-xl px-5 sm:w-auto`} onClick={openAdmin}>Lihat Antrean<Icon name="arrow" size={17} /></button></section>
          <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4" aria-label="Ringkasan status pengajuan">{stats.map(stat => <div key={stat.status} className={`${panel} min-h-[148px] rounded-2xl p-4 sm:min-h-[164px] sm:p-5`}><span className={`grid size-10 place-items-center rounded-xl ${stat.color}`}><Icon name={stat.icon} size={19} /></span><div className="mt-3 flex items-end justify-between gap-2"><span className="text-sm font-semibold text-muted">{stat.title}</span><span className="font-display text-3xl leading-none font-extrabold tabular-nums text-ink">{letters.filter(letter => stat.status === 'Semua status' || letter.status === stat.status).length}</span></div><p className="mt-2 text-xs leading-4 text-muted">{stat.caption}</p></div>)}</div>
          <div className="mb-6 grid items-start gap-5 xl:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)]">
            <section className={`${panel} rounded-2xl p-4 sm:p-5`} aria-labelledby="weekly-title"><div className="flex flex-wrap items-start justify-between gap-3"><div><h2 id="weekly-title" className="font-display text-lg font-extrabold tracking-[-.02em]">Aktivitas Pengajuan</h2><p className="mt-1 text-sm text-muted">Volume surat masuk selama 7 hari terakhir.</p></div><span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-2.5 py-1.5 text-xs font-semibold text-brand-deep"><span className="size-2 rounded-full bg-brand" />Pengajuan</span></div><div className="mt-5 grid h-40 grid-cols-7 items-end gap-2 border-b border-line px-1 sm:gap-3" role="img" aria-label={`Grafik pengajuan tujuh hari terakhir. Total ${weeklySubmissions.reduce((sum, item) => sum + item.count, 0)} pengajuan.`}>{weeklySubmissions.map(item => <div key={item.date.toISOString()} className="flex h-full min-w-0 flex-col items-center justify-end gap-2"><span className="text-xs font-semibold tabular-nums text-muted">{item.count || ''}</span><div className={`w-full max-w-8 rounded-t-lg transition-[height] ${item.count ? 'bg-brand' : 'bg-[#e7eee9]'}`} style={{ height: `${item.count ? Math.max(12, item.count / weeklyMax * 72) : 4}%` }} /><span className="pb-2 text-[11px] font-medium text-muted">{item.label}</span></div>)}</div><p className="mt-3 text-xs text-muted">Total minggu ini: <strong className="text-ink">{weeklySubmissions.reduce((sum, item) => sum + item.count, 0)} pengajuan</strong></p></section>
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
            <LetterList letters={visibleResults} onDetail={setModal} admin={admin} />
          </div>
          <div className="flex flex-col gap-3 border-t border-line px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <p aria-live="polite" className="text-sm text-muted">Menampilkan <span className="font-semibold text-ink">{results.length ? (visiblePage - 1) * pageSize + 1 : 0}–{Math.min(visiblePage * pageSize, results.length)}</span> dari <span className="font-semibold text-ink">{results.length}</span> pengajuan</p>
            <Pagination page={visiblePage} totalItems={results.length} pageSize={pageSize} onChange={setHistoryPage} />
          </div>
        </section>}
        {page === 'Buat Surat' && <Wizard key={wizardKey} initialType={initialType} onCancel={() => go('Dashboard')} onSubmit={submit} />}
        {page === 'Data Mahasiswa' && <section className={`${panel} overflow-hidden rounded-2xl`} aria-label="Data mahasiswa">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-4 sm:px-6"><div><h2 className="font-display text-xl font-extrabold tracking-[-.025em]">Daftar Mahasiswa</h2><p className="mt-1 text-sm text-muted">Mahasiswa yang tercatat pada pengajuan surat.</p></div><span className="rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-semibold text-muted">{students.length} mahasiswa</span></div>
          <label className="relative block p-4 sm:px-6"><span className="mb-1.5 block text-xs font-semibold text-muted">Cari mahasiswa</span><span className="relative block max-w-xl"><Icon name="search" size={18} className="pointer-events-none absolute top-3.5 left-3 text-muted" /><input type="search" className={`${field} pl-10`} placeholder="Cari nama, NPM, atau program studi..." value={query} onChange={event => setQuery(event.target.value)} /></span></label>
          {students.length ? <div className="divide-y divide-line border-t border-line">{students.map(student => { const studentLetters = letters.filter(letter => letter.npm === student.npm); const latest = [...studentLetters].sort((a, b) => +b.date - +a.date)[0]; return <div key={student.npm} className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6"><div className="flex min-w-0 items-center gap-3"><span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand-soft text-sm font-extrabold text-brand-deep">{student.name.split(' ').map(part => part[0]).slice(0, 2).join('')}</span><div className="min-w-0"><p className="font-semibold text-ink">{student.name}</p><p className="mt-0.5 text-sm text-muted">{student.npm} · {student.prodi}</p></div></div><div className="flex flex-wrap items-center gap-3 sm:gap-5"><span className="text-sm text-muted"><strong className="text-ink">{studentLetters.length}</strong> pengajuan</span><StatusBadge status={latest.status} /><button className={secondary} onClick={() => { setQuery(student.npm); setFilter('Semua status'); go('Kelola Pengajuan') }}>Lihat pengajuan<Icon name="arrow" size={16} /></button></div></div> })}</div> : <p className="border-t border-line px-6 py-12 text-center text-sm text-muted">Tidak ada mahasiswa yang cocok dengan pencarian.</p>}
        </section>}
        {page === 'Laporan' && <div className="grid gap-5 xl:grid-cols-[minmax(0,1.2fr)_minmax(300px,.8fr)]">
          <section className={`${panel} rounded-2xl p-4 sm:p-6`} aria-labelledby="report-types"><div className="mb-5"><h2 id="report-types" className="font-display text-xl font-extrabold tracking-[-.025em]">Pengajuan per Jenis Surat</h2><p className="mt-1 text-sm text-muted">Distribusi seluruh pengajuan yang tercatat.</p></div><div className="space-y-5">{services.map((service, index) => { const count = letters.filter(letter => letter.type === index).length; const percent = letters.length ? Math.round(count / letters.length * 100) : 0; return <div key={service.name}><div className="mb-2 flex items-center justify-between gap-3 text-sm"><span className="font-semibold text-ink">{service.name}</span><span className="shrink-0 font-semibold tabular-nums text-muted">{count} <span className="font-normal">({percent}%)</span></span></div><div className="h-2.5 overflow-hidden rounded-full bg-surface"><div className="h-full rounded-full bg-brand transition-[width]" style={{ width: `${percent}%` }} /></div></div> })}</div></section>
          <section className={`${panel} rounded-2xl p-4 sm:p-6`} aria-labelledby="report-status"><div className="mb-4"><h2 id="report-status" className="font-display text-xl font-extrabold tracking-[-.025em]">Hasil Verifikasi</h2><p className="mt-1 text-sm text-muted">Ringkasan status semua pengajuan.</p></div><div className="space-y-2.5">{stats.map(stat => { const count = letters.filter(letter => stat.status === 'Semua status' || letter.status === stat.status).length; return <div key={stat.status} className="flex items-center justify-between gap-3 rounded-xl border border-line/80 bg-[#fbfcfb] px-3.5 py-3"><span className="flex items-center gap-2.5"><span className={`grid size-9 place-items-center rounded-lg ${stat.color}`}><Icon name={stat.icon} size={17} /></span><span className="text-sm font-semibold text-ink">{stat.title}</span></span><span className="font-display text-xl font-extrabold tabular-nums">{count}</span></div> })}</div><button className={`${primary} mt-5 w-full rounded-xl`} onClick={() => { setFilter('Semua status'); setQuery(''); setOrder('Terbaru'); go('Kelola Pengajuan') }}>Buka semua pengajuan<Icon name="arrow" size={16} /></button></section>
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
          <div className="h-32 overflow-hidden bg-linear-to-br from-[#1b5945] via-[#4b8a6b] to-[#c7dfcd] sm:h-40"><img src="https://digiletter.marooners.my.id/template/assets/img/pages/profile-banner.png" alt="" className="h-full w-full object-cover" onError={event => { event.currentTarget.style.display = 'none' }} /></div>
          <div className="px-4 pb-5 sm:px-6"><div className="relative -mt-10 mb-3 grid size-20 place-items-center overflow-hidden rounded-full border-4 border-white bg-brand-soft font-display text-xl font-extrabold text-brand-deep shadow-md sm:size-24">{admin ? 'AD' : 'YM'}{!admin && <img src="https://digiletter.marooners.my.id/storage/foto-mahasiswa/user_profile.png" alt="Foto Yayan Mulyana" className="absolute inset-0 h-full w-full object-cover" onError={event => { event.currentTarget.style.display = 'none' }} />}</div><h3 className="font-display text-xl font-extrabold tracking-[-.025em]">{admin ? 'Admin Persuratan Teknik Lingkungan' : profile.name}</h3><div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-muted"><span className="inline-flex items-center gap-1.5"><Icon name={admin ? 'brief' : 'grad'} size={16} className="text-brand" />{admin ? 'Administrator' : 'Mahasiswa'}</span><span className="inline-flex items-center gap-1.5"><Icon name="brief" size={16} className="text-brand" />Universitas Singaperbangsa Karawang</span>{!admin && <span className="inline-flex items-center gap-1.5"><Icon name="calendar" size={16} className="text-brand" />Bergabung Juli 2024</span>}</div></div>
        </section>
        <section className="mt-5" aria-labelledby="profile-about"><div className="mb-3 flex items-center gap-2"><span className="h-5 w-1 rounded-full bg-brand" /><h3 id="profile-about" className="font-display text-base font-extrabold">Tentang</h3></div><dl className="grid gap-2.5 sm:grid-cols-2">{profileFields.map(([label, value]) => <div key={label} className="rounded-xl border border-line/80 bg-[#fbfcfb] px-3.5 py-3"><dt className="text-[11px] font-bold tracking-[.08em] text-muted uppercase">{label}</dt><dd className="mt-1 text-sm font-semibold text-ink">{value}</dd></div>)}</dl></section>
        <section className="mt-5" aria-labelledby="profile-contact"><div className="mb-3 flex items-center gap-2"><span className="h-5 w-1 rounded-full bg-brand" /><h3 id="profile-contact" className="font-display text-base font-extrabold">Kontak</h3></div><div className="flex items-center gap-3 rounded-xl border border-line/80 bg-[#fbfcfb] px-3.5 py-3"><span className="grid size-9 shrink-0 place-items-center rounded-lg bg-brand-soft text-brand"><Icon name="info" size={17} /></span><div><p className="text-xs font-bold tracking-[.08em] text-muted uppercase">Kontak</p><p className="mt-1 text-sm font-semibold text-ink">Belum tersedia</p></div></div></section>
      </div>
        : <><section className="mb-5 rounded-2xl border border-[#d7e7dc] bg-linear-to-br from-[#f2f8f3] to-white p-4 sm:p-5" aria-label="Ringkasan surat"><div className="flex items-start gap-3"><span className={`grid size-12 shrink-0 place-items-center rounded-xl ${services[modal.type].color}`}><Icon name={services[modal.type].icon} size={22} /></span><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center justify-between gap-2"><p className="text-xs font-bold tracking-[.1em] text-muted uppercase">Status pengajuan</p><StatusBadge status={modal.status} /></div><h3 className="mt-2 font-display text-lg leading-6 font-extrabold tracking-[-.02em] text-ink">{services[modal.type].name}</h3><p className="mt-2 inline-flex rounded-lg border border-line bg-white px-2.5 py-1 font-mono text-xs font-semibold tracking-wide text-muted">{modal.id}</p></div></div></section>
        <dl className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">{[['Nama Mahasiswa', modal.name], ['NPM', modal.npm], ['Program Studi', modal.prodi], ['Tanggal Pengajuan', dateText(modal.date)], ...(modal.updated ? [[modal.status === 'Disetujui' ? 'Tanggal Persetujuan' : 'Tanggal Penolakan', dateText(modal.updated)]] : []), ...(modal.target ? [['Instansi Tujuan', modal.target]] : []), ...(modal.purpose ? [['Keperluan', modal.purpose]] : [])].map(([label, value]) => <div key={label} className="min-w-0 rounded-xl border border-line/80 bg-white p-3.5"><dt className="text-[11px] font-bold tracking-[.08em] text-muted uppercase">{label}</dt><dd className="mt-1.5 text-sm leading-5 font-semibold text-ink wrap-break-word">{value}</dd></div>)}</dl>
        {modal.reason && <div className="mt-4 rounded-xl border border-[#f2c9d0] bg-[#fff2f4] p-4 text-sm text-[#98233d]"><p className="flex items-center gap-2 font-bold"><Icon name="reject" size={18} />Alasan penolakan</p><p className="mt-2 leading-6 wrap-anywhere">{modal.reason}</p></div>}
        {admin && modal.status === 'Diproses' && <AdminDecision key={modal.id} onDecision={(status, reason) => decide(modal, status, reason)} />}
        {modal.status === 'Disetujui' && <><button className={`${primary} mt-5 min-h-12 w-full rounded-xl text-base`} onClick={() => download(modal)}><Icon name="download" size={18} />Unduh PDF Contoh</button><p className="mt-2 flex items-start gap-2 text-xs leading-5 text-muted"><Icon name="info" size={15} className="mt-0.5 shrink-0" />PDF yang diunduh merupakan dokumen contoh untuk prototipe.</p></>}</>}
    </Modal>}
  </div>
}

export default App
