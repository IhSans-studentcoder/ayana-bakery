# Progres Proyek - Ayana Bakery

Terakhir diperbarui: 1 Desember 2026  
Posisi saat ini: **Step 2 - User Management, Dashboard & Database Google Spreadsheet (Menunggu Konfirmasi Pengguna)**

## Checklist
- [x] Inisiasi (data usaha & desain terkumpul)
- [x] STEP 1 - Landing page
  - [x] Hero (Headline roti rumahan, ambient glow, trust stats `20+` varian, & tombol pesan via WA)
  - [x] About (Kisah Rp50.000, 3 pilar kualitas, foto proses pembuatan roti)
  - [x] Service (6 kartu layanan skala rumahan: roti harian/bekal, pastry, pesan antar WA, titip jual minimarket & kantin sekolah, bolu/kue, cookies/snack box)
  - [x] Berita/Post di landing page (dihapus sesuai permintaan pengguna agar fokus ke penjualan langsung & info usaha)
  - [x] Contact + Google Maps (Form pesan cepat langsung terhubung ke WhatsApp, alamat Jl. Makrik No. 40 Bojong Rawalumbu Kota Bekasi, nomor WA `+62 877-7420-2356`, & Google Maps embed)
  - [x] Responsif & aksesibilitas dicek
  - [x] Dikonfirmasi pengguna (lanjut ke Step 2)
- [ ] STEP 2 - User management & dashboard
  - [x] Apps Script (`code.gs`, `setup.gs`) + fungsi idempoten `initTables()`
  - [x] Login (`/login`) & Register (`/register`) dengan hash `bcryptjs` & cookie `httpOnly` (`jose`)
  - [x] Role `admin` & `user` (`is_system`) + proteksi middleware & server
  - [x] Dashboard (`/dashboard`): manajemen user, manajemen role, CRUD produk roti, CRUD berita/info, & ganti password
  - [x] Upload media ke Google Drive (`src/lib/storage.ts` + `code.gs`, link Drive disimpan di Spreadsheet; fallback lokal `public/uploads/` jika offline)
  - [x] Panduan setup di `documentation/SETUP.md`
  - [ ] Dikonfirmasi pengguna
- [ ] STEP 3 - Pemesanan (opsional / dilewati)
  - [ ] Dikonfirmasi pengguna
- [ ] STEP 4 - Deploy & maintenance
  - [ ] Deploy ke Vercel
  - [ ] Dikonfirmasi pengguna

## Catatan & Keputusan
- Sesuai pilihan pengguna pada Step 2, Dashboard menyediakan **keduanya**: **CRUD Produk Roti** (tampil di katalog menu halaman utama) dan **CRUD Berita & Info** (tersedia di dashboard + halaman detail `/berita/[slug]` saat status `published`).
- Seluruh rahasia (`APPS_SCRIPT_URL`, `APPS_SCRIPT_SECRET`, `JWT_SECRET`), `code.gs`, `setup.gs`, dan `public/uploads/*` sudah masuk `.gitignore`.
- Katalog produk di halaman utama memakai fallback starter produk jika koneksi Google Apps Script di `.env.local` belum diisi.
- Media yang diunggah lewat dashboard kini otomatis disimpan ke folder Google Drive `Ayana Bakery Media` via Apps Script dan link gambarnya disimpan di Spreadsheet (sudah siap untuk deploy ke Vercel tanpa kehilangan file).

## Cara Menjalankan & Menguji Secara Lokal
1. Ikuti panduan di `documentation/SETUP.md` untuk menghubungkan Google Spreadsheet & mengisi `.env.local`.
2. Jalankan `npm run dev`, lalu buka [http://localhost:3000](http://localhost:3000).
3. Login admin di `/login` dengan `admin@gmail.com` / `123456` (segera ganti password setelah login).
