(() => {
  'use strict';

  const STORAGE_KEY = 'dcd_lang';
  const EMAIL_TO = 'igny83@hotmail.it';

  const dict = {
    it: {
      'skip': 'Vai al contenuto',
      'nav.method': 'Il metodo',
      'nav.services': 'Servizi',
      'nav.estimator': 'Valutazione',
      'nav.gallery': 'Galleria',
      'nav.contact': 'Contatti',
      'nav.cta': 'Prenota una valutazione',
      'hero.eyebrow': 'Portici · Napoli · Certified #Labocosmetica',
      'hero.title': 'La vernice non si lava.<br /><em>Si rispetta.</em>',
      'hero.lead': 'In Via Armando Diaz 136/138, lo studio di Ignazio Pignalosa tratta ogni vettura con tempi dedicati, luce d\'ispezione e cicli certificati. Nessuna catena, nessuna fretta.',
      'hero.ctaPrimary': 'Richiedi una valutazione',
      'hero.ctaSecondary': 'Lavori su @detailingcenterdiaz →',
      'hero.plateCaption': 'Finitura manuale · Luci fredde e calde per lettura difetti',
      'hero.fact1Label': 'Indirizzo',
      'hero.fact2Label': 'Ricevimento',
      'hero.fact2Val': 'Su appuntamento',
      'method.eyebrow': 'Il metodo in bottega',
      'method.title': 'Quattro passaggi, senza scorciatoie.',
      'method.prose1': 'Un trattamento riuscito inizia molto prima del tampone. Prima di toccare il trasparente con una lucidatrice, ogni superficie va liberata da residui ferrosi, catrame e calcare che altrimenti verrebbero trascinati sulla vernice.',
      'method.prose2': 'Come Certified Detailer #Labocosmetica, seguiamo protocolli chimici calibrati per materiali delicati: vernici pastello morbide, neri diretti, carbonio a vista, pelli opache e cerchi forgiati.',
      'method.cap1': '01 · Prelavaggio a schiuma e lettura dello sporco stradale',
      'method.s1Title': 'Decontaminazione',
      'method.s1Body': 'Prelavaggio a pH controllato, lavaggio a due secchi e pulizia di fino di guarnizioni, loghi e canali dei cerchi con pennelli dedicati. A seguire decontaminazione chimica ferrosa e meccanica con clay bar fine.',
      'method.s2Title': 'Correzione della vernice',
      'method.s2Body': 'Ispezione pannello per pannello sotto lampade a spettro variabile. Rimozione di swirl da autolavaggio, micro-graffi, ologrammi e velature da ossidazione tramite lucidatura rotorbitale e rotativa in più stadi.',
      'method.s3Title': 'Protezione ceramica',
      'method.s3Body': 'Sigillatura con rivestimenti nanotecnologici su carrozzeria, cristalli e cerchi. Il film crea una barriera contro raggi UV, salsedine costiera e residui organici, lasciando una profondità vetrosa e un marcato effetto idrofobico.',
      'method.s4Title': 'Mantenimento',
      'method.s4Body': 'Consegna con indicazioni pratiche per i lavaggi successivi e controlli programmati per mantenere vivo il comportamento idrofobico del protettivo nel corso dei mesi.',
      'services.eyebrow': 'Lavorazioni',
      'services.title': 'Ogni intervento nasce dopo aver visto l\'auto dal vivo.',
      'services.customQuote': 'Preventivo su misura',
      'services.i1Title': 'Lavaggio Detailing & Decontaminazione',
      'services.i1Body': 'Lavaggio sicuro antigraffio per esterni, battute porte, passaruota e vano motore, con rimozione mirata di contaminazioni ferrose, resina e catrame. Ideale anche come manutenzione per auto già protette.',
      'services.i2Title': 'Lucidatura Professionale & Correzione Vernice',
      'services.i2Body': 'Cicli a uno o più step calibrati sullo spessore reale del trasparente. Eliminiamo segni circolari, ologrammi da cattiva lucidatura, segni di spazzole e opacità da sole, recuperando nitidezza nei riflessi.',
      'services.i3Title': 'Trattamenti Ceramici & Nanotecnologia',
      'services.i3Body': 'Applicazione certificata #Labocosmetica in ambiente controllato per proteggere la carrozzeria da agenti atmosferici, raggi UV, escrementi e lavaggi frequenti, con facilità di asciugatura e pulizia duratura.',
      'services.i4Title': 'Detailing Interni & Cura Abitacolo',
      'services.i4Body': 'Pulizia profonda e igienizzazione di sedili in pelle, Alcantara, tessuti, plastiche satinate e inserti lucidi. Nutrizione della pelle con finitura rigorosamente opaca, naturale al tatto e priva di aloni unti.',
      'services.asideCaption': 'Pelle trattata con finitura opaca originale, mai lucida né scivolosa.',
      'services.certLabel': 'Standard di lavorazione',
      'services.certText': 'Detailing Center Diaz è Certified Detailer #Labocosmetica. Non lavoriamo a listini rigidi uguali per tutti: due vetture dello stesso modello possono richiedere ore di preparazione molto diverse in base allo stato della vernice.',
      'est.eyebrow': 'Valutazione preliminare',
      'est.title': 'Prepara la richiesta per la tua vettura.',
      'est.step1': '1. Categoria del veicolo',
      'est.vCity': 'City car / Utilitaria',
      'est.vSedan': 'Berlina / Coupé',
      'est.vSuv': 'SUV / Station Wagon',
      'est.vSuper': 'Supercar / D\'epoca',
      'est.step2': '2. Stato attuale della vernice',
      'est.cNew': 'Nuova / Recente',
      'est.cLight': 'Swirl leggeri e opacità',
      'est.cDeep': 'Segni profondi e ologrammi',
      'est.step3': '3. Intervento desiderato',
      'est.tWash': 'Lavaggio & decontaminazione',
      'est.tPolish': 'Lucidatura correttiva',
      'est.tBase': 'Protezione base (ceramica)',
      'est.tAdv': 'Protezione avanzata',
      'est.tMax': 'Protezione massima',
      'est.step4': '4. Detailing completo interni',
      'est.intNo': 'Solo esterni',
      'est.intYes': 'Sì, includi cura abitacolo',
      'est.nameLabel': 'Il tuo nome *',
      'est.carLabel': 'Modello e colore *',
      'est.notesLabel': 'Note o richieste particolari',
      'est.submit': 'Invia la richiesta via email',
      'est.altIg': 'Oppure scrivici su Instagram →',
      'est.summaryEyebrow': 'Stima indicativa di fermo in sede',
      'est.durationNote': 'Tempi indicativi per eseguire decontaminazione, preparazione e polimerizzazione corretta senza forzare le fasi. Il preventivo economico viene definito dopo ispezione dal vivo.',
      'est.sumVehicle': 'Veicolo',
      'est.sumCondition': 'Vernice',
      'est.sumService': 'Intervento',
      'est.sumInterior': 'Abitacolo',
      'est.tipTitle': 'Suggerimento per velocizzare la risposta',
      'est.tipBody': 'Se puoi, allega all\'email 4 foto alla luce del giorno: frontale, posteriore, fiancata destra e fiancata sinistra (più un dettaglio ravvicinato di eventuali graffi).',
      'est.sentTitle': 'Bozza richiesta pronta per Ignazio (igny83@hotmail.it)',
      'est.openMail': 'Apri app email',
      'est.errRequired': 'Inserisci almeno il tuo nome e il modello della vettura prima di inviare.',
      'gallery.eyebrow': 'Galleria · Esempio',
      'gallery.title': 'Prima della preparazione, dopo la finitura.',
      'gallery.disclaimer': 'Esempio illustrativo di confronto interattivo — immagini dimostrative in attesa di inserire i lavori fotografati direttamente in studio da Detailing Center Diaz (@detailingcenterdiaz).',
      'gallery.before': 'Prima (esempio)',
      'gallery.after': 'Dopo (esempio)',
      'gallery.p1Title': 'Decontaminazione profonda e finitura su vernice scura',
      'gallery.p1Sub': 'Esempio illustrativo · Trascina il cursore',
      'gallery.p2Title': 'Correzione a macchina e sigillatura finale su cofano',
      'gallery.p2Sub': 'Esempio illustrativo · Trascina il cursore',
      'maint.caption': 'Effetto idrofobico dopo il trattamento protettivo',
      'maint.eyebrow': 'Dopo la consegna',
      'maint.title': 'Un protettivo ceramico dura se viene seguito nel tempo.',
      'maint.p1': 'A ridosso del mare tra Portici, Ercolano e Napoli, salsedine, polveri sottili e sole estivo mettono alla prova anche i migliori trasparenti. Applicare un trattamento nanotecnologico è metà del lavoro; l\'altra metà è mantenerne i pori puliti.',
      'maint.p2': 'Per questo proponiamo un controllo periodico ogni 6 o 12 mesi: un lavaggio decontaminante mirato che riattiva l\'angolo di contatto dell\'acqua, controlla eventuali segni localizzati e prolunga la vita della protezione senza dover rilucidare l\'auto.',
      'maint.k1Label': 'Ogni 6 mesi',
      'maint.k1Text': 'Check idrofobicità, pulizia chimica dolce da calcare e catrame e rigenerazione top coat.',
      'maint.k2Label': 'Ogni 12 mesi',
      'maint.k2Text': 'Verifica completa di carrozzeria, cristalli, cerchi e idratazione delle superfici in pelle.',
      'contact.eyebrow': 'Dove siamo',
      'contact.title': 'Via Armando Diaz 136/138, Portici.',
      'contact.ownerLabel': 'Titolare',
      'contact.addrLabel': 'Sede',
      'contact.telLabel': 'Telefono',
      'contact.emailLabel': 'Email',
      'contact.hoursLabel': 'Orari',
      'contact.hoursVal': 'Su appuntamento',
      'contact.directions': 'Come arrivare (Google Maps)',
      'contact.call': 'Chiama lo studio',
      'contact.localCaption': 'Costa vesuviana · Golfo di Napoli',
      'contact.osmFull': 'Apri mappa su OpenStreetMap →',
      'footer.credit': 'Anteprima realizzata da',
      'mobile.call': 'Chiama',
      'mobile.quote': 'Preventivo'
    },
    en: {
      'skip': 'Skip to content',
      'nav.method': 'Method',
      'nav.services': 'Services',
      'nav.estimator': 'Assessment',
      'nav.gallery': 'Gallery',
      'nav.contact': 'Contact',
      'nav.cta': 'Book an assessment',
      'hero.eyebrow': 'Portici · Naples · Certified #Labocosmetica',
      'hero.title': 'Paint isn\'t washed.<br /><em>It\'s respected.</em>',
      'hero.lead': 'At Via Armando Diaz 136/138, Ignazio Pignalosa\'s studio treats every vehicle with dedicated bay time, inspection lighting, and certified processes. No assembly line, no rush.',
      'hero.ctaPrimary': 'Request an assessment',
      'hero.ctaSecondary': 'Work on @detailingcenterdiaz →',
      'hero.plateCaption': 'Hand finishing · Dual-spectrum light for defect inspection',
      'hero.fact1Label': 'Address',
      'hero.fact2Label': 'Bookings',
      'hero.fact2Val': 'By appointment',
      'method.eyebrow': 'In the studio',
      'method.title': 'Four steps, no shortcuts.',
      'method.prose1': 'Proper restoration begins well before a polishing pad touches clearcoat. Every panel must be stripped of iron fallout, tar, and mineral deposits that would otherwise be dragged across the paint.',
      'method.prose2': 'As a Certified #Labocosmetica Detailer, we tailor chemical and mechanical steps to sensitive finishes: soft solid blacks, exposed carbon, matte leather, and forged wheels.',
      'method.cap1': '01 · Snow-foam pre-wash and road-film inspection',
      'method.s1Title': 'Decontamination',
      'method.s1Body': 'pH-balanced pre-wash, two-bucket hand wash, and brush detailing around emblems, seals, and wheel barrels. Followed by iron fallout removal and fine clay treatment.',
      'method.s2Title': 'Paint Correction',
      'method.s2Body': 'Panel-by-panel inspection under color-match lighting. Multi-stage rotary and dual-action polishing to level wash swirls, micro-marring, holograms, and UV oxidation.',
      'method.s3Title': 'Ceramic Protection',
      'method.s3Body': 'Nanotech coatings applied to paintwork, glass, and wheels. Forms a durable barrier against UV, coastal salt air, and road grime with deep gloss and crisp water beading.',
      'method.s4Title': 'Maintenance',
      'method.s4Body': 'Handover guidance for safe washing at home plus scheduled check-ups to keep hydrophobic performance consistent over the months.',
      'services.eyebrow': 'Craft & Treatments',
      'services.title': 'Every quote starts with inspecting the car in person.',
      'services.customQuote': 'Tailored quote',
      'services.i1Title': 'Detailing Wash & Decontamination',
      'services.i1Body': 'Swirl-safe exterior hand wash, door jambs, wheel arches, and engine bay care, with targeted removal of iron particles, tree sap, and tar.',
      'services.i2Title': 'Professional Polishing & Paint Correction',
      'services.i2Body': 'Single- or multi-stage correction matched to measured clearcoat thickness, restoring sharp reflection clarity and removing brush marks and holograms.',
      'services.i3Title': 'Ceramic & Nanotech Coatings',
      'services.i3Body': 'Certified #Labocosmetica protection applied in a controlled bay to shield clearcoat against weather, UV, and frequent washes.',
      'services.i4Title': 'Interior Detailing & Cabin Care',
      'services.i4Body': 'Deep cleaning and sanitization of leather, Alcantara, fabrics, satin plastics, and gloss trim. Leather conditioned strictly to a factory matte finish.',
      'services.asideCaption': 'Conditioned leather kept strictly matte and natural, never greasy.',
      'services.certLabel': 'Workshop standard',
      'services.certText': 'Detailing Center Diaz is an official #Labocosmetica Certified Detailer. We never force a one-size-fits-all price list: two identical cars can need very different prep hours depending on paint condition.',
      'est.eyebrow': 'Preliminary assessment',
      'est.title': 'Prepare an inquiry for your car.',
      'est.step1': '1. Vehicle category',
      'est.vCity': 'City car / Compact',
      'est.vSedan': 'Sedan / Coupé',
      'est.vSuv': 'SUV / Estate',
      'est.vSuper': 'Supercar / Classic',
      'est.step2': '2. Current paint condition',
      'est.cNew': 'New / Recent',
      'est.cLight': 'Light swirls & haze',
      'est.cDeep': 'Deep marks & holograms',
      'est.step3': '3. Desired treatment',
      'est.tWash': 'Wash & decontamination',
      'est.tPolish': 'Corrective polishing',
      'est.tBase': 'Base protection (ceramic)',
      'est.tAdv': 'Advanced protection',
      'est.tMax': 'Maximum protection',
      'est.step4': '4. Full interior detailing',
      'est.intNo': 'Exterior only',
      'est.intYes': 'Yes, include cabin care',
      'est.nameLabel': 'Your name *',
      'est.carLabel': 'Make, model & color *',
      'est.notesLabel': 'Notes or specific requests',
      'est.submit': 'Send inquiry by email',
      'est.altIg': 'Or message us on Instagram →',
      'est.summaryEyebrow': 'Indicative studio bay duration',
      'est.durationNote': 'Indicative time needed for proper decontamination, correction, and curing without rushing any stage. Final pricing is confirmed after inspecting the vehicle.',
      'est.sumVehicle': 'Vehicle',
      'est.sumCondition': 'Paintwork',
      'est.sumService': 'Treatment',
      'est.sumInterior': 'Cabin',
      'est.tipTitle': 'Tip for a faster estimate',
      'est.tipBody': 'If possible, attach 4 daylight photos to your email: front, rear, left side, and right side (plus a close-up of any scratches).',
      'est.sentTitle': 'Request draft ready for Ignazio (igny83@hotmail.it)',
      'est.openMail': 'Open email app',
      'est.errRequired': 'Please enter your name and vehicle model before sending.',
      'gallery.eyebrow': 'Gallery · Example',
      'gallery.title': 'Before preparation, after finishing.',
      'gallery.disclaimer': 'Illustrative interactive comparison — placeholder studio photos pending replacement with Detailing Center Diaz\'s own Instagram work (@detailingcenterdiaz).',
      'gallery.before': 'Before (example)',
      'gallery.after': 'After (example)',
      'gallery.p1Title': 'Deep decontamination and dark-paint finishing',
      'gallery.p1Sub': 'Illustrative example · Drag slider',
      'gallery.p2Title': 'Machine correction and final hood sealing',
      'gallery.p2Sub': 'Illustrative example · Drag slider',
      'maint.caption': 'Hydrophobic beading after protective sealing',
      'maint.eyebrow': 'After handover',
      'maint.title': 'A ceramic coating lasts when looked after over time.',
      'maint.p1': 'By the coast between Portici, Ercolano, and Naples, sea salt, fine dust, and summer sun test every clearcoat. Applying a coating is half the work; keeping its surface un-clogged is the rest.',
      'maint.p2': 'We recommend periodic check-ups every 6 or 12 months: a gentle decontamination wash that restores water contact angle, checks localized marks, and extends protection without re-polishing.',
      'maint.k1Label': 'Every 6 months',
      'maint.k1Text': 'Hydrophobic check, mild mineral/tar decontamination, and top-coat boost.',
      'maint.k2Label': 'Every 12 months',
      'maint.k2Text': 'Full inspection of paintwork, glass, wheels, and matte leather conditioning.',
      'contact.eyebrow': 'Location',
      'contact.title': 'Via Armando Diaz 136/138, Portici.',
      'contact.ownerLabel': 'Founder',
      'contact.addrLabel': 'Address',
      'contact.telLabel': 'Telephone',
      'contact.emailLabel': 'Email',
      'contact.hoursLabel': 'Hours',
      'contact.hoursVal': 'By appointment',
      'contact.directions': 'Directions (Google Maps)',
      'contact.call': 'Call the studio',
      'contact.localCaption': 'Vesuvian coast · Gulf of Naples',
      'contact.osmFull': 'Open full map on OpenStreetMap →',
      'footer.credit': 'Preview crafted by',
      'mobile.call': 'Call',
      'mobile.quote': 'Quote'
    }
  };

  let currentLang = 'it';
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'it' || saved === 'en') currentLang = saved;
  } catch (_) {}

  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'it';
    document.documentElement.lang = currentLang;
    try {
      localStorage.setItem(STORAGE_KEY, currentLang);
    } catch (_) {}

    const strings = dict[currentLang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (!strings[key]) return;
      if (key === 'hero.title') {
        el.innerHTML = strings[key];
      } else {
        el.textContent = strings[key];
      }
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const active = btn.getAttribute('data-lang') === currentLang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    updatePlaceholders();
    updateEstimatorSummary();
  }

  function updatePlaceholders() {
    const nameInput = document.getElementById('client-name');
    const carInput = document.getElementById('client-car');
    const notesInput = document.getElementById('client-notes');
    if (!nameInput || !carInput || !notesInput) return;

    if (currentLang === 'en') {
      nameInput.placeholder = 'e.g. Marco Esposito';
      carInput.placeholder = 'e.g. Alfa Romeo Giulia · Nero Vulcano';
      notesInput.placeholder = 'e.g. Recently bought used, looking to remove hood swirls...';
    } else {
      nameInput.placeholder = 'es. Marco Esposito';
      carInput.placeholder = 'es. Alfa Romeo Giulia · Nero Vulcano';
      notesInput.placeholder = 'es. Ritirata usata da poco, vorrei togliere gli aloni sul cofano...';
    }
  }

  // Estimator calculation (duration only, never invented prices)
  const durationMap = {
    wash: { it: 'Mezza giornata', en: 'Half day' },
    polish: { it: '1–2 giornate', en: '1–2 days' },
    base: { it: '1–2 giornate', en: '1–2 days' },
    advanced: { it: '2–3 giornate', en: '2–3 days' },
    max: { it: '3–4 giornate', en: '3–4 days' }
  };

  function getSelectedLabel(name) {
    const checked = document.querySelector(`input[name="${name}"]:checked`);
    if (!checked) return { val: '', text: '' };
    const span = checked.parentElement.querySelector('span');
    return { val: checked.value, text: span ? span.textContent.trim() : checked.value };
  }

  function computeDuration(vehicle, condition, treatment, interior) {
    if (treatment === 'wash') {
      return interior === 'yes'
        ? (currentLang === 'en' ? 'Full day' : '1 giornata')
        : durationMap.wash[currentLang];
    }
    let minDays = 1;
    let maxDays = 2;
    if (treatment === 'polish') { minDays = 1; maxDays = 2; }
    if (treatment === 'base') { minDays = 1; maxDays = 2; }
    if (treatment === 'advanced') { minDays = 2; maxDays = 3; }
    if (treatment === 'max') { minDays = 3; maxDays = 4; }

    if (condition === 'deep' && treatment !== 'wash') {
      minDays = Math.min(4, minDays + 1);
      maxDays = Math.min(5, maxDays + 1);
    }
    if ((vehicle === 'suv' || vehicle === 'supercar') && maxDays < 4 && treatment !== 'base') {
      maxDays += 1;
    }
    if (interior === 'yes' && treatment === 'polish') {
      maxDays = Math.max(maxDays, 2);
    }

    return currentLang === 'en'
      ? `${minDays}–${maxDays} days`
      : `${minDays}–${maxDays} giornate`;
  }

  function updateEstimatorSummary() {
    const v = getSelectedLabel('vehicle');
    const c = getSelectedLabel('condition');
    const t = getSelectedLabel('treatment');
    const i = getSelectedLabel('interior');

    const durEl = document.getElementById('est-duration');
    if (durEl) durEl.textContent = computeDuration(v.val, c.val, t.val, i.val);

    const sv = document.getElementById('sum-vehicle');
    const sc = document.getElementById('sum-condition');
    const st = document.getElementById('sum-service');
    const si = document.getElementById('sum-interior');

    if (sv) sv.textContent = v.text;
    if (sc) sc.textContent = c.text;
    if (st) st.textContent = t.text;
    if (si) si.textContent = i.text;
  }

  // Mobile Menu
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const open = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', open ? 'false' : 'true');
      mobileDrawer.hidden = open;
    });
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menuToggle.setAttribute('aria-expanded', 'false');
        mobileDrawer.hidden = true;
      });
    });
  }

  // Language buttons
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.getAttribute('data-lang'));
    });
  });

  // Estimator live changes
  const estForm = document.getElementById('estimator-form');
  if (estForm) {
    estForm.querySelectorAll('input[type="radio"]').forEach((input) => {
      input.addEventListener('change', updateEstimatorSummary);
    });

    estForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const errEl = document.getElementById('form-error');
      const nameVal = document.getElementById('client-name').value.trim();
      const carVal = document.getElementById('client-car').value.trim();
      const notesVal = document.getElementById('client-notes').value.trim();

      if (!nameVal || !carVal) {
        errEl.textContent = dict[currentLang]['est.errRequired'];
        errEl.hidden = false;
        if (!nameVal) document.getElementById('client-name').focus();
        else document.getElementById('client-car').focus();
        return;
      }
      errEl.hidden = true;

      const v = getSelectedLabel('vehicle');
      const c = getSelectedLabel('condition');
      const t = getSelectedLabel('treatment');
      const i = getSelectedLabel('interior');
      const dur = computeDuration(v.val, c.val, t.val, i.val);

      const subject = currentLang === 'en'
        ? `Detailing Assessment Request — ${carVal}`
        : `Richiesta valutazione detailing — ${carVal}`;

      const bodyLines = currentLang === 'en'
        ? [
            'Hello Ignazio,',
            '',
            'I would like to request a detailing assessment at Detailing Center Diaz:',
            `- Name: ${nameVal}`,
            `- Vehicle: ${carVal} (${v.text})`,
            `- Paint condition: ${c.text}`,
            `- Treatment: ${t.text}`,
            `- Interior detailing: ${i.text}`,
            `- Indicative bay time shown: ${dur}`,
            notesVal ? `- Notes: ${notesVal}` : null,
            '',
            '(I can attach 4 daylight photos of the vehicle upon reply.)'
          ].filter((x) => x !== null)
        : [
            'Ciao Ignazio,',
            '',
            'Vorrei richiedere una valutazione presso Detailing Center Diaz:',
            `- Nome: ${nameVal}`,
            `- Vettura: ${carVal} (${v.text})`,
            `- Stato vernice: ${c.text}`,
            `- Intervento: ${t.text}`,
            `- Cura abitacolo: ${i.text}`,
            `- Fermo indicativo stimato: ${dur}`,
            notesVal ? `- Note: ${notesVal}` : null,
            '',
            '(Allego o invio volentieri 4 foto alla luce del giorno per una stima più precisa.)'
          ].filter((x) => x !== null);

      const bodyText = bodyLines.join('\n');
      const mailtoHref = `mailto:${EMAIL_TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;

      const previewBox = document.getElementById('mailto-preview');
      const bodyBox = document.getElementById('mailto-body-preview');
      const directLink = document.getElementById('mailto-direct-link');
      if (previewBox && bodyBox && directLink) {
        bodyBox.textContent = bodyText;
        directLink.setAttribute('href', mailtoHref);
        previewBox.hidden = false;
      }

      window.location.href = mailtoHref;
    });
  }

  // Before / After Sliders
  document.querySelectorAll('[data-compare]').forEach((wrap) => {
    const slider = wrap.querySelector('.compare-slider');
    if (!slider) return;
    const sync = () => {
      wrap.style.setProperty('--pos', `${slider.value}%`);
    };
    slider.addEventListener('input', sync);
    sync();
  });

  // Subtle reveal on scroll (resilient to fast jumps and anchor navigation)
  const reveals = Array.from(document.querySelectorAll('.reveal'));
  function revealInOrAboveViewport() {
    const cutoff = (window.innerHeight || 900) + 140;
    reveals.forEach((el) => {
      if (el.classList.contains('is-visible')) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= cutoff) {
        el.classList.add('is-visible');
      }
    });
  }

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '0px 0px 140px 0px' }
    );
    reveals.forEach((el) => io.observe(el));
    window.addEventListener('scroll', revealInOrAboveViewport, { passive: true });
    window.addEventListener('hashchange', () => setTimeout(revealInOrAboveViewport, 60));
    revealInOrAboveViewport();
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  applyLanguage(currentLang);
})();
