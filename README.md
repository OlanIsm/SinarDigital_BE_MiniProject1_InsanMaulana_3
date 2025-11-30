# Estimator Tabungan Impian (Backend Mini Project)

Project ini adalah aplikasi backend sederhana berbasis Express.js untuk menghitung estimasi waktu menabung demi mencapai target pembelian barang impian.

## Fitur Utama

- **Hitung Estimasi:** Mengkalkulasi berapa bulan harus menabung berdasarkan gaji dan pengeluaran.
- **Riwayat Perhitungan:** Menyimpan hasil perhitungan ke dalam file JSON (`data.json`).
- **Tema Unik:** Fokus pada manajemen finansial sederhana (Financial Planner).

## Prasyarat

- Node.js telah terinstall.

## Cara Install & Menjalankan

1. Clone repository ini.
2. Buka terminal di folder project.
3. Install dependencies:

   npm install

4. Setup file .env
   Duplicate file .env.example lalu rename menjadi .env
   Isi PORT (default: 3000).

5. Jalankan server
   npm start

Dokumentasi API

1. Calculate Savings (POST)

Digunakan untuk memproses input dan menghitung estimasi.

    URL: /api/tabungan/calculate
    Method: POST

    Body (JSON):
    {
        "nama": "Nama Barang",
        "target_harga": 10000000,
        "gaji": 5000000,
        "pengeluaran": 2000000
    }

2. Lihat History (GET)

Melihat semua data yang pernah dihitung.

    URL: /api/tabungan/history
    Method: GET
