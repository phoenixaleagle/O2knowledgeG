import { askGemini } from "./ai.js";

const TELEGRAM_API = `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}`;

export async function sendTelegramMessage(chatId, text, replyToMessageId) {
  const response = await fetch(`${TELEGRAM_API}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text: text.slice(0, 4096),
      reply_to_message_id: replyToMessageId,
      allow_sending_without_reply: true
    })
  });

  const data = await response.json();

  if (!response.ok || !data.ok) {
    throw new Error(data.description || "Telegram sendMessage failed");
  }

  return data;
}

export async function processMessage(message) {
  if (!message?.text || !message.text.trim()) return;

  if (message.text.startsWith("/")) return;

  const answer = await askGemini(message.text);

  await sendTelegramMessage(
    message.chat.id,
    answer,
    message.message_id
  );
}
