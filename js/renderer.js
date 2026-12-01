/* Modular DOM Renderer + Interactive Preview Modal + Showcase Picker */

window.GEMRIDGE_RENDERER = (function () {
  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function valOrCall(v, profile) {
    return typeof v === "function" ? v(profile) : v;
  }

  function cleanTelHref(phone) {
    const digits = String(phone || "").replace(/[^\d+]/g, "");
    return digits ? `tel:${digits}` : "#contact";
  }

  function whatsappHref(profile, text) {
    const digits = String(profile.phone || "").replace(/\D/g, "");
    if (!digits || digits.length < 10) return "";
    const intl = digits.length === 10 && profile.market === "ratnagiri" ? `91${digits}` : digits;
    return `https://wa.me/${intl}?text=${encodeURIComponent(text)}`;
  }

  function renderPreviewSite(resolved) {
    const { template: tpl, profile } = resolved;
    document.body.className = `theme-${tpl.id}`;
    document.title = `${profile.name}${profile.city ? ` — ${profile.city}` : ""} | ${profile.categoryLabel}`;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute("content", valOrCall(tpl.subheadline, profile));

    const banner = document.getElementById("previewBanner");
    const bannerText = document.getElementById("previewBannerText");
    if (banner) {
      banner.classList.toggle("hidden", Boolean(profile.hideBanner));
      if (bannerText) {
        bannerText.innerHTML = `Concept website preview prepared for <strong>${esc(profile.name)}</strong> (${esc(tpl.shortLabel)}) by Gemridge`;
      }
    }

    const services = profile.services || valOrCall(tpl.services, profile);
    const specs = profile.specs || valOrCall(tpl.specs, profile);
    const reviews = profile.reviews || valOrCall(tpl.reviews, profile);
    const faqs = profile.faqs || valOrCall(tpl.faqs, profile);
    const stats = valOrCall(tpl.stats, profile);
    const eyebrow = valOrCall(tpl.eyebrow, profile);
    const headline = profile.tagline || valOrCall(tpl.headline, profile);
    const subheadline = valOrCall(tpl.subheadline, profile);
    const waUrl = profile.market === "ratnagiri"
      ? whatsappHref(profile, `Namaskar ${profile.name}! I saw your website and wanted to inquire.`)
      : "";

    const root = document.getElementById("appRoot");
    root.innerHTML = `
      <header class="site-header">
        <div class="container nav-bar">
          <a href="#top" class="brand-lockup">
            <span class="brand-mark">${esc(profile.initials)}</span>
            <span class="brand-text">
              <span class="brand-name">${esc(profile.name)}</span>
              <span class="brand-loc">${esc(profile.city ? `${profile.city}${profile.state ? `, ${profile.state}` : ""}` : profile.categoryLabel)}</span>
            </span>
          </a>
          <nav class="nav-links" aria-label="Primary navigation">
            <a href="#services">Services</a>
            <a href="#highlights">Why Us</a>
            <a href="#reviews">Reviews</a>
            <a href="#faq">FAQ</a>
            <a href="#contact">Contact</a>
          </nav>
          <div class="nav-actions">
            ${profile.phone ? `<a class="nav-phone" href="${esc(cleanTelHref(profile.phone))}">${esc(profile.phone)}</a>` : ""}
            <button type="button" class="btn btn-primary js-open-modal" data-service="${esc(tpl.ctaPrimary)}">${esc(tpl.ctaPrimary)}</button>
          </div>
        </div>
      </header>

      <main id="top">
        <section class="hero-section">
          <div class="container hero-grid">
            <div>
              <span class="hero-eyebrow"><span class="hero-eyebrow-dot"></span>${esc(eyebrow)}</span>
              <h1 class="hero-title">${esc(headline)}</h1>
              <p class="hero-sub">${esc(subheadline)}</p>
              <div class="hero-cta-row">
                <button type="button" class="btn btn-primary js-open-modal">${esc(tpl.ctaPrimary)}</button>
                ${waUrl
                  ? `<a class="btn btn-outline" href="${esc(waUrl)}" target="_blank" rel="noopener">WhatsApp Inquiry</a>`
                  : `<a class="btn btn-outline" href="#services">${esc(tpl.ctaSecondary)}</a>`}
              </div>
              <div class="hero-trust-row">
                ${stats.map((st) => `
                  <div class="trust-item">
                    <strong>${esc(st.value)}</strong>
                    <span>${esc(st.label)}</span>
                  </div>
                `).join("")}
              </div>
            </div>
            <div class="hero-visual-card">
              <div class="hero-art-box">${tpl.heroArt(profile)}</div>
              <div class="hero-card-meta">
                <div>
                  <div class="hero-card-badge">${esc(profile.name)}</div>
                  <div class="hero-card-sub">${esc(profile.categoryLabel)} · ${esc(profile.city || "Local")}</div>
                </div>
                <button type="button" class="btn btn-primary js-open-modal" style="padding:0.5rem 0.9rem;font-size:0.82rem;">Inquire Now</button>
              </div>
            </div>
          </div>
        </section>

        <section id="services" class="section">
          <div class="container">
            <div class="section-head">
              <div>
                <span class="section-kicker">Services &amp; Specialties</span>
                <h2 class="section-title">${esc(tpl.servicesTitle)}</h2>
              </div>
              <p class="section-lead">${esc(valOrCall(tpl.servicesSubtitle, profile))}</p>
            </div>
            <div class="services-grid">
              ${services.map((svc, idx) => `
                <article class="service-card">
                  <div class="service-top">
                    <span class="service-num">0${idx + 1}</span>
                    ${svc.tag ? `<span class="service-tag">${esc(svc.tag)}</span>` : ""}
                  </div>
                  <h3>${esc(svc.title)}</h3>
                  <p>${esc(svc.desc)}</p>
                  <div class="service-foot">
                    <span>${esc(svc.price || "Ask for Quote")}</span>
                    <button type="button" class="service-link js-open-modal" data-service="${esc(svc.title)}">Request &rarr;</button>
                  </div>
                </article>
              `).join("")}
            </div>
          </div>
        </section>

        <section id="highlights" class="section section-alt">
          <div class="container split-grid">
            <div>
              <span class="section-kicker">Built for Clarity</span>
              <h2 class="section-title">${esc(tpl.menuTitle)}</h2>
              <p class="section-lead" style="margin-top:0.65rem;">${esc(tpl.menuSubtitle)}</p>
              <div class="steps-grid" style="grid-template-columns:1fr;margin-top:1.4rem;">
                ${tpl.steps.map((st, idx) => `
                  <div class="step-card" style="display:flex;gap:0.9rem;align-items:flex-start;">
                    <span class="step-badge" style="flex-shrink:0;margin-bottom:0;">${idx + 1}</span>
                    <div>
                      <h3>${esc(st.title)}</h3>
                      <p>${esc(st.desc)}</p>
                    </div>
                  </div>
                `).join("")}
              </div>
            </div>
            <div class="highlight-panel">
              <span class="section-kicker">Quick Reference</span>
              <h3 style="margin:0;font-family:var(--font-display);font-size:1.5rem;">${esc(profile.name)} Highlights</h3>
              <ul class="spec-list">
                ${specs.map((sp) => `
                  <li class="spec-row">
                    <div>
                      <span class="spec-name">${esc(sp.name)}</span>
                      <span class="spec-desc">${esc(sp.desc)}</span>
                    </div>
                    <span class="spec-price">${esc(sp.price)}</span>
                  </li>
                `).join("")}
              </ul>
              <button type="button" class="btn btn-primary btn-block js-open-modal" style="margin-top:1.25rem;">${esc(tpl.ctaPrimary)}</button>
            </div>
          </div>
        </section>

        <section id="reviews" class="section">
          <div class="container">
            <div class="section-head">
              <div>
                <span class="section-kicker">Local Reputation</span>
                <h2 class="section-title">What Customers Say</h2>
              </div>
              <p class="section-lead">Sample social proof placement ready for your real Google &amp; client reviews.</p>
            </div>
            <div class="reviews-grid">
              ${reviews.map((rv) => `
                <article class="review-card">
                  <div class="review-stars" aria-label="5 stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
                  <p class="review-quote">“${esc(rv.quote)}”</p>
                  <div class="review-author">${esc(rv.author)}</div>
                </article>
              `).join("")}
            </div>
          </div>
        </section>

        <section id="faq" class="section section-alt">
          <div class="container split-grid">
            <div>
              <span class="section-kicker">Common Questions</span>
              <h2 class="section-title">Everything You Need to Know</h2>
              <p class="section-lead" style="margin-top:0.65rem;">Clear answers before calling or booking with ${esc(profile.name)}.</p>
            </div>
            <div class="faq-list">
              ${faqs.map((fq, idx) => `
                <details class="faq-item"${idx === 0 ? " open" : ""}>
                  <summary>${esc(fq.q)} <span>+</span></summary>
                  <p>${esc(fq.a)}</p>
                </details>
              `).join("")}
            </div>
          </div>
        </section>

        <section id="contact" class="section">
          <div class="container">
            <div class="contact-card">
              <div>
                <span class="hero-eyebrow"><span class="hero-eyebrow-dot"></span>Get In Touch</span>
                <h2 class="section-title" style="color:var(--hero-ink);">Ready to Connect With ${esc(profile.name)}?</h2>
                <p class="hero-sub" style="margin-top:0.65rem;margin-bottom:0;">
                  Call directly, message on WhatsApp, or send a quick request online and our team will respond promptly.
                </p>
                <div class="contact-meta">
                  <div class="contact-chip">
                    <span>Location</span>
                    <strong>${esc(profile.city ? `${profile.city}${profile.state ? `, ${profile.state}` : ""}` : "Local Service Area")}</strong>
                  </div>
                  <div class="contact-chip">
                    <span>Phone</span>
                    <strong><a href="${esc(cleanTelHref(profile.phone))}">${esc(profile.phone || "Available by Request")}</a></strong>
                  </div>
                  ${profile.email ? `
                    <div class="contact-chip">
                      <span>Email</span>
                      <strong>${esc(profile.email)}</strong>
                    </div>` : ""}
                  <div class="contact-chip">
                    <span>Hours</span>
                    <strong>${esc(profile.hours || "Mon–Sat · Open Daily")}</strong>
                  </div>
                </div>
              </div>
              <div class="contact-action-box">
                <h3 style="margin:0;font-family:var(--font-display);font-size:1.35rem;">Direct Inquiry</h3>
                <p style="margin:0;font-size:0.86rem;color:var(--hero-muted);">Customers land here ready to call, message, or book directly with zero friction.</p>
                <button type="button" class="btn btn-primary btn-block js-open-modal">${esc(tpl.ctaPrimary)}</button>
                ${waUrl
                  ? `<a class="btn btn-outline btn-block" href="${esc(waUrl)}" target="_blank" rel="noopener">Chat on WhatsApp</a>`
                  : `<a class="btn btn-outline btn-block" href="${esc(cleanTelHref(profile.phone))}">Call ${esc(profile.phone)}</a>`}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer class="site-footer">
        <div class="container footer-inner">
          <span>&copy; ${new Date().getFullYear()} ${esc(profile.name)}${profile.city ? ` · ${esc(profile.city)}` : ""}. All rights reserved.</span>
          <span>Website concept crafted by <a href="/?gallery=1" style="text-decoration:underline;font-weight:600;">Gemridge</a></span>
        </div>
      </footer>
    `;

    wireModal(profile, services, waUrl);
    wireBannerDismiss();
  }

  function wireBannerDismiss() {
    const closeBtn = document.getElementById("previewBannerClose");
    const banner = document.getElementById("previewBanner");
    if (closeBtn && banner) {
      closeBtn.onclick = () => banner.classList.add("hidden");
    }
  }

  function wireModal(profile, services, waUrl) {
    const backdrop = document.getElementById("actionModal");
    const closeBtn = document.getElementById("modalCloseBtn");
    const form = document.getElementById("modalForm");
    const confirmBox = document.getElementById("modalConfirmation");
    const svcSelect = document.getElementById("reqService");
    const subtitle = document.getElementById("modalSubtitle");
    const titleEl = document.getElementById("modalTitle");

    if (subtitle) {
      subtitle.textContent = `Send a quick request directly to ${profile.name}${profile.city ? ` (${profile.city})` : ""}.`;
    }
    if (svcSelect) {
      svcSelect.innerHTML = services
        .map((s) => `<option value="${esc(s.title)}">${esc(s.title)}</option>`)
        .join("");
    }

    function openModal(preselectedService) {
      if (form) form.classList.remove("hidden");
      if (confirmBox) confirmBox.classList.add("hidden");
      if (titleEl) titleEl.textContent = `Contact ${profile.shortName}`;
      if (preselectedService && svcSelect) {
        const match = Array.from(svcSelect.options).find((o) => o.value === preselectedService);
        if (match) svcSelect.value = preselectedService;
      }
      backdrop.classList.remove("hidden");
      backdrop.setAttribute("aria-hidden", "false");
    }

    function closeModal() {
      backdrop.classList.add("hidden");
      backdrop.setAttribute("aria-hidden", "true");
    }

    document.querySelectorAll(".js-open-modal").forEach((btn) => {
      btn.addEventListener("click", () => openModal(btn.dataset.service || ""));
    });
    if (closeBtn) closeBtn.onclick = closeModal;
    if (backdrop) {
      backdrop.onclick = (e) => {
        if (e.target === backdrop) closeModal();
      };
    }

    if (form) {
      form.onsubmit = (e) => {
        e.preventDefault();
        const fd = new FormData(form);
        const senderName = String(fd.get("name") || "").trim();
        const chosenSvc = String(fd.get("service") || "").trim();
        form.classList.add("hidden");
        confirmBox.classList.remove("hidden");
        document.getElementById("confirmBody").textContent =
          `On your live site, ${senderName}'s "${chosenSvc}" request routes straight to ${profile.name}'s inbox & WhatsApp.`;
        const actions = document.getElementById("confirmActions");
        actions.innerHTML = `
          ${waUrl ? `<a class="btn btn-primary" href="${esc(waUrl)}" target="_blank" rel="noopener">Open WhatsApp</a>` : ""}
          <button type="button" class="btn btn-outline-dark" id="btnModalDone">Close Preview Dialog</button>
        `;
        document.getElementById("btnModalDone").onclick = closeModal;
      };
    }
  }

  function renderShowcase(resolved) {
    document.body.className = "theme-modern_local";
    document.title = "Gemridge Industry Preview Templates";
    const banner = document.getElementById("previewBanner");
    if (banner) banner.classList.add("hidden");

    const templates = window.GEMRIDGE_CATALOG.listTemplates();
    const samples = [
      { label: "Tha Barber Shop", slug: "tha_barber_shop", tpl: "barber_salon", city: "Columbus, OH" },
      { label: "Bella Plumbing", slug: "bella_plumbing", tpl: "home_trades", city: "Powell, OH" },
      { label: "Gajanan Builders & Developers", slug: "gajanan_builders_and_developers", tpl: "showroom_realty", city: "Ratnagiri (MIDC)" },
      { label: "Diwakar's Dental Care", slug: "diwakars_dental_care", tpl: "medical_clinic", city: "Ratnagiri" },
      { label: "Hotel Giriratna Railotel", slug: "hotel_giriratna_railotel", tpl: "hospitality_venue", city: "Ratnagiri" },
      { label: "Jagrut Tyres", slug: "jagrut_tyres", tpl: "auto_service", city: "Ratnagiri" },
    ];

    const root = document.getElementById("appRoot");
    root.innerHTML = `
      <section class="showcase-hero">
        <div class="container">
          <span class="preview-pill" style="display:inline-block;margin-bottom:0.8rem;">Gemridge Client Preview Engine</span>
          <h1 class="hero-title" style="max-width:20ch;">Personalized Preview Websites for Every Cold Lead</h1>
          <p class="hero-sub">Open any link with <code>?c=business_slug</code> to display that business's exact name, city, services, and matched industry template.</p>

          <form id="showcaseBuilder" class="showcase-builder">
            <div>
              <label for="sbSlug">Business Slug / Name</label>
              <input id="sbSlug" type="text" value="tha_barber_shop" placeholder="tha_barber_shop" required />
            </div>
            <div>
              <label for="sbTpl">Industry Template</label>
              <select id="sbTpl">
                ${templates.map((t) => `<option value="${esc(t.id)}">${esc(t.label)}</option>`).join("")}
              </select>
            </div>
            <div>
              <label for="sbCity">City</label>
              <input id="sbCity" type="text" placeholder="Ratnagiri or Austin" />
            </div>
            <div>
              <label for="sbMarket">Market</label>
              <select id="sbMarket">
                <option value="us_ca">US &amp; Canada ($)</option>
                <option value="ratnagiri">Ratnagiri, MH (₹ + WhatsApp)</option>
              </select>
            </div>
            <button type="submit" class="btn btn-primary">Launch Preview</button>
          </form>

          <div style="margin-top:1.1rem;display:flex;flex-wrap:wrap;gap:0.5rem;align-items:center;">
            <span style="font-size:0.8rem;color:#94a3b8;">Quick test links:</span>
            ${samples.map((s) => `
              <a href="/?c=${esc(s.slug)}" style="font-size:0.78rem;padding:0.25rem 0.65rem;border-radius:999px;background:rgba(255,255,255,0.1);border:1px solid rgba(255,255,255,0.18);">
                ?c=${esc(s.slug)}
              </a>
            `).join("")}
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-head">
            <div>
              <span class="section-kicker">9 Industry Templates</span>
              <h2 class="section-title">Choose a Template to Inspect</h2>
            </div>
            <p class="section-lead">Each template has bespoke color surfaces, font pairings, service pricing cards, reviews, FAQs, and WhatsApp/Call booking modals.</p>
          </div>
          <div class="showcase-grid">
            ${templates.map((t) => `
              <article class="showcase-card">
                <div class="showcase-swatch" style="background:${esc(t.swatchBg)};">
                  <div>
                    <strong style="font-size:1.05rem;">${esc(t.shortLabel)}</strong>
                    <div style="font-size:0.76rem;opacity:0.8;">Theme key: ${esc(t.id)}</div>
                  </div>
                  <span class="preview-pill" style="background:rgba(255,255,255,0.15);color:#fff;border-color:rgba(255,255,255,0.25);">Ready</span>
                </div>
                <div class="showcase-card-body">
                  <div style="font-weight:600;font-size:0.94rem;">${esc(t.label)}</div>
                  <div style="margin-top:auto;display:flex;gap:0.5rem;flex-wrap:wrap;">
                    <a class="btn btn-primary" style="padding:0.5rem 0.9rem;font-size:0.82rem;" href="/?c=${esc(t.id === "barber_salon" ? "tha_barber_shop" : `sample_${t.id}`)}&t=${esc(t.id)}">Open US Preview</a>
                    <a class="btn btn-outline-dark" style="padding:0.5rem 0.9rem;font-size:0.82rem;" href="/?c=ratnagiri_${esc(t.id)}&t=${esc(t.id)}&market=ratnagiri&city=Ratnagiri&state=MH">Ratnagiri (₹)</a>
                  </div>
                </div>
              </article>
            `).join("")}
          </div>
        </div>
      </section>
    `;

    const builder = document.getElementById("showcaseBuilder");
    if (builder) {
      builder.onsubmit = (e) => {
        e.preventDefault();
        const raw = document.getElementById("sbSlug").value.trim() || "tha_barber_shop";
        const slug = window.GEMRIDGE_RESOLVER.normalizeSlug(raw);
        const tpl = document.getElementById("sbTpl").value;
        const city = document.getElementById("sbCity").value.trim();
        const mkt = document.getElementById("sbMarket").value;
        const qp = new URLSearchParams({ c: slug, t: tpl, market: mkt });
        if (city) qp.set("city", city);
        window.location.href = `/?${qp.toString()}`;
      };
    }
  }

  return { renderPreviewSite, renderShowcase };
})();
