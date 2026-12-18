/**
 * Rahnaward Hospital — Feedback Worker (Cloudflare Workers + KV)
 * Secrets (Wrangler/Dashboard): BOT_TOKEN, ADMIN_CHAT_ID, ADMIN_KEY
 * KV binding name: FB
 *
 * App endpoints:
 *   POST /api/message  { userId, name?, text }
 *   GET  /api/messages?userId=...
 *   POST /api/telegram  (webhook from Telegram)
 *   GET  /admin?key=ADMIN_KEY  (optional simple admin)
 */
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const cors = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    };
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });

    try {
      if (url.pathname === "/api/message" && request.method === "POST") {
        return json(await handleMessage(request, env), cors);
      }
      if (url.pathname === "/api/messages" && request.method === "GET") {
        return json(await handleList(url, env), cors);
      }
      if (url.pathname === "/api/telegram" && request.method === "POST") {
        return json(await handleTelegram(request, env), cors);
      }
      if (url.pathname === "/admin") {
        return await handleAdmin(url, request, env, cors);
      }
      if (url.pathname === "/setup-webhook") {
        return json(await setupWebhook(url, env), cors);
      }
      return json({ ok: true, service: "rahnaward-feedback" }, cors);
    } catch (e) {
      return json({ ok: false, error: String(e.message || e) }, cors, 500);
    }
  },
};

function json(data, cors, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...cors },
  });
}

async function handleMessage(request, env) {
  const body = await request.json();
  const userId = String(body.userId || "").slice(0, 64);
  const text = String(body.text || "").trim().slice(0, 2000);
  const name = String(body.name || "").trim().slice(0, 80);
  if (!userId || !text) return { ok: false, error: "missing userId/text" };

  const msg = { id: crypto.randomUUID(), who: "user", text, name, at: Date.now() };
  const key = "u:" + userId;
  const thread = (await env.FB.get(key, "json")) || [];
  thread.push(msg);
  await env.FB.put(key, JSON.stringify(thread.slice(-100)));

  // index of users
  const idx = (await env.FB.get("index", "json")) || [];
  if (!idx.includes(userId)) {
    idx.unshift(userId);
    await env.FB.put("index", JSON.stringify(idx.slice(0, 500)));
  }

  const notify =
    "💬 پیام جدید از اپ\n" +
    "کد کاربر: " + userId + "\n" +
    (name ? "نام: " + name + "\n" : "") +
    "متن:\n" + text + "\n\n" +
    "برای پاسخ، روی این پیام Reply بزنید یا بفرستید:\n" +
    "/reply " + userId + " متن جواب";

  await tg(env, "sendMessage", {
    chat_id: env.ADMIN_CHAT_ID,
    text: notify,
  });

  return { ok: true, message: msg };
}

async function handleList(url, env) {
  const userId = String(url.searchParams.get("userId") || "").slice(0, 64);
  if (!userId) return { ok: false, error: "missing userId" };
  const thread = (await env.FB.get("u:" + userId, "json")) || [];
  return { ok: true, messages: thread };
}

async function handleTelegram(request, env) {
  const update = await request.json();
  const message = update.message || update.edited_message;
  if (!message || !message.text) return { ok: true };

  // only admin
  const chatId = String(message.chat && message.chat.id);
  if (chatId !== String(env.ADMIN_CHAT_ID)) return { ok: true };

  const text = message.text.trim();

  // /reply USERID message
  let userId = null;
  let replyText = null;
  const m = text.match(/^\/reply\s+(\S+)\s+([\s\S]+)$/i);
  if (m) {
    userId = m[1];
    replyText = m[2].trim();
  } else if (message.reply_to_message && message.reply_to_message.text) {
    const src = message.reply_to_message.text;
    const idm = src.match(/کد کاربر:\s*(\S+)/);
    if (idm) {
      userId = idm[1];
      replyText = text;
    }
  }

  if (!userId || !replyText) {
    if (text === "/start") {
      await tg(env, "sendMessage", {
        chat_id: env.ADMIN_CHAT_ID,
        text: "ربات بازخورد رهنورد فعال است.\nجواب: Reply روی پیام کاربر یا\n/reply USERID متن",
      });
    }
    return { ok: true };
  }

  const key = "u:" + userId;
  const thread = (await env.FB.get(key, "json")) || [];
  thread.push({ id: crypto.randomUUID(), who: "admin", text: replyText, at: Date.now() });
  await env.FB.put(key, JSON.stringify(thread.slice(-100)));

  await tg(env, "sendMessage", {
    chat_id: env.ADMIN_CHAT_ID,
    text: "✅ جواب برای کاربر " + userId + " ثبت شد و در اپ نشان داده می‌شود.",
  });
  return { ok: true, replied: true };
}

async function handleAdmin(url, request, env, cors) {
  const key = url.searchParams.get("key") || "";
  if (!env.ADMIN_KEY || key !== env.ADMIN_KEY) {
    return json({ ok: false, error: "unauthorized" }, cors, 401);
  }
  const idx = (await env.FB.get("index", "json")) || [];
  const users = [];
  for (const id of idx.slice(0, 50)) {
    const thread = (await env.FB.get("u:" + id, "json")) || [];
    users.push({ userId: id, count: thread.length, last: thread[thread.length - 1] || null });
  }
  return json({ ok: true, users }, cors);
}

async function setupWebhook(url, env) {
  const base = url.origin;
  const hook = base + "/api/telegram";
  const r = await tg(env, "setWebhook", { url: hook });
  return { ok: true, webhook: hook, telegram: r };
}

async function tg(env, method, payload) {
  const r = await fetch("https://api.telegram.org/bot" + env.BOT_TOKEN + "/" + method, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return r.json();
}
