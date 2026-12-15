# KiraOT — Sistem Pengiraan Elaun OT & Slip Staf

**KiraOT** ialah aplikasi web ringkas dan mesra pengguna untuk membantu pasukan HR atau pemilik perniagaan mengira elaun kerja lebih masa (**Overtime / OT**) pekerja dengan pantas mengikut kadar gandaan **Akta Kerja 1955**, mengurus kadar gaji sejam staf, serta menjana slip OT rasmi dalam format PDF.

## Pautan Aplikasi (Live App)

Anda boleh terus mencuba dan menggunakan aplikasi ini melalui pautan berikut:

- **Buka KiraOT:** [https://ais-pre-xcwpbaf22s6wmgjppxqayq-759910934406.asia-east1.run.app](https://ais-pre-xcwpbaf22s6wmgjppxqayq-759910934406.asia-east1.run.app)

---

## Ciri-Ciri Utama

- **Dashboard Ringkas:** Paparan bajet keseluruhan OT (RM), jumlah jam OT terkumpul, status staf (*Selesai* atau *Belum Kira*), carian nama/jawatan, dan penapis status.
- **Borang Auto-Kira OT:**
  - Pilih staf dan kadar asas sejam dikemaskini secara automatik.
  - Dua mod input masa: **Taip Jumlah Jam** atau **Waktu Mula & Tamat**.
  - Sokongan kadar gandaan mengikut jenis hari:
    - **Hari Biasa:** `1.5x`
    - **Hari Rehat:** `2.0x`
    - **Cuti Umum:** `3.0x`
  - Kiraan jumlah keseluruhan dipaparkan secara langsung (*live preview*) setiap kali sesi ditambah atau dipadam.
- **Slip Elaun OT Rasmi:**
  - Paparan pecahan sesi mengikut tarikh, jenis hari, jam, dan jumlah elaun.
  - Butang **Salin Ringkasan** untuk menyalin teks ringkasan ke papan klip (clipboard).
  - Butang **Eksport PDF** untuk mencetak atau menyimpan slip sebagai PDF.
- **Senarai Staf & Tetapan Kadar:** Tambah staf baharu, kemas kini jawatan, ubah kadar asas sejam (`RM/jam`), atau padam rekod staf.
- **Dwibahasa (BM | EN):** Tukar bahasa antara Bahasa Melayu dan Bahasa Inggeris pada bila-bila masa di bahagian atas skrin.
- **Mesra Mudah Alih & Desktop:** Susun atur automatik untuk skrin telefon tanpa skrol ke tepi serta paparan jadual lengkap di desktop.
- **Simpanan Automatik:** Semua rekod staf dan kiraan OT disimpan secara automatik dalam pelayar web (`localStorage`).

---

## Cara Guna Secara Ringkas

1. Buka pautan aplikasi KiraOT di atas.
2. Pergi ke **Senarai Staf** untuk menyemak, menambah, atau mengemas kini kadar asas sejam setiap staf.
3. Di **Dashboard**, tekan butang **Kira OT** pada mana-mana staf yang belum dikira (atau tekan butang **+ Kira OT** di bahagian atas).
4. Masukkan tarikh, jenis hari (`1.5x`, `2.0x`, atau `3.0x`), dan jumlah jam atau waktu mula/tamat, kemudian tekan **Tambah Sesi OT**.
5. Tekan **Simpan & Tandakan Selesai** setelah selesai.
6. Klik **Lihat Slip** di Dashboard untuk menyalin ringkasan atau mengeksport slip rasmi ke PDF.

---

## Teknologi Yang Digunakan

- **React 19** & **TypeScript**
- **Vite**
- **Tailwind CSS v4**
- **Lucide React** (ikon)

---

## Cara Jalankan Secara Lokal (Untuk Pembangun)

Jika anda ingin menjalankan projek ini di komputer anda sendiri:

```bash
# 1. Pasang semua pakej yang diperlukan
npm install

# 2. Jalankan pelayan pembangunan (development server)
npm run dev
```

Aplikasi akan berjalan di `http://localhost:3000`.
