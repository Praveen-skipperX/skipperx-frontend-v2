const ENQUIRY_ENDPOINT =
  "https://script.google.com/macros/s/AKfycbxIn1J4p9yjt_XPLy_JpmuBvX-FvRdoZrhTYJYAxAGhnHMXQX8zuAfsKmtWV4x6joMJ/exec";

const hits = new Map();

function clientIp(req) {
  const forwarded = req.headers["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.length > 0) {
    return forwarded.split(",")[0].trim();
  }
  return req.socket?.remoteAddress || "unknown";
}

function isRateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((time) => now - time < 60_000);
  if (recent.length >= 8) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

function isAllowedRequest(req) {
  const site = req.headers["sec-fetch-site"];
  if (site === "same-origin") return true;

  const origin = req.headers.origin;
  if (typeof origin !== "string" || origin.length === 0) return false;

  let host = "";
  try {
    host = new URL(origin).hostname;
  } catch {
    return false;
  }

  return (
    host === "dev.skipperx.in" ||
    host === "skipperx.in" ||
    host === "www.skipperx.in" ||
    host === "localhost" ||
    host.endsWith(".vercel.app")
  );
}

function text(value, max) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

function fieldsFrom(body) {
  const source = body && typeof body === "object" ? body : {};
  return {
    name: text(source.name, 80),
    firstName: text(source.firstName, 80),
    email: text(source.email, 120),
    phone: text(source.phone, 20),
    interest: text(source.interest, 80),
    question: text(source.question, 500),
    source: text(source.source, 80),
  };
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ result: "error" });
  }

  if (!isAllowedRequest(req) || isRateLimited(clientIp(req))) {
    return res.status(403).json({ result: "error" });
  }

  const fields = fieldsFrom(req.body);
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email);
  const sourceOk = fields.source === "" || fields.source.startsWith("/");
  if (!fields.name || !emailOk || !fields.phone || !sourceOk) {
    return res.status(400).json({ result: "error" });
  }

  const upstream = await fetch(ENQUIRY_ENDPOINT, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams(fields),
    redirect: "follow",
  });

  if (!upstream.ok) {
    return res.status(502).json({ result: "error" });
  }

  const result = await upstream.json().catch(() => null);
  if (!result || result.result !== "success") {
    return res.status(502).json({ result: "error" });
  }

  return res.status(200).json({ result: "success" });
}
