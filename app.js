const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const statusEl = document.getElementById("status");
const outputEl = document.getElementById("output");

if (!SpeechRecognition) {
  outputEl.textContent = "Browser Anda tidak mendukung Web Speech API.";
} else {
  const rec = new SpeechRecognition();
  rec.lang = "id-ID";
  rec.interimResults = false;
  rec.continuous = true;

  rec.onstart = () => {
    statusEl.textContent = "Status: mendengarkan...";
    startBtn.disabled = true;
    stopBtn.disabled = false;
  };

  rec.onend = () => {
    statusEl.textContent = "Status: idle";
    startBtn.disabled = false;
    stopBtn.disabled = true;
  };

  // === EVENT RESULT ===
  rec.onresult = (event) => {
    const text = event.results[event.resultIndex][0].transcript;
    outputEl.textContent = text;

    // === KIRIM KE TELEGRAM ===
    sendToTelegram(text);
  };

  startBtn.onclick = () => {
    try { rec.start(); } catch (e) { console.error(e); }
  };

  stopBtn.onclick = () => rec.stop();
}

// === FUNGSI KIRIM TELEGRAM ===
function sendToTelegram(text) {
  const token = "8094088254:AAHhx11hS3pBMyWrqjxKrd3oeRbA3joeB5cYOUR_TELEGRAM_BOT_TOKEN";   // ganti dengan token bot kamu
  const chatId = "1389280044";             // ganti dengan chat id kamu
  const url = `https://api.telegram.org/bot${token}/sendMessage`;

  fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text: "Hasil ucapan: " + text
    })
  })
  .then(res => console.log("Telegram response:", res.status))
  .catch(err => console.error("Telegram upload failed:", err));
}
