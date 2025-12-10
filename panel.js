const express = require("express");
const fs = require("fs");
const app = express();

app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  const current = JSON.parse(fs.readFileSync("settings.json", "utf8"));

  res.send(`
    <h2>Auto Post Settings</h2>
    <form method="POST" action="/save">
      <label>Chat ID Grup:</label><br>
      <input name="chat_id" value="${current.chat_id}" style="width:300px;"><br><br>

      <label>Interval Posting (menit):</label><br>
      <input name="interval" type="number" value="${current.interval / 60000}"><br><br>

      <button type="submit">Simpan</button>
    </form>
  `);
});

app.post("/save", (req, res) => {
  const newSettings = {
    chat_id: req.body.chat_id,
    interval: parseInt(req.body.interval) * 60000
  };

  fs.writeFileSync("settings.json", JSON.stringify(newSettings, null, 2));

  res.send("<h3>Settings berhasil disimpan!</h3><a href='/'>Kembali</a>");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Panel aktif di port:", PORT));
