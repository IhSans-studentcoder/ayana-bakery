# Progres Proyek - Ayana Bakery

Terakhir diperbarui: 12 November 2026  
Posisi saat ini: **Step 1 - Landing Page (Menunggu Konfirmasi Pengguna)**

## Checklist
- [x] Inisiasi (data usaha & desain terkumpul)
- [ ] STEP 1 - Landing page
  - [x] Hero (Headline, ambient glow, trust stats, & visual showcase)
  - [x] About (Kisah Rp50.000, 3 pilar kualitas, foto Master Baker)
  - [x] Service (6 kartu produk & layanan homemade bakery)
  - [x] Berita/Post (3 kartu artikel dapur & edukasi patisserie)
  - [x] Contact + Google Maps (Form konsultasi, info toko, Google Maps embed)
  - [x] Responsif & aksesibilitas dicek (Mobile drawer, layout fluid)
  - [ ] Dikonfirmasi pengguna
- [ ] STEP 2 - User management & dashboard
  - [ ] Apps Script (code.gs, setup.gs) + inisiasi tabel
  - [ ] Login & register
  - [ ] Role admin & user
  - [ ] Dashboard: manajemen user, manajemen role, CRUD berita
  - [ ] Upload media lokal
  - [ ] Dikonfirmasi pengguna
- [ ] STEP 3 - Pemesanan (opsional / dilewati)
  - [ ] Dikonfirmasi pengguna
- [ ] STEP 4 - Deploy & maintenance
  - [ ] Deploy ke Vercel
  - [ ] Dikonfirmasi pengguna

## Catatan & Keputusan
- Mengadopsi Design Token dari panduan `artisanal_warmth/DESIGN.md`: font *Playfair Display* & *Plus Jakarta Sans*, palet warna hangat emas kue (`#C59B4B`), caramelized amber (`#81542B`), background clotted cream (`#FDF9F3`), dan dark roast ink (`#1C1C18`).
- Seluruh data profil usaha terpusat di `src/config/site.ts` sehingga mudah disesuaikan.
- Aset gambar dummy dan logo resmi Ayana Bakery tersimpan rapi di `public/images/`.
- Verifikasi build `npm run build` sukses 100% tanpa error (*production ready*).
  np      
## Panduan Aset Gambar Dummy (`public/images/`)
Berikut daftar gambar placeholder lokal dan resolusi rekomendasinya:
1. `logo.png` / `logo.jpg`: Logo Ayana Bakery (Rekomendasi: 512x512px transparan atau lingkaran).
2. `hero-showcase.png`: Showcase roti artisanal & pastry hangat keemasan (Rekomendasi: 1200x1500px, rasio 4:5).
3. `about-baker.png`: Master Baker meracik adonan sourdough (Rekomendasi: 1000x1200px, rasio 4:5 atau 1:1).
4. `specialty-pastry.png`: Aneka pastry dan viennoiserie berlapis mentega (Rekomendasi: 800x600px, rasio 4:3).
5. `cafe-interior.png`: Suasana sudut kafe & etalase roti Ayana (Rekomendasi: 800x500px, rasio 16:10).

## Cara Menjalankan & Menguji Secara Lokal
1. Server lokal saat ini sudah aktif di [http://localhost:3000](http://localhost:3000).
2. Jika server dimatikan, jalankan:
   ```bash
   npm run dev
   # atau untuk production preview
   npm run build
   npm run start
   ```
3. Buka peramban (browser) di [http://localhost:3000](http://localhost:3000).
