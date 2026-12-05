# Panduan Setup Database Google Spreadsheet & Aplikasi Lokal - Ayana Bakery

Dokumen ini menjelaskan cara menghubungkan website Ayana Bakery dengan **Google Spreadsheet** sebagai database melalui **Google Apps Script**.

> **Mengapa lewat server Next.js dan tidak langsung dari browser?**  
> Supaya spreadsheet Anda tidak bisa diakses atau diubah sembarang orang dari browser. Hanya server Next.js yang memegang kunci rahasia (`APPS_SCRIPT_SECRET`) di `.env.local` (*brankas kecil* aplikasi).

---

## 1. Siapkan Google Spreadsheet & Apps Script

1. Buka [Google Sheets](https://sheets.google.com) dan buat spreadsheet baru, misalnya beri nama **`Database Ayana Bakery`**.
2. Di menu atas spreadsheet, klik **Extensions (Ekstensi) > Apps Script**.
3. Di editor Apps Script yang terbuka:
   - Pada file bawaan `Code.gs` (atau `code.gs`), hapus isinya lalu **salin seluruh isi file `code.gs`** dari folder utama proyek ini.
   - Klik ikon **+** di sebelah *Files* > pilih **Script**, beri nama `setup` (menjadi `setup.gs`), lalu **salin seluruh isi file `setup.gs`** dari folder utama proyek ini.
   - Simpan keduanya (`Ctrl + S`).

---

## 2. Simpan Kunci Rahasia di Script Properties

1. Di editor Apps Script, klik ikon gerigi **Project Settings (Setelan Project)** di panel kiri.
2. Gulir ke bagian **Script Properties**, lalu klik **Add script property**.
3. Isi:
   - **Property:** `APPS_SCRIPT_SECRET`
   - **Value:** buat kata sandi/token rahasia yang panjang & unik (misalnya `ayana_rahasia_2026_bekasi_987654`).
4. Klik **Save script properties**.

---

## 3. Jalankan Fungsi Inisiasi Tabel (`initTables`)

1. Kembali ke tab **Editor** dan buka file `setup.gs`.
2. Di toolbar atas (sebelah tombol *Run* / *Debug*), pilih fungsi **`initTables`**.
3. Klik **Run**.
4. Saat pertama kali dijalankan, Google akan meminta izin (*Authorization required*). Klik **Review permissions** > pilih akun Google Anda > jika muncul peringatan *"Google hasn't verified this app"*, klik **Advanced** > **Go to ... (unsafe)** > **Allow**.
5. Setelah selesai, cek Google Spreadsheet dan Google Drive Anda:
   - Di Spreadsheet, empat sheet otomatis terbuat (`Roles`, `Users`, `News`, `Products`).
   - Di Google Drive, folder **`Ayana Bakery Media`** otomatis dibuat untuk menyimpan foto produk dan berita, serta ID-nya disimpan di *Script Properties* (`GDRIVE_FOLDER_ID`).

> `initTables()` bersifat **idempoten** (aman dijalankan ulang berkali-kali tanpa membuat data ganda). Jika Anda memperbarui `code.gs` dan `setup.gs` untuk fitur Google Drive, jalankan `initTables()` sekali lagi untuk menyetujui izin akses Google Drive (`DriveApp`).

---

## 4. Deploy Apps Script sebagai Web App

1. Di kanan atas editor Apps Script, klik **Deploy > New deployment**.
2. Klik ikon gerigi di samping *Select type* lalu pilih **Web app**.
3. Isi pengaturan berikut:
   - **Description:** `Ayana Bakery API v1`
   - **Execute as:** **Me** (akun Google Anda)
   - **Who has access:** **Anyone** *(tetap aman karena setiap permintaan wajib menyertakan `APPS_SCRIPT_SECRET`)*
4. Klik **Deploy**, lalu salin **Web app URL** yang muncul (berakhiran `/exec`).

### Cara Memperbarui Deployment Saat Kode Berubah
Jika nanti ada perubahan pada `code.gs` atau `setup.gs`:
1. Simpan perubahan di editor Apps Script.
2. Klik **Deploy > Manage deployments**.
3. Klik ikon pensil (**Edit**) pada deployment aktif, ubah *Version* menjadi **New version**, lalu klik **Deploy**. URL `/exec` tetap sama.

---

## 5. Isi File `.env.local`

Buka file `.env.local` di root proyek (jika belum ada, salin dari `.env.example`), lalu isi:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
APPS_SCRIPT_URL=https://script.google.com/macros/s/TEMPEL_URL_EXEC_ANDA/exec
APPS_SCRIPT_SECRET=SAMAKAN_DENGAN_SCRIPT_PROPERTIES_ANDA
JWT_SECRET=isi_string_acak_minimal_32_karakter
```

---

## 6. Akun Admin Awal & Peringatan Keamanan

- **Email:** `admin@gmail.com`
- **Password awal:** `123456` (disimpan sebagai hash terenkripsi, bukan teks polos)

> [!WARNING]
> **WAJIB:** Segera ganti password akun admin awal ini melalui menu **Dashboard > Ganti Password** sebelum website dipublikasikan ke internet!

---

## 7. Penyimpanan Media di Google Drive

- Gambar yang diunggah lewat dashboard (foto produk roti & thumbnail berita) **otomatis dikirim ke folder `Ayana Bakery Media` di Google Drive** melalui Google Apps Script (`code.gs`), disetel akses lihat publik (*Anyone with the link*), dan link gambarnya (`https://drive.google.com/thumbnail?id=...&sz=w1600`) disimpan di Google Spreadsheet.
- Dengan skema ini, gambar tetap aman dan tampil baik di komputer lokal maupun setelah di-deploy ke **Vercel** (tidak hilang saat server restart).
- Jika suatu produk/berita dihapus atau fotonya diganti, file gambar lama di Google Drive otomatis dipindahkan ke *Trash* (Tempat Sampah).
