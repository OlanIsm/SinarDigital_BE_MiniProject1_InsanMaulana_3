// src/routes/index.js
const express = require("express");
const router = express.Router();
const apiRoutes = require("./apiRoutes");

// Route Home- Syarat Route ke-3
router.get("/", (req, res) => {
  res.json({
    message: "Selamat Datang di API Estimator Tabungan Impian",
    cara_pakai: "Kirim POST request ke /api/tabungan/calculate",
  });
});

//akses: http://localhost:3000/api/tabungan/calculate
router.use("/api/tabungan", apiRoutes);

module.exports = router;
