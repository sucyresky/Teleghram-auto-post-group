const { Telegraf } = require("telegraf");
const fs = require("fs");

const bot = new Telegraf(process.env.BOT_TOKEN);

function loadSettings() {
  const data = fs.readFileSync("settings.json", "utf8");
  return JSON.parse(data);
}

async function startAutoPost() {
  let config = loadSettings();
  console.log("Auto post dimulai...");
  console.log("Chat ID:", config.chat_id);
  console.log("Interval:", config.interval);

  setInterval(async () => {
    let { chat_id } = loadSettings(); // baca ulang tiap interval
    if (!chat_id) return;

    try {
      await bot.telegram.sendMessage(chat_id, "⏰ Auto posting aktif!");
      console.log("Pesan terkirim ke:", chat_id);
    } catch (e) {
      console.log("Gagal kirim:", e.message);
    }
  }, config.interval);
}

bot.launch().then(() => startAutoPost());
console.log("Bot Telegram aktif...");
