// Multi-brand configuration (default: Kromos Neon S.r.l. — Roma dal 1960)
const BRANDS = {
  kromos: {
    mark: "KN",
    name: "KROMOS NEON",
    legal: "KROMOS NEON S.R.L.",
    since: "DAL 1960",
    city: "Roma",
    sub: "Roma · Insegne Luminose Artigianali · ★ 5.0 Google (73 recensioni)",
    eyebrow: "PROTOTIPO PREVENTIVATORE 24/7 · ROMA & LAZIO",
    address: "Viale Charles Lenormant 212, 00119 Ostia Antica (Roma)",
    piva: "04946691005",
    phone: "+39 06 521 4300",
    waNumber: "393408990752",
    waDisplay: "+39 340 899 0752",
    owners: "Saverio & Enrico Tintinago",
    accent: "#39ff14",
    trustYears: "65+ Anni",
    defaultZone: "Roma — EUR / Ostia",
    quotePrefix: "KN"
  },
  prisma: {
    mark: "PR",
    name: "PRISMA S.R.L.",
    legal: "PRISMA S.R.L.",
    since: "DAL 1999",
    city: "Bologna",
    sub: "Anzola dell'Emilia (BO) · Insegne LED & Carpenteria Alucobond",
    eyebrow: "PROTOTIPO PORTALE RFQ B2B · BOLOGNA & EMILIA-ROMAGNA",
    address: "Via delle Querce 4/A, 40011 Anzola dell'Emilia (BO)",
    piva: "01994451209",
    phone: "+39 051 739828",
    waNumber: "393484107817",
    waDisplay: "+39 348 410 7817",
    owners: "Grazia Tesini",
    accent: "#38bdf8",
    trustYears: "25+ Anni",
    defaultZone: "Bologna & Provincia",
    quotePrefix: "PR"
  },
  insignart: {
    mark: "IA",
    name: "INSIGNART MILANO",
    legal: "INSIGNART MILANO",
    since: "MILANO",
    city: "Milano",
    sub: "Milano · Insegne Luminose, Neon Flex & Pratiche Comunali",
    eyebrow: "PROTOTIPO PREVENTIVATORE & APPUNTAMENTI · MILANO",
    address: "Via dell'Assunta 5, 20100 Milano (MI)",
    piva: "05565620969",
    phone: "+39 02 90849614",
    waNumber: "393203848148",
    waDisplay: "+39 320 384 8148",
    owners: "Team InSignArt",
    accent: "#f59e0b",
    trustYears: "Milano HQ",
    defaultZone: "Milano Centro / Navigli",
    quotePrefix: "IA"
  },
  lagrafica: {
    mark: "GV",
    name: "LA GRAFICA & VILLA",
    legal: "LA GRAFICA & VILLA S.N.C.",
    since: "DAL 1991",
    city: "Trieste",
    sub: "Trieste · Insegne, Targhe Incise, Timbri & Stampa B2B",
    eyebrow: "PROTOTIPO PREVENTIVATORE STAMPA & INSEGNE · TRIESTE",
    address: "Trieste (TS)",
    piva: "00811100320",
    phone: "+39 040 370071",
    waNumber: "393756973925",
    waDisplay: "+39 375 697 3925",
    owners: "Giuliana Cisilin",
    accent: "#34d399",
    trustYears: "35+ Anni",
    defaultZone: "Trieste & FVG",
    quotePrefix: "GV"
  }
};

const SIGN_TYPES = [
  {
    id: "box3d",
    icon: "✨",
    name_it: "Lettere Scatolate 3D",
    name_en: "3D Channel Letters",
    desc_it: "Luce diretta, riflessa o su barra (stile Autostrade / FebalCasa)",
    desc_en: "Front-lit, backlit halo or bar-mounted 3D letters",
    basePerSqm: 980,
    minPrice: 1150,
    leadDays: "10–14",
    styleClass: "style-box3d"
  },
  {
    id: "neon",
    icon: "⚡",
    name_it: "Neon Artigianale / LED Flex",
    name_en: "Artisan Neon / LED Flex",
    desc_it: "Vetro soffiato o LED Flex su fondale sagomato (stile Gallicus / Maybu)",
    desc_en: "Hand-blown glass neon or LED Flex on custom backing",
    basePerSqm: 840,
    minPrice: 890,
    leadDays: "7–10",
    styleClass: "style-neon"
  },
  {
    id: "lightbox",
    icon: "💡",
    name_it: "Cassonetto Traforato / Lightbox",
    name_en: "Fret-Cut Lightbox",
    desc_it: "Alluminio o Dibond traforato con plexiglass opale luminoso",
    desc_en: "Fret-cut aluminum or Dibond box with opal acrylic glow",
    basePerSqm: 690,
    minPrice: 780,
    leadDays: "7–10",
    styleClass: "style-lightbox"
  },
  {
    id: "totem",
    icon: "🏢",
    name_it: "Totem Luminoso Bifacciale",
    name_en: "Illuminated Monolith Totem",
    desc_it: "Struttura autoportante da esterno ad alta visibilità (stile CG Motors)",
    desc_en: "Freestanding outdoor double-sided LED totem",
    basePerSqm: 1120,
    minPrice: 1850,
    leadDays: "14–18",
    styleClass: "style-totem"
  },
  {
    id: "cabochon",
    icon: "🎭",
    name_it: "Bordate Cabochon Vintage",
    name_en: "Vintage Cabochon Bulb Sign",
    desc_it: "Insegne retrò con lampadine Cabochon per club, hotel e locali",
    desc_en: "Retro marquee letters with warm Cabochon LED bulbs",
    basePerSqm: 1050,
    minPrice: 1350,
    leadDays: "12–16",
    styleClass: "style-cabochon"
  },
  {
    id: "vinyl",
    icon: "🪟",
    name_it: "Vetrofanie & Stampa Digitale",
    name_en: "Window Graphics & Digital Print",
    desc_it: "Vinile sabbiato privacy, pellicole vetrine e pannelli coordinati",
    desc_en: "Frosted privacy vinyl, storefront films & rigid panels",
    basePerSqm: 260,
    minPrice: 380,
    leadDays: "3–5",
    styleClass: "style-vinyl"
  }
];

const I18N = {
  it: {
    tab_config: "Configuratore & Preventivo",
    tab_desk: "Laboratorio Sales Desk",
    tab_auto: "Automazione n8n",
    hero_title: "Progetta la tua insegna luminosa e ottieni una stima immediata",
    hero_desc: "Scegli tipologia, dimensioni reali, illuminazione LED/Neon, carica il tuo logo vettoriale o la foto della facciata e scarica il preventivo PDF ufficiale in 60 secondi.",
    trust_craft: "Laboratorio a Roma",
    trust_cert: "Installazione Certificata",
    trust_permits: "Autorizzazioni Incluse",
    preview_title: "Anteprima Luminosa in Tempo Reale",
    mode_night: "Notte",
    mode_day: "Giorno",
    lbl_sign_text: "Testo / Nome Attività sull'Insegna",
    lbl_sign_sub: "Sottotitolo opzionale",
    lbl_font: "Stile Carattere",
    lbl_led_color: "Colore Luce LED / Neon:",
    step1_title: "Tipologia di Insegna",
    step1_sub: "Linee produttive reali realizzate nel laboratorio artigianale di Roma",
    step2_title: "Dimensioni, Illuminazione & Materiali",
    step2_sub: "Imposta ingombro indicativo in centimetri e finiture strutturali",
    lbl_width: "Larghezza (cm)",
    lbl_height: "Altezza (cm)",
    lbl_illum: "Tipo di Illuminazione",
    lbl_material: "Materiale Struttura",
    lbl_env: "Ambiente",
    step3_title: "Installazione & Pratiche Comunali (Roma Capitale)",
    step3_sub: "Eliminiamo ogni imprevisto tecnico prima ancora del sopralluogo",
    lbl_install: "Modalità di Posa / Altezza",
    lbl_zone: "Zona / Quartiere di Installazione",
    tog_permit: "Pratica Comunale & Autorizzazione",
    tog_permit_desc: "Gestione iter Roma Capitale, relazioni tecniche e fotoinserimento (+€380)",
    tog_ztl: "Centro Storico / Vincolo Belle Arti (ZTL)",
    tog_ztl_desc: "Sovrintendenza & permessi accesso ZTL (+€240)",
    tog_survey: "Sopralluogo Tecnico Gratuito",
    tog_survey_desc: "Rilievo misure esatte in sede a Roma & provincia (Incluso €0)",
    tog_twilight: "Sensore Crepuscolare / Timer Smart",
    tog_twilight_desc: "Accensione automatica al tramonto per risparmio energetico (+€140)",
    step4_title: "Carica Logo Vettoriale & Foto Facciata",
    step4_sub: "Risolve il limite del modulo testuale: il laboratorio riceve subito file grafici pronti per la produzione",
    btn_sample_files: "⚡ Carica File Demo",
    drop_art_title: "Logo / File Grafico Vettoriale",
    drop_art_sub: "Trascina qui o clicca · PDF, AI, EPS, SVG, DXF, PNG (max 50MB)",
    drop_fac_title: "Foto Facciata / Punto Installazione",
    drop_fac_sub: "Carica una foto da smartphone per fotoinserimento e sopralluogo rapido",
    client_info_title: "I tuoi dati per il Preventivo PDF & Conferma",
    lbl_cname: "Nome e Cognome / Referente *",
    lbl_ccompany: "Ragione Sociale / Attività *",
    lbl_cphone: "Telefono / WhatsApp *",
    lbl_cemail: "Email Aziendale",
    quote_title: "Stima Preventivo Istantaneo",
    lbl_subtotal: "Imponibile Stimato",
    lbl_total: "Totale Indicativo",
    lbl_leadtime: "Consegna stimata:",
    btn_submit_rfq: "Invia Richiesta al Laboratorio",
    btn_wa_quote: "Invia Specifiche su WhatsApp",
    btn_pdf: "Scarica / Stampa Preventivo PDF",
    quote_disclaimer: "Stima parametrica indicativa basata su dimensioni e finiture selezionate. Il prezzo definitivo viene confermato dopo verifica file vettoriale o sopralluogo tecnico gratuito.",
    desk_title: "Laboratorio Sales Desk — Gestione Preventivi & Produzione",
    desk_desc: "Invece di rincorrere email disordinate su Gmail e messaggi sparsi su WhatsApp, ogni richiesta dal configuratore arriva qui già completa di misure, allegati vettoriali, stima economica e stato pratica comunale.",
    kpi_open: "Richieste Attive",
    kpi_pipeline: "Valore Pipeline",
    kpi_ready: "File Pronti Prepress",
    auto_title: "Come Azloop Automatizza Gmail, WhatsApp & Follow-Up Preventivi",
    auto_desc: "Oltre al configuratore web, colleghiamo un flusso n8n autonomo alla vostra casella email e a WhatsApp Business: l'AI estrae le misure mancanti, archivia i loghi su Google Drive e invia i solleciti automatici ai preventivi non ancora confermati.",
    btn_run_sim: "Simula Arrivo Richiesta Live"
  },
  en: {
    tab_config: "Sign Configurator & Quote",
    tab_desk: "Workshop Sales Desk",
    tab_auto: "n8n AI Automation",
    hero_title: "Design your illuminated sign and get an instant EUR quote",
    hero_desc: "Pick sign type, real dimensions, LED/Neon illumination, upload your vector logo or storefront photo, and download an official PDF quotation in 60 seconds.",
    trust_craft: "Rome Workshop",
    trust_cert: "Certified Installation",
    trust_permits: "Municipal Permits",
    preview_title: "Real-Time Illuminated Sign Preview",
    mode_night: "Night",
    mode_day: "Daylight",
    lbl_sign_text: "Business Name / Sign Text",
    lbl_sign_sub: "Optional Subtitle",
    lbl_font: "Typography Style",
    lbl_led_color: "LED / Neon Light Color:",
    step1_title: "Sign Category",
    step1_sub: "Real bespoke production lines crafted in our Rome workshop",
    step2_title: "Dimensions, Illumination & Materials",
    step2_sub: "Set approximate footprint in centimeters and structural finishes",
    lbl_width: "Width (cm)",
    lbl_height: "Height (cm)",
    lbl_illum: "Illumination Type",
    lbl_material: "Structural Material",
    lbl_env: "Environment",
    step3_title: "Installation & Rome Municipal Permits",
    step3_sub: "Eliminate technical surprises before the on-site survey",
    lbl_install: "Mounting Height / Access",
    lbl_zone: "Installation Area / District",
    tog_permit: "Municipal Sign Permit (Roma Capitale)",
    tog_permit_desc: "Full council paperwork, technical drawings & photomontage (+€380)",
    tog_ztl: "Historic Center / ZTL Heritage Permit",
    tog_ztl_desc: "Fine Arts clearance & ZTL vehicle access (+€240)",
    tog_survey: "Free On-Site Technical Survey",
    tog_survey_desc: "Exact measurements across Rome & Lazio (Included €0)",
    tog_twilight: "Dusk-to-Dawn Smart Timer Sensor",
    tog_twilight_desc: "Automatic sunset lighting control (+€140)",
    step4_title: "Upload Vector Logo & Storefront Photo",
    step4_sub: "Replaces plain-text forms: the workshop receives production-ready artwork upfront",
    btn_sample_files: "⚡ Load Demo Files",
    drop_art_title: "Vector Logo / Artwork File",
    drop_art_sub: "Drag & drop or click · PDF, AI, EPS, SVG, DXF, PNG (max 50MB)",
    drop_fac_title: "Storefront / Facade Photo",
    drop_fac_sub: "Upload a phone photo for instant photomontage & faster survey",
    client_info_title: "Your Contact Details for PDF Quotation",
    lbl_cname: "Full Name *",
    lbl_ccompany: "Company / Business Name *",
    lbl_cphone: "Phone / WhatsApp *",
    lbl_cemail: "Business Email",
    quote_title: "Instant Parametric Quote",
    lbl_subtotal: "Estimated Subtotal",
    lbl_total: "Estimated Total (incl. VAT)",
    lbl_leadtime: "Est. Production:",
    btn_submit_rfq: "Send Request to Workshop",
    btn_wa_quote: "Send Specs via WhatsApp",
    btn_pdf: "Download / Print PDF Quote",
    quote_disclaimer: "Indicative parametric estimate based on selected dimensions & finishes. Final price confirmed after vector file check or free on-site survey.",
    desk_title: "Workshop Sales Desk — Live RFQ & Production Pipeline",
    desk_desc: "Instead of chasing messy Gmail threads and scattered WhatsApp chats, every configurator quote lands here structured with exact dimensions, vector files, EUR pricing, and permit status.",
    kpi_open: "Active RFQs",
    kpi_pipeline: "Pipeline Value",
    kpi_ready: "Prepress Files Ready",
    auto_title: "How Azloop Automates Gmail, WhatsApp & Quote Follow-Ups",
    auto_desc: "Beyond the web configurator, we connect an autonomous n8n workflow to Gmail and WhatsApp Business: AI extracts missing specs, archives logos to Google Drive, and sends polite Day-2/Day-5 quote follow-ups.",
    btn_run_sim: "Simulate Incoming RFQ Live"
  }
};

// Initial realistic Rome sample tickets for Laboratorio Sales Desk
const INITIAL_TICKETS = [
  {
    code: "KN-2026-4809",
    company: "Osteria San Cosimato S.r.l.",
    contact: "Giulia Ferretti",
    phone: "+39 339 812 4401",
    zone: "Roma Trastevere (ZTL)",
    spec: "Lettere Scatolate 3D · 320×65 cm · Ottone/Corten · Luce Riflessa Halo",
    files: "logo_osteria.ai (Vettoriale OK) + facciata.jpg",
    filesReady: true,
    permit: "Roma Capitale + ZTL",
    total: 4685,
    status: "Preventivo Inviato"
  },
  {
    code: "KN-2026-4810",
    company: "AutoPrestige EUR S.r.l.",
    contact: "Lorenzo Conti",
    phone: "+39 347 551 9023",
    zone: "Roma EUR — Viale Europa",
    spec: "Totem Luminoso Bifacciale · 120×300 cm · Alluminio RAL · LED 6000K",
    files: "brand_manual.pdf (Vettoriale OK)",
    filesReady: true,
    permit: "Roma Capitale",
    total: 6140,
    status: "Sopralluogo"
  },
  {
    code: "KN-2026-4811",
    company: "Farmacia Lido di Ostia",
    contact: "Dott.ssa Chiara Rinaldi",
    phone: "+39 338 220 7714",
    zone: "Ostia Lido (RM)",
    spec: "Cassonetto Traforato + Croce LED · 280×70 cm · Esterno IP65",
    files: "In attesa logo vettoriale (Sollecito AI inviato)",
    filesReady: false,
    permit: "Roma Capitale",
    total: 3290,
    status: "Nuova Richiesta"
  },
  {
    code: "KN-2026-4805",
    company: "Hotel Boutique Barberini",
    contact: "Matteo De Luca",
    phone: "+39 335 640 1198",
    zone: "Roma Centro — Via Veneto",
    spec: "Bordate Cabochon Vintage · 240×55 cm · Luce Calda 3000K",
    files: "insegna_barberini.svg (Approvato) + facciata_hd.jpg",
    filesReady: true,
    permit: "Roma Capitale + ZTL",
    total: 4305,
    status: "In Produzione"
  }
];

// Application State
const params = new URLSearchParams(window.location.search);
const brandKey = (params.get("brand") || "kromos").toLowerCase();
const activeBrand = BRANDS[brandKey] || BRANDS.kromos;

const state = {
  lang: "it",
  signType: "box3d",
  width: 260,
  height: 60,
  illum: "direct",
  material: "aluminum",
  env: "outdoor",
  install: "ground",
  permit: true,
  ztl: false,
  survey: true,
  twilight: false,
  ledColor: "#fff4d6",
  ledColorName: "Bianco Caldo 3000K",
  font: "modern",
  mode: "night",
  artworkFile: null,
  facadeFile: null,
  quoteCode: `${activeBrand.quotePrefix}-2026-${Math.floor(4812 + Math.random() * 180)}`,
  tickets: [...INITIAL_TICKETS],
  deskFilter: "all"
};

function fmtEur(n) {
  return "€" + Math.round(n).toLocaleString("it-IT");
}

function applyBrandTheme() {
  document.documentElement.style.setProperty("--accent", activeBrand.accent);
  document.getElementById("brandMark").textContent = activeBrand.mark;
  document.getElementById("brandName").textContent = activeBrand.name;
  document.getElementById("brandSince").textContent = activeBrand.since;
  document.getElementById("brandSub").textContent = activeBrand.sub;
  document.getElementById("heroEyebrow").textContent = activeBrand.eyebrow;
  document.getElementById("trustYears").textContent = activeBrand.trustYears;
  document.getElementById("zoneInput").value = activeBrand.defaultZone;
  document.getElementById("quoteCode").textContent = `RIF. ${state.quoteCode}`;
  document.title = `${activeBrand.legal} — Configuratore Insegne Luminose & Preventivo Istantaneo`;
  document.getElementById("printBrandName").textContent = activeBrand.legal;
  document.getElementById("printBrandMeta").innerHTML = `
    Produzione Insegne Luminose · ${activeBrand.since}<br />
    ${activeBrand.address}<br />
    P.IVA ${activeBrand.piva} · Tel. ${activeBrand.phone} · WhatsApp ${activeBrand.waDisplay}
  `;
}

function renderSignTypes() {
  const grid = document.getElementById("signTypeGrid");
  grid.innerHTML = SIGN_TYPES.map((t) => {
    const name = state.lang === "it" ? t.name_it : t.name_en;
    const desc = state.lang === "it" ? t.desc_it : t.desc_en;
    const active = state.signType === t.id ? "active" : "";
    return `
      <button type="button" class="type-card ${active}" data-type="${t.id}">
        <div class="type-card-top">
          <span>${t.icon}</span>
          <span class="type-price-tag">da ${fmtEur(t.minPrice)}</span>
        </div>
        <strong>${name}</strong>
        <span class="desc">${desc}</span>
      </button>
    `;
  }).join("");

  grid.querySelectorAll(".type-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.signType = btn.dataset.type;
      if (state.signType === "neon") {
        state.illum = "neon";
        document.getElementById("illumSelect").value = "neon";
      } else if (state.signType === "vinyl") {
        state.illum = "none";
        document.getElementById("illumSelect").value = "none";
      }
      renderSignTypes();
      updateAll();
    });
  });
}

function calculateQuote() {
  const typeObj = SIGN_TYPES.find((t) => t.id === state.signType);
  const areaSqm = (state.width / 100) * (state.height / 100);

  let baseProd = Math.max(typeObj.minPrice, areaSqm * typeObj.basePerSqm);

  // Material multiplier
  const matMult = { aluminum: 1, plexiglass: 1.05, inox: 1.18, brass: 1.26, dibond: 0.94 }[state.material] || 1;
  baseProd *= matMult;

  // Indoor discount
  if (state.env === "indoor") baseProd *= 0.9;

  // Illumination add-on
  const illumCostMap = {
    direct: Math.round(240 + areaSqm * 110),
    halo: Math.round(280 + areaSqm * 130),
    double: Math.round(420 + areaSqm * 185),
    neon: Math.round(310 + areaSqm * 145),
    none: 0
  };
  const illumCost = state.signType === "vinyl" ? 0 : illumCostMap[state.illum];

  // Installation cost
  const installMap = { ground: 280, mid: 460, crane: 820, pickup: 0 };
  const installCost = installMap[state.install] || 0;

  // Permits & Add-ons
  const permitCost = state.permit ? 380 : 0;
  const ztlCost = state.ztl ? 240 : 0;
  const twilightCost = state.twilight ? 140 : 0;

  const lines = [
    {
      label: `${state.lang === "it" ? typeObj.name_it : typeObj.name_en} (${state.width}×${state.height} cm · ${areaSqm.toFixed(2)} m²)`,
      amount: Math.round(baseProd)
    }
  ];

  if (illumCost > 0) {
    lines.push({
      label: state.lang === "it" ? "Impianto LED / Neon & Alimentatori IP67" : "LED / Neon Lighting & IP67 Power Supplies",
      amount: illumCost
    });
  }

  if (installCost > 0) {
    lines.push({
      label: state.lang === "it" ? "Installazione Certificata in Sede" : "Certified On-Site Installation",
      amount: installCost
    });
  }

  if (permitCost > 0) {
    lines.push({
      label: state.lang === "it" ? `Pratica Comunale & Fotoinserimento (${activeBrand.city})` : `Municipal Permit & Photomontage (${activeBrand.city})`,
      amount: permitCost
    });
  }

  if (ztlCost > 0) {
    lines.push({
      label: state.lang === "it" ? "Pratica Centro Storico / ZTL / Belle Arti" : "Historic Center / ZTL Heritage Permit",
      amount: ztlCost
    });
  }

  if (twilightCost > 0) {
    lines.push({
      label: state.lang === "it" ? "Sensore Crepuscolare / Timer Smart" : "Dusk-to-Dawn Smart Timer",
      amount: twilightCost
    });
  }

  if (state.survey) {
    lines.push({
      label: state.lang === "it" ? `Sopralluogo Tecnico (${activeBrand.city} & Prov.)` : `Technical Site Survey (${activeBrand.city})`,
      amount: 0
    });
  }

  const subtotal = lines.reduce((sum, l) => sum + l.amount, 0);
  const vat = Math.round(subtotal * 0.22);
  const total = subtotal + vat;

  return { typeObj, areaSqm, lines, subtotal, vat, total };
}

function updateVisualPreview(calc) {
  const stage = document.getElementById("facadeStage");
  const signBox = document.getElementById("signVisual");
  const textEl = document.getElementById("signPreviewText");
  const subEl = document.getElementById("signPreviewSub");

  stage.classList.toggle("night-mode", state.mode === "night");
  stage.classList.toggle("day-mode", state.mode === "day");

  signBox.className = `sign-box ${calc.typeObj.styleClass} illum-${state.illum}`;
  signBox.style.setProperty("--glow", state.ledColor);

  const txt = document.getElementById("signTextInput").value.trim() || "LA TUA INSEGNA";
  const sub = document.getElementById("signSubInput").value.trim();
  textEl.textContent = txt;
  subEl.textContent = sub;
  subEl.style.display = sub ? "block" : "none";

  textEl.className = "sign-text";
  if (state.font === "luxury") textEl.classList.add("font-luxury");
  if (state.font === "bold") textEl.classList.add("font-bold");

  document.getElementById("dimWidthBadge").textContent = `L: ${state.width} cm`;
  document.getElementById("dimHeightBadge").textContent = `H: ${state.height} cm`;
  document.getElementById("stageAreaLabel").textContent = `${calc.areaSqm.toFixed(2).replace(".", ",")} m²`;

  const illumLabel = document.getElementById("illumSelect").selectedOptions[0].text.split("(")[0].trim();
  const envLabel = state.env === "outdoor" ? "IP65 Esterno" : "Interno";
  document.getElementById("stageSpecSummary").textContent =
    `${state.lang === "it" ? calc.typeObj.name_it : calc.typeObj.name_en} · ${illumLabel} · ${state.ledColorName} · ${envLabel}`;
}

function updateQuoteCard(calc) {
  const matLabel = document.getElementById("materialSelect").selectedOptions[0].text.split("(")[0].trim();
  document.getElementById("quoteSpecPill").textContent =
    `${state.lang === "it" ? calc.typeObj.name_it : calc.typeObj.name_en} · ${state.width}×${state.height} cm · ${matLabel}`;

  document.getElementById("quoteLines").innerHTML = calc.lines
    .map(
      (l) => `
      <div class="q-line">
        <span>${l.label}</span>
        <strong>${l.amount === 0 ? (state.lang === "it" ? "Incluso" : "Included") : fmtEur(l.amount)}</strong>
      </div>`
    )
    .join("");

  document.getElementById("valSubtotal").textContent = fmtEur(calc.subtotal);
  document.getElementById("valVat").textContent = fmtEur(calc.vat);
  document.getElementById("valTotal").textContent = fmtEur(calc.total);
  document.getElementById("valLeadTime").textContent =
    state.lang === "it" ? `${calc.typeObj.leadDays} giorni lavorativi` : `${calc.typeObj.leadDays} business days`;

  // Sync print PDF sheet
  document.getElementById("printQuoteCode").textContent = `RIF. ${state.quoteCode}`;
  document.getElementById("printClientCompany").textContent = document.getElementById("clientCompany").value || "—";
  document.getElementById("printClientName").textContent = document.getElementById("clientName").value || "—";
  document.getElementById("printClientPhone").textContent = document.getElementById("clientPhone").value || "—";
  document.getElementById("printClientEmail").textContent = document.getElementById("clientEmail").value || "—";
  document.getElementById("printClientZone").textContent = document.getElementById("zoneInput").value || "—";
  document.getElementById("printSpecTitle").textContent = `${calc.typeObj.name_it} (${state.width}×${state.height} cm · ${matLabel})`;
  document.getElementById("printSignText").textContent = document.getElementById("signTextInput").value || "—";

  const filesTxt = [
    state.artworkFile ? `Logo: ${state.artworkFile}` : null,
    state.facadeFile ? `Facciata: ${state.facadeFile}` : null
  ].filter(Boolean).join(" | ") || "Nessun file allegato (verrà raccolto in fase di sopralluogo)";
  document.getElementById("printFilesSummary").textContent = filesTxt;

  document.getElementById("printLinesBody").innerHTML = calc.lines
    .map(
      (l) => `<tr><td>${l.label}</td><td style="text-align:right">${l.amount === 0 ? "Incluso (€0)" : fmtEur(l.amount)}</td></tr>`
    )
    .join("");
  document.getElementById("printSubtotal").textContent = fmtEur(calc.subtotal);
  document.getElementById("printVat").textContent = fmtEur(calc.vat);
  document.getElementById("printTotal").textContent = fmtEur(calc.total);
}

function updateAll() {
  const calc = calculateQuote();
  updateVisualPreview(calc);
  updateQuoteCard(calc);
}

function renderSalesDesk() {
  const tbody = document.getElementById("salesDeskBody");
  const filtered =
    state.deskFilter === "all"
      ? state.tickets
      : state.tickets.filter((t) => t.status === state.deskFilter);

  tbody.innerHTML = filtered
    .map(
      (t) => `
      <tr>
        <td><code style="font-weight:700">${t.code}</code></td>
        <td>
          <strong>${t.company}</strong><br />
          <span style="color:#9ca3af;font-size:12px">${t.contact} · ${t.phone}</span><br />
          <span style="color:#9ca3af;font-size:11.5px">📍 ${t.zone}</span>
        </td>
        <td>${t.spec}</td>
        <td>
          <span class="${t.filesReady ? "pill-ok" : "pill-warn"}">${t.filesReady ? "✓ Prepress OK" : "⏳ In attesa"}</span>
          <div style="font-size:11.5px;color:#9ca3af;margin-top:4px">${t.files}</div>
        </td>
        <td>${t.permit}</td>
        <td><strong style="color:var(--accent);font-family:'Space Grotesk',sans-serif">${fmtEur(t.total)}</strong></td>
        <td>
          <select class="status-select" data-code="${t.code}">
            ${["Nuova Richiesta", "Sopralluogo", "Preventivo Inviato", "In Produzione"]
              .map((s) => `<option value="${s}" ${t.status === s ? "selected" : ""}>${s}</option>`)
              .join("")}
          </select>
        </td>
      </tr>`
    )
    .join("");

  tbody.querySelectorAll(".status-select").forEach((sel) => {
    sel.addEventListener("change", () => {
      const tk = state.tickets.find((x) => x.code === sel.dataset.code);
      if (tk) {
        tk.status = sel.value;
        showToast(`Stato ${tk.code} aggiornato a: ${tk.status}`);
        renderSalesDesk();
      }
    });
  });

  // Update KPIs
  document.getElementById("deskBadge").textContent = state.tickets.length;
  document.getElementById("kpiOpenCount").textContent = state.tickets.length;
  const totalPipe = state.tickets.reduce((s, t) => s + t.total, 0);
  document.getElementById("kpiPipelineValue").textContent = fmtEur(totalPipe);
  const readyCount = state.tickets.filter((t) => t.filesReady).length;
  document.getElementById("kpiPrepressCount").textContent = `${readyCount} / ${state.tickets.length}`;
}

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove("show"), 3600);
}

function submitToSalesDesk(openWhatsApp = false) {
  const calc = calculateQuote();
  const company = document.getElementById("clientCompany").value.trim() || "Nuovo Cliente";
  const contact = document.getElementById("clientName").value.trim() || "Referente";
  const phone = document.getElementById("clientPhone").value.trim() || "—";
  const zone = document.getElementById("zoneInput").value.trim() || activeBrand.city;
  const signText = document.getElementById("signTextInput").value.trim() || "Insegna Custom";

  const permitTxt = state.permit
    ? state.ztl
      ? `${activeBrand.city} + ZTL`
      : activeBrand.city
    : "Solo Produzione";

  const filesTxt = [
    state.artworkFile ? `${state.artworkFile} (OK)` : null,
    state.facadeFile ? `${state.facadeFile}` : null
  ].filter(Boolean).join(" + ") || "Nessun file (AI invierà link upload)";

  const newTicket = {
    code: state.quoteCode,
    company,
    contact,
    phone,
    zone,
    spec: `${calc.typeObj.name_it} · "${signText}" · ${state.width}×${state.height} cm · ${state.ledColorName}`,
    files: filesTxt,
    filesReady: Boolean(state.artworkFile),
    permit: permitTxt,
    total: calc.total,
    status: "Nuova Richiesta"
  };

  // Avoid duplicate code if clicked twice without changing
  const existingIdx = state.tickets.findIndex((t) => t.code === newTicket.code);
  if (existingIdx >= 0) {
    state.tickets[existingIdx] = newTicket;
  } else {
    state.tickets.unshift(newTicket);
  }
  renderSalesDesk();

  if (openWhatsApp) {
    const waMsg = [
      `Ciao ${activeBrand.name}! Richiesta preventivo dal Configuratore Online (${state.quoteCode}):`,
      `• Attività: ${company} (${contact})`,
      `• Tipologia: ${calc.typeObj.name_it}`,
      `• Testo Insegna: "${signText}"`,
      `• Dimensioni: ${state.width} × ${state.height} cm (${calc.areaSqm.toFixed(2)} m²)`,
      `• Luce: ${state.ledColorName}`,
      `• Zona: ${zone} | Pratica: ${permitTxt}`,
      `• File allegati: ${filesTxt}`,
      `• Stima indicativa (IVA incl.): ${fmtEur(calc.total)}`
    ].join("\n");
    window.open(`https://wa.me/${activeBrand.waNumber}?text=${encodeURIComponent(waMsg)}`, "_blank");
    showToast(`WhatsApp pronto per ${activeBrand.waDisplay} + salvato nel Sales Desk!`);
  } else {
    showToast(`✓ Richiesta ${newTicket.code} registrata nel Laboratorio Sales Desk!`);
  }

  // Generate fresh quote code for next inquiry
  state.quoteCode = `${activeBrand.quotePrefix}-2026-${Math.floor(4820 + Math.random() * 800)}`;
  document.getElementById("quoteCode").textContent = `RIF. ${state.quoteCode}`;
}

function applyLanguage(lang) {
  state.lang = lang;
  document.documentElement.lang = lang;
  document.querySelectorAll(".lang-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.lang === lang);
  });
  const dict = I18N[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.getAttribute("data-i18n");
    if (dict[k]) el.textContent = dict[k];
  });
  renderSignTypes();
  updateAll();
}

function runN8nSimulation() {
  const nodes = document.querySelectorAll(".n8n-node");
  nodes.forEach((n) => n.classList.remove("active-step"));

  const company = document.getElementById("clientCompany").value.trim() || "Bistrot Corso Roma S.r.l.";
  const logs = [
    `✓ Webhook ricevuto: ${company} (${state.width}×${state.height} cm) · ${state.quoteCode}`,
    state.artworkFile
      ? `✓ Prepress AI OK: ${state.artworkFile} validato + ZTL/Permessi verificati`
      : `⚡ AI WA Bot: "Ciao! Ho ricevuto le misure (${state.width}×${state.height} cm) — puoi allegare il logo qui?"`,
    `✓ Cartella Drive /Clienti/${company.replace(/\s+/g, "_")} creata · Preventivo PDF generato`,
    `✓ Follow-up programmati: Giorno +2 (WhatsApp) e Giorno +5 (Email) — 0 lavoro manuale`
  ];

  logs.forEach((msg, idx) => {
    setTimeout(() => {
      nodes[idx].classList.add("active-step");
      document.getElementById(`nodeLog${idx}`).textContent = msg;
      if (idx === logs.length - 1) {
        showToast("✓ Simulazione flusso autonomo n8n completata!");
      }
    }, idx * 650);
  });
}

function wireFileZone(zoneId, inputId, statusId, stateKey, labelPrefix) {
  const zone = document.getElementById(zoneId);
  const input = document.getElementById(inputId);
  const status = document.getElementById(statusId);

  const handleFile = (file) => {
    if (!file) return;
    const ext = file.name.split(".").pop().toUpperCase();
    const isVector = ["AI", "EPS", "SVG", "PDF", "DXF"].includes(ext);
    const sizeKb = Math.max(1, Math.round(file.size / 1024));
    state[stateKey] = file.name;
    status.innerHTML = `<div class="file-ok">✓ ${file.name} (${sizeKb} KB · ${isVector ? "Vettoriale OK" : "Immagine OK"})</div>`;
    updateAll();
    showToast(`${labelPrefix} caricato: ${file.name}`);
  };

  zone.addEventListener("click", () => input.click());
  input.addEventListener("change", () => handleFile(input.files[0]));
  zone.addEventListener("dragover", (e) => {
    e.preventDefault();
    zone.classList.add("dragover");
  });
  zone.addEventListener("dragleave", () => zone.classList.remove("dragover"));
  zone.addEventListener("drop", (e) => {
    e.preventDefault();
    zone.classList.remove("dragover");
    handleFile(e.dataTransfer.files[0]);
  });
}

// INIT
document.addEventListener("DOMContentLoaded", () => {
  applyBrandTheme();
  renderSignTypes();
  renderSalesDesk();
  updateAll();

  // Tabs
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      document.querySelectorAll(".view-section").forEach((s) => s.classList.remove("active"));
      document.getElementById(`view-${btn.dataset.tab}`).classList.add("active");
    });
  });

  // Language switcher
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  // Day / Night toggle
  document.querySelectorAll(".stage-controls .chip-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".stage-controls .chip-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.mode = btn.dataset.mode;
      updateAll();
    });
  });

  // Font pills
  document.querySelectorAll(".font-pills .mini-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".font-pills .mini-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.font = btn.dataset.font;
      updateAll();
    });
  });

  // Color swatches
  document.querySelectorAll("#colorSwatches .swatch").forEach((sw) => {
    sw.addEventListener("click", () => {
      document.querySelectorAll("#colorSwatches .swatch").forEach((s) => s.classList.remove("active"));
      sw.classList.add("active");
      state.ledColor = sw.dataset.color;
      state.ledColorName = sw.dataset.name;
      document.getElementById("selectedColorName").textContent = sw.dataset.name;
      updateAll();
    });
  });

  // Width / Height sync
  const wRange = document.getElementById("widthRange");
  const wInput = document.getElementById("widthInput");
  const hRange = document.getElementById("heightRange");
  const hInput = document.getElementById("heightInput");

  wRange.addEventListener("input", () => { state.width = Number(wRange.value); wInput.value = state.width; updateAll(); });
  wInput.addEventListener("input", () => { state.width = Math.min(800, Math.max(60, Number(wInput.value) || 60)); wRange.value = state.width; updateAll(); });
  hRange.addEventListener("input", () => { state.height = Number(hRange.value); hInput.value = state.height; updateAll(); });
  hInput.addEventListener("input", () => { state.height = Math.min(220, Math.max(25, Number(hInput.value) || 25)); hRange.value = state.height; updateAll(); });

  // Live text & selects & toggles
  ["signTextInput", "signSubInput", "clientName", "clientCompany", "clientPhone", "clientEmail", "zoneInput"].forEach((id) => {
    document.getElementById(id).addEventListener("input", updateAll);
  });

  document.getElementById("illumSelect").addEventListener("change", (e) => { state.illum = e.target.value; updateAll(); });
  document.getElementById("materialSelect").addEventListener("change", (e) => { state.material = e.target.value; updateAll(); });
  document.getElementById("envSelect").addEventListener("change", (e) => { state.env = e.target.value; updateAll(); });
  document.getElementById("installSelect").addEventListener("change", (e) => { state.install = e.target.value; updateAll(); });

  document.getElementById("chkPermit").addEventListener("change", (e) => { state.permit = e.target.checked; updateAll(); });
  document.getElementById("chkZtl").addEventListener("change", (e) => { state.ztl = e.target.checked; updateAll(); });
  document.getElementById("chkSurvey").addEventListener("change", (e) => { state.survey = e.target.checked; updateAll(); });
  document.getElementById("chkTwilight").addEventListener("change", (e) => { state.twilight = e.target.checked; updateAll(); });

  // File dropzones
  wireFileZone("artworkDropzone", "artworkFileInput", "artworkStatus", "artworkFile", "File vettoriale");
  wireFileZone("facadeDropzone", "facadeFileInput", "facadeStatus", "facadeFile", "Foto facciata");

  document.getElementById("btnLoadSampleFiles").addEventListener("click", () => {
    state.artworkFile = "bistrot_corso_logo.ai";
    state.facadeFile = "facciata_via_del_corso_roma.jpg";
    document.getElementById("artworkStatus").innerHTML = `<div class="file-ok">✓ bistrot_corso_logo.ai (1,4 MB · Vettoriale OK)</div>`;
    document.getElementById("facadeStatus").innerHTML = `<div class="file-ok">✓ facciata_via_del_corso_roma.jpg (2,1 MB · Immagine OK)</div>`;
    updateAll();
    showToast("✓ File demo caricati e validati per il prepress!");
  });

  // CTAs
  document.getElementById("btnSendSalesDesk").addEventListener("click", () => submitToSalesDesk(false));
  document.getElementById("btnWhatsAppQuote").addEventListener("click", () => submitToSalesDesk(true));
  document.getElementById("btnPrintPdf").addEventListener("click", () => {
    updateAll();
    window.print();
  });

  // Sales desk filters
  document.querySelectorAll(".filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".filter-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      state.deskFilter = pill.dataset.filter;
      renderSalesDesk();
    });
  });

  // n8n simulation
  document.getElementById("btnRunSimulation").addEventListener("click", runN8nSimulation);
});
