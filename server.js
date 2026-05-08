const express = require('express');
const cons = require('cors');
const db = require('./db');
const app = express();

app.use(cons());
app.use(express.json());

app.get("/siswa", (req, res => {
    const sql = `
    select
    siswa.nama,
    perusahaan.nama_perusahaan,
    pembimbing.nama_pembimbing

    from siswa

    join perusahaan
    on siswa.perusahaan_id = perusahaan.perusahaan_id

    join pembimbing
    on siswa.pembimbing_id = pembimbing.pembimbing_id
    `;

    db.query(sql, (error, result) => {
        if (error) {
            return res.jason(error);
        }

        res.jason(result);
    });
}));

app.listen(3000, () => {
    console.log("Server running on port 3000");
}); 