/* Industry Template Catalog & Category Matcher
 * Easily adaptable: edit any template object below or override fields per lead in data/leads.json.
 */

window.GEMRIDGE_CATALOG = (function () {
  function money(profile, usd, inr) {
    return profile.market === "ratnagiri" ? inr : usd;
  }

  function areaText(profile) {
    if (profile.city && profile.state) return `${profile.city}, ${profile.state}`;
    return profile.city || (profile.market === "ratnagiri" ? "Ratnagiri" : "Your Area");
  }

  // Bespoke inline architectural/industry illustrations rendered crisply offline & online
  const ARTWORKS = {
    barber_salon: (p) => `
      <svg viewBox="0 0 440 275" width="100%" height="100%" aria-hidden="true">
        <defs>
          <linearGradient id="bg-b" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#221b14"/><stop offset="100%" stop-color="#0f0c09"/>
          </linearGradient>
        </defs>
        <rect width="440" height="275" fill="url(#bg-b)"/>
        <rect x="18" y="18" width="404" height="239" rx="12" fill="none" stroke="#c59344" stroke-opacity="0.38"/>
        <circle cx="330" cy="110" r="66" fill="#c59344" fill-opacity="0.12" stroke="#c59344" stroke-opacity="0.45"/>
        <path d="M300 72 L360 148 M360 72 L300 148" stroke="#c59344" stroke-width="5" stroke-linecap="round"/>
        <circle cx="295" cy="68" r="9" fill="none" stroke="#f9f5ee" stroke-width="3"/>
        <circle cx="365" cy="68" r="9" fill="none" stroke="#f9f5ee" stroke-width="3"/>
        <rect x="40" y="54" width="112" height="22" rx="11" fill="#c59344" fill-opacity="0.22"/>
        <text x="96" y="69" text-anchor="middle" fill="#f3d6a2" font-size="10.5" font-family="sans-serif" font-weight="700">WALK-INS &amp; BOOKINGS</text>
        <text x="40" y="114" fill="#faf8f4" font-size="22" font-family="Georgia,serif" font-weight="700">${escapeXml(p.shortName)}</text>
        <text x="40" y="140" fill="#d6cbba" font-size="13" font-family="sans-serif">Precision Cuts · Hot Towel Shaves</text>
        <rect x="40" y="168" width="175" height="58" rx="8" fill="#ffffff" fill-opacity="0.06" stroke="#c59344" stroke-opacity="0.3"/>
        <text x="54" y="191" fill="#c59344" font-size="11" font-weight="700" font-family="sans-serif">OPEN TODAY</text>
        <text x="54" y="212" fill="#f9f5ee" font-size="13" font-family="sans-serif">${escapeXml(p.hours || "Tue–Sun · 9 AM – 8 PM")}</text>
      </svg>`,

    home_trades: (p) => `
      <svg viewBox="0 0 440 275" width="100%" height="100%" aria-hidden="true">
        <defs>
          <linearGradient id="bg-t" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#13264a"/><stop offset="100%" stop-color="#091326"/>
          </linearGradient>
        </defs>
        <rect width="440" height="275" fill="url(#bg-t)"/>
        <path d="M0 225 L440 165 L440 275 L0 275 Z" fill="#ea580c" fill-opacity="0.16"/>
        <rect x="26" y="26" width="388" height="223" rx="10" fill="none" stroke="#ffffff" stroke-opacity="0.14"/>
        <path d="M310 95 L348 64 L386 95 V148 H310 Z" fill="none" stroke="#fb923c" stroke-width="4" stroke-linejoin="round"/>
        <rect x="339" y="116" width="18" height="32" fill="#fb923c" fill-opacity="0.4"/>
        <rect x="42" y="50" width="142" height="24" rx="4" fill="#ea580c"/>
        <text x="113" y="66" text-anchor="middle" fill="#ffffff" font-size="11" font-family="sans-serif" font-weight="700">LICENSED &amp; INSURED</text>
        <text x="42" y="110" fill="#ffffff" font-size="21" font-family="sans-serif" font-weight="800">${escapeXml(p.shortName)}</text>
        <text x="42" y="135" fill="#cbd5e1" font-size="13" font-family="sans-serif">${escapeXml(p.categoryLabel)} · ${escapeXml(p.city || "Local Service")}</text>
        <rect x="42" y="166" width="215" height="58" rx="8" fill="#ffffff" fill-opacity="0.08"/>
        <text x="56" y="190" fill="#fb923c" font-size="11" font-weight="700" font-family="sans-serif">SAME-DAY ESTIMATES</text>
        <text x="56" y="211" fill="#ffffff" font-size="13" font-family="sans-serif">Upfront pricing · Clean jobsite</text>
      </svg>`,

    auto_service: (p) => `
      <svg viewBox="0 0 440 275" width="100%" height="100%" aria-hidden="true">
        <rect width="440" height="275" fill="#12141a"/>
        <line x1="0" y1="220" x2="440" y2="220" stroke="#dc2626" stroke-width="4"/>
        <circle cx="332" cy="135" r="56" fill="none" stroke="#dc2626" stroke-width="6"/>
        <circle cx="332" cy="135" r="32" fill="none" stroke="#9ca3af" stroke-width="3" stroke-dasharray="10 6"/>
        <circle cx="332" cy="135" r="10" fill="#dc2626"/>
        <rect x="38" y="48" width="150" height="24" rx="4" fill="#dc2626"/>
        <text x="113" y="64" text-anchor="middle" fill="#fff" font-size="11" font-weight="700" font-family="sans-serif">CERTIFIED SERVICE BAY</text>
        <text x="38" y="108" fill="#ffffff" font-size="21" font-weight="700" font-family="sans-serif">${escapeXml(p.shortName)}</text>
        <text x="38" y="134" fill="#cbd5e1" font-size="13" font-family="sans-serif">Diagnostics · Repair · Alignment</text>
        <rect x="38" y="162" width="210" height="42" rx="6" fill="#ffffff" fill-opacity="0.08"/>
        <text x="52" y="188" fill="#f3f4f6" font-size="12.5" font-family="sans-serif">Digital Inspection + Parts Warranty</text>
      </svg>`,

    medical_clinic: (p) => `
      <svg viewBox="0 0 440 275" width="100%" height="100%" aria-hidden="true">
        <rect width="440" height="275" fill="#0d443e"/>
        <circle cx="340" cy="128" r="70" fill="#14b8a6" fill-opacity="0.18"/>
        <rect x="328" y="88" width="24" height="80" rx="5" fill="#5eead4"/>
        <rect x="300" y="116" width="80" height="24" rx="5" fill="#5eead4"/>
        <rect x="38" y="48" width="168" height="24" rx="12" fill="#5eead4" fill-opacity="0.22"/>
        <text x="122" y="64" text-anchor="middle" fill="#ccfbf1" font-size="10.5" font-weight="700" font-family="sans-serif">ACCEPTING NEW PATIENTS</text>
        <text x="38" y="110" fill="#ffffff" font-size="21" font-family="Georgia,serif" font-weight="700">${escapeXml(p.shortName)}</text>
        <text x="38" y="136" fill="#ccf2ec" font-size="13" font-family="sans-serif">${escapeXml(p.categoryLabel)} · Compassionate Care</text>
        <rect x="38" y="166" width="212" height="58" rx="10" fill="#ffffff" fill-opacity="0.1"/>
        <text x="52" y="190" fill="#99f6e4" font-size="11" font-weight="700" font-family="sans-serif">PATIENT PORTAL READY</text>
        <text x="52" y="211" fill="#ffffff" font-size="12.5" font-family="sans-serif">Same-week appointments available</text>
      </svg>`,

    food_dining: (p) => `
      <svg viewBox="0 0 440 275" width="100%" height="100%" aria-hidden="true">
        <rect width="440" height="275" fill="#2c140c"/>
        <circle cx="335" cy="135" r="64" fill="none" stroke="#fdba74" stroke-width="3" stroke-opacity="0.6"/>
        <circle cx="335" cy="135" r="46" fill="#c2410c" fill-opacity="0.35" stroke="#fdba74" stroke-opacity="0.4"/>
        <path d="M312 135 Q335 102 358 135 Q335 162 312 135 Z" fill="#fed7aa" fill-opacity="0.75"/>
        <rect x="38" y="48" width="150" height="24" rx="12" fill="#c2410c"/>
        <text x="113" y="64" text-anchor="middle" fill="#fff7ed" font-size="10.5" font-weight="700" font-family="sans-serif">FRESH DAILY KITCHEN</text>
        <text x="38" y="112" fill="#fff7ed" font-size="22" font-family="Georgia,serif" font-weight="700">${escapeXml(p.shortName)}</text>
        <text x="38" y="138" fill="#fed7aa" font-size="13" font-family="sans-serif">Handcrafted Flavors · ${escapeXml(p.city || "Local Favorite")}</text>
        <rect x="38" y="168" width="205" height="54" rx="10" fill="#ffffff" fill-opacity="0.08"/>
        <text x="52" y="191" fill="#fdba74" font-size="11" font-weight="700" font-family="sans-serif">DINE-IN · TAKEOUT · CATERING</text>
        <text x="52" y="211" fill="#fff7ed" font-size="12.5" font-family="sans-serif">Explore menu &amp; reserve in seconds</text>
      </svg>`,

    showroom_realty: (p) => `
      <svg viewBox="0 0 440 275" width="100%" height="100%" aria-hidden="true">
        <rect width="440" height="275" fill="#1e1b18"/>
        <rect x="20" y="20" width="400" height="235" fill="none" stroke="#a1743c" stroke-opacity="0.45"/>
        <rect x="276" y="54" width="112" height="162" fill="#a1743c" fill-opacity="0.16" stroke="#d4af7a" stroke-opacity="0.6"/>
        <rect x="296" y="76" width="72" height="118" fill="none" stroke="#f5efe6" stroke-opacity="0.45"/>
        <rect x="42" y="52" width="142" height="22" fill="#a1743c" fill-opacity="0.26"/>
        <text x="113" y="67" text-anchor="middle" fill="#e9cca0" font-size="10.5" font-weight="700" font-family="sans-serif">SIGNATURE COLLECTION</text>
        <text x="42" y="114" fill="#faf7f0" font-size="21" font-family="Georgia,serif" font-weight="700">${escapeXml(p.shortName)}</text>
        <text x="42" y="140" fill="#d6cfc4" font-size="13" font-family="sans-serif">${escapeXml(p.categoryLabel)}</text>
        <rect x="42" y="170" width="206" height="52" rx="6" fill="#ffffff" fill-opacity="0.06"/>
        <text x="56" y="192" fill="#e9cca0" font-size="11" font-weight="700" font-family="sans-serif">SHOWROOM &amp; CONSULTATION</text>
        <text x="56" y="211" fill="#faf7f0" font-size="12.5" font-family="sans-serif">Book site visit or catalog quote</text>
      </svg>`,

    hospitality_venue: (p) => `
      <svg viewBox="0 0 440 275" width="100%" height="100%" aria-hidden="true">
        <rect width="440" height="275" fill="#191d32"/>
        <path d="M275 215 V115 Q332 58 389 115 V215 Z" fill="#b78428" fill-opacity="0.18" stroke="#e5c176" stroke-width="2"/>
        <line x1="255" y1="215" x2="408" y2="215" stroke="#e5c176" stroke-opacity="0.55" stroke-width="2"/>
        <rect x="40" y="52" width="152" height="22" rx="11" fill="#b78428" fill-opacity="0.28"/>
        <text x="116" y="67" text-anchor="middle" fill="#f6deb0" font-size="10.5" font-weight="700" font-family="sans-serif">STAYS &amp; CELEBRATIONS</text>
        <text x="40" y="114" fill="#fbf7ee" font-size="21" font-family="Georgia,serif" font-weight="700">${escapeXml(p.shortName)}</text>
        <text x="40" y="140" fill="#d5d8e8" font-size="13" font-family="sans-serif">${escapeXml(p.city || "Prime Location")} Hospitality</text>
        <rect x="40" y="170" width="198" height="54" rx="8" fill="#ffffff" fill-opacity="0.08"/>
        <text x="54" y="193" fill="#f6deb0" font-size="11" font-weight="700" font-family="sans-serif">DIRECT BOOKING RATES</text>
        <text x="54" y="213" fill="#ffffff" font-size="12.5" font-family="sans-serif">Best tariff &amp; instant date check</text>
      </svg>`,

    outdoor_landscaping: (p) => `
      <svg viewBox="0 0 440 275" width="100%" height="100%" aria-hidden="true">
        <rect width="440" height="275" fill="#122b1d"/>
        <circle cx="336" cy="112" r="48" fill="#4ade80" fill-opacity="0.16" stroke="#86efac" stroke-opacity="0.5"/>
        <path d="M260 225 Q335 162 425 225 Z" fill="#2f7d4b" fill-opacity="0.55"/>
        <rect x="331" y="146" width="10" height="46" rx="3" fill="#a7f3d0" fill-opacity="0.5"/>
        <rect x="38" y="50" width="152" height="24" rx="12" fill="#2f7d4b"/>
        <text x="114" y="66" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="700" font-family="sans-serif">RESIDENTIAL &amp; ESTATE</text>
        <text x="38" y="112" fill="#f4f9f5" font-size="21" font-family="Georgia,serif" font-weight="700">${escapeXml(p.shortName)}</text>
        <text x="38" y="138" fill="#bbf7d0" font-size="13" font-family="sans-serif">${escapeXml(p.categoryLabel)}</text>
        <rect x="38" y="168" width="206" height="54" rx="8" fill="#ffffff" fill-opacity="0.08"/>
        <text x="52" y="191" fill="#86efac" font-size="11" font-weight="700" font-family="sans-serif">ON-SITE PROPERTY WALKTHROUGH</text>
        <text x="52" y="211" fill="#ffffff" font-size="12.5" font-family="sans-serif">Custom seasonal &amp; design plans</text>
      </svg>`,

    modern_local: (p) => `
      <svg viewBox="0 0 440 275" width="100%" height="100%" aria-hidden="true">
        <rect width="440" height="275" fill="#0f172a"/>
        <rect x="275" y="52" width="122" height="170" rx="12" fill="#2563eb" fill-opacity="0.18" stroke="#60a5fa" stroke-opacity="0.5"/>
        <line x1="295" y1="95" x2="375" y2="95" stroke="#93c5fd" stroke-width="5" stroke-linecap="round"/>
        <line x1="295" y1="125" x2="360" y2="125" stroke="#ffffff" stroke-opacity="0.5" stroke-width="5" stroke-linecap="round"/>
        <line x1="295" y1="155" x2="345" y2="155" stroke="#ffffff" stroke-opacity="0.35" stroke-width="5" stroke-linecap="round"/>
        <rect x="38" y="52" width="144" height="24" rx="6" fill="#2563eb"/>
        <text x="110" y="68" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="700" font-family="sans-serif">TRUSTED LOCAL PROS</text>
        <text x="38" y="114" fill="#f8fafc" font-size="21" font-family="sans-serif" font-weight="700">${escapeXml(p.shortName)}</text>
        <text x="38" y="140" fill="#cbd5e1" font-size="13" font-family="sans-serif">${escapeXml(p.categoryLabel)} · ${escapeXml(p.city || "Local")}</text>
        <rect x="38" y="170" width="210" height="52" rx="8" fill="#ffffff" fill-opacity="0.08"/>
        <text x="52" y="193" fill="#93c5fd" font-size="11" font-weight="700" font-family="sans-serif">DIRECT CLIENT INQUIRIES</text>
        <text x="52" y="212" fill="#f8fafc" font-size="12.5" font-family="sans-serif">Fast response · Clear transparent quotes</text>
      </svg>`,
  };

  function escapeXml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  const TEMPLATES = {
    barber_salon: {
      id: "barber_salon",
      label: "Barbershop, Hair Salon & Grooming",
      shortLabel: "Barber & Salon",
      swatchBg: "#1c1611",
      heroArt: ARTWORKS.barber_salon,
      eyebrow: (p) => `Signature Grooming & Style in ${areaText(p)}`,
      headline: (p) => `Sharp Cuts, Clean Fades & Effortless Style at ${p.name}`,
      subheadline: (p) =>
        `Tailored haircuts, razor-sharp fades, hot-towel shaves, and modern styling in ${areaText(p)}. Step out looking your sharpest every time.`,
      ctaPrimary: "Book a Chair",
      ctaSecondary: "View Service Menu",
      stats: (p) => [
        { value: "4.9★", label: "Local Client Rating" },
        { value: "Same Day", label: "Chair Availability" },
        { value: p.city || "Local", label: "Neighborhood Studio" },
      ],
      servicesTitle: "Chair & Studio Services",
      servicesSubtitle: (p) => `Unhurried craft and clean tools tailored to your hair, beard, and personal style at ${p.name}.`,
      services: (p) => [
        { title: "Signature Cut & Finish", tag: "Popular", desc: "Consultation, precision scissor & clipper work, hot neck shave, and styling.", price: money(p, "$35", "₹350") },
        { title: "Skin Fade & Line-Up", tag: "Precision", desc: "Seamless zero-gap or tapered fade blended cleanly with crisp razor detailing.", price: money(p, "$40", "₹450") },
        { title: "Beard Sculpt & Hot Towel", tag: "Classic", desc: "Aromatic steam towel, straight-razor cheek lines, conditioning oil, and shape.", price: money(p, "$30", "₹300") },
        { title: "Full Grooming Ritual", tag: "Combo", desc: "Signature haircut paired with beard sculpt, exfoliating wash, and scalp massage.", price: money(p, "$60", "₹699") },
      ],
      menuTitle: "The Service Board",
      menuSubtitle: "Transparent pricing with zero guesswork before you sit down.",
      specs: (p) => [
        { name: "Classic Tailored Haircut", desc: "35 min · Includes wash & blow-dry finish", price: money(p, "$35", "₹350") },
        { name: "Executive Taper / Skin Fade", desc: "45 min · Crisp foil fade & styling product", price: money(p, "$40", "₹450") },
        { name: "Traditional Straight-Razor Shave", desc: "30 min · Essential oils & double hot towels", price: money(p, "$35", "₹350") },
        { name: "Event & Wedding Prep", desc: "60 min · Full hair, beard & skin refresh", price: money(p, "$75", "₹999") },
      ],
      stepsTitle: "How Booking Works",
      steps: [
        { title: "Pick Your Service", desc: "Choose a cut, fade, shave, or full combo in under 30 seconds." },
        { title: "Lock Your Time", desc: "Request an open morning, lunch, or evening slot that fits your day." },
        { title: "Walk In & Relax", desc: "No waiting around—sit down right on time and walk out sharp." },
      ],
      reviews: (p) => [
        { quote: `Best fade I've had in ${p.city || "town"}. Clean shop, great conversation, and zero rush.`, author: "Marcus R. · Regular Client" },
        { quote: `Booked online for ${p.name} on a Friday morning and was in the chair within two minutes.`, author: "Devon T. · Local Resident" },
        { quote: `My go-to spot before weddings and client meetings. Always consistent.`, author: "Aarav S. · Returning Guest" },
      ],
      faqs: (p) => [
        { q: `Do I need an appointment at ${p.name}?`, a: "Appointments guarantee zero wait time, and walk-ins are always welcome whenever a chair is open." },
        { q: "Do you handle beard trims and sensitive skin shaves?", a: "Yes—we use soothing steam towels and hypoallergenic balm formulated for sensitive skin." },
        { q: "Can I book for groomsmen or group appointments?", a: `Yes, reach out via the booking form or phone and ${p.name} can reserve back-to-back chairs.` },
      ],
    },

    home_trades: {
      id: "home_trades",
      label: "Plumbing, Roofing, HVAC, Electrical & Trades",
      shortLabel: "Home Trades",
      swatchBg: "#13264a",
      heroArt: ARTWORKS.home_trades,
      eyebrow: (p) => `${p.categoryLabel} Serving ${areaText(p)}`,
      headline: (p) => `Dependable ${p.categoryLabel} Done Right the First Time`,
      subheadline: (p) =>
        `${p.name} delivers prompt, licensed workmanship, upfront written estimates, and clean job sites for homeowners and commercial properties across ${areaText(p)}.`,
      ctaPrimary: "Request Free Estimate",
      ctaSecondary: "Explore Services",
      stats: (p) => [
        { value: "Licensed", label: "& Fully Insured" },
        { value: "Same-Day", label: "Dispatch Available" },
        { value: "100%", label: "Written Quotes" },
      ],
      servicesTitle: "Core Capabilities",
      servicesSubtitle: (p) => `Honest diagnostics and durable repairs by ${p.name} without surprise invoice add-ons.`,
      services: (p) => [
        { title: "Rapid Diagnostics & Repairs", tag: "Fast Dispatch", desc: "Pinpoint the root cause quickly and fix worn components to code.", price: money(p, "From $95", "Visit ₹499") },
        { title: "Full Installations & Upgrades", tag: "Warranty", desc: "High-efficiency replacements, new lines, panels, or structural upgrades.", price: "Free Quote" },
        { title: "Preventive Maintenance Check", tag: "Annual Plan", desc: "Multi-point safety inspection that prevents costly emergency failures.", price: money(p, "From $129", "From ₹999") },
        { title: "Commercial & Priority Support", tag: "B2B Ready", desc: "Scheduled servicing and priority response for local businesses and landlords.", price: "Custom Plan" },
      ],
      menuTitle: "What Homeowners Expect From Us",
      menuSubtitle: "Clear scopes, durable materials, and clean handovers.",
      specs: () => [
        { name: "Upfront Written Estimate", desc: "Know the exact scope & cost before work begins", price: "Included" },
        { name: "Code-Compliant Workmanship", desc: "Built with tested parts & local code standards", price: "Guaranteed" },
        { name: "Drop-Cloth & Cleanup Care", desc: "We protect floors and haul away all debris", price: "Every Job" },
        { name: "Direct Owner Accountability", desc: "Speak with real local technicians—not a call center", price: "Local Team" },
      ],
      stepsTitle: "Our 3-Step Service Promise",
      steps: [
        { title: "Request a Visit or Call", desc: "Share what needs attention and preferred timing in 30 seconds." },
        { title: "Inspect & Quote Upfront", desc: "We inspect thoroughly and explain options clearly before starting." },
        { title: "Fix Cleanly & Test", desc: "We complete the job cleanly and verify everything works properly." },
      ],
      reviews: (p) => [
        { quote: `Called ${p.name} in the morning and they solved the issue the exact same afternoon. Honest price too.`, author: "Greg & Linda M. · Homeowners" },
        { quote: `Super respectful of our home, explained everything clearly, and left zero mess behind.`, author: "Priya N. · Property Manager" },
        { quote: `No pushy upsells—just solid craftsmanship in ${p.city || "our area"}. Highly recommend.`, author: "Tyler K. · Commercial Client" },
      ],
      faqs: (p) => [
        { q: `What areas around ${p.city || "town"} does ${p.name} cover?`, a: `We serve residential and light-commercial properties across ${areaText(p)} and neighboring communities.` },
        { q: "Are estimates provided before work starts?", a: "Always. You approve a clear written quote before we turn a wrench or install materials." },
        { q: "Do repairs and installations carry a warranty?", a: "Yes, both our labor workmanship and manufacturer hardware carry clear warranty coverage." },
      ],
    },

    auto_service: {
      id: "auto_service",
      label: "Auto Repair, Towing, Detailing & Tyres",
      shortLabel: "Auto & Tyre",
      swatchBg: "#1a1d24",
      heroArt: ARTWORKS.auto_service,
      eyebrow: (p) => `${p.categoryLabel} in ${areaText(p)}`,
      headline: (p) => `Precision Diagnostics, Honest Auto Care at ${p.name}`,
      subheadline: (p) =>
        `Keep your vehicle safe and road-ready. ${p.name} combines modern diagnostic tooling, quality OEM parts, and transparent service bays in ${areaText(p)}.`,
      ctaPrimary: "Book Service Bay",
      ctaSecondary: "See Auto Services",
      stats: () => [
        { value: "Digital", label: "Multi-Point Checks" },
        { value: "OEM", label: "Grade Parts Used" },
        { value: "Same-Day", label: "Common Turnaround" },
      ],
      servicesTitle: "Workshop & Roadside Services",
      servicesSubtitle: (p) => `Clear inspection reports and straight answers for daily drivers and commercial fleets at ${p.name}.`,
      services: (p) => [
        { title: "Computer Diagnostics & Check Engine", tag: "Priority", desc: "Factory-level fault code scanning plus live electrical & mechanical testing.", price: money(p, "From $65", "From ₹500") },
        { title: "Brakes, Tyres & Alignment", tag: "Safety", desc: "Precision balancing, alignment, brake pads, rotors, and tyre fitment.", price: money(p, "From $89", "From ₹799") },
        { title: "Scheduled Maintenance & Oil", tag: "Routine", desc: "Synthetic oil service, filters, fluids, battery, and cooling checks.", price: money(p, "From $59", "From ₹1,499") },
        { title: "Detailing, Body & Emergency Help", tag: "Restoration", desc: "Interior/exterior restoration, towing support, or collision repair.", price: "Free Quote" },
      ],
      menuTitle: "Digital Vehicle Health Standards",
      menuSubtitle: "We show you what matters now vs what can wait.",
      specs: () => [
        { name: "Photo Inspection Report", desc: "See worn belts, pads, or tyres before approving repairs", price: "Included" },
        { name: "Prioritized Fix Tiers", desc: "Clear distinction between urgent safety items & routine wear", price: "No Pressure" },
        { name: "Parts & Labor Guarantee", desc: "Backed coverage so you drive away confident", price: "Warranty" },
        { name: "Fleet & SUV Ready", desc: "Equipped for sedans, pickups, SUVs & work vans", price: "All Makes" },
      ],
      stepsTitle: "Smooth Garage Experience",
      steps: [
        { title: "Schedule Drop-Off", desc: "Reserve your bay slot online or call ahead for roadside support." },
        { title: "Approve Clear Estimate", desc: "Review exact parts & labor pricing before any work happens." },
        { title: "Pick Up Road-Ready", desc: "Drive away knowing every critical system was road-tested." },
      ],
      reviews: (p) => [
        { quote: `Finally a shop in ${p.city || "town"} that explains what's actually needed instead of guessing.`, author: "Chris D. · Daily Commuter" },
        { quote: `${p.name} got my truck back on the road before noon. Honest pricing every visit.`, author: "Rohan P. · Fleet Owner" },
        { quote: `Zero dealership markup and super courteous mechanics. My whole family goes here.`, author: "Hannah W. · Local Driver" },
      ],
      faqs: (p) => [
        { q: `Which vehicle brands does ${p.name} service?`, a: "We service domestic, Asian, and European passenger vehicles, SUVs, and light commercial trucks." },
        { q: "Will anyone do extra work without calling me first?", a: "Never. Every additional recommendation is approved by you before a single part is ordered." },
        { q: "Do I need to book ahead?", a: "Booking guarantees a same-day bay slot, and urgent breakdowns are accommodated immediately whenever possible." },
      ],
    },

    medical_clinic: {
      id: "medical_clinic",
      label: "Dental, Chiropractic, Hospital & Diagnostics",
      shortLabel: "Clinic & Health",
      swatchBg: "#0f524a",
      heroArt: ARTWORKS.medical_clinic,
      eyebrow: (p) => `Patient-First ${p.categoryLabel} · ${areaText(p)}`,
      headline: (p) => `Gentle, Modern Care Centered Around Your Comfort`,
      subheadline: (p) =>
        `At ${p.name}, experienced clinicians pair attentive, unhurried care with modern diagnostics to help you and your family heal and thrive in ${areaText(p)}.`,
      ctaPrimary: "Book Appointment",
      ctaSecondary: "View Treatments",
      stats: () => [
        { value: "4.9★", label: "Patient Satisfaction" },
        { value: "Same-Week", label: "New Patient Visits" },
        { value: "Modern", label: "Diagnostic Equipment" },
      ],
      servicesTitle: "Clinical Care & Treatments",
      servicesSubtitle: (p) => `Evidence-based care tailored to your goals—without rushed waiting rooms at ${p.name}.`,
      services: (p) => [
        { title: "Comprehensive Initial Evaluation", tag: "New Patients", desc: "Thorough health consultation, digital evaluation, and clear care roadmap.", price: money(p, "Consult", "₹400 Consult") },
        { title: "Preventive & Routine Care", tag: "Family Care", desc: "Ongoing checkups, screenings, hygiene, and wellness plans for all ages.", price: "Transparent Fees" },
        { title: "Targeted Pain & Specialist Care", tag: "Restorative", desc: "Gentle restorative procedures, targeted alignment, or diagnostic panels.", price: "Custom Plan" },
        { title: "Urgent Same-Day Relief", tag: "Priority", desc: "Dedicated daily slots reserved for sudden pain, fever, or urgent test needs.", price: "Call / Walk-In" },
      ],
      menuTitle: "What Makes Visits Stress-Free",
      menuSubtitle: "Clarity, hygiene, and attentive doctors.",
      specs: () => [
        { name: "Clear Treatment Plans", desc: "Plain-language explanations & upfront fees before any procedure", price: "Always" },
        { name: "Hospital-Grade Sterilization", desc: "Strict hygiene & modern calibrated equipment", price: "100% Standard" },
        { name: "Minimal Wait Scheduling", desc: "Respectful time slots so you aren't waiting an hour", price: "On-Time Care" },
        { name: "Digital Reports & Follow-Ups", desc: "Easy access to records and recovery check-ins", price: "Included" },
      ],
      stepsTitle: "Your First Visit",
      steps: [
        { title: "Request Preferred Slot", desc: "Choose morning or evening availability in seconds." },
        { title: "Consult & Clear Plan", desc: "Meet your doctor, review findings, and get all questions answered." },
        { title: "Comfortable Treatment", desc: "Proceed at your own pace with clear follow-up support." },
      ],
      reviews: (p) => [
        { quote: `${p.name} took the time to actually listen and explain every option without rushing me.`, author: "Meera K. · Patient" },
        { quote: `Cleanest clinic in ${p.city || "the area"}, warm staff, and zero anxiety during my visit.`, author: "Sarah L. · Returning Patient" },
        { quote: `Same-week appointment and clear pricing made all the difference for our family.`, author: "Dr. Arvind G. · Local Referral" },
      ],
      faqs: (p) => [
        { q: `Is ${p.name} accepting new patients right now?`, a: "Yes! New patients and families are welcome, with same-week openings available." },
        { q: "Can urgent cases or walk-ins be seen quickly?", a: "We hold daily buffer slots specifically for urgent symptoms—call or message us directly." },
        { q: "Are costs explained before treatment begins?", a: "Yes, our team shares transparent treatment and testing fees before proceeding." },
      ],
    },

    food_dining: {
      id: "food_dining",
      label: "Restaurant, Cafe, Bakery & Specialty Food",
      shortLabel: "Food & Bistro",
      swatchBg: "#431d12",
      heroArt: ARTWORKS.food_dining,
      eyebrow: (p) => `Fresh Daily Kitchen · ${areaText(p)}`,
      headline: (p) => `Crafted Fresh Every Morning at ${p.name}`,
      subheadline: (p) =>
        `Authentic flavors, carefully sourced ingredients, and warm hospitality in ${areaText(p)}. Stop by for dine-in, quick pickup, or custom catering trays.`,
      ctaPrimary: "Reserve / Order Catering",
      ctaSecondary: "Explore House Favorites",
      stats: () => [
        { value: "Daily", label: "Fresh Preparation" },
        { value: "4.9★", label: "Diner Favorites" },
        { value: "Events", label: "Catering Available" },
      ],
      servicesTitle: "Dine-In, Takeout & Events",
      servicesSubtitle: (p) => `Everything locals love about ${p.name}—now effortless to browse and book online.`,
      services: (p) => [
        { title: "Chef's Signature Plates", tag: "House Special", desc: "Prepared to order from family recipes with peak seasonal ingredients.", price: money(p, "$14–$24", "₹220–₹480") },
        { title: "Artisan Bakery & Gift Boxes", tag: "Fresh Batch", desc: "Custom cakes, pastries, or curated specialty gift packs made to order.", price: money(p, "From $25", "From ₹450") },
        { title: "Quick Call-Ahead Pickup", tag: "Skip the Line", desc: "Order ahead for lunch breaks or family dinners packed hot and fresh.", price: "Zero Wait" },
        { title: "Private & Office Catering", tag: "Events", desc: "Abundant party platters and custom menus for birthdays, offices & celebrations.", price: "Custom Quote" },
      ],
      menuTitle: "Menu Highlights",
      menuSubtitle: "A quick preview of guest favorites.",
      specs: (p) => [
        { name: "Signature House Specialty", desc: "Slow-crafted with house spice blends & fresh sides", price: money(p, "$16", "₹290") },
        { name: "Family Sharing Platter", desc: "Serves 4 generously · Perfect for weekend dinner", price: money(p, "$48", "₹890") },
        { name: "Artisan Gift / Tasting Pack", desc: "Hand-packed fresh batches ideal for gifting", price: money(p, "$28", "₹550") },
        { name: "Office Lunch Box Bundle", desc: "10 individually packed fresh meals + beverages", price: money(p, "$135", "₹2,400") },
      ],
      stepsTitle: "From Kitchen to Table",
      steps: [
        { title: "Browse Menu or Packs", desc: "Pick your favorites or catering box size." },
        { title: "Reserve Table or Pickup", desc: "Send your preferred date, headcount, or pickup time." },
        { title: "Enjoy Fresh & Warm", desc: "Served fresh out of our kitchen with warm local hospitality." },
      ],
      reviews: (p) => [
        { quote: `Everything at ${p.name} tastes noticeably fresher than anywhere else nearby.`, author: "Elena G. · Food Lover" },
        { quote: `Ordered catering for 30 coworkers and everyone asked where the food came from.`, author: "Vikram D. · Event Organizer" },
        { quote: `Our weekend staple in ${p.city || "town"}. Warm team and consistent flavors.`, author: "Jordan P. · Local Regular" },
      ],
      faqs: (p) => [
        { q: `Can I customize a catering or bulk gift order at ${p.name}?`, a: "Yes—send your headcount and date via the form and we'll recommend the best menu mix." },
        { q: "Are vegetarian or dietary options available?", a: "Yes, we happily accommodate vegetarian preferences and allergies when noted ahead." },
        { q: "How far in advance should custom trays or cakes be ordered?", a: "48 hours is ideal for large trays, while daily items are ready same-day." },
      ],
    },

    showroom_realty: {
      id: "showroom_realty",
      label: "Builders, Marble, Interiors, Furniture & Jewellery",
      shortLabel: "Showroom & Realty",
      swatchBg: "#26211c",
      heroArt: ARTWORKS.showroom_realty,
      eyebrow: (p) => `${p.categoryLabel} · ${areaText(p)}`,
      headline: (p) => `Timeless Materials & Craftsmanship by ${p.name}`,
      subheadline: (p) =>
        `Explore thoughtfully curated collections, lasting quality, and personal guidance from ${p.name} in ${areaText(p)}. Visit our showroom or schedule a private consultation.`,
      ctaPrimary: "Book Showroom Visit",
      ctaSecondary: "View Collections",
      stats: (p) => [
        { value: "Curated", label: "Signature Collections" },
        { value: "Direct", label: "Expert Consultation" },
        { value: p.city || "Trusted", label: "Local Showroom" },
      ],
      servicesTitle: "Signature Offerings",
      servicesSubtitle: (p) => `Designed to help homeowners, architects, and families make confident long-term choices with ${p.name}.`,
      services: () => [
        { title: "Flagship Showroom Collection", tag: "In Stock", desc: "Handpicked designs and finishes ready to inspect in person with true color accuracy.", price: "Visit Showroom" },
        { title: "Bespoke Custom Orders", tag: "Tailored", desc: "Custom sizing, finish pairing, and project execution tailored to your space or occasion.", price: "Free Quote" },
        { title: "Architect & Project Supply", tag: "Trade Pricing", desc: "Reliable scheduling and bulk quantity support for new builds and renovations.", price: "Priority Support" },
        { title: "On-Site Measurement & Guidance", tag: "End-to-End", desc: "Site walkthroughs, floorplan suggestions, and clean installation oversight.", price: "By Appointment" },
      ],
      menuTitle: "Client Experience Standards",
      menuSubtitle: "Why discerning families and builders partner with us.",
      specs: () => [
        { name: "Verified Material Quality", desc: "Sourced for durability, clean finishing & lasting value", price: "Certified" },
        { name: "Transparent Cost Breakdown", desc: "Clear item-by-item specifications with zero hidden surprises", price: "Itemized" },
        { name: "Dedicated Walkthroughs", desc: "Personal advisor guiding selection & finish matching", price: "1-on-1" },
        { name: "Timely Delivery & Handover", desc: "Coordinated logistics matched to your project timeline", price: "Tracked" },
      ],
      stepsTitle: "From Inspiration to Handover",
      steps: [
        { title: "Share Your Vision", desc: "Tell us your space dimensions, timeline, or occasion." },
        { title: "Visit & Compare Samples", desc: "Inspect finishes and collections firsthand with our specialists." },
        { title: "Precision Execution", desc: "Confirm itemized pricing and receive smooth delivery or handover." },
      ],
      reviews: (p) => [
        { quote: `The collection quality at ${p.name} stood out immediately compared to everywhere else we visited.`, author: "Snehal & Prasad M. · Homeowners" },
        { quote: `Clear pricing, timely delivery, and zero compromises on finish quality.`, author: "Ar. Kulkarni Studio · Design Partner" },
        { quote: `Our go-to recommendation in ${p.city || "the city"} for anyone building or upgrading a home.`, author: "Rajesh N. · Client" },
      ],
      faqs: (p) => [
        { q: `Can we visit ${p.name} to inspect finishes in person?`, a: "Yes! Book a showroom slot or drop in during business hours for a personalized walkthrough." },
        { q: "Do you support custom dimensions or full home projects?", a: "Yes, we work with both individual families and architects/contractors on custom orders." },
        { q: "Can I get a rough estimate on WhatsApp or phone before visiting?", a: "Absolutely—share your basic requirements via the form and our team will respond promptly." },
      ],
    },

    hospitality_venue: {
      id: "hospitality_venue",
      label: "Hotels, Lodging, Resorts & Banquet Halls",
      shortLabel: "Hotel & Venue",
      swatchBg: "#1b1f36",
      heroArt: ARTWORKS.hospitality_venue,
      eyebrow: (p) => `Warm Hospitality & Events · ${areaText(p)}`,
      headline: (p) => `Comfortable Stays & Memorable Celebrations at ${p.name}`,
      subheadline: (p) =>
        `Thoughtfully maintained rooms, serene ambience, and attentive service in ${areaText(p)}. Book directly for the best room tariffs or reserve your wedding & banquet dates.`,
      ctaPrimary: "Check Availability",
      ctaSecondary: "Rooms & Spaces",
      stats: () => [
        { value: "Best Rate", label: "Direct Booking Guarantee" },
        { value: "AC Suites", label: "& Event Halls" },
        { value: "24/7", label: "Guest Front Desk" },
      ],
      servicesTitle: "Accommodations & Event Spaces",
      servicesSubtitle: (p) => `Everything business travelers, families, and celebration hosts need at ${p.name}.`,
      services: (p) => [
        { title: "Executive & Family Suites", tag: "Rooms", desc: "Spotless AC rooms, plush bedding, high-speed Wi-Fi, and room service.", price: money(p, "From $110/nt", "From ₹2,400/nt") },
        { title: "Wedding & Banquet Hall", tag: "Events", desc: "Spacious pillar-free hall for weddings, receptions, engagements, and conferences.", price: "Custom Package" },
        { title: "Custom Event Dining & Decor", tag: "Full Service", desc: "Curated vegetarian/multi-cuisine menus and stage seating tailored to your guest list.", price: "Per Plate / Hall" },
        { title: "Ample Parking & Concierge", tag: "Convenient", desc: "Easy highway/station access, secure guest parking, and group block bookings.", price: "Included" },
      ],
      menuTitle: "Direct Booking Highlights",
      menuSubtitle: "Skip third-party booking commissions by inquiring direct.",
      specs: () => [
        { name: "Direct Tariff Advantage", desc: "Best room & hall rates guaranteed directly with front desk", price: "Zero OTA Fee" },
        { name: "Flexible Group Blocks", desc: "Reserve 10+ rooms together for wedding & corporate guests", price: "Group Rates" },
        { name: "Hygienic Kitchen & Dining", desc: "Fresh catering & breakfast service for guests", price: "On-Site" },
        { name: "Prime City Connectivity", desc: "Convenient transit access & local sightseeing tips", price: "Central" },
      ],
      stepsTitle: "Simple Direct Reservation",
      steps: [
        { title: "Share Your Dates", desc: "Enter check-in/event dates and approximate guest count." },
        { title: "Get Direct Tariff", desc: "Our desk confirms availability and shares your best package." },
        { title: "Confirm & Arrive", desc: "Enjoy smooth check-in or seamless event hosting." },
      ],
      reviews: (p) => [
        { quote: `Clean rooms, courteous staff, and super smooth event coordination at ${p.name}.`, author: "Deshmukh Family · Wedding Host" },
        { quote: `My preferred stay whenever I travel to ${p.city || "town"} for work. Quiet and reliable.`, author: "Aniruddha P. · Business Traveler" },
        { quote: `Booking directly saved us hassle and gave our guests rooms right next to each other.`, author: "Kavita S. · Guest" },
      ],
      faqs: (p) => [
        { q: "Are special rates available when booking multiple rooms for a wedding or group?", a: "Yes! Direct inquiries receive custom group tariffs and early coordination." },
        { q: "Can we tour the banquet hall or rooms beforehand?", a: "Yes, use the Check Availability button to schedule a quick property tour." },
        { q: "Is guest parking available on-site?", a: "Yes, convenient parking is available for resident guests and event attendees." },
      ],
    },

    outdoor_landscaping: {
      id: "outdoor_landscaping",
      label: "Landscaping, Tree Care, Pools & Outdoor Design",
      shortLabel: "Outdoor & Pool",
      swatchBg: "#122b1d",
      heroArt: ARTWORKS.outdoor_landscaping,
      eyebrow: (p) => `${p.categoryLabel} in ${areaText(p)}`,
      headline: (p) => `Elevate Your Curb Appeal & Outdoor Living With ${p.name}`,
      subheadline: (p) =>
        `Lush lawns, clean stonework, crystal-clear pools, and safe tree care across ${areaText(p)}. Reliable crews who show up on schedule and leave every yard immaculate.`,
      ctaPrimary: "Get Yard / Pool Quote",
      ctaSecondary: "Explore Outdoor Care",
      stats: () => [
        { value: "Scheduled", label: "Weekly & Seasonal Crews" },
        { value: "Insured", label: "Property Protection" },
        { value: "Custom", label: "Design & Maintenance" },
      ],
      servicesTitle: "Outdoor Care & Design",
      servicesSubtitle: (p) => `Keep your property healthy, vibrant, and effortless year-round with ${p.name}.`,
      services: (p) => [
        { title: "Design, Hardscape & Stonework", tag: "Custom Build", desc: "Patios, walkways, retaining walls, mulching beds, and planting architecture.", price: "Site Quote" },
        { title: "Weekly Maintenance & Pool Care", tag: "Recurring", desc: "Reliable mowing, chemical balancing, skimming, edging, and cleanups.", price: money(p, "From $140/mo", "Monthly Plan") },
        { title: "Tree Pruning & Safe Removal", tag: "Certified Crew", desc: "Canopy shaping, storm-damage clearing, and stump grinding with full cleanup.", price: "Free Estimate" },
        { title: "Spring / Fall Property Refresh", tag: "Seasonal", desc: "Deep aeration, sod installation, drainage grading, and bed refreshes.", price: money(p, "From $249", "Seasonal Quote") },
      ],
      menuTitle: "Why Homeowners Stick With Us",
      menuSubtitle: "Consistent crews, clean equipment, healthy yards.",
      specs: () => [
        { name: "Reliable Weekly Route Days", desc: "Same crew arrives on your scheduled day—rain alerts included", price: "On Schedule" },
        { name: "Clean Hardscape Blow-Off", desc: "Driveways, decks & patios blown spotless every visit", price: "Included" },
        { name: "Water & Soil Health Focus", desc: "Balanced turf treatments & precise pool chemistry", price: "Eco-Minded" },
        { name: "Commercial HOA & Estates", desc: "Scaled equipment for multi-property & commercial grounds", price: "Available" },
      ],
      stepsTitle: "Easy Outdoor Planning",
      steps: [
        { title: "Request Property Walkthrough", desc: "Share your address and main yard or pool goals." },
        { title: "Review Custom Proposal", desc: "Receive clear pricing for one-time or recurring care." },
        { title: "Enjoy Your Property", desc: "Relax in a spotless yard every weekend without lifting a finger." },
      ],
      reviews: (p) => [
        { quote: `Our patio and lawn look better than any house on the block thanks to ${p.name}.`, author: "Dan & Rachel B. · Homeowners" },
        { quote: `They never miss a week and always latch the backyard gate for our dog.`, author: "Melissa T. · Pool & Lawn Client" },
        { quote: `Removed two huge dying limbs safely over our roof with zero damage.`, author: "Kevin O. · Property Owner" },
      ],
      faqs: (p) => [
        { q: `Can I set up recurring service with ${p.name}?`, a: "Yes—we offer flexible weekly, bi-weekly, and seasonal maintenance routes." },
        { q: "Are tree removals and hardscape jobs insured?", a: "Yes, we carry full liability coverage for peace of mind on every property." },
        { q: "How soon can you quote a yard project?", a: "Typically within 24–48 hours after your inquiry." },
      ],
    },

    modern_local: {
      id: "modern_local",
      label: "Local Studio, Retail, CPA & Professional Services",
      shortLabel: "Local Business",
      swatchBg: "#1e293b",
      heroArt: ARTWORKS.modern_local,
      eyebrow: (p) => `Dedicated ${p.categoryLabel} · ${areaText(p)}`,
      headline: (p) => `Trusted Expertise & Personal Service at ${p.name}`,
      subheadline: (p) =>
        `Helping local clients and businesses in ${areaText(p)} move faster with clear guidance, reliable turnaround, and dedicated personal attention from ${p.name}.`,
      ctaPrimary: "Schedule Consultation",
      ctaSecondary: "Explore Services",
      stats: () => [
        { value: "Trusted", label: "Local Reputation" },
        { value: "Direct", label: "Personal Advisor" },
        { value: "24h", label: "Fast Response Time" },
      ],
      servicesTitle: "How We Help",
      servicesSubtitle: (p) => `Tailored support and straightforward pricing designed for ${areaText(p)} clients.`,
      services: () => [
        { title: "Core Advisory & Client Service", tag: "Flagship", desc: "Personalized one-on-one work tailored directly to your requirements and timeline.", price: "Transparent Quote" },
        { title: "Custom Packages & Orders", tag: "Tailored", desc: "Flexible scopes designed around individuals, families, or growing businesses.", price: "Free Estimate" },
        { title: "Ongoing Support Plans", tag: "Retainer", desc: "Year-round priority guidance so nothing slips through the cracks.", price: "Monthly / Annual" },
        { title: "Quick Assessment & Audit", tag: "Starter", desc: "Fast initial review with actionable next steps before making a larger commitment.", price: "Book Intro" },
      ],
      menuTitle: "What Clients Value Most",
      menuSubtitle: "Responsive communication and dependable outcomes.",
      specs: () => [
        { name: "Direct Point of Contact", desc: "Work with specialists who actually know your file", price: "Personal" },
        { name: "Clear Milestones & Pricing", desc: "Upfront fees agreed before work begins", price: "No Surprises" },
        { name: "Fast Local Turnaround", desc: "Prompt email, phone, and in-person responsiveness", price: "24h Reply" },
        { name: "High Client Retention", desc: "Built on long-term word-of-mouth referrals", price: "Trusted" },
      ],
      stepsTitle: "Getting Started Is Easy",
      steps: [
        { title: "Send a Quick Note", desc: "Share what you need help with and how to reach you." },
        { title: "15-Minute Discovery", desc: "We review your situation and recommend the clearest path forward." },
        { title: "Smooth Delivery", desc: "Receive dependable work right on schedule." },
      ],
      reviews: (p) => [
        { quote: `Working with ${p.name} removed all the stress—clear, fast, and thorough from day one.`, author: "David H. · Business Owner" },
        { quote: `Always answers questions promptly instead of making you chase updates.`, author: "Neha P. · Longtime Client" },
        { quote: `Best local team in ${p.city || "the area"}. Worth every penny.`, author: "Claire V. · Client" },
      ],
      faqs: (p) => [
        { q: `How do I get started with ${p.name}?`, a: "Use the quick inquiry button to request an intro call or quote—our team replies within one business day." },
        { q: "Do you work with both individuals and businesses?", a: "Yes, we support both personal clients and local organizations." },
        { q: "Are consultations obligation-free?", a: "Yes, initial discussions are relaxed, practical, and zero-pressure." },
      ],
    },
  };

  // Keyword matcher mapping any CRM category or ?c= slug cleanly to one of the 9 bespoke templates
  const KEYWORD_RULES = [
    ["barber_salon", /(barber|hair\s?salon|nail|lash|beauty|spa|tattoo|henna|grooming|parlour|parlor)/i],
    ["auto_service", /(auto|car\b|collision|towing|mechanic|diesel|tyre|tire|detailing|glass|wheel)/i],
    ["medical_clinic", /(dental|dentist|chiro|clinic|hospital|diagnostic|pathology|medical|psychotherap|therapy|maternity|health|doctor|physio)/i],
    ["hospitality_venue", /(hotel|lodging|resort|lodge|banquet|wedding\s?venue|karyalaya|manor|inn\b|motel)/i],
    ["showroom_realty", /(marble|granite|builder|real\s?estate|interior|furniture|jewel|countertop|stone\b|architect|tile|decor|masonry)/i],
    ["food_dining", /(restaurant|taco|cafe|café|bakery|pastry|sushi|deli|catering|food|bbq|chocolate|cashew|orchard|farm|dairy|dim sum|grocery)/i],
    ["outdoor_landscaping", /(landscap|tree\b|pool|lawn|nursery|outdoor|acreage|fenc)/i],
    ["home_trades", /(plumb|roof|hvac|electr|contractor|remodel|renovat|construct|paint|clean|mov|haul|locksmith|excavat|paving|insulat|solar|hardware|carpentr|handyman)/i],
  ];

  function matchTemplateId(explicitId, categoryText, businessName) {
    const cleanExplicit = String(explicitId || "").trim().toLowerCase();
    if (cleanExplicit && TEMPLATES[cleanExplicit]) {
      return cleanExplicit;
    }
    const haystack = `${categoryText || ""} ${businessName || ""}`;
    for (const [tplId, rx] of KEYWORD_RULES) {
      if (rx.test(haystack)) return tplId;
    }
    return "modern_local";
  }

  return {
    TEMPLATES,
    matchTemplateId,
    listTemplates: () => Object.values(TEMPLATES),
    getTemplate: (id) => TEMPLATES[id] || TEMPLATES.modern_local,
  };
})();
