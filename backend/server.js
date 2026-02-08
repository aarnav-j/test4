const express = require("express");
const path = require("path");

const app = express();
const PORT = 3007;

/* ================= MIDDLEWARE ================= */
app.use(express.json());

// Log every request (debug truth serum)
app.use((req, res, next) => {
    console.log("➡️", req.method, req.url);
    next();
});

/* ================= IN-MEMORY STORE ================= */
let deviceData = {};

/* ================= API ROUTES (FIRST) ================= */

// ESP32s SEND data here
app.post("/api/sensor-data", (req, res) => {
    deviceData = {
        ...req.body,
        timestamp: new Date().toISOString()
    };
    res.json({ ok: true });
});

// Dashboard FETCHES data here
app.get("/api/data", (req, res) => {
    res.json(deviceData);
});

/* ================= STATIC FRONTEND (AFTER API) ================= */
app.use(express.static(path.join(__dirname, "public")));

// Browser root
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

/* ================= START SERVER ================= */
app.listen(PORT, () => {
    console.log("✅ SERVER RUNNING ON http://localhost:" + PORT);
});
