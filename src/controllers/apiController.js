// src/controllers/apiController.js
const fs = require("fs");
const path = require("path");

// Path ke file database JSON
const dataPath = path.join(__dirname, "../data/data.json");

// Helper Function: Baca Data (Arrow Function)
const getData = () => {
  const jsonData = fs.readFileSync(dataPath);
  return JSON.parse(jsonData);
};

// Helper Function: Tulis Data
const saveData = (data) => {
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
};

exports.calculateSavings = (req, res) => {
  try {
    // 1. Ambil data dari input user (req.body)
    const { nama, target_harga, gaji, pengeluaran } = req.body;

    // 2. Logika Validasi Sederhana
    if (!nama || !target_harga || !gaji || !pengeluaran) {
      return res.status(400).json({ error: "Semua data harus diisi bro!" });
    }

    // 3. LOGIKA UTAMA (Syarat fungsi JS & Math)
    const sisaUang = Number(gaji) - Number(pengeluaran);

    // Cek kalo tekor
    if (sisaUang <= 0) {
      return res.status(200).json({
        message:
          "Waduh, pengeluaran lo lebih gede atau pas-pasan sama gaji. Gak bisa nabung bro :(",
        sisa_uang: sisaUang,
      });
    }

    // Hitung berapa bulan butuh nabung (Math.ceil buat pembulatan ke atas)
    const durasiBulan = Math.ceil(Number(target_harga) / sisaUang);

    // 4. Bungkus hasil jadi object
    const hasilHitung = {
      id: Date.now(), // ID unik pake waktu
      nama_barang: nama,
      harga_barang: Number(target_harga),
      gaji_bulanan: Number(gaji),
      bisa_nabung_perbulan: sisaUang,
      estimasi_waktu: `${durasiBulan} Bulan`,
      created_at: new Date().toISOString(),
    };

    // 5. Simpan ke JSON
    const currentData = getData();
    currentData.push(hasilHitung);
    saveData(currentData);

    // 6. Kirim respon ke user
    res.status(201).json({
      status: "success",
      message: "Perhitungan berhasil!",
      data: hasilHitung,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

//Lihat semua history
exports.getHistory = (req, res) => {
  const data = getData();
  res.status(200).json(data);
};
