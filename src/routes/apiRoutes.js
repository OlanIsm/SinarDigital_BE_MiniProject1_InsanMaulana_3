// src/routes/apiRoutes.js
const express = require("express");
const router = express.Router();
const apiController = require("../controllers/apiController");

// Route 1: POST buat ngitung (Create)
router.post("/calculate", apiController.calculateSavings);

// Route 2: GET buat liat history (Read)
router.get("/history", apiController.getHistory);

module.exports = router;
