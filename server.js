const fs = require("fs");
const https = require("https");
const express = require("express");

const app = express();

// Sertifikat SSL
const options = {
    key: fs.readFileSync("key.pem"),
    cert: fs.readFileSync("cert.pem"),
};

// Middleware test
app.get("/", (req, res) => {
    res.send("Hello World via HTTPS!");
});

// Jalankan server HTTPS di port 443
https.createServer(options, app).listen(8000, () => {
    console.log("HTTPS Server running at https://localhost");
});
