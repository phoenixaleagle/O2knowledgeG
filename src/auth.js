export function isAuthorized(req, message) {
  const secret = process.env.TELEGRAM_WEBHOOK_SECRET;
  const groupId = process.env.TELEGRAM_GROUP_ID;

  if (!secret || !groupId) return false;

  if (req.headers["x-telegram-bot-api-secret-token"] !== secret) {
    return false;
  }

  if (!message?.chat || !message?.from) return false;

  if (!["group", "supergroup"].includes(message.chat.type)) {
    return false;
  }

  if (String(message.chat.id) !== String(groupId)) {
    return false;
  }

  if (message.from.is_bot) return false;

  return true;
}
