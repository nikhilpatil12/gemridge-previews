/* Hybrid Resolver: matches ?c=slug against data/leads.json, merges URL overrides,
 * and falls back cleanly to automatic Title-Case & industry matching from any slug.
 */

window.GEMRIDGE_RESOLVER = (function () {
  const UPPER_TOKENS = new Set(["hvac", "cpa", "llc", "inc", "ltd", "midc", "usa", "mh", "bc", "oh", "tx", "fl"]);

  function normalizeSlug(raw) {
    return String(raw || "")
      .trim()
      .toLowerCase()
      .replace(/['’]/g, "")
      .replace(/[^a-z0-9]+/g, "_")
      .replace(/^_+|_+$/g, "");
  }

  function titleizeSlug(rawSlug) {
    const clean = String(rawSlug || "")
      .trim()
      .replace(/[_-]+/g, " ")
      .replace(/\s+/g, " ");
    if (!clean) return "";
    return clean
      .split(" ")
      .map((word) => {
        const lower = word.toLowerCase();
        if (UPPER_TOKENS.has(lower)) return word.toUpperCase();
        if (lower === "and" || lower === "&") return "&";
        return word.charAt(0).toUpperCase() + word.slice(1);
      })
      .join(" ");
  }

  function makeInitials(name) {
    const parts = String(name || "GB")
      .replace(/['’]/g, "")
      .replace(/[^a-zA-Z0-9\s]/g, " ")
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    if (!parts.length) return "GB";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }

  function shortenName(name, maxLen = 22) {
    const clean = String(name || "").trim();
    if (clean.length <= maxLen) return clean;
    return clean.slice(0, maxLen - 1).trimEnd() + "…";
  }

  async function loadRegistry() {
    try {
      const resp = await fetch("/data/leads.json", { cache: "no-store" });
      if (!resp.ok) return {};
      const data = await resp.json();
      return data && typeof data === "object" ? (data.leads || data) : {};
    } catch (_) {
      return {};
    }
  }

  async function resolve() {
    const params = new URLSearchParams(window.location.search);
    const pathSlug = window.location.pathname.replace(/^\/+|\/+$/g, "");
    const rawC = params.get("c") || params.get("client") || (!params.has("gallery") && pathSlug && pathSlug !== "index.html" ? pathSlug : "");
    const galleryParam = (params.get("gallery") || "").trim().toLowerCase();
    const marketParam = (params.get("market") || "").trim().toLowerCase();
    const isGallery = Boolean(galleryParam) || !rawC;
    const galleryMarket = galleryParam === "ratnagiri" || marketParam === "ratnagiri" ? "ratnagiri" : "us_ca";

    const registry = await loadRegistry();
    const normSlug = normalizeSlug(rawC);
    const regEntry = (normSlug && (registry[normSlug] || registry[rawC])) || null;

    if (isGallery && !regEntry) {
      return {
        mode: "showcase",
        galleryMarket,
        registry,
      };
    }

    const parsedName = titleizeSlug(rawC);
    const name = params.get("name") || (regEntry && regEntry.name) || parsedName || "Your Local Business";
    const categoryLabel = params.get("cat") || params.get("category") || (regEntry && regEntry.category) || "";
    const market = (params.get("market") || (regEntry && regEntry.market) || (/(ratnagiri|\bmh\b|india|\b91\b)/i.test(`${regEntry?.state || ""} ${params.get("city") || ""}`) ? "ratnagiri" : "us_ca")).toLowerCase();
    const templateId = window.GEMRIDGE_CATALOG.matchTemplateId(
      params.get("t") || params.get("template") || (regEntry && regEntry.template),
      categoryLabel,
      name
    );
    const tpl = window.GEMRIDGE_CATALOG.getTemplate(templateId);

    // Fictional sample slugs get a fictional city so copy never reads "in Your Area".
    const sampleCity = !regEntry && normSlug.startsWith("sample_") && market !== "ratnagiri" ? "Riverton" : "";
    const city = params.get("city") || (regEntry && regEntry.city) || (market === "ratnagiri" ? "Ratnagiri" : sampleCity);
    const state = params.get("state") || (regEntry && regEntry.state) || (market === "ratnagiri" ? "MH" : "");
    // Civic/municipal concepts never show a real organization's phone number (avoids reading as the real site).
    const regPhone = tpl.layout === "civic_portal" ? "" : (regEntry && regEntry.phone);
    const phone = params.get("phone") || regPhone || (market === "ratnagiri" ? "+91 98000 00000" : "(555) 234-5678");
    const email = params.get("email") || (regEntry && regEntry.email) || "";
    const tagline = params.get("tagline") || (regEntry && regEntry.tagline) || "";
    const hours = params.get("hours") || (regEntry && regEntry.hours) || "";

    return {
      mode: "preview",
      slug: normSlug || normalizeSlug(name),
      templateId: tpl.id,
      template: tpl,
      profile: {
        slug: normSlug,
        name,
        shortName: shortenName(name),
        initials: makeInitials(name),
        categoryLabel: categoryLabel || tpl.shortLabel,
        market,
        city,
        state,
        phone,
        email,
        tagline,
        hours,
        services: regEntry && Array.isArray(regEntry.services) ? regEntry.services : null,
        specs: regEntry && Array.isArray(regEntry.specs) ? regEntry.specs : null,
        reviews: regEntry && Array.isArray(regEntry.reviews) ? regEntry.reviews : null,
        faqs: regEntry && Array.isArray(regEntry.faqs) ? regEntry.faqs : null,
        heroImage: params.get("img") || (regEntry && regEntry.heroImage) || `/images/${tpl.id}.webp`,
        galleryImages: regEntry && Array.isArray(regEntry.galleryImages) ? regEntry.galleryImages : null,
      },
      registry,
    };
  }

  return { resolve, normalizeSlug, titleizeSlug };
})();
