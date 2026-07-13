import "server-only";

const TOKEN = process.env.ALERT_TELEGRAM_TOKEN;
const CHAT_ID = process.env.ALERT_TELEGRAM_CHAT_ID;

export async function alert(title: string, body: string): Promise<void> {
  console.error(`[ALERT] ${title}\n${body}`);

  if (!TOKEN || !CHAT_ID) return;

  try {
    await fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text: `*${title}*\n\n${body}`,
        parse_mode: "Markdown",
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
  } catch {
    // The ONLY correct place to swallow, because console.error already ran.
  }
}
