/**
 * Enquiry endpoint — Vercel Serverless Function (zero dependencies).
 *
 * POST /api/enquiry  (JSON or form-encoded)
 *   name, phone, postcode            required
 *   email, notes, issue, roofType, urgency, page   optional
 *   _hp                              honeypot — must be empty
 *
 * Environment variables (set in Vercel → Project → Settings → Environment Variables):
 *   RESEND_API_KEY     Resend API key
 *   ENQUIRY_TO_EMAIL   Inbox that receives leads (comma-separate for several)
 *   ENQUIRY_FROM_EMAIL Optional sender, e.g. "Website <enquiries@your-verified-domain>".
 *                      Defaults to "Website Enquiries <onboarding@resend.dev>".
 *
 * If RESEND_API_KEY or ENQUIRY_TO_EMAIL is missing, the function runs in
 * demo mode and returns HTTP 200 { ok: true, mode: "demo" } without sending.
 */

function clean(v, max) {
  if (v == null) return "";
  if (Array.isArray(v)) v = v[0];
  return String(v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max || 500);
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}

async function readBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string") {
    try { return JSON.parse(req.body); } catch (e) {
      return Object.fromEntries(new URLSearchParams(req.body));
    }
  }
  var raw = "";
  for await (const chunk of req) raw += chunk;
  if (!raw) return {};
  try { return JSON.parse(raw); } catch (e) {
    return Object.fromEntries(new URLSearchParams(raw));
  }
}

function leadEmailHtml(d, brand) {
  var rows = [
    ["Name", d.name], ["Phone", d.phone], ["Postcode", d.postcode], ["Email", d.email],
    ["Issue", d.issue], ["Roof type", d.roofType], ["Urgency", d.urgency], ["Notes", d.notes], ["Page", d.page]
  ].filter(function (r) { return r[1]; });
  var urgent = /emergency/i.test(d.urgency);
  return '<!doctype html><html><body style="margin:0;padding:24px;background:#F5F4F0;font-family:Arial,Helvetica,sans-serif;color:#1C242B">' +
    '<div style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e3dfd6">' +
    '<div style="background:#1C242B;color:#F5F4F0;padding:20px 24px;border-bottom:5px solid #C84B31">' +
    '<div style="font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#f08a72">New website enquiry</div>' +
    '<div style="font-size:22px;font-weight:bold;margin-top:4px">' + esc(brand) + '</div></div>' +
    (urgent ? '<div style="background:#fbeeea;color:#A63B25;padding:10px 24px;font-weight:bold">⚠ Marked as emergency — please respond quickly</div>' : '') +
    '<table style="width:100%;border-collapse:collapse;font-size:15px">' +
    rows.map(function (r) {
      var val = r[0] === "Phone"
        ? '<a href="tel:' + esc(r[1].replace(/[^\d+]/g, "")) + '" style="color:#C84B31">' + esc(r[1]) + '</a>'
        : r[0] === "Email"
          ? '<a href="mailto:' + esc(r[1]) + '" style="color:#C84B31">' + esc(r[1]) + '</a>'
          : esc(r[1]).replace(/\n/g, "<br>");
      return '<tr><td style="padding:10px 24px;border-bottom:1px solid #eee;color:#55606a;width:120px;vertical-align:top">' + esc(r[0]) +
        '</td><td style="padding:10px 24px;border-bottom:1px solid #eee;font-weight:bold;vertical-align:top">' + val + '</td></tr>';
    }).join("") +
    '</table><div style="padding:14px 24px;font-size:12px;color:#7a838b">Sent from the website inspection request form.</div></div></body></html>';
}

function leadEmailText(d) {
  return [["Name", d.name], ["Phone", d.phone], ["Postcode", d.postcode], ["Email", d.email],
    ["Issue", d.issue], ["Roof type", d.roofType], ["Urgency", d.urgency], ["Notes", d.notes], ["Page", d.page]]
    .filter(function (r) { return r[1]; })
    .map(function (r) { return r[0] + ": " + r[1]; }).join("\n");
}

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method === "GET") {
    var configured = Boolean(process.env.RESEND_API_KEY && process.env.ENQUIRY_TO_EMAIL);
    return res.status(200).json({ ok: true, service: "enquiry", mode: configured ? "live" : "demo" });
  }
  if (req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  var body;
  try { body = await readBody(req); } catch (e) { body = {}; }
  if (!body || typeof body !== "object") body = {};

  // Honeypot: bots fill hidden fields. Pretend success, send nothing.
  if (clean(body._hp)) {
    return res.status(200).json({ ok: true, mode: "filtered" });
  }

  var d = {
    name: clean(body.name, 120),
    phone: clean(body.phone, 40),
    postcode: clean(body.postcode, 12).toUpperCase(),
    email: clean(body.email, 160),
    notes: clean(body.notes, 2000),
    issue: clean(body.issue, 120),
    roofType: clean(body.roofType, 120),
    urgency: clean(body.urgency, 120),
    page: clean(body.page, 300)
  };

  var errors = [];
  if (d.name.length < 2) errors.push("name");
  if (d.phone.replace(/\D/g, "").length < 7) errors.push("phone");
  if (d.postcode.length < 2) errors.push("postcode");
  if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) errors.push("email");
  if (errors.length) {
    return res.status(400).json({ ok: false, error: "Please check the highlighted fields.", fields: errors });
  }

  var apiKey = process.env.RESEND_API_KEY;
  var to = process.env.ENQUIRY_TO_EMAIL;
  if (!apiKey || !to) {
    return res.status(200).json({
      ok: true,
      mode: "demo",
      message: "Enquiry received in demo mode. Set RESEND_API_KEY and ENQUIRY_TO_EMAIL to send lead emails."
    });
  }

  var brand = process.env.ENQUIRY_BRAND_NAME || "Website";
  var from = process.env.ENQUIRY_FROM_EMAIL || "Website Enquiries <onboarding@resend.dev>";
  var urgent = /emergency/i.test(d.urgency);
  var payload = {
    from: from,
    to: to.split(",").map(function (s) { return s.trim(); }).filter(Boolean),
    subject: (urgent ? "EMERGENCY: " : "") + "Inspection request — " + d.name + " (" + d.postcode + ")",
    html: leadEmailHtml(d, brand),
    text: leadEmailText(d)
  };
  if (d.email) payload.reply_to = d.email;

  try {
    var r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "Authorization": "Bearer " + apiKey, "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    var out = await r.json().catch(function () { return {}; });
    if (!r.ok) {
      console.error("[enquiry] Resend error", r.status, out && out.message);
      return res.status(502).json({ ok: false, error: "Could not send enquiry email." });
    }
    return res.status(200).json({ ok: true, mode: "live", id: out.id || null });
  } catch (e) {
    console.error("[enquiry] send failed", e && e.message);
    return res.status(502).json({ ok: false, error: "Could not send enquiry email." });
  }
};
