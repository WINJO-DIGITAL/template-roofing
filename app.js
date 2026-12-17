/* =====================================================================
   Roofing & Exterior template — app.js
   Reads window.SITE_CONFIG and fills the page. No dependencies.
   ===================================================================== */
(function () {
  "use strict";
  var C = window.SITE_CONFIG || {};

  function get(path) {
    return path.split(".").reduce(function (o, k) { return o == null ? undefined : o[k]; }, C);
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function icon(name) { return '<svg class="ico" aria-hidden="true"><use href="#i-' + esc(name) + '"/></svg>'; }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  var contact = C.contact || {};
  var telHref = "tel:" + (contact.phoneTel || "");
  var waBase = "https://wa.me/" + (contact.whatsappNumber || "");
  var defaultWa = waBase + "?text=" + encodeURIComponent("Hi " + ((C.brand || {}).shortName || "") + ", I'd like to book a free roof inspection.");

  /* ---- Theme -------------------------------------------------------- */
  var t = C.theme || {};
  var rootStyle = document.documentElement.style;
  var themeMap = { slate: "--slate", slateDeep: "--slate-deep", stone: "--stone", stoneDark: "--stone-dark", accent: "--accent", accentDark: "--accent-dark", fontHeading: "--font-heading", fontBody: "--font-body" };
  Object.keys(themeMap).forEach(function (k) { if (t[k]) rootStyle.setProperty(themeMap[k], t[k]); });

  /* ---- Simple text bindings --------------------------------------- */
  $all("[data-cfg]").forEach(function (el) {
    var v = get(el.getAttribute("data-cfg"));
    if (v != null) el.textContent = v;
  });
  $all("[data-tel]").forEach(function (a) { a.setAttribute("href", telHref); });
  $all("[data-wa]").forEach(function (a) { a.setAttribute("href", defaultWa); });

  /* ---- Feature switches ------------------------------------------- */
  var f = C.features || {};
  $all("[data-feature]").forEach(function (el) {
    var key = el.getAttribute("data-feature");
    if (key === "preview") { if (!((C.template || {}).isPreview)) el.hidden = true; return; }
    if (f[key] === false) el.hidden = true;
  });

  /* ---- Brand / title ---------------------------------------------- */
  var brand = C.brand || {};

  /* ---- Photography ------------------------------------------------- */
  var imgs = C.images || {};
  function setImg(sel, cfg) {
    var el = $(sel);
    if (el && cfg && cfg.src) { el.src = cfg.src; if (cfg.alt != null && el.alt !== "") el.alt = cfg.alt; }
  }
  setImg("#hero-photo", imgs.hero);
  setImg("#report-photo", imgs.report);

  /* ---- Hero points ------------------------------------------------ */
  var hp = $("#hero-points");
  if (hp) hp.innerHTML = ((C.hero || {}).points || []).map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("");

  /* ---- Trust ------------------------------------------------------ */
  var tg = $("#trust-grid");
  if (tg) tg.innerHTML = (C.trust || []).map(function (x) {
    return '<div class="trust-item"><div class="trust-icon">' + icon(x.icon) + '</div><div><h3>' + esc(x.title) + '</h3><p>' + esc(x.text) + '</p></div></div>';
  }).join("");

  /* ---- Services --------------------------------------------------- */
  var sg = $("#services-grid");
  if (sg) sg.innerHTML = (C.services || []).map(function (s) {
    return '<article class="service-card"><div class="service-icon">' + icon(s.icon) + '</div><h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + '</p>' +
      (f.triage === false ? '' : '<a class="card-link" href="#triage">Get a free inspection →</a>') + '</article>';
  }).join("");

  /* ---- Process ---------------------------------------------------- */
  var pg = $("#process-grid");
  if (pg) pg.innerHTML = (C.process || []).map(function (p) {
    return '<li><h3>' + esc(p.title) + '</h3><p>' + esc(p.text) + '</p></li>';
  }).join("");

  /* ---- Projects (custom SVG illustrations) ------------------------ */
  function projectArt(kind) {
    var sky = '<rect width="320" height="200" fill="#dfe6ea"/>';
    var wall = '<rect x="50" y="110" width="220" height="90" fill="#efe9dd"/><rect x="50" y="110" width="220" height="90" fill="none" stroke="#cfc6b4"/>';
    var windows = '<rect x="75" y="135" width="40" height="40" fill="#9fb4c2"/><rect x="205" y="135" width="40" height="40" fill="#9fb4c2"/><rect x="140" y="140" width="40" height="60" fill="#3a4650"/>';
    var ground = '<rect x="0" y="190" width="320" height="10" fill="#b9c4a8"/>';
    var pitched = function (fill, line) {
      var s = '<path d="M30 118 160 32l130 86v6H30z" fill="' + fill + '"/>';
      for (var y = 50; y < 118; y += 14) {
        var half = (y - 32) * (130 / 86);
        s += '<path d="M' + (160 - half) + ' ' + y + 'h' + (half * 2) + '" stroke="' + line + '" stroke-width="1.5"/>';
      }
      s += '<path d="M26 122 160 30l134 92" fill="none" stroke="#C84B31" stroke-width="6" stroke-linejoin="round"/>';
      return s;
    };
    var art = sky;
    if (kind === "flat") {
      art += '<rect x="60" y="70" width="200" height="130" fill="#efe9dd"/><rect x="52" y="60" width="216" height="16" rx="3" fill="#2f3a43"/><rect x="52" y="60" width="216" height="5" fill="#4a5966"/>' +
        '<rect x="90" y="110" width="60" height="50" fill="#9fb4c2"/><rect x="180" y="120" width="45" height="80" fill="#3a4650"/>';
    } else if (kind === "chimney") {
      art += wall + windows + pitched("#5a6772", "#6e7c88") + '<rect x="205" y="40" width="34" height="60" fill="#9a5a45"/><rect x="200" y="34" width="44" height="10" fill="#7d4636"/><path d="M200 92h44" stroke="#b9bcc0" stroke-width="5"/>';
    } else if (kind === "gutter") {
      art += wall + windows + pitched("#7a4a3a", "#8e5a48") + '<rect x="34" y="118" width="252" height="12" fill="#f4f2ec" stroke="#cfc6b4"/><rect x="36" y="128" width="248" height="9" rx="4" fill="#2f3a43"/><rect x="270" y="134" width="7" height="66" fill="#2f3a43"/>';
    } else if (kind === "storm") {
      art += '<g fill="#9aa7b1"><ellipse cx="80" cy="40" rx="40" ry="16"/><ellipse cx="110" cy="34" rx="30" ry="18"/><ellipse cx="250" cy="36" rx="36" ry="15"/></g>';
      art += wall + windows + pitched("#6b4a40", "#805a4e") + '<path d="M118 80l14-8 6 10-14 8z" fill="#3d2a25"/><path d="M60 60l-6 14M250 70l-6 14M270 100l-6 14" stroke="#6f8fa6" stroke-width="2.5" stroke-linecap="round"/>';
    } else if (kind === "tile") {
      art += wall + windows + pitched("#a4523a", "#b8634a") + '<path d="M30 124 160 36M290 124 160 36" stroke="#2f3a43" stroke-width="5"/>';
    } else {
      art += wall + windows + pitched("#4f5c67", "#63717d");
    }
    art += ground;
    return '<svg class="project-art" viewBox="0 0 320 200" role="img" aria-label="Illustration of a house roof">' + art + '</svg>';
  }
  var prg = $("#projects-grid");
  if (prg) prg.innerHTML = (C.projects || []).map(function (p) {
    return '<article class="project-card">' + (p.image ? '<img class="project-art" src="' + esc(p.image) + '" alt="' + esc(p.alt || p.title) + '" width="1200" height="900" decoding="async">' : projectArt(p.art)) + '<div class="project-body"><span class="project-tag">' + esc(p.tag) + '</span><h3>' + esc(p.title) + '</h3>' +
      '<p class="project-place">' + icon("pin") + esc(p.place) + '</p><p>' + esc(p.text) + '</p></div></article>';
  }).join("");

  /* ---- Reviews ---------------------------------------------------- */
  var rg = $("#reviews-grid");
  if (rg) rg.innerHTML = (((C.reviews || {}).items) || []).map(function (r) {
    return '<article class="review-card"><div class="stars" aria-label="5 out of 5 stars">★★★★★</div><blockquote>“' + esc(r.text) + '”</blockquote><footer>' + esc(r.name) + '<span>' + esc(r.place) + ' · example review</span></footer></article>';
  }).join("");

  /* ---- Areas ------------------------------------------------------ */
  var ag = $("#areas-list");
  if (ag) ag.innerHTML = (((C.areas || {}).towns) || []).map(function (a) {
    return '<li>' + icon("pin") + esc(a) + '</li>';
  }).join("");

  /* ---- FAQ -------------------------------------------------------- */
  var fg = $("#faq-list");
  if (fg) fg.innerHTML = (C.faqs || []).map(function (q) {
    return '<details><summary>' + esc(q.q) + '</summary><p>' + esc(q.a) + '</p></details>';
  }).join("");

  /* ---- Footer year ------------------------------------------------ */
  var y = $("#year"); if (y) y.textContent = new Date().getFullYear();

  /* ---- Structured data ------------------------------------------- */
  var towns = ((C.areas || {}).towns) || [];
  var biz = {
    "@context": "https://schema.org",
    "@type": "RoofingContractor",
    "name": brand.name,
    "description": (C.hero || {}).sub,
    "url": brand.url,
    "telephone": contact.phoneTel,
    "email": contact.email,
    "image": (brand.url || "") + "/og-image.png",
    "priceRange": "££",
    "address": { "@type": "PostalAddress", "addressLocality": contact.baseTown, "addressRegion": contact.addressRegion, "addressCountry": "GB" },
    "areaServed": towns.map(function (n) { return { "@type": "City", "name": n }; }),
    "makesOffer": (C.services || []).map(function (s) { return { "@type": "Offer", "itemOffered": { "@type": "Service", "name": s.title, "description": s.text } }; })
  };
  var faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": (C.faqs || []).map(function (q) { return { "@type": "Question", "name": q.q, "acceptedAnswer": { "@type": "Answer", "text": q.a } }; })
  };
  var lb = $("#ld-business"); if (lb) lb.textContent = JSON.stringify(biz);
  var lf = $("#ld-faq"); if (lf) lf.textContent = JSON.stringify(faqLd);

  /* ---- Triage ----------------------------------------------------- */
  var T = C.triage || {};
  var form = $("#triage-form");
  if (form && f.triage !== false) {
    var state = { issue: "", style: "", urgency: "", step: 1 };
    var labels = { issue: {}, style: {}, urgency: {} };

    function choice(group, item, type) {
      labels[group][item.id] = item.label;
      return '<label class="choice"><input type="radio" name="' + group + '" value="' + esc(item.id) + '">' +
        (item.icon ? '<span class="c-ico">' + icon(item.icon) + '</span>' : '') +
        '<span><strong>' + esc(item.label) + '</strong>' + (item.hint ? '<small>' + esc(item.hint) + '</small>' : '') + '</span></label>';
    }
    $("#issue-choices").innerHTML = (T.issues || []).map(function (i) { return choice("issue", i); }).join("");
    $("#style-choices").innerHTML = (T.styles || []).map(function (i) { return choice("style", i); }).join("");
    $("#urgency-choices").innerHTML = (T.urgency || []).map(function (i) { return choice("urgency", i); }).join("");

    form.addEventListener("change", function (e) {
      if (e.target.name && state.hasOwnProperty(e.target.name) && e.target.name !== "step") {
        state[e.target.name] = e.target.value;
        var fs = e.target.closest("fieldset"); if (fs) $("[data-error]", fs).hidden = true;
      }
    });

    var back = $("#triage-back"), next = $("#triage-next"), nav = $("#triage-nav");

    function show(step) {
      state.step = step;
      $all(".triage-step", form).forEach(function (el) { el.hidden = Number(el.getAttribute("data-step")) !== step; });
      $all("[data-step-dot]").forEach(function (d) {
        var n = Number(d.getAttribute("data-step-dot"));
        d.classList.toggle("is-active", n === step || (step === 5 && n === 4));
        d.classList.toggle("is-done", n < step);
      });
      back.hidden = step === 1;
      nav.hidden = step === 5;
      next.textContent = step === 4 ? "Prepare my request" : "Continue";
      if (step === 4) $("#triage-summary").innerHTML = summaryHtml();
    }

    function summaryHtml(extra) {
      var rows = [["Issue", labels.issue[state.issue]], ["Roof type", labels.style[state.style]], ["Urgency", labels.urgency[state.urgency]]];
      if (extra) rows = rows.concat(extra);
      return "<dl>" + rows.filter(function (r) { return r[1]; }).map(function (r) { return "<dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd>"; }).join("") + "</dl>";
    }

    function valid(step) {
      var fs = $('.triage-step[data-step="' + step + '"]', form);
      var ok = true;
      if (step === 1) ok = !!state.issue;
      if (step === 2) ok = !!state.style;
      if (step === 3) ok = !!state.urgency;
      if (step === 4) {
        ok = ["name", "phone", "postcode"].every(function (n) { return form.elements[n].value.trim().length > 1; });
      }
      $("[data-error]", fs).hidden = ok;
      return ok;
    }

    function finish() {
      var d = { name: form.elements.name.value.trim(), phone: form.elements.phone.value.trim(), postcode: form.elements.postcode.value.trim().toUpperCase(), email: form.elements.email.value.trim(), notes: form.elements.notes.value.trim() };
      var extra = [["Name", d.name], ["Phone", d.phone], ["Postcode", d.postcode], ["Email", d.email], ["Notes", d.notes]];
      $("#done-summary").innerHTML = summaryHtml(extra);
      $("#done-reco").textContent = (T.recommendations || {})[state.issue] || "We'll be in touch to arrange your free inspection.";
      var msg = "Hi " + (brand.shortName || "") + ", I'd like to book a free roof inspection.\n\n" +
        "Issue: " + (labels.issue[state.issue] || "") + "\n" +
        "Roof type: " + (labels.style[state.style] || "") + "\n" +
        "Urgency: " + (labels.urgency[state.urgency] || "") + "\n" +
        "Name: " + d.name + "\nPhone: " + d.phone + "\nPostcode: " + d.postcode +
        (d.email ? "\nEmail: " + d.email : "") + (d.notes ? "\nNotes: " + d.notes : "") +
        "\n\nI'll send photos of the problem here if I have them.";
      $("#done-whatsapp").setAttribute("href", waBase + "?text=" + encodeURIComponent(msg));
      sendEnquiry({
        name: d.name, phone: d.phone, postcode: d.postcode, email: d.email, notes: d.notes,
        issue: labels.issue[state.issue] || "", roofType: labels.style[state.style] || "", urgency: labels.urgency[state.urgency] || "",
        _hp: form.elements._hp ? form.elements._hp.value : "",
        page: location.href
      });
      show(5);
      var h = $(".triage-done h3"); if (h) h.focus();
    }

    function sendEnquiry(payload) {
      var status = $("#send-status"), title = $("#done-title");
      var endpoint = (C.enquiry || {}).endpoint || "/api/enquiry";
      if (status) status.textContent = "Sending your request…";
      if (title) title.textContent = "Sending your request…";
      next.disabled = true;
      fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" }, body: JSON.stringify(payload) })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok && j.ok !== false, body: j }; }); })
        .then(function (res) {
          if (!res.ok) throw new Error("send failed");
          if (title) title.textContent = "Thanks — your inspection request has been sent";
          if (status) status.textContent = res.body.mode === "demo"
            ? "Demo mode: the email service isn't connected yet, so no email was sent. Use WhatsApp or call to get in touch."
            : "We've received your details and will be in touch shortly. You can also send photos on WhatsApp.";
        })
        .catch(function () {
          if (title) title.textContent = "Your inspection request is ready";
          if (status) status.textContent = "Sorry, we couldn't send the form just now. Please send it on WhatsApp or call us using the buttons below.";
        })
        .then(function () { next.disabled = false; });
    }

    next.addEventListener("click", function () {
      if (!valid(state.step)) return;
      if (state.step === 4) finish(); else show(state.step + 1);
    });
    back.addEventListener("click", function () { if (state.step > 1) show(state.step - 1); });
    form.addEventListener("submit", function (e) { e.preventDefault(); next.click(); });
    $("#triage-restart").addEventListener("click", function () {
      form.reset(); state = { issue: "", style: "", urgency: "", step: 1 }; show(1);
    });
    show(1);
  }
})();
