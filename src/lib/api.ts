const apiBase = import.meta.env.VITE_API_URL ?? 'http://localhost:8000/api/v1'
const apiOrigin = new URL(apiBase).origin

export class ApiError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'ApiError'
  }
}

function xsrfToken(): string | undefined {
  const cookie = document.cookie.split('; ').find(value => value.startsWith('XSRF-TOKEN='))
  return cookie ? decodeURIComponent(cookie.slice('XSRF-TOKEN='.length)) : undefined
}

async function ensureCsrfCookie(): Promise<void> {
  const response = await fetch(`${apiOrigin}/sanctum/csrf-cookie`, { credentials: 'include', headers: { Accept: 'application/json' } })
  if (!response.ok) throw new ApiError('Tidak dapat menyiapkan sesi aman. Pastikan Laravel berjalan di localhost:8000.')
}

export async function apiRequest<T>(path: string, options: { method?: string; body?: unknown } = {}): Promise<T> {
  const method = options.method ?? 'GET'
  const mutating = !['GET', 'HEAD', 'OPTIONS'].includes(method.toUpperCase())
  const isPublicAuthEndpoint = /^\/auth\/(login|register|forgot-password|reset-password)/.test(path)
  const bearerToken = isPublicAuthEndpoint ? null : sessionStorage.getItem('digiletter-token')
  if (mutating) await ensureCsrfCookie()

  const headers: Record<string, string> = { Accept: 'application/json' }
  if (options.body !== undefined && !(options.body instanceof FormData)) headers['Content-Type'] = 'application/json'
  if (bearerToken) headers.Authorization = `Bearer ${bearerToken}`
  if (mutating) {
    const token = xsrfToken()
    if (token) headers['X-XSRF-TOKEN'] = token
  }

  let response: Response
  try {
    response = await fetch(`${apiBase}${path}`, {
      method,
      credentials: 'include',
      headers,
      ...(options.body === undefined ? {} : { body: options.body instanceof FormData ? options.body : JSON.stringify(options.body) }),
    })
  } catch {
    throw new ApiError('Server Laravel belum bisa dijangkau. Pastikan berjalan di localhost:8000.')
  }

  const payload = await response.json().catch(() => ({})) as { message?: string; data?: T }
  if (!response.ok) {
    if (response.status === 401 && !isPublicAuthEndpoint && sessionStorage.getItem('digiletter-role')) {
      window.dispatchEvent(new Event('digiletter:session-expired'))
      throw new ApiError('Sesi login berakhir. Silakan masuk kembali.')
    }
    throw new ApiError(payload.message ?? 'Permintaan gagal. Periksa data dan coba lagi.')
  }
  return (payload.data ?? payload) as T
}
