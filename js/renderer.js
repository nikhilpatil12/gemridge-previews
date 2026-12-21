/* Modular Multi-Archetype DOM Renderer using Official Lucide Icons (window.GEMRIDGE_ICONS) */

window.GEMRIDGE_RENDERER = (function () {
  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function icon(name, size = 18, cls = "", fill = "none") {
    if (!window.GEMRIDGE_ICONS) return "";
    return window.GEMRIDGE_ICONS.svg(name, { size, className: cls, fill });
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

  function renderHeader(tpl, profile) {
    const nav = tpl.navLabels || {
      services: "Services",
      highlights: "Standards",
      proof: "Reviews",
      faq: "FAQ",
      contact: "Contact",
    };
    const loc = profile.city
      ? `${profile.city}${profile.state ? `, ${profile.state}` : ""}`
      : profile.categoryLabel;

    return `
      <a href="#main-content" class="skip-link">Skip to main content</a>
      <header class="site-header">
        <div class="container nav-bar">
          <a href="#top" class="brand-lockup">
            <span class="brand-mark">${icon(tpl.heroIcon, 20)}</span>
            <span class="brand-text">
              <span class="brand-name">${esc(profile.name)}</span>
              <span class="brand-loc">${esc(loc)}</span>
            </span>
          </a>
          <nav class="nav-links" aria-label="Primary navigation">
            <a href="#services">${esc(nav.services)}</a>
            <a href="#gallery">Gallery</a>
            <a href="#highlights">${esc(nav.highlights)}</a>
            <a href="#reviews">${esc(nav.proof)}</a>
            <a href="#faq">${esc(nav.faq)}</a>
            <a href="#contact">${esc(nav.contact)}</a>
          </nav>
          <div class="nav-actions">
            ${profile.phone ? `<a class="nav-phone" href="${esc(cleanTelHref(profile.phone))}">${icon("phone", 14)} ${esc(profile.phone)}</a>` : ""}
            <button type="button" class="btn btn-primary js-open-modal" data-service="${esc(tpl.ctaPrimary)}">${esc(tpl.ctaPrimary)}</button>
            <button type="button" id="mobileNavBtn" class="mobile-nav-btn" aria-expanded="false" aria-controls="mobileNavDrawer">
              ${icon("layers", 15)} Menu
            </button>
          </div>
        </div>
        <div id="mobileNavDrawer" class="mobile-nav-drawer">
          <div class="container mobile-nav-list">
            <a href="#services">${esc(nav.services)}</a>
            <a href="#gallery">Gallery</a>
            <a href="#highlights">${esc(nav.highlights)}</a>
            <a href="#reviews">${esc(nav.proof)}</a>
            <a href="#faq">${esc(nav.faq)}</a>
            <a href="#contact">${esc(nav.contact)}</a>
          </div>
        </div>
      </header>
    `;
  }

  function renderCivicHero(tpl, profile, services) {
    const eyebrow = valOrCall(tpl.eyebrow, profile);
    const headline = profile.tagline || valOrCall(tpl.headline, profile);
    const subheadline = valOrCall(tpl.subheadline, profile);
    const stats = valOrCall(tpl.stats, profile);
    const notices = valOrCall(tpl.notices, profile) || [];
    const quickTasks = tpl.quickTasks || [
      { label: "All Offerings", filter: "All" },
      ...services.slice(0, 3).map((s) => ({ label: s.tag || s.title, filter: s.tag || "All" })),
    ];
    const alertText = valOrCall(tpl.noticeBanner, profile) || `Accessible Digital Portal for ${profile.name}`;

    return `
      <div class="civic-alert-bar" role="region" aria-label="Portal Notice">
        <div class="container civic-alert-inner">
          <div class="civic-alert-left">
            <span class="civic-alert-badge">Design Concept</span>
            <span>${esc(alertText)}</span>
          </div>
          <a href="#services" style="font-weight:700;color:var(--accent);font-size:0.8rem;">Jump to directory ${icon("arrow-right", 13)}</a>
        </div>
      </div>

      <section class="hero-section civic-hero">
        <div class="container hero-grid">
          <div>
            <span class="hero-eyebrow"><span class="hero-eyebrow-dot"></span>${esc(eyebrow)}</span>
            <h1 class="hero-title">${esc(headline)}</h1>
            <p class="hero-sub">${esc(subheadline)}</p>

            <form id="portalSearchForm" class="portal-search-wrap" role="search">
              <input
                id="portalSearchInput"
                class="portal-search-input"
                type="search"
                placeholder="${esc(tpl.searchPlaceholder || "Search services, programs, or FAQs...")}"
                aria-label="Filter programs and services"
              />
              <button type="submit" class="btn btn-primary">${icon("compass", 16)} Find</button>
            </form>

            <div class="quick-task-row" aria-label="Quick topic filters">
              ${quickTasks.map((qt, i) => `
                <button type="button" class="quick-task-btn ${i === 0 ? "active" : ""}" data-filter-tag="${esc(qt.filter)}">${esc(qt.label)}</button>
              `).join("")}
            </div>

            <div class="hero-cta-row">
              <button type="button" class="btn btn-primary js-open-modal">${icon("calendar", 17)} ${esc(tpl.ctaPrimary)}</button>
              <a class="btn btn-outline" href="#services">${esc(tpl.ctaSecondary)} ${icon("arrow-right", 16)}</a>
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

          <aside class="civic-notice-card" aria-label="Active notices and highlights">
            <div class="civic-notice-head">
              <h2>${esc(tpl.noticesTitle || "Key Portal Highlights")}</h2>
              <span class="status-pill-ok">${icon("check-circle-2", 12)} ${esc(tpl.noticesStatus || "Accessible")}</span>
            </div>
            <div class="civic-notice-list">
              ${notices.map((n) => `
                <div class="civic-notice-row">
                  <span class="civic-date-tag">${esc(n.tag)}</span>
                  <div>
                    <strong>${esc(n.title)}</strong>
                    <span>${esc(n.desc)}</span>
                  </div>
                </div>
              `).join("")}
            </div>
            <button type="button" class="btn btn-primary btn-block js-open-modal">${esc(tpl.ctaPrimary)} ${icon("arrow-right", 15)}</button>
          </aside>
        </div>
      </section>
    `;
  }

  function renderEditorialHero(tpl, profile, services, specs, waUrl) {
    const eyebrow = valOrCall(tpl.eyebrow, profile);
    const headline = profile.tagline || valOrCall(tpl.headline, profile);
    const subheadline = valOrCall(tpl.subheadline, profile);
    const stats = valOrCall(tpl.stats, profile);
    const heroHighlights = valOrCall(tpl.heroHighlights, profile);
    const heroImg = profile.heroImage || `/images/${tpl.id}.webp`;

    return `
      <section class="hero-section hero-scrim">
        ${heroImg ? `
          <div class="hero-scrim-media" aria-hidden="true">
            <img src="${esc(heroImg)}" alt="" loading="eager" onerror="this.parentElement.style.display='none'" />
          </div>
          <div class="hero-scrim-overlay" aria-hidden="true"></div>
        ` : ""}
        <div class="container hero-grid">
          <div>
            <span class="hero-eyebrow"><span class="hero-eyebrow-dot"></span>${esc(eyebrow)}</span>
            <h1 class="hero-title">${esc(headline)}</h1>
            <p class="hero-sub">${esc(subheadline)}</p>
            <div class="hero-cta-row">
              <button type="button" class="btn btn-primary js-open-modal">${icon("calendar", 17)} ${esc(tpl.ctaPrimary)}</button>
              ${waUrl
                ? `<a class="btn btn-outline" href="${esc(waUrl)}" target="_blank" rel="noopener">${icon("message-circle", 17)} WhatsApp Inquiry</a>`
                : `<a class="btn btn-outline" href="#services">${esc(tpl.ctaSecondary)} ${icon("arrow-right", 16)}</a>`}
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
            <div class="hero-art-box">
              <div class="hero-spotlight-top">
                <div class="hero-spotlight-emblem">${icon(tpl.heroIcon, 22)}</div>
                <span class="hero-spotlight-pill">${icon("check-circle-2", 13)} ${esc(tpl.heroBadge || profile.city || tpl.shortLabel)}</span>
              </div>
              <div class="hero-tabs" role="tablist" aria-label="Preview highlights">
                <button type="button" class="hero-tab-btn active" role="tab" aria-selected="true" data-hero-tab="overview">At a Glance</button>
                <button type="button" class="hero-tab-btn" role="tab" aria-selected="false" data-hero-tab="rates">Menu &amp; Rates</button>
                <button type="button" class="hero-tab-btn" role="tab" aria-selected="false" data-hero-tab="visit">Hours &amp; Visit</button>
              </div>
              <div class="hero-tab-pane active" data-hero-pane="overview">
                <h2 class="hero-spotlight-name">${esc(profile.name)}</h2>
                <p class="hero-spotlight-sub">${esc(tpl.heroTagline || profile.categoryLabel)}</p>
                <div class="hero-spotlight-list">
                  ${(heroHighlights || []).map((hl) => `
                    <div class="hero-spotlight-row">
                      <span class="hs-icon">${icon(hl.icon, 16)}</span>
                      <strong>${esc(hl.label)}</strong>
                      <span class="hs-val">${esc(hl.value)}</span>
                    </div>
                  `).join("")}
                </div>
              </div>
              <div class="hero-tab-pane" data-hero-pane="rates">
                <div class="hero-spotlight-list">
                  ${specs.slice(0, 3).map((sp) => `
                    <div class="hero-spotlight-row">
                      <span class="hs-icon">${icon("award", 15)}</span>
                      <strong>${esc(sp.name)}</strong>
                      <span class="hs-val" style="font-weight:700;color:var(--hero-ink);">${esc(sp.price)}</span>
                    </div>
                  `).join("")}
                </div>
              </div>
              <div class="hero-tab-pane" data-hero-pane="visit">
                <div class="hero-spotlight-list">
                  <div class="hero-spotlight-row">
                    <span class="hs-icon">${icon("map-pin", 15)}</span>
                    <strong>Location</strong>
                    <span class="hs-val">${esc(profile.city ? `${profile.city}${profile.state ? `, ${profile.state}` : ""}` : "Local Studio")}</span>
                  </div>
                  <div class="hero-spotlight-row">
                    <span class="hs-icon">${icon("clock", 15)}</span>
                    <strong>Hours</strong>
                    <span class="hs-val">${esc(profile.hours || "Hours shown here")}</span>
                  </div>
                  <div class="hero-spotlight-row">
                    <span class="hs-icon">${icon("phone", 15)}</span>
                    <strong>Direct Line</strong>
                    <span class="hs-val">${esc(profile.phone || "Fast Online Reply")}</span>
                  </div>
                </div>
              </div>
            </div>
            <div class="hero-card-meta">
              <div>
                <div class="hero-card-badge">${esc(profile.name)}</div>
                <div class="hero-card-sub">${esc(profile.categoryLabel)} · ${esc(profile.city || "Local")}</div>
              </div>
              <button type="button" class="btn btn-primary js-open-modal hs-inquire" style="padding:0.5rem 0.9rem;font-size:0.82rem;">Inquire ${icon("arrow-right", 15)}</button>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderTrustHero(tpl, profile, services, waUrl) {
    const eyebrow = valOrCall(tpl.eyebrow, profile);
    const headline = profile.tagline || valOrCall(tpl.headline, profile);
    const subheadline = valOrCall(tpl.subheadline, profile);
    const stats = valOrCall(tpl.stats, profile);
    const heroImg = profile.heroImage || `/images/${tpl.id}.webp`;

    return `
      <section class="hero-section hero-scrim">
        ${heroImg ? `
          <div class="hero-scrim-media" aria-hidden="true">
            <img src="${esc(heroImg)}" alt="" loading="eager" onerror="this.parentElement.style.display='none'" />
          </div>
          <div class="hero-scrim-overlay" aria-hidden="true"></div>
        ` : ""}
        <div class="container hero-grid">
          <div>
            <span class="hero-eyebrow"><span class="hero-eyebrow-dot"></span>${esc(eyebrow)}</span>
            <h1 class="hero-title">${esc(headline)}</h1>
            <p class="hero-sub">${esc(subheadline)}</p>
            <div class="hero-cta-row">
              <button type="button" class="btn btn-primary js-open-modal">${icon("calendar", 17)} ${esc(tpl.ctaPrimary)}</button>
              ${waUrl
                ? `<a class="btn btn-outline" href="${esc(waUrl)}" target="_blank" rel="noopener">${icon("message-circle", 17)} WhatsApp Inquiry</a>`
                : `<a class="btn btn-outline" href="#services">${esc(tpl.ctaSecondary)} ${icon("arrow-right", 16)}</a>`}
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
            <div class="hero-spotlight-top" style="margin-bottom:0.8rem;">
              <div class="hero-spotlight-emblem" style="width:44px;height:44px;">${icon(tpl.heroIcon, 22)}</div>
              <span class="hero-spotlight-pill">${icon("shield-check", 13)} ${esc(tpl.heroBadge || "Verified Local")}</span>
            </div>
            <h2 class="hero-spotlight-name" style="font-size:1.18rem;">Quick Estimate &amp; Availability</h2>
            <p class="hero-spotlight-sub" style="margin-bottom:0.85rem;">Pick what you need and preferred timing for ${esc(profile.shortName)}.</p>
            <div class="quick-quote-box">
              <div>
                <label for="quickQuoteSvc">Service Needed</label>
                <select id="quickQuoteSvc">
                  ${services.map((s) => `<option value="${esc(s.title)}" data-price="${esc(s.price || "Custom Quote")}">${esc(s.title)}</option>`).join("")}
                </select>
              </div>
              <div>
                <label>Preferred Timing</label>
                <div class="timing-pill-group">
                  <button type="button" class="timing-pill active" data-timing="Same-Day / Urgent">Same-Day / Urgent</button>
                  <button type="button" class="timing-pill" data-timing="This Week">Schedule This Week</button>
                </div>
              </div>
              <div id="quickQuoteReadout" class="quick-quote-readout">
                Priority response · Guide: <strong>${esc(services[0]?.price || "Upfront Quote")}</strong>
              </div>
              <button type="button" id="quickQuoteBtn" class="btn btn-primary btn-block">${esc(tpl.ctaPrimary)} ${icon("arrow-right", 15)}</button>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderServicesSection(tpl, profile, services) {
    const tags = ["All", ...new Set(services.map((s) => s.tag).filter(Boolean))];
    return `
      <section id="services" class="section">
        <div class="container">
          <div class="section-head">
            <div>
              <span class="section-kicker">${esc(tpl.servicesKicker || "Services & Specialties")}</span>
              <h2 class="section-title">${esc(tpl.servicesTitle)}</h2>
            </div>
            <p class="section-lead">${esc(valOrCall(tpl.servicesSubtitle, profile))}</p>
          </div>
          ${tags.length > 2 ? `
            <div class="filter-chips" id="serviceFilterChips" role="tablist" aria-label="Filter offerings">
              ${tags.map((tg, i) => `
                <button type="button" class="filter-chip ${i === 0 ? "active" : ""}" data-filter-tag="${esc(tg)}">${esc(tg)}</button>
              `).join("")}
            </div>
          ` : ""}
          <div id="servicesGrid" class="services-grid">
            ${services.map((svc) => `
              <article class="service-card" data-tag="${esc(svc.tag || "All")}" data-search="${esc(`${svc.title} ${svc.desc} ${svc.tag || ""}`.toLowerCase())}">
                <div class="service-top">
                  <span class="service-icon-box">${icon(svc.icon || tpl.heroIcon, 19)}</span>
                  ${svc.tag ? `<span class="service-tag">${esc(svc.tag)}</span>` : ""}
                </div>
                <h3>${esc(svc.title)}</h3>
                <p>${esc(svc.desc)}</p>
                <div class="service-foot">
                  <span>${esc(svc.price || "Inquire")}</span>
                  <button type="button" class="service-link js-open-modal" data-service="${esc(svc.title)}">Select ${icon("arrow-right", 14)}</button>
                </div>
              </article>
            `).join("")}
          </div>
          <div id="servicesEmptyNote" class="filter-empty-note hidden">
            No matching offerings found. <button type="button" id="btnClearFilter" class="service-link">Show all</button>
          </div>
        </div>
      </section>
    `;
  }

  function getGallerySlides(tpl, profile) {
    const rawSlides = valOrCall(tpl.gallerySlides, profile) || [
      { src: `/images/${tpl.id}.webp`, tag: tpl.shortLabel, title: profile.name, desc: valOrCall(tpl.subheadline, profile) },
    ];
    const customImgs = profile.galleryImages;
    const base = rawSlides.map((s, idx) => ({
      ...s,
      src: (customImgs && customImgs[idx]) || (idx === 0 && profile.heroImage) || s.src,
    }));
    // Lead mid-page gallery with Slide 2 when hero already displays Slide 1
    if (tpl.layout !== "civic_portal" && base.length >= 2) {
      return [base[1], base[2] || base[0], base[0]];
    }
    return base;
  }

  function renderGallerySection(tpl, profile, services) {
    const slides = getGallerySlides(tpl, profile);

    if (tpl.bentoGallery) {
      return `
        <section id="gallery" class="section section-alt">
          <div class="container">
            <div class="section-head">
              <div>
                <span class="section-kicker">${esc(tpl.galleryKicker || "Visual Showcase")}</span>
                <h2 class="section-title">${esc(tpl.galleryTitle || `${profile.name} in Focus`)}</h2>
              </div>
              <p class="section-lead">${esc(valOrCall(tpl.gallerySubtitle, profile) || `Explore spaces, craft details, and results from ${profile.name}.`)}</p>
            </div>
            <div class="bento-grid">
              ${slides.slice(0, 3).map((sl, idx) => {
                const svcMatch = services[idx % services.length]?.title || tpl.ctaPrimary;
                return `
                  <button type="button" class="bento-card js-open-modal" data-service="${esc(svcMatch)}" aria-label="${esc(`${sl.title} — ${tpl.ctaPrimary}`)}">
                    <img src="${esc(sl.src)}" alt="${esc(`${profile.name} — ${sl.title}`)}" loading="eager" />
                    <div class="bento-scrim">
                      <span class="carousel-tag">${esc(sl.tag)}</span>
                      <h3>${esc(sl.title)}</h3>
                      <p>${esc(sl.desc)}</p>
                      <span class="bento-action">${esc(svcMatch)} ${icon("arrow-right", 14)}</span>
                    </div>
                  </button>
                `;
              }).join("")}
            </div>
          </div>
        </section>
      `;
    }

    return `
      <section id="gallery" class="section section-alt">
        <div class="container">
          <div class="section-head">
            <div>
              <span class="section-kicker">${esc(tpl.galleryKicker || "Visual Showcase")}</span>
              <h2 class="section-title">${esc(tpl.galleryTitle || `${profile.name} in Focus`)}</h2>
            </div>
            <p class="section-lead">${esc(valOrCall(tpl.gallerySubtitle, profile) || `Explore spaces, craft details, and results from ${profile.name}.`)}</p>
          </div>
          <div id="showcaseCarousel" class="carousel-wrap" role="region" aria-roledescription="carousel" aria-label="${esc(tpl.galleryTitle || "Visual Gallery")}" tabindex="0">
            <div class="carousel-stage">
              <div class="carousel-nav-controls">
                <button type="button" id="btnCarouselPrev" class="carousel-arrow-btn" aria-label="Previous slide">
                  <span style="display:inline-flex;transform:rotate(180deg);">${icon("arrow-right", 16)}</span>
                </button>
                <span id="carouselCounter" class="carousel-counter">1 / ${slides.length}</span>
                <button type="button" id="btnCarouselNext" class="carousel-arrow-btn" aria-label="Next slide">
                  ${icon("arrow-right", 16)}
                </button>
              </div>
              <div class="carousel-slides" aria-live="polite">
                ${slides.map((sl, i) => `
                  <div class="carousel-slide ${i === 0 ? "active" : ""}" data-slide-idx="${i}">
                    <img src="${esc(sl.src)}" alt="${esc(`${profile.name} — ${sl.title}`)}" loading="eager" />
                    <div class="carousel-scrim">
                      <span class="carousel-tag">${esc(sl.tag)}</span>
                      <h3>${esc(sl.title)}</h3>
                      <p>${esc(sl.desc)}</p>
                    </div>
                  </div>
                `).join("")}
              </div>
            </div>
            <div class="carousel-thumbs">
              ${slides.map((sl, i) => `
                <button type="button" class="carousel-thumb-btn ${i === 0 ? "active" : ""}" data-slide-target="${i}" aria-label="View slide ${i + 1}: ${esc(sl.title)}">
                  <div class="carousel-thumb-img">
                    <img src="${esc(sl.src)}" alt="" loading="lazy" />
                  </div>
                  <div class="carousel-thumb-meta">
                    <span>${esc(sl.tag)}</span>
                    <strong>${esc(sl.title)}</strong>
                  </div>
                </button>
              `).join("")}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderProofSection(tpl, profile, reviews) {
    // Template testimonials are placeholders; only reviews supplied in the lead profile are treated as real.
    const isSample = !profile.reviews;
    const isCivic = tpl.proofMode === "civic_impact";
    const starsHtml = Array.from({ length: 5 }, () => icon("star", 15, "", "currentColor")).join("");
    return `
      <section id="reviews" class="section section-alt">
        <div class="container">
          <div class="section-head">
            <div>
              <span class="section-kicker">${esc(tpl.proofKicker || (isCivic ? "Community Impact" : "Client Reputation"))}</span>
              <h2 class="section-title">${esc(tpl.proofTitle || (isCivic ? "Built for Community Clarity" : `Trusted Locally in ${profile.city || "Your Area"}`))}</h2>
            </div>
            <p class="section-lead">${esc(valOrCall(tpl.proofSubtitle, profile) || `Sample testimonials illustrating how customer feedback would appear for ${profile.name}.`)}${isSample ? " Placeholder text, not real reviews." : ""}</p>
          </div>
          <div class="reviews-grid">
            ${reviews.map((rv) => `
              <article class="review-card">
                ${isCivic
                  ? `<span class="impact-badge-chip">${icon("check-circle-2", 13)} ${isSample ? "Sample text · placeholder" : "Stakeholder Feedback"}</span>`
                  : `<div class="review-stars" aria-label="5 stars">${starsHtml}</div>`}
                ${isSample && !isCivic ? `<span class="impact-badge-chip">Sample text · placeholder</span>` : ""}
                <p class="review-quote">“${esc(rv.quote)}”</p>
                <div class="review-author">${esc(rv.author)}</div>
              </article>
            `).join("")}
          </div>
        </div>
      </section>
    `;
  }

  function renderPreviewSite(resolved) {
    const { template: tpl, profile } = resolved;
    const layout = tpl.layout || "trust_trades";
    document.body.className = `theme-${tpl.id} has-sticky-cta`;
    document.title = `${profile.name}${profile.city ? ` — ${profile.city}` : ""} | ${profile.categoryLabel}`;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute("content", valOrCall(tpl.subheadline, profile));

    const banner = document.getElementById("previewBanner");
    const bannerText = document.getElementById("previewBannerText");
    if (banner) {
      banner.classList.remove("hidden");
      if (bannerText) {
        bannerText.innerHTML = `<span class="bn-full">Unofficial design concept for <strong>${esc(profile.name)}</strong> (${esc(tpl.layoutLabel || tpl.shortLabel)}) by Gemridge. Not affiliated with or endorsed by the business. Sample content only.</span><span class="bn-short">Unofficial concept · sample content only</span>`;
      }
    }

    const services = profile.services || valOrCall(tpl.services, profile);
    const specs = profile.specs || valOrCall(tpl.specs, profile);
    const reviews = profile.reviews || valOrCall(tpl.reviews, profile);
    const faqs = profile.faqs || valOrCall(tpl.faqs, profile);
    const waUrl = profile.market === "ratnagiri"
      ? whatsappHref(profile, `Namaskar ${profile.name}! I saw your website and wanted to inquire.`)
      : "";

    let heroHtml = "";
    if (layout === "civic_portal") {
      heroHtml = renderCivicHero(tpl, profile, services);
    } else if (layout === "editorial_craft") {
      heroHtml = renderEditorialHero(tpl, profile, services, specs, waUrl);
    } else {
      heroHtml = renderTrustHero(tpl, profile, services, waUrl);
    }

    const contactTitle = layout === "civic_portal"
      ? `Direct Contact & ${profile.name} Directory`
      : `Ready to Connect With ${profile.name}?`;
    const contactDesc = layout === "civic_portal"
      ? "Reach our team directly by phone or online form for program guidance, public inquiries, or accessible documents."
      : "Call directly, message on WhatsApp, or send a quick request online and our team will respond promptly.";

    const root = document.getElementById("appRoot");
    root.innerHTML = `
      ${renderHeader(tpl, profile)}
      <main id="main-content">
        <div id="top"></div>
        ${heroHtml}
        ${renderServicesSection(tpl, profile, services)}
        ${renderGallerySection(tpl, profile, services)}

        <section id="highlights" class="section">
          <div class="container">
            <div class="section-head">
              <div>
                <span class="section-kicker">${esc(tpl.highlightsKicker || "Built for Clarity")}</span>
                <h2 class="section-title">${esc(tpl.menuTitle)}</h2>
              </div>
              <p class="section-lead">${esc(tpl.menuSubtitle)}</p>
            </div>
            <div class="steps-grid" style="margin-bottom:2rem;">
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
            <div class="split-grid" style="align-items:stretch;">
              <div class="highlights-photo-card" style="margin-top:0;display:flex;flex-direction:column;">
                <div class="highlights-photo-media" style="flex:1;min-height:260px;">
                  <img src="/images/${esc(tpl.id)}_3.webp" alt="${esc(`${profile.name} — ${tpl.stepsTitle}`)}" loading="lazy" onerror="this.src='/images/${esc(tpl.id)}.webp'" />
                </div>
                <div class="highlights-photo-caption">
                  <strong>${esc(tpl.stepsTitle || "Craft & Standards")}</strong>
                  <span>${esc(profile.city || tpl.shortLabel)}</span>
                </div>
              </div>
              <div class="highlight-panel">
                <span class="section-kicker">Key Specifications</span>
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
                <button type="button" class="btn btn-primary btn-block js-open-modal" style="margin-top:1.25rem;">${icon("calendar", 17)} ${esc(tpl.ctaPrimary)}</button>
              </div>
            </div>
          </div>
        </section>

        ${renderProofSection(tpl, profile, reviews)}

        <section id="faq" class="section">
          <div class="container split-grid">
            <div>
              <span class="section-kicker">Common Questions</span>
              <h2 class="section-title">Everything You Need to Know</h2>
              <p class="section-lead" style="margin-top:0.65rem;">Clear answers before calling or contacting ${esc(profile.name)}.</p>
            </div>
            <div class="faq-list">
              ${faqs.map((fq, idx) => `
                <details class="faq-item"${idx === 0 ? " open" : ""}>
                  <summary>${esc(fq.q)} ${icon("chevron-down", 16)}</summary>
                  <p>${esc(fq.a)}</p>
                </details>
              `).join("")}
            </div>
          </div>
        </section>

        <section id="contact" class="section section-alt">
          <div class="container">
            <div class="contact-card">
              <div>
                <span class="hero-eyebrow"><span class="hero-eyebrow-dot"></span>Get In Touch</span>
                <h2 class="section-title" style="color:var(--hero-ink);">${esc(contactTitle)}</h2>
                <p class="hero-sub" style="margin-top:0.65rem;margin-bottom:0;">${esc(contactDesc)}</p>
                <div class="contact-meta">
                  <div class="contact-chip">
                    <span class="contact-chip-label">${icon("map-pin", 13)} Location</span>
                    <strong>${esc(profile.city ? `${profile.city}${profile.state ? `, ${profile.state}` : ""}` : "Local Service Area")}</strong>
                  </div>
                  <div class="contact-chip">
                    <span class="contact-chip-label">${icon("phone", 13)} Phone</span>
                    <strong><a href="${esc(cleanTelHref(profile.phone))}">${esc(profile.phone || "Available by Request")}</a></strong>
                  </div>
                  ${profile.email ? `
                    <div class="contact-chip">
                      <span class="contact-chip-label">${icon("mail", 13)} Email</span>
                      <strong>${esc(profile.email)}</strong>
                    </div>` : ""}
                  <div class="contact-chip">
                    <span class="contact-chip-label">${icon("clock", 13)} Hours</span>
                    <strong>${esc(profile.hours || "Business hours shown here")}</strong>
                  </div>
                </div>
              </div>
              <div class="contact-action-box">
                <h3 style="margin:0;font-family:var(--font-display);font-size:1.35rem;">Direct Inquiry</h3>
                <p style="margin:0;font-size:0.86rem;color:var(--hero-muted);">Send questions, schedule a call, or route requests straight to the right desk.</p>
                <button type="button" class="btn btn-primary btn-block js-open-modal">${icon("calendar", 17)} ${esc(tpl.ctaPrimary)}</button>
                ${waUrl
                  ? `<a class="btn btn-outline btn-block" href="${esc(waUrl)}" target="_blank" rel="noopener">${icon("message-circle", 17)} Chat on WhatsApp</a>`
                  : `<a class="btn btn-outline btn-block" href="${esc(cleanTelHref(profile.phone))}">${icon("phone", 16)} Call ${esc(profile.phone)}</a>`}
              </div>
            </div>
          </div>
        </section>
        <section id="pitch" class="section">
          <div class="container pitch-card">
            <div>
              <span class="pitch-eyebrow"><span class="hero-eyebrow-dot"></span>About This Concept</span>
              <h2 class="section-title">Want a site like this for ${esc(profile.name)}?</h2>
              <p class="section-lead">This page is a design concept built by Gemridge. A real site would use your own photos, services, hours and reviews.</p>
              <ul class="pitch-list">
                <li>${icon("check", 16)} Your real content, photos and branding</li>
                <li>${icon("check", 16)} Built for phones, with call and booking buttons</li>
              </ul>
            </div>
            <a class="btn btn-primary pitch-cta" href="https://trygemridge.com" rel="noopener">Talk to Gemridge</a>
          </div>
        </section>
      </main>

      <footer class="site-footer">
        <div class="container footer-inner">
          <span>Unofficial design concept for ${esc(profile.name)}${profile.city ? ` · ${esc(profile.city)}` : ""}. Not affiliated with or endorsed by the business. Sample content only.</span>
          <span>Concept website crafted by <a href="/?gallery=${profile.market === "ratnagiri" ? "ratnagiri" : "1"}" style="text-decoration:underline;font-weight:600;">Gemridge</a></span>
        </div>
      </footer>

      <div class="mobile-sticky-bar" aria-label="Quick actions">
        <a class="sticky-gemridge" href="https://trygemridge.com" rel="noopener">Like this look? <strong>Talk to Gemridge &rarr;</strong></a>
        <a class="btn btn-outline-dark" href="${esc(cleanTelHref(profile.phone))}">${icon("phone", 15)} Call</a>
        <button type="button" class="btn btn-primary js-open-modal">${esc(tpl.ctaPrimary)}</button>
      </div>
    `;

    wireInteractiveFeatures(services);
    wireModal(tpl, profile, services, waUrl);
  }

  function wireInteractiveFeatures(services) {
    const mobileBtn = document.getElementById("mobileNavBtn");
    const mobileDrawer = document.getElementById("mobileNavDrawer");
    if (mobileBtn && mobileDrawer) {
      mobileBtn.onclick = () => {
        const open = mobileDrawer.classList.toggle("open");
        mobileBtn.setAttribute("aria-expanded", open ? "true" : "false");
      };
      mobileDrawer.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => {
          mobileDrawer.classList.remove("open");
          mobileBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    // Hero tabs (editorial_craft)
    document.querySelectorAll(".hero-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.heroTab;
        document.querySelectorAll(".hero-tab-btn").forEach((b) => {
          const active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-selected", active ? "true" : "false");
        });
        document.querySelectorAll(".hero-tab-pane").forEach((pane) => {
          pane.classList.toggle("active", pane.dataset.heroPane === key);
        });
      });
    });

    // Trust Quick Quote widget
    const quoteSvc = document.getElementById("quickQuoteSvc");
    const quoteReadout = document.getElementById("quickQuoteReadout");
    let chosenTiming = "Same-Day / Urgent";
    const updateReadout = () => {
      if (!quoteSvc || !quoteReadout) return;
      const opt = quoteSvc.options[quoteSvc.selectedIndex];
      const price = opt?.dataset.price || "Upfront Quote";
      quoteReadout.innerHTML = `${esc(chosenTiming)} · Guide: <strong>${esc(price)}</strong>`;
    };
    if (quoteSvc) quoteSvc.addEventListener("change", updateReadout);
    document.querySelectorAll(".timing-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        document.querySelectorAll(".timing-pill").forEach((p) => p.classList.toggle("active", p === pill));
        chosenTiming = pill.dataset.timing || "This Week";
        updateReadout();
      });
    });

    // Service Tag + Civic Portal Search Filtering
    let activeTag = "All";
    let queryText = "";
    const applyServiceFilters = () => {
      const cards = Array.from(document.querySelectorAll("#servicesGrid .service-card"));
      let visible = 0;
      for (const card of cards) {
        const tagOk = activeTag === "All" || card.dataset.tag === activeTag;
        const textOk = !queryText || (card.dataset.search || "").includes(queryText);
        const show = tagOk && textOk;
        card.classList.toggle("hidden", !show);
        if (show) visible += 1;
      }
      const empty = document.getElementById("servicesEmptyNote");
      if (empty) empty.classList.toggle("hidden", visible > 0);
      document.querySelectorAll("[data-filter-tag]").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.filterTag === activeTag);
      });
    };

    document.querySelectorAll("[data-filter-tag]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTag = btn.dataset.filterTag || "All";
        applyServiceFilters();
      });
    });

    const searchInput = document.getElementById("portalSearchInput");
    const searchForm = document.getElementById("portalSearchForm");
    if (searchInput) {
      searchInput.addEventListener("input", () => {
        queryText = searchInput.value.trim().toLowerCase();
        applyServiceFilters();
      });
    }
    if (searchForm) {
      searchForm.addEventListener("submit", (e) => {
        e.preventDefault();
        queryText = (searchInput?.value || "").trim().toLowerCase();
        applyServiceFilters();
        document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
      });
    }
    const clearBtn = document.getElementById("btnClearFilter");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        activeTag = "All";
        queryText = "";
        if (searchInput) searchInput.value = "";
        applyServiceFilters();
      });
    }

    // Visual Showcase Carousel
    const carousel = document.getElementById("showcaseCarousel");
    if (carousel) {
      const slideEls = Array.from(carousel.querySelectorAll(".carousel-slide"));
      const thumbEls = Array.from(carousel.querySelectorAll(".carousel-thumb-btn"));
      const counterEl = document.getElementById("carouselCounter");
      let curSlide = 0;
      const goSlide = (idx) => {
        if (!slideEls.length) return;
        curSlide = ((idx % slideEls.length) + slideEls.length) % slideEls.length;
        slideEls.forEach((s, i) => s.classList.toggle("active", i === curSlide));
        thumbEls.forEach((t, i) => t.classList.toggle("active", i === curSlide));
        if (counterEl) counterEl.textContent = `${curSlide + 1} / ${slideEls.length}`;
      };
      document.getElementById("btnCarouselPrev")?.addEventListener("click", () => goSlide(curSlide - 1));
      document.getElementById("btnCarouselNext")?.addEventListener("click", () => goSlide(curSlide + 1));
      thumbEls.forEach((btn) => {
        btn.addEventListener("click", () => goSlide(Number(btn.dataset.slideTarget || 0)));
      });
      carousel.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") goSlide(curSlide - 1);
        else if (e.key === "ArrowRight") goSlide(curSlide + 1);
      });
    }
  }

  function wireModal(tpl, profile, services, waUrl) {
    const backdrop = document.getElementById("actionModal");
    const closeBtn = document.getElementById("modalCloseBtn");
    const form = document.getElementById("modalForm");
    const confirmBox = document.getElementById("modalConfirmation");
    const svcSelect = document.getElementById("reqService");
    const notesEl = document.getElementById("reqNotes");
    const eyebrowEl = document.getElementById("modalEyebrow");
    const titleEl = document.getElementById("modalTitle");
    const subtitle = document.getElementById("modalSubtitle");
    const checkIconWrap = backdrop ? backdrop.querySelector(".confirm-check") : null;

    if (checkIconWrap) checkIconWrap.innerHTML = icon("check-circle-2", 26);
    if (eyebrowEl) eyebrowEl.textContent = tpl.modalEyebrow || "Quick Request";
    if (notesEl) notesEl.placeholder = tpl.modalNotesPlaceholder || "Tell us what you need help with...";
    if (subtitle) {
      subtitle.textContent = `Send a direct inquiry to ${profile.name}${profile.city ? ` (${profile.city})` : ""}.`;
    }
    if (svcSelect) {
      svcSelect.innerHTML = services
        .map((s) => `<option value="${esc(s.title)}">${esc(s.title)}</option>`)
        .join("");
    }

    function openModal(preselectedService, extraNote) {
      if (form) form.classList.remove("hidden");
      if (confirmBox) confirmBox.classList.add("hidden");
      if (titleEl) titleEl.textContent = tpl.modalTitle || `Contact ${profile.shortName}`;
      if (preselectedService && svcSelect) {
        const match = Array.from(svcSelect.options).find((o) => o.value === preselectedService);
        if (match) svcSelect.value = preselectedService;
      }
      if (extraNote && notesEl) notesEl.value = extraNote;
      backdrop.classList.remove("hidden");
      backdrop.setAttribute("aria-hidden", "false");
    }

    function closeModal() {
      backdrop.classList.add("hidden");
      backdrop.setAttribute("aria-hidden", "true");
    }

    document.querySelectorAll(".js-open-modal").forEach((btn) => {
      btn.addEventListener("click", () => openModal(btn.dataset.service || "", ""));
    });
    const quickQuoteBtn = document.getElementById("quickQuoteBtn");
    if (quickQuoteBtn) {
      quickQuoteBtn.addEventListener("click", () => {
        const svc = document.getElementById("quickQuoteSvc")?.value || "";
        const timing = document.querySelector(".timing-pill.active")?.dataset.timing || "";
        openModal(svc, timing ? `Preferred timing: ${timing}` : "");
      });
    }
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
          `Demo only: nothing was sent. On a launched site, a request like "${chosenSvc}" would be delivered to the business${waUrl ? " by email and WhatsApp" : ""}.`;
        const actions = document.getElementById("confirmActions");
        actions.innerHTML = `
          ${waUrl ? `<a class="btn btn-primary" href="${esc(waUrl)}" target="_blank" rel="noopener">${icon("message-circle", 17)} Open WhatsApp</a>` : ""}
          <button type="button" class="btn btn-outline-dark" id="btnModalDone">Close Preview Dialog</button>
        `;
        document.getElementById("btnModalDone").onclick = closeModal;
      };
    }
  }

  function renderShowcase(resolved) {
    document.body.className = "theme-modern_local";
    const isRtg = resolved?.galleryMarket === "ratnagiri";
    document.title = isRtg
      ? "Gemridge Preview Templates — Ratnagiri (₹)"
      : "Gemridge Industry Preview Templates";
    const banner = document.getElementById("previewBanner");
    if (banner) banner.classList.add("hidden");

    const templates = window.GEMRIDGE_CATALOG.listTemplates();
    // Slug launcher is internal-only: reachable via ?gallery=1&launcher=1, not linked from the public gallery.
    const showLauncher = new URLSearchParams(window.location.search).get("launcher") === "1";
    const defaultSlug = isRtg ? "sample_hospitality_venue" : "sample_nonprofit_org";
    const defaultCityPlaceholder = isRtg ? "Ratnagiri" : "Winnipeg or Austin";

    const root = document.getElementById("appRoot");
    root.innerHTML = `
      <section class="showcase-hero">
        <div class="container">
          <span class="preview-pill" style="display:inline-block;margin-bottom:0.8rem;">
            ${isRtg ? "Gemridge Preview Engine · Ratnagiri (₹ + WhatsApp)" : "Gemridge Sample Previews"}
          </span>
          <h1 class="hero-title" style="max-width:22ch;">Sample Website Designs Across 3 Layout Styles</h1>
          <p class="hero-sub">Browse fictional sample businesses to see how an industry-matched template, color theme, and interactive components come together. All names and content are made up for illustration.</p>

          ${showLauncher ? `<form id="showcaseBuilder" class="showcase-builder">
            <input id="sbMarket" type="hidden" value="${isRtg ? "ratnagiri" : "us_ca"}" />
            <div>
              <label for="sbSlug">Business Slug / Name</label>
              <input id="sbSlug" type="text" value="${defaultSlug}" placeholder="${defaultSlug}" required />
            </div>
            <div>
              <label for="sbTpl">Industry Template</label>
              <select id="sbTpl">
                ${templates.map((t) => `<option value="${esc(t.id)}"${defaultSlug === `sample_${t.id}` ? " selected" : ""}>${esc(t.label)}</option>`).join("")}
              </select>
            </div>
            <div>
              <label for="sbCity">City</label>
              <input id="sbCity" type="text" placeholder="${defaultCityPlaceholder}" />
            </div>
            <button type="submit" class="btn btn-primary">${icon("external-link", 16)} Launch Preview</button>
          </form>` : ""}

        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-head">
            <div>
              <span class="section-kicker">${templates.length} Industry Templates</span>
              <h2 class="section-title">Choose a Template to Preview</h2>
            </div>
            <p class="section-lead">Each template pairs an industry-matched layout archetype (Civic Portal, Editorial Craft, or Trust Conversion) with bespoke imagery, Lucide icons, and an accessibility-minded design approach.</p>
          </div>
          <div class="showcase-grid">
            ${templates.map((t) => {
              const previewUrl = isRtg
                ? `/?c=ratnagiri_${t.id}&t=${t.id}&market=ratnagiri&city=Ratnagiri&state=MH`
                : `/?c=sample_${t.id}&t=${t.id}`;
              const btnLabel = isRtg ? "Ratnagiri Preview (₹)" : "Live Preview";
              const archetypeMap = {
                civic_portal: "Civic Portal",
                editorial_craft: "Editorial Craft",
                trust_trades: "Trust Conversion",
              };
              const archetypeLabel = archetypeMap[t.layout] || t.layoutLabel || "";
              return `
                <a class="showcase-card" href="${esc(previewUrl)}" style="--card-accent:${esc(t.accentBg || t.swatchBg)};--card-swatch:${esc(t.swatchBg)};">
                  <div class="showcase-thumb">
                    <img src="/images/${esc(t.id)}.webp" alt="${esc(t.label)}" loading="lazy" />
                    <span class="showcase-layout-chip">${esc(t.layoutLabel || t.id)}</span>
                    <div class="showcase-thumb-overlay" aria-hidden="true">
                      <span class="showcase-hover-pill">${esc(btnLabel)} ${icon("external-link", 14)}</span>
                    </div>
                  </div>
                  <div class="showcase-card-body">
                    <div class="showcase-card-head">
                      <span class="showcase-card-icon">${icon(t.heroIcon, 17)}</span>
                      <strong>${esc(t.shortLabel)}</strong>
                    </div>
                    <div class="showcase-card-title">${esc(t.label)}</div>
                    <div class="showcase-card-foot">
                      <span class="showcase-palette-dots" title="Template color palette">
                        <span class="palette-dot" style="background:${esc(t.swatchBg)};"></span>
                        <span class="palette-dot" style="background:${esc(t.accentBg || t.swatchBg)};"></span>
                        <span class="palette-dot" style="background:#ffffff;"></span>
                      </span>
                      <span class="showcase-archetype-tag">${esc(archetypeLabel)}</span>
                    </div>
                  </div>
                </a>
              `;
            }).join("")}
          </div>
        </div>
      </section>
    `;

    const builder = document.getElementById("showcaseBuilder");
    if (builder) {
      // Keep the template select in step with sample_<template> slugs.
      document.getElementById("sbSlug").addEventListener("input", (e) => {
        const m = String(e.target.value).trim().match(/^sample_(.+)$/);
        const sel = document.getElementById("sbTpl");
        if (m && Array.from(sel.options).some((o) => o.value === m[1])) sel.value = m[1];
      });
      builder.onsubmit = (e) => {
        e.preventDefault();
        const raw = document.getElementById("sbSlug").value.trim() || defaultSlug;
        const slug = window.GEMRIDGE_RESOLVER.normalizeSlug(raw);
        const tpl = document.getElementById("sbTpl").value;
        const city = document.getElementById("sbCity").value.trim();
        const mkt = document.getElementById("sbMarket")?.value || "us_ca";
        const qp = new URLSearchParams({ c: slug, t: tpl, market: mkt });
        if (city) qp.set("city", city);
        window.location.href = `/?${qp.toString()}`;
      };
    }
  }

  return { renderPreviewSite, renderShowcase };
})();
