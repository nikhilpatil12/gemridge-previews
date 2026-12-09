/* Industry Template Catalog & Category Matcher
 * Uses official Lucide icon names rendered via GEMRIDGE_ICONS (js/icons.js).
 * Easily adaptable: edit any template below or override fields per lead in data/leads.json.
 */

window.GEMRIDGE_CATALOG = (function () {
  function money(profile, usd, inr) {
    return profile.market === "ratnagiri" ? inr : usd;
  }

  function areaText(profile) {
    if (profile.city && profile.state) return `${profile.city}, ${profile.state}`;
    return profile.city || (profile.market === "ratnagiri" ? "Ratnagiri" : "Your Area");
  }

  const TEMPLATES = {
    barber_salon: {
      id: "barber_salon",
      label: "Barbershop, Hair Salon & Grooming",
      shortLabel: "Barber & Salon",
      swatchBg: "#1c1611",
      heroIcon: "scissors",
      heroBadge: "Walk-Ins & Bookings",
      heroTagline: "Precision Cuts · Hot Towel Shaves",
      heroHighlights: (p) => [
        { icon: "clock", label: "Hours Today", value: p.hours || "9 AM – 8 PM" },
        { icon: "award", label: "Client Rating", value: "4.9 / 5.0" },
        { icon: "map-pin", label: "Neighborhood", value: p.city || "Local Studio" },
      ],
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
        { icon: "scissors", title: "Signature Cut & Finish", tag: "Popular", desc: "Consultation, precision scissor & clipper work, hot neck shave, and styling.", price: money(p, "$35", "₹350") },
        { icon: "sparkles", title: "Skin Fade & Line-Up", tag: "Precision", desc: "Seamless zero-gap or tapered fade blended cleanly with crisp razor detailing.", price: money(p, "$40", "₹450") },
        { icon: "flame", title: "Beard Sculpt & Hot Towel", tag: "Classic", desc: "Aromatic steam towel, straight-razor cheek lines, conditioning oil, and shape.", price: money(p, "$30", "₹300") },
        { icon: "award", title: "Full Grooming Ritual", tag: "Combo", desc: "Signature haircut paired with beard sculpt, exfoliating wash, and scalp massage.", price: money(p, "$60", "₹699") },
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
      heroIcon: "wrench",
      heroBadge: "Licensed & Insured",
      heroTagline: "Upfront Quotes · Clean Jobsite Care",
      heroHighlights: (p) => [
        { icon: "zap", label: "Dispatch Speed", value: "Same-Day Slots" },
        { icon: "shield-check", label: "Protection", value: "Warranty Backed" },
        { icon: "clipboard-check", label: "Estimates", value: "100% Written Upfront" },
      ],
      eyebrow: (p) => `${p.categoryLabel} Serving ${areaText(p)}`,
      headline: (p) => `Dependable ${p.categoryLabel} Done Right the First Time`,
      subheadline: (p) =>
        `${p.name} delivers prompt, licensed workmanship, upfront written estimates, and clean job sites for homeowners and commercial properties across ${areaText(p)}.`,
      ctaPrimary: "Request Free Estimate",
      ctaSecondary: "Explore Services",
      stats: () => [
        { value: "Licensed", label: "& Fully Insured" },
        { value: "Same-Day", label: "Dispatch Available" },
        { value: "100%", label: "Written Quotes" },
      ],
      servicesTitle: "Core Capabilities",
      servicesSubtitle: (p) => `Honest diagnostics and durable repairs by ${p.name} without surprise invoice add-ons.`,
      services: (p) => [
        { icon: "zap", title: "Rapid Diagnostics & Repairs", tag: "Fast Dispatch", desc: "Pinpoint the root cause quickly and fix worn components to code.", price: money(p, "From $95", "Visit ₹499") },
        { icon: "hammer", title: "Full Installations & Upgrades", tag: "Warranty", desc: "High-efficiency replacements, new lines, panels, or structural upgrades.", price: "Free Quote" },
        { icon: "clipboard-check", title: "Preventive Maintenance Check", tag: "Annual Plan", desc: "Multi-point safety inspection that prevents costly emergency failures.", price: money(p, "From $129", "From ₹999") },
        { icon: "building-2", title: "Commercial & Priority Support", tag: "B2B Ready", desc: "Scheduled servicing and priority response for local businesses and landlords.", price: "Custom Plan" },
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
      heroIcon: "car",
      heroBadge: "Certified Service Bay",
      heroTagline: "Diagnostics · Repair · Alignment",
      heroHighlights: () => [
        { icon: "gauge", label: "Inspection", value: "Digital Multi-Point" },
        { icon: "cog", label: "Parts Quality", value: "OEM Grade" },
        { icon: "shield-check", label: "Coverage", value: "Parts & Labor Warranty" },
      ],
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
        { icon: "gauge", title: "Computer Diagnostics & Check Engine", tag: "Priority", desc: "Factory-level fault code scanning plus live electrical & mechanical testing.", price: money(p, "From $65", "From ₹500") },
        { icon: "disc", title: "Brakes, Tyres & Alignment", tag: "Safety", desc: "Precision balancing, alignment, brake pads, rotors, and tyre fitment.", price: money(p, "From $89", "From ₹799") },
        { icon: "wrench", title: "Scheduled Maintenance & Oil", tag: "Routine", desc: "Synthetic oil service, filters, fluids, battery, and cooling checks.", price: money(p, "From $59", "From ₹1,499") },
        { icon: "car", title: "Detailing, Body & Emergency Help", tag: "Restoration", desc: "Interior/exterior restoration, towing support, or collision repair.", price: "Free Quote" },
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
      heroIcon: "stethoscope",
      heroBadge: "Accepting New Patients",
      heroTagline: "Compassionate, Evidence-Based Care",
      heroHighlights: () => [
        { icon: "calendar-check", label: "Scheduling", value: "Same-Week Visits" },
        { icon: "heart-pulse", label: "Standard", value: "Minimal Wait Times" },
        { icon: "shield-check", label: "Hygiene", value: "Clinical Sterilization" },
      ],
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
        { icon: "stethoscope", title: "Comprehensive Initial Evaluation", tag: "New Patients", desc: "Thorough health consultation, digital evaluation, and clear care roadmap.", price: money(p, "Consult", "₹400 Consult") },
        { icon: "smile", title: "Preventive & Routine Care", tag: "Family Care", desc: "Ongoing checkups, screenings, hygiene, and wellness plans for all ages.", price: "Transparent Fees" },
        { icon: "microscope", title: "Targeted Pain & Specialist Care", tag: "Restorative", desc: "Gentle restorative procedures, targeted alignment, or diagnostic panels.", price: "Custom Plan" },
        { icon: "activity", title: "Urgent Same-Day Relief", tag: "Priority", desc: "Dedicated daily slots reserved for sudden pain, fever, or urgent test needs.", price: "Call / Walk-In" },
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
      heroIcon: "utensils-crossed",
      heroBadge: "Fresh Daily Kitchen",
      heroTagline: "Dine-In · Pickup · Custom Catering",
      heroHighlights: () => [
        { icon: "chef-hat", label: "Preparation", value: "Cooked Fresh Daily" },
        { icon: "shopping-bag", label: "Takeout", value: "Hot & Ready Pickup" },
        { icon: "cake", label: "Events", value: "Custom Party Trays" },
      ],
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
        { icon: "utensils", title: "Chef's Signature Plates", tag: "House Special", desc: "Prepared to order from family recipes with peak seasonal ingredients.", price: money(p, "$14–$24", "₹220–₹480") },
        { icon: "coffee", title: "Artisan Bakery & Gift Boxes", tag: "Fresh Batch", desc: "Custom cakes, pastries, or curated specialty gift packs made to order.", price: money(p, "From $25", "From ₹450") },
        { icon: "shopping-bag", title: "Quick Call-Ahead Pickup", tag: "Skip the Line", desc: "Order ahead for lunch breaks or family dinners packed hot and fresh.", price: "Zero Wait" },
        { icon: "chef-hat", title: "Private & Office Catering", tag: "Events", desc: "Abundant party platters and custom menus for birthdays, offices & celebrations.", price: "Custom Quote" },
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
      heroIcon: "building-2",
      heroBadge: "Signature Collection",
      heroTagline: "Showroom Visits · Custom Project Quotes",
      heroHighlights: () => [
        { icon: "gem", label: "Craftsmanship", value: "Curated Finishes" },
        { icon: "ruler", label: "Site Visits", value: "Exact Measurements" },
        { icon: "layers", label: "Project Supply", value: "Trade & Family Ready" },
      ],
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
        { icon: "armchair", title: "Flagship Showroom Collection", tag: "In Stock", desc: "Handpicked designs and finishes ready to inspect in person with true color accuracy.", price: "Visit Showroom" },
        { icon: "gem", title: "Bespoke Custom Orders", tag: "Tailored", desc: "Custom sizing, finish pairing, and project execution tailored to your space or occasion.", price: "Free Quote" },
        { icon: "compass", title: "Architect & Project Supply", tag: "Trade Pricing", desc: "Reliable scheduling and bulk quantity support for new builds and renovations.", price: "Priority Support" },
        { icon: "ruler", title: "On-Site Measurement & Guidance", tag: "End-to-End", desc: "Site walkthroughs, floorplan suggestions, and clean installation oversight.", price: "By Appointment" },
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
      heroIcon: "hotel",
      heroBadge: "Stays & Celebrations",
      heroTagline: "Direct Booking Tariffs · Zero OTA Fees",
      heroHighlights: () => [
        { icon: "bed-double", label: "Accommodations", value: "AC Suites & Rooms" },
        { icon: "sparkles", label: "Events", value: "Banquet & Weddings" },
        { icon: "clock", label: "Front Desk", value: "24/7 Guest Support" },
      ],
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
        { icon: "bed-double", title: "Executive & Family Suites", tag: "Rooms", desc: "Spotless AC rooms, plush bedding, high-speed Wi-Fi, and room service.", price: money(p, "From $110/nt", "From ₹2,400/nt") },
        { icon: "sparkles", title: "Wedding & Banquet Hall", tag: "Events", desc: "Spacious pillar-free hall for weddings, receptions, engagements, and conferences.", price: "Custom Package" },
        { icon: "utensils", title: "Custom Event Dining & Decor", tag: "Full Service", desc: "Curated vegetarian/multi-cuisine menus and stage seating tailored to your guest list.", price: "Per Plate / Hall" },
        { icon: "car", title: "Ample Parking & Concierge", tag: "Convenient", desc: "Easy highway/station access, secure guest parking, and group block bookings.", price: "Included" },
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
      heroIcon: "trees",
      heroBadge: "Residential & Estates",
      heroTagline: "On-Site Walkthroughs & Scheduled Crews",
      heroHighlights: () => [
        { icon: "calendar-check", label: "Reliability", value: "Fixed Weekly Routes" },
        { icon: "droplets", label: "Irrigation & Pools", value: "Balanced Chemistry" },
        { icon: "shield-check", label: "Property Care", value: "Insured Local Crews" },
      ],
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
        { icon: "compass", title: "Design, Hardscape & Stonework", tag: "Custom Build", desc: "Patios, walkways, retaining walls, mulching beds, and planting architecture.", price: "Site Quote" },
        { icon: "droplets", title: "Weekly Maintenance & Pool Care", tag: "Recurring", desc: "Reliable mowing, chemical balancing, skimming, edging, and cleanups.", price: money(p, "From $140/mo", "Monthly Plan") },
        { icon: "trees", title: "Tree Pruning & Safe Removal", tag: "Certified Crew", desc: "Canopy shaping, storm-damage clearing, and stump grinding with full cleanup.", price: "Free Estimate" },
        { icon: "sprout", title: "Spring / Fall Property Refresh", tag: "Seasonal", desc: "Deep aeration, sod installation, drainage grading, and bed refreshes.", price: money(p, "From $249", "Seasonal Quote") },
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

    nonprofit_org: {
      id: "nonprofit_org",
      label: "Nonprofit, Foundation & Community Organization",
      shortLabel: "Nonprofit & Org",
      swatchBg: "#0d2f2b",
      heroIcon: "users",
      heroBadge: "WCAG AA Accessible",
      heroTagline: "Clear Programs · Accessible Resources",
      heroHighlights: (p) => [
        { icon: "compass", label: "Service Region", value: areaText(p) },
        { icon: "shield-check", label: "Compliance", value: "WCAG 2.1 AA Ready" },
        { icon: "layers", label: "Publishing", value: "Staff-Friendly CMS" },
      ],
      eyebrow: (p) => `Community Programs & Impact · ${areaText(p)}`,
      headline: (p) => `Accessible Programs, Resources & Support at ${p.name}`,
      subheadline: (p) =>
        `Connecting families, partners, and donors across ${areaText(p)} with clear navigation, fast mobile access, and easy online intake from ${p.name}.`,
      ctaPrimary: "Connect With Our Team",
      ctaSecondary: "Explore Programs",
      stats: () => [
        { value: "WCAG AA", label: "Accessible Design" },
        { value: "Mobile", label: "Built for Every Device" },
        { value: "Simple CMS", label: "Easy Staff Updates" },
      ],
      servicesTitle: "Core Programs & Resource Pillars",
      servicesSubtitle: (p) => `Structured so visitors at ${p.name} find answers, apply, or get support in two clicks.`,
      services: () => [
        { icon: "users", title: "Community Programs & Intake", tag: "Core Mission", desc: "Plain-language program eligibility, hours, locations, and accessible online forms.", price: "Get Support" },
        { icon: "layers", title: "Resource Library & Guides", tag: "Searchable", desc: "Fast topic filters for toolkits, publications, research briefs, and bilingual materials.", price: "Open Access" },
        { icon: "calendar-check", title: "Events, Workshops & Training", tag: "Calendar", desc: "Clean event listings with registration links, reminders, and virtual/local details.", price: "RSVP Online" },
        { icon: "shield-check", title: "Partner, Donor & Board Portal", tag: "Transparency", desc: "Annual reports, RFP notices, impact metrics, and simple supporter pathways.", price: "Learn More" },
      ],
      menuTitle: "Digital Experience Standards",
      menuSubtitle: "Built for real communities, low-bandwidth mobile users, and lean communications teams.",
      specs: () => [
        { name: "WCAG 2.1 Level AA Accessibility", desc: "Keyboard navigation, contrast, captions & screen-reader structure", price: "Standard" },
        { name: "Clean Content Migration", desc: "Organized redirects & structured taxonomy from legacy pages", price: "Zero Broken Links" },
        { name: "Fast Editorial Publishing", desc: "Update news, alerts & PDFs without developer bottlenecks", price: "Staff CMS" },
        { name: "Multilingual & Mobile First", desc: "Readable typography & lightweight assets on any phone", price: "Sub-2s Load" },
      ],
      stepsTitle: "How Community Visitors Use This Site",
      steps: [
        { title: "Find the Right Program Fast", desc: "Clear audience pathways guide residents, partners, and donors immediately." },
        { title: "Access Guides or Register", desc: "Filterable resources, forms, and event sign-ups work smoothly on mobile." },
        { title: "Reach Real Staff Without Friction", desc: "Direct office routing and clean inquiry forms replace buried PDFs." },
      ],
      reviews: (p) => [
        { quote: `Finding program dates and downloading forms on ${p.name}'s site takes seconds on my phone now.`, author: "Elena R. · Community Partner" },
        { quote: `Clean organization made it effortless to share ${p.name}'s resources with families we serve.`, author: "Marcus D. · Program Coordinator" },
        { quote: `Staff can post updates in minutes instead of waiting weeks for outside help.`, author: "Priya N. · Operations Lead" },
      ],
      faqs: (p) => [
        { q: `How can organizations or residents partner with ${p.name}?`, a: "Use the direct inquiry button to reach our program team—requests are routed straight to the right coordinator." },
        { q: "Are guides and application forms mobile-accessible?", a: "Yes, pages and intake flows follow WCAG AA readability and keyboard navigation standards." },
        { q: "Where can I view upcoming events, RFPs, or annual updates?", a: "Dedicated notice and event hubs keep dates, PDFs, and registration links front and center." },
      ],
    },

    library_cultural: {
      id: "library_cultural",
      label: "Public Library, Literacy, Museum & Heritage",
      shortLabel: "Library & Cultural",
      swatchBg: "#171f36",
      heroIcon: "award",
      heroBadge: "Public Access · WCAG AA",
      heroTagline: "Catalog Discovery · Events & Collections",
      heroHighlights: (p) => [
        { icon: "calendar-check", label: "Programs", value: "Events & Classes" },
        { icon: "map-pin", label: "Serving", value: areaText(p) },
        { icon: "shield-check", label: "Standard", value: "ADA / WCAG AA" },
      ],
      eyebrow: (p) => `Catalog, Collections & Community Programs · ${areaText(p)}`,
      headline: (p) => `Welcoming Discovery & Public Programs at ${p.name}`,
      subheadline: (p) =>
        `Making branches, digital collections, local history archives, and community events effortless to explore on any screen across ${areaText(p)}.`,
      ctaPrimary: "Contact & Inquire",
      ctaSecondary: "Explore Offerings",
      stats: () => [
        { value: "WCAG AA", label: "Accessible Search" },
        { value: "Events", label: "Live Branch Calendar" },
        { value: "Unified", label: "Catalog & Programs" },
      ],
      servicesTitle: "Reader, Visitor & Donor Pathways",
      servicesSubtitle: (p) => `A warm, readable digital front door tailored to patrons, researchers, and supporters of ${p.name}.`,
      services: () => [
        { icon: "compass", title: "Catalog & Digital Collections", tag: "Discovery", desc: "Fast entry points to books, archives, databases, and regional collections.", price: "Browse Now" },
        { icon: "calendar", title: "Calendar, Classes & Reading Series", tag: "All Ages", desc: "Filter events by branch, age group, or topic with one-click registration.", price: "View Schedule" },
        { icon: "map-pin", title: "Locations, Hours & Room Access", tag: "Branches", desc: "Today's open hours, transit notes, accessibility features, and study rooms.", price: "Plan Visit" },
        { icon: "award", title: "Friends, Giving & Advocacy Hub", tag: "Support", desc: "Simple donor storytelling, book sale news, and volunteer sign-ups.", price: "Get Involved" },
      ],
      menuTitle: "Built for Public Institutions",
      menuSubtitle: "Inclusive design that serves seniors, families, students, and researchers alike.",
      specs: () => [
        { name: "Reader-Friendly Typography", desc: "High-contrast palettes & clear hierarchy on mobile & desktop", price: "WCAG AA" },
        { name: "Archive & Event Search", desc: "Structured metadata so exhibitions & events surface fast", price: "Intuitive UX" },
        { name: "Editorial Independence", desc: "Staff & librarians publish highlights without code", price: "Managed CMS" },
        { name: "Reliable Hosting & Backups", desc: "Fast caching, automated backups & security monitoring", price: "99.9% Uptime" },
      ],
      stepsTitle: "From Visitor Search to Community Engagement",
      steps: [
        { title: "Immediate Hours & Catalog Access", desc: "Key tasks sit right above the fold without digging through menus." },
        { title: "Discover Local Events & Collections", desc: "Clean cards surface exhibitions, author talks, and family programs." },
        { title: "Connect, Donate or Reserve", desc: "Accessible forms work smoothly across phones, tablets, and screen readers." },
      ],
      reviews: (p) => [
        { quote: `Parents can finally check storytime schedules and branch hours at ${p.name} in seconds.`, author: "Hannah W. · Local Patron" },
        { quote: `Our archival collections are much easier to browse and cite on mobile now.`, author: "Dr. Alan K. · Researcher" },
        { quote: `Donor campaigns and event registrations both picked up right after simplifying navigation.`, author: "Miriam S. · Program Director" },
      ],
      faqs: (p) => [
        { q: `How do visitors check branch hours or upcoming programs at ${p.name}?`, a: "Hours, notices, and filtered event schedules appear right from the top navigation." },
        { q: "Does the layout support screen readers and keyboard navigation?", a: "Yes—semantic headings, focus states, and accessible contrast are built in." },
        { q: "Can staff update alerts, closures, and collections easily?", a: "Yes, non-technical team members can update banners, events, and pages in minutes." },
      ],
    },

    civic_municipal: {
      id: "civic_municipal",
      label: "City, Town, Utility & Public Sector Portal",
      shortLabel: "Civic & Municipal",
      swatchBg: "#0d213b",
      heroIcon: "building-2",
      heroBadge: "ADA / WCAG 2.1 AA",
      heroTagline: "Resident Services · Public Notices & Transparency",
      heroHighlights: (p) => [
        { icon: "file-check", label: "Public Services", value: "Forms & Permits" },
        { icon: "clock", label: "Performance", value: "Fast Mobile Access" },
        { icon: "shield-check", label: "Accessibility", value: "WCAG 2.1 AA" },
      ],
      eyebrow: (p) => `Official Digital Front Door · ${areaText(p)}`,
      headline: (p) => `Clear Resident Services & Public Information for ${p.name}`,
      subheadline: (p) =>
        `Built so residents, local businesses, and visitors in ${areaText(p)} can pay bills, find agendas, submit requests, and read official updates without friction.`,
      ctaPrimary: "Submit Public Inquiry",
      ctaSecondary: "Resident Services",
      stats: () => [
        { value: "WCAG AA", label: "ADA Compliant" },
        { value: "Task-First", label: "Resident UX" },
        { value: "Secure", label: "SSL & Managed Hosting" },
      ],
      servicesTitle: "Resident & Business Quick Links",
      servicesSubtitle: (p) => `Most-requested public actions organized around citizen tasks rather than org charts at ${p.name}.`,
      services: () => [
        { icon: "file-check", title: "Permits, Applications & Online Forms", tag: "Self-Service", desc: "Step-by-step permit guides, downloadable forms, and online request routing.", price: "Start Request" },
        { icon: "calendar-check", title: "Agendas, Minutes & Public Hearings", tag: "Transparency", desc: "Chronological meeting packets, council calendars, and public notice archives.", price: "View Packets" },
        { icon: "building-2", title: "Department & Utilities Directory", tag: "Directory", desc: "Direct phone, hours, and service boundaries for public works, clerk & finance.", price: "Find Office" },
        { icon: "compass", title: "Community Alerts, Bids & Visitor Guide", tag: "Updates", desc: "Top-bar emergency alerts, procurement notices, and local parks/tourism info.", price: "Read Notices" },
      ],
      menuTitle: "Modern Municipal Website Architecture",
      menuSubtitle: "Engineered for accessibility audits, multi-department publishing, and public reliability.",
      specs: () => [
        { name: "WCAG 2.1 AA Accessibility Readiness", desc: "Compliant contrast, alt structure, accessible PDFs & forms", price: "ADA Ready" },
        { name: "Emergency & Road-Closure Alert Bar", desc: "1-click site-wide notice banner managed by clerks or staff", price: "Included" },
        { name: "Department Role Permissions", desc: "Individual departments update their own notices & agendas safely", price: "Multi-Editor" },
        { name: "Hardened Hosting & Daily Backups", desc: "HTTPS/SSL, CDN caching, uptime monitoring & rapid recovery", price: "Managed" },
      ],
      stepsTitle: "Simpler Digital Service Delivery",
      steps: [
        { title: "Top-Task Resident Navigation", desc: "Residents find utilities, permits, and agendas in under 10 seconds." },
        { title: "Mobile-First Notices & Alerts", desc: "Service updates and meeting schedules read cleanly on every phone." },
        { title: "Fewer Routine Phone Calls", desc: "Clear online answers free up clerk and administrative staff time." },
      ],
      reviews: (p) => [
        { quote: `Finding council agendas and utility payment links for ${p.name} is ten times clearer now.`, author: "Carol M. · Local Resident" },
        { quote: `Permit requirements are laid out clearly before contractors even call City Hall.`, author: "Greg L. · Local Builder" },
        { quote: `Department clerks can post holiday notices and bids without submitting IT tickets.`, author: "Sandra P. · Municipal Staff" },
      ],
      faqs: (p) => [
        { q: `How do residents contact departments or report an issue in ${areaText(p)}?`, a: "Use the quick inquiry button or department directory to reach the right office directly." },
        { q: "Are agendas, minutes, and public bids accessible on mobile?", a: "Yes—documents, calendars, and procurement notices are structured for fast mobile lookup." },
        { q: "Can staff publish urgent community alerts immediately?", a: "Yes, authorized staff can toggle alert banners and updates in seconds." },
      ],
    },

    modern_local: {
      id: "modern_local",
      label: "Local Studio, Retail, CPA & Professional Services",
      shortLabel: "Local Business",
      swatchBg: "#1e293b",
      heroIcon: "briefcase",
      heroBadge: "Trusted Local Pros",
      heroTagline: "Direct Advisory · Transparent Quotes",
      heroHighlights: () => [
        { icon: "user-check", label: "Point of Contact", value: "Direct Specialist" },
        { icon: "clock", label: "Response Time", value: "Within 24 Hours" },
        { icon: "file-check", label: "Pricing", value: "Upfront Scope" },
      ],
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
        { icon: "briefcase", title: "Core Advisory & Client Service", tag: "Flagship", desc: "Personalized one-on-one work tailored directly to your requirements and timeline.", price: "Transparent Quote" },
        { icon: "target", title: "Custom Packages & Orders", tag: "Tailored", desc: "Flexible scopes designed around individuals, families, or growing businesses.", price: "Free Estimate" },
        { icon: "trending-up", title: "Ongoing Support Plans", tag: "Retainer", desc: "Year-round priority guidance so nothing slips through the cracks.", price: "Monthly / Annual" },
        { icon: "file-check", title: "Quick Assessment & Audit", tag: "Starter", desc: "Fast initial review with actionable next steps before making a larger commitment.", price: "Book Intro" },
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

  const KEYWORD_RULES = [
    ["library_cultural", /(librar|museum|history|literacy|archive|cultural|gallery|friends of.*library)/i],
    ["civic_municipal", /(municipal|city of|town of|government|civic|county|borough|village of|utility board|tourism)/i],
    ["nonprofit_org", /(nonprofit|foundation|association|charity|community|housing|conservation|alliance|heritage|preservation|authority|education|serc\b|iacet|maof|cdcpda|ruralhome)/i],
    ["barber_salon", /(barber|hair\s?salon|nail|lash|beauty|spa|tattoo|henna|grooming|parlour|parlor)/i],
    ["auto_service", /(auto|car\b|collision|towing|mechanic|diesel|tyre|tire|detailing|glass|wheel)/i],
    ["hospitality_venue", /(hospitality|hotel|lodging|resort|lodge|banquet|wedding\s?venue|karyalaya|manor|inn\b|motel|villa|homestay|agro\s?tourism)/i],
    ["medical_clinic", /(dental|dentist|chiro|clinic|\bhospital\b|diagnostic|pathology|medical|psychotherap|therapy|maternity|health|doctor|physio)/i],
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
