const express = require("express");
const app = express();
const routes = require("./routes/index");

// Middleware
app.use(express.json()); // Buat baca JSON
app.use(express.urlencoded({ extended: true })); // Buat baca form input

// Routing
app.use("/", routes);

module.exports = app;
