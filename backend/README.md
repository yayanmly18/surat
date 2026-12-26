# Backend Persuratan Teknik Lingkungan

Backend ini menyediakan JSON API versi `/api/v1` untuk aplikasi React. Autentikasi browser menggunakan sesi Laravel dan cookie Sanctum, dengan perlindungan CSRF. Pengguna memiliki peran `student` atau `admin`; pendaftaran publik selalu membuat akun mahasiswa.

## Menjalankan secara lokal

Persyaratan saat ini: PHP 8.2+, Composer 2+, MySQL 8+ atau MariaDB yang kompatibel, dan ekstensi PDO MySQL.

```powershell
cd backend
composer install
Copy-Item .env.example .env
php artisan key:generate
php artisan migrate
php artisan serve --host=localhost --port=8000
```

Konfigurasi contoh memakai MySQL di `127.0.0.1:3306`. Nyalakan MySQL dari XAMPP, lalu jalankan skrip [`database/create_database.sql`](database/create_database.sql) sekali dari phpMyAdmin atau klien MySQL. Setelah itu, `php artisan migrate` membuat tabel dari migration Laravel.

Unduhan PDF yang mempertahankan tata letak DOCX memerlukan Microsoft Word di Windows atau LibreOffice di server. Untuk hosting Linux, pasang LibreOffice dan isi `LIBREOFFICE_PATH` pada `.env` bila executable tidak berada di `/usr/bin/libreoffice` atau `/usr/bin/soffice`. Hosting yang tidak mengizinkan pemasangan executable tidak dapat merender PDF secara langsung; unduhan akan tetap berupa DOCX.

Frontend Vite berjalan di `http://localhost:5173` (atau `http://localhost:8443` pada workspace IDE ini); gunakan host `localhost` untuk frontend dan API agar cookie sesi tetap satu site. Atur `FRONTEND_URLS` dan `SANCTUM_STATEFUL_DOMAINS` pada `.env` bila port atau domain berubah. Jangan commit file `.env` atau kredensial database.

Buat akun administrator dari terminal; endpoint pendaftaran publik tidak dapat memberi role admin:

```powershell
php artisan app:admin:create
```

Untuk database lokal pengembangan, `php artisan db:seed` membuat akun demo admin (`admin.persuratan@example.com`) dan mahasiswa (NPM `2310631170057`). Tetapkan `DEMO_ADMIN_PASSWORD` dan `DEMO_STUDENT_PASSWORD` di `.env` sebelum menjalankan seeder. Seeder hanya berjalan ketika `APP_ENV=local`.

Password reset memakai mailer Laravel. Pada konfigurasi lokal `MAIL_MAILER=log`, tautan reset ditulis ke `storage/logs/laravel.log`. Produksi perlu SMTP terverifikasi, HTTPS, `APP_DEBUG=false`, dan domain SPA yang tepat.

## Endpoint utama

| Method | Endpoint | Akses |
| --- | --- | --- |
| POST | `/api/v1/auth/register` | Publik, akun mahasiswa |
| POST | `/api/v1/auth/login` | Publik, rate limited |
| POST | `/api/v1/auth/forgot-password` | Publik, respons tidak membocorkan keberadaan akun |
| POST | `/api/v1/auth/reset-password` | Publik, token email |
| GET | `/api/v1/auth/me` | Pengguna masuk |
| POST | `/api/v1/auth/logout` | Pengguna masuk |
| GET, POST | `/api/v1/applications` | Mahasiswa; admin dapat membaca semua |
| GET | `/api/v1/applications/{reference}` | Pemilik pengajuan atau admin |
| GET | `/api/v1/admin/dashboard` | Admin |
| GET | `/api/v1/admin/students` | Admin |
| GET | `/api/v1/admin/applications` | Admin |
| PATCH | `/api/v1/admin/applications/{reference}/decision` | Admin |

Jenis surat: `internship`, `active_student`, `research`. Status internal: `pending`, `approved`, `rejected`. Keputusan hanya dapat dibuat sekali; setiap pengajuan dan keputusan dicatat dalam `application_events`.

## Catatan SPA

Sebelum login/register, frontend perlu meminta `GET http://localhost:8000/sanctum/csrf-cookie`, lalu mengirim request dengan credentials dan header `X-XSRF-TOKEN`. Tidak ada bearer token yang disimpan di `localStorage`.
