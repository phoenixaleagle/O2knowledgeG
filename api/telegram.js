import { isAuthorized } from "../src/auth.js";
import { processMessage } from "../src/bot.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const message = req.body?.message;

  if (!isAuthorized(req, message)) {
    return res.status(401).json({ ok: false, error: "Unauthorized" });
  }

  try {
    await processMessage(message);
    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error("Bot error:", error.message);
    return res.status(200).json({ ok: false });
  }
}
