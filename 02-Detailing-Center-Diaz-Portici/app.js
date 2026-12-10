(() => {
  'use strict';

  const STORAGE_KEY = 'dcd_v2_lang';
  const WA_NUMBER = '39081476890';
  const EMAIL_TO = 'igny83@hotmail.it';

  const dict = {
    it: {
      'skip': 'Vai al contenuto principale',
      'top.reviews': '4,3/5 su Google (167 recensioni)',
      'top.cert': 'Certified #Labocosmetica & Corso PPF MA-FRA',
      'brand.tagline': 'Il Centro di Bellezza della tua Auto',
      'nav.wash': 'Lavaggio & Vapore',
      'nav.ba': 'Prima / Dopo',
      'nav.protect': 'Ceramic & PPF',
      'nav.special': 'Restauro',
      'nav.reels': 'Reels',
      'nav.contact': 'Sede',
      'nav.cta': 'Prenota su WhatsApp',

      'hero.badge': '@detailingcenterdiaz · 20.9K Follower · 2.276+ Lavori Reali',
      'hero.title': 'QUESTA NON È UNA PULIZIA.<br /><span>È IL CENTRO DI BELLEZZA</span> DELLA TUA AUTO.',
      'hero.lead': 'A Portici (Napoli), lo studio guidato da <strong>Ignazio Pignalosa</strong> unisce lavaggio detailing zero-swirl con asciugatura a soffiatore, interni smontati e sanificati a vapore 180°, lucidatura, nanoceramica <strong>#Labocosmetica</strong> e <strong>PPF certificato MA-FRA</strong>.',
      'hero.ctaPrimary': 'Calcola Preventivo su WhatsApp',
      'hero.ctaSecondary': 'Guarda i Prima / Dopo Reali',
      'hero.m1': 'Lavori Documentati',
      'hero.m2': 'Community Instagram',
      'hero.m3': 'Vapore Secco & Estrazione',
      'hero.m4': '167 Recensioni Google',
      'hero.capTag': 'IN SEDE · VIA ARMANDO DIAZ 136/138',
      'hero.capTitle': 'Ignazio Pignalosa · Ferrari Roma in lavorazione',
      'hero.capLink': 'Post IG ↗',
      'hero.floatTitle': 'Lamborghini Urus · Foam & Brush',
      'hero.floatSub': 'Zero graffi su griglie, loghi e sensori',

      'wash.eyebrow': '01 · AUTOLAVAGGIO DETAILING & VAPORE 180°',
      'wash.title': 'ACQUA, SCHIUMA ATTIVA E VAPORE A 180°.<br />ZERO SPAZZOLE, ZERO SWIRL.',
      'wash.intro': 'Dalla city car di tutti i giorni alle supercar: ogni lavaggio in Via Diaz usa chimica bilanciata #Labocosmetica, pennelli morbidi per fessure e asciugatura ad aria forzata senza contatto.',
      'wash.p1Badge': 'ESTERNO & VETRI',
      'wash.p1Title': 'Lavaggio Detailing, Soffiatore & Tergicristallo Chimico',
      'wash.p1Desc': 'Prelavaggio snow-foam, pulizia profonda cerchi e pinze freno, pennelli dedicati su griglie e stemmi. Asciugamo ogni fessura con il <strong>soffiatore ad aria</strong> per evitare micro-graffi e applichiamo il trattamento idrorepellente sui cristalli: sotto la pioggia l\'acqua scivola via da sola.',
      'wash.p1b1': 'Lavaggio manuale a due secchi & decontaminazione ferrosa',
      'wash.p1b2': 'Asciugatura zero-contatto con soffiatore professionale',
      'wash.p1b3': 'Trattamento anti-pioggia "Tergicristallo Chimico"',
      'wash.p2Title': 'Interni a Vapore 180° & Iniezione / Estrazione (Sedili Smontati)',
      'wash.p2Desc': '<em>"Pensavi fosse solo sporco?"</em> Quando serve andiamo fino in fondo: <strong>smontiamo i sedili</strong> per liberare binari e moquette, sciogliamo macchie, nicotina, sudore e aloni con vapore a 180° e aspiriamo lo sporco in profondità dalle fibre, non solo in superficie.',
      'wash.p2b1': 'Smontaggio sedili completo per accesso totale all\'abitacolo',
      'wash.p2b2': 'Lavaggio tappezzeria a iniezione/estrazione + vapore 180°',
      'wash.p2b3': 'Nutrizione pelle opaca naturale e abbattimento odori',
      'wash.p3Badge': 'VANO MOTORE SICURO',
      'wash.p3Title': 'Sanificazione Vano Motore a Vapore 180°',
      'wash.p3Desc': '<strong>Niente acqua ad alta pressione. Niente chimici aggressivi.</strong> Il getto controllato di vapore secco a 180° scioglie grasso, trasudazioni d\'olio e polvere incrostata rispettando cablaggi, guarnizioni, plastiche e centraline elettroniche.',
      'wash.p3b1': 'Zero rischi per sensori, alternatore e centraline ECU',
      'wash.p3b2': 'Rimozione grasso e residui oleosi in punti nascosti',
      'wash.p3b3': 'Dressing protettivo antistatico su plastiche e manicotti',

      'ba.eyebrow': '02 · PROVE REALI DAL NOSTRO BOX DI PORTICI',
      'ba.title': 'TRASCINA IL CURSORE: IL COLORE VERO SOTTO ANNI DI SPORCO.',
      'ba.intro': 'Nessuna foto stock: questi sono lavori reali eseguiti da Ignazio Pignalosa e pubblicati su <strong>@detailingcenterdiaz</strong>. Scorri il divisore per vedere la differenza.',
      'ba.before': 'PRIMA',
      'ba.after': 'DOPO DCD',
      'ba.c1Title': '"Sembrava grigia e spenta… in realtà il tessuto era AZZURRO."',
      'ba.c1Desc': 'Anni di polvere, sudore e macchie avevano coperto il colore originale. Con estrazione profonda e vapore siamo entrati nella fibra riportando i sedili allo stato d\'origine.',
      'ba.c2Title': '"Era messa male male male. Il proprietario ci ha chiesto di farla rinascere."',
      'ba.c2Desc': 'Rimozione completa di ingiallimento da nicotina e macchie organiche stratificate su inserti chiari delicati, con igienizzazione batterica completa.',
      'ba.engKicker': 'ANCHE SOTTO IL COFANO · IL VALORE SI VEDE NEL RISULTATO',
      'ba.engTitle': 'I tuoi sedili o il tuo vano motore sono in queste condizioni?',
      'ba.engDesc': 'Mandaci adesso una foto su WhatsApp: Ignazio ti risponde direttamente dicendoti se si può recuperare, con quali tempi e il preventivo preciso.',
      'ba.engCta': 'Invia una foto su WhatsApp (081 476890)',

      'prot.eyebrow': '03 · LUCIDATURA, NANOCERAMICA & PELLICOLA PPF',
      'prot.title': 'FINITURA A SPECCHIO E SCUDO AUTORIPARANTE PER SUPERCAR E AUTO NUOVE.',
      'prot.intro': 'Selezionati da <strong>#Labocosmetica</strong> anche per la cura delle vetture al <em>Supercar Owners Circle 2024</em> e certificati <strong>Corso PPF MA-FRA</strong>.',
      'prot.vidBadge': 'EFFETTO SPECCHIO & IDROFOBICITÀ',
      'prot.vidTitle': 'Lucidatura Correttiva & Coating Nanoceramico #Labocosmetica',
      'prot.vidDesc': 'Eliminiamo graffi da autolavaggio a rulli, ologrammi e opacità sotto lampade d\'ispezione Scangrip, sigillando il trasparente contro raggi UV, salsedine vesuviana, piogge acide e contaminazioni.',
      'prot.ppfKicker': 'CORSO PPF MA-FRA CERTIFIED',
      'prot.ppfTitle': 'PPF Carrozzeria & PPF Display ("Si ripara da sola")',
      'prot.ppfDesc': 'Pellicola poliuretanica trasparente anti-sassolini, strusciate e micro-graffi che si rigenera col calore. Disponibile per frontale, full-body, fari e schermi touch interni.',
      'prot.socKicker': 'LABOCOSMETICA OFFICIAL COLLAB',
      'prot.socTitle': 'Esperienza su Ferrari, Lamborghini & Collezioni',
      'prot.socDesc': 'Ringraziati pubblicamente da <em>@labocosmetica_official</em> per la cura delle hypercar al <strong>Supercar Owners Circle 2024</strong>: la stessa mano artigiana che lavora ogni giorno sulla tua auto a Portici.',

      'spec.eyebrow': '04 · REPARTO RESTAURO & PERSONALIZZAZIONE',
      'spec.title': 'VOLANTE CONSUMATO, CIELO SCOLLATO O BOLLI DA PARCHEGGIO? RISOLVIAMO IN SEDE.',
      'spec.intro': 'Tutti i servizi specialistici presenti nelle nostre storie in evidenza per ridare valore estetico e commerciale alla tua vettura.',
      'spec.steerCap': 'Ricopertura volante in pelle nuova su misura',
      'spec.s1Title': 'Ricopertura Volante',
      'spec.s1Desc': 'Rivestimento artigianale in pelle liscia o traforata per volanti spellati, lucidi o usurati dal tempo, con cuciture personalizzabili.',
      'spec.s2Title': 'Ripristino Stoffa Cielo',
      'spec.s2Desc': 'Sostituzione completa del tessuto cielo auto scollato o cadente con materiali accoppiati resistenti al calore estivo.',
      'spec.s3Title': 'Oscuramento Vetri',
      'spec.s3Desc': 'Applicazione pellicole oscuranti omologate con certificazione: meno calore in abitacolo, protezione UV e look sportivo.',
      'spec.s4Title': 'Car Wrapping & Dettagli',
      'spec.s4Desc': 'Cambio colore, tetto nero lucido, chrome-delete su modanature e personalizzazione con pellicole cast professionali.',
      'spec.s5Title': 'Servizio Levabolli (PDR)',
      'spec.s5Desc': 'Rimozione di piccole ammaccature da sportellate o grandine mantenendo intatta la vernice originale di fabbrica e risparmiando tempi di carrozzeria.',

      'reels.eyebrow': '05 · DIRETTAMENTE DA @DETAILINGCENTERDIAZ',
      'reels.title': 'OLTRE 1,2 MILIONI DI VISUALIZZAZIONI SUI NOSTRI REELS.',
      'reels.ctaAll': 'Vedi tutti i 2.276+ post su Instagram ↗',
      'reels.r1Title': 'Pulizia Profonda delle Sedute Smontate',
      'reels.r2Title': 'Lamborghini Urus · Amore, Passione e Dettaglio',
      'reels.r3Title': 'Guarda Come Rinasce Questo Vano Motore',
      'reels.r4Title': '"Cliente Felice: Questo è il Nostro Premio"',
      'reels.watch': 'Guarda il Reel su IG →',

      'est.eyebrow': '06 · PREVENTIVO RAPIDO WHATSAPP (081 476890)',
      'est.title': 'CONFIGURA IL TRATTAMENTO E SCRIVI DIRETTAMENTE A IGNAZIO.',
      'est.intro': 'Seleziona il tipo di auto e uno o più servizi: prepariamo il messaggio già ordinato per il WhatsApp ufficiale di Detailing Center Diaz, così ricevi subito tempi e preventivo.',
      'est.s1': '1. Seleziona la categoria della tua auto',
      'est.vCity': 'City Car / Utilitaria',
      'est.vSedan': 'Berlina / Compatta',
      'est.vSuv': 'SUV / Crossover',
      'est.vSuper': 'Supercar / Sportiva',
      'est.s2': '2. Quali servizi ti interessano? (puoi sceglierne più di uno)',
      'est.svWash': 'Lavaggio Detailing & Soffiatore',
      'est.svWashSub': 'Snow foam, cerchi, pennelli + zero swirl',
      'est.svInt': 'Interni a Vapore 180° & Sedili',
      'est.svIntSub': 'Iniezione/estrazione + smontaggio se necessario',
      'est.svEng': 'Vano Motore a Vapore 180°',
      'est.svEngSub': 'Zero acqua a pressione, sicuro per ECU',
      'est.svCer': 'Lucidatura & Ceramic #Labocosmetica',
      'est.svCerSub': 'Rimozione graffi/swirl + protezione duratura',
      'est.svPpf': 'Pellicola PPF & PPF Display',
      'est.svPpfSub': 'Scudo autoriparante certificato MA-FRA',
      'est.svRes': 'Volante / Cielo / Vetri / Levabolli',
      'est.svResSub': 'Restauro interni, oscuramento o wrapping',
      'est.s3': '3. Stato attuale e modello della vettura',
      'est.cNorm': 'Manutenzione / Buono stato',
      'est.cMed': 'Macchie o swirl visibili',
      'est.cExt': 'Ripristino profondo / Estremo',
      'est.carLabel': 'Marca e modello auto *',
      'est.nameLabel': 'Il tuo nome',
      'est.notesLabel': 'Note aggiuntive (opzionale)',
      'est.submitWa': 'Invia Richiesta su WhatsApp',
      'est.submitEmail': 'Oppure invia per Email',
      'est.sumKicker': 'RIEPILOGO TRATTAMENTO DCD',
      'est.timeLabel': 'Fermo tecnico stimato in sede:',
      'est.timeNote': 'Include asciugatura controllata e verifica finale sotto luci d\'ispezione. Il prezzo esatto viene confermato da Ignazio in base alle foto o visione dal vivo.',
      'est.lblVeh': 'Categoria',
      'est.lblCond': 'Condizione',
      'est.lblSrv': 'Servizi selezionati',
      'est.directWaLink': 'Apri chat diretta WhatsApp →',
      'est.errNoService': 'Seleziona almeno un servizio prima di inviare la richiesta.',
      'est.errNoCar': 'Inserisci marca e modello della tua auto (es. Fiat 500, Audi Q3).',

      'about.eyebrow': 'IL FONDATORE',
      'about.quote': '"Fai quello che ami e non lavorerai un giorno della tua vita: amore, passione, dedizione ed esperienza per la cura della tua auto, dalla city car di famiglia alla supercar."',
      'about.gReviews': '167 Recensioni Google ↗',
      'faq.eyebrow': 'DOMANDE FREQUENTI IN SEDE',
      'faq.title': 'Tutto quello che ci chiedete prima di prenotare.',
      'faq.q1': 'Smontate davvero i sedili per lavare gli interni?',
      'faq.a1': 'Sì: nei ripristini profondi smontiamo i sedili in sicurezza per igienizzare a vapore 180° ed estrazione anche la moquette sottostante e le guide, restituendo l\'abitacolo completamente asciutto e privo di odori.',
      'faq.q2': 'Il lavaggio vano motore a vapore può dare problemi all\'elettronica?',
      'faq.a2': 'No, proprio perché non usiamo idropulitrici ad alta pressione né sgrassatori aggressivi: il vapore a 180° scioglie olio e sporco in modo mirato senza bagnare centraline, connettori o sensori.',
      'faq.q3': 'Come faccio a sapere il prezzo esatto per la mia auto?',
      'faq.a3': 'Ogni vettura ha dimensioni e condizioni diverse. Ti basta inviarci modello e 2–3 foto su WhatsApp allo 081 476890 (oppure passare in Via Armando Diaz 136/138 a Portici per una visione gratuita).',
      'faq.q4': 'Il numero fisso 081 476890 funziona anche su WhatsApp?',
      'faq.a4': 'Sì! Il nostro numero 081 476890 è attivo sia per le telefonate in studio sia come account ufficiale WhatsApp Business per inviare foto, video e prenotare appuntamenti.',

      'loc.eyebrow': '07 · DOVE SIAMO A PORTICI (NAPOLI)',
      'loc.sub': '80055 Portici (NA) · A pochi minuti dall\'uscita autostradale Portici-Ercolano.',
      'loc.callNow': 'Chiama ora',
      'loc.hoursLbl': 'Ricevimento',
      'loc.hoursVal': 'Su appuntamento in sede o via WhatsApp',
      'loc.mapsBtn': 'Avvia Navigatore Google Maps',
      'loc.revBtn': 'Leggi le 167 Recensioni ★',
      'loc.osmLink': 'Apri Posizione Esatta su Google Maps ↗',
      'footer.credit': 'Progetto web su misura realizzato da',
      'mob.call': 'Chiama 081',
      'mob.quote': 'Preventivo'
    },
    en: {
      'skip': 'Skip to main content',
      'top.reviews': '4.3/5 on Google (167 reviews)',
      'top.cert': 'Certified #Labocosmetica & MA-FRA PPF Course',
      'brand.tagline': 'The Beauty Center for Your Car',
      'nav.wash': 'Wash & 180° Steam',
      'nav.ba': 'Before / After',
      'nav.protect': 'Ceramic & PPF',
      'nav.special': 'Restoration',
      'nav.reels': 'Reels',
      'nav.contact': 'Studio',
      'nav.cta': 'Book via WhatsApp',

      'hero.badge': '@detailingcenterdiaz · 20.9K Followers · 2,276+ Real Jobs',
      'hero.title': 'THIS IS NOT A BASIC WASH.<br /><span>IT\'S THE BEAUTY CENTER</span> FOR YOUR CAR.',
      'hero.lead': 'In Portici (Naples), <strong>Ignazio Pignalosa\'s</strong> studio combines swirl-free detailing washes with air-blower drying, seat-out 180° steam sanitization, paint correction, <strong>#Labocosmetica</strong> ceramic coatings, and <strong>MA-FRA certified PPF</strong>.',
      'hero.ctaPrimary': 'Build Quote on WhatsApp',
      'hero.ctaSecondary': 'See Real Before / After Work',
      'hero.m1': 'Documented Jobs',
      'hero.m2': 'Instagram Community',
      'hero.m3': 'Dry Steam & Extraction',
      'hero.m4': '167 Google Reviews',
      'hero.capTag': 'IN OUR BAY · VIA ARMANDO DIAZ 136/138',
      'hero.capTitle': 'Ignazio Pignalosa · Ferrari Roma in the studio',
      'hero.capLink': 'IG Post ↗',
      'hero.floatTitle': 'Lamborghini Urus · Foam & Brush',
      'hero.floatSub': 'Zero scratches on grilles, badges, and sensors',

      'wash.eyebrow': '01 · DETAILING CAR WASH & 180° STEAM',
      'wash.title': 'ACTIVE SNOW FOAM & 180° DRY STEAM.<br />ZERO BRUSH ROLLERS, ZERO SWIRLS.',
      'wash.intro': 'From daily city cars to supercars: every wash at Via Diaz uses pH-balanced #Labocosmetica chemistry, soft detail brushes, and touchless forced-air drying.',
      'wash.p1Badge': 'EXTERIOR & GLASS',
      'wash.p1Title': 'Detailing Wash, Air-Blower Drying & Hydrophobic Glass',
      'wash.p1Desc': 'Snow-foam pre-wash, deep wheel and caliper cleaning, and soft brush work around grilles and emblems. We dry every crevice with a <strong>touchless air blower</strong> to prevent swirls and apply our rain-repellent glass coating.',
      'wash.p1b1': 'Two-bucket hand wash & iron fallout decontamination',
      'wash.p1b2': 'Zero-contact forced-air blower drying',
      'wash.p1b3': 'Rain-repellent "Chemical Wiper" windshield coating',
      'wash.p2Title': '180° Steam Interiors & Injection / Extraction (Seats Removed)',
      'wash.p2Desc': '<em>"Thought it was just surface dirt?"</em> When needed, we <strong>unbolt and remove the seats</strong> to clear rails and carpets, break down stains, nicotine, and odors with 180° steam, and extract dirt deep from the fibers.',
      'wash.p2b1': 'Full seat removal for complete cabin & carpet access',
      'wash.p2b2': 'Deep injection/extraction upholstery wash + 180° steam',
      'wash.p2b3': 'Natural matte leather conditioning & odor elimination',
      'wash.p3Badge': 'SAFE ENGINE BAY',
      'wash.p3Title': '180° Steam Engine Bay Sanitization',
      'wash.p3Desc': '<strong>No high-pressure water jets. No harsh degreasers.</strong> Controlled 180° dry steam dissolves caked oil and grease while protecting wiring looms, seals, plastics, and electronic ECUs.',
      'wash.p3b1': 'Zero risk to sensors, alternators, and ECU modules',
      'wash.p3b2': 'Dissolves grease and oil residue in tight crevices',
      'wash.p3b3': 'Anti-static protective dressing on plastics and hoses',

      'ba.eyebrow': '02 · REAL PROOF FROM OUR PORTICI BAY',
      'ba.title': 'DRAG THE SLIDER: TRUE COLOR BENEATH YEARS OF GRIME.',
      'ba.intro': 'Zero stock photos: these are real restorations performed by Ignazio Pignalosa and shared on <strong>@detailingcenterdiaz</strong>. Drag the divider to compare.',
      'ba.before': 'BEFORE',
      'ba.after': 'AFTER DCD',
      'ba.c1Title': '"It looked dull grey… the fabric was actually SKY BLUE."',
      'ba.c1Desc': 'Years of dust, sweat, and stains had hidden the true upholstery color. Deep extraction + 180° steam pulled grime out from inside the fibers.',
      'ba.c2Title': '"In terrible shape. The owner asked us to bring it back to life."',
      'ba.c2Desc': 'Complete removal of heavy yellowing and layered organic stains on delicate white seat inserts, paired with full antibacterial sanitization.',
      'ba.engKicker': 'UNDER THE HOOD TOO · VALUE SHOWS IN THE RESULT',
      'ba.engTitle': 'Are your seats or engine bay in similar condition?',
      'ba.engDesc': 'Send us a quick photo on WhatsApp right now: Ignazio replies directly with recovery feasibility, timeframe, and a tailored quote.',
      'ba.engCta': 'Send a photo on WhatsApp (081 476890)',

      'prot.eyebrow': '03 · PAINT CORRECTION, CERAMIC & PPF',
      'prot.title': 'MIRROR GLOSS & SELF-HEALING ARMOR FOR SUPERCARS AND DAILY DRIVERS.',
      'prot.intro': 'Selected by <strong>#Labocosmetica</strong> to care for hypercars at <em>Supercar Owners Circle 2024</em> and certified by <strong>MA-FRA PPF Course</strong>.',
      'prot.vidBadge': 'MIRROR CLARITY & HYDROPHOBICS',
      'prot.vidTitle': 'Multi-Stage Polishing & #Labocosmetica Nanoceramic Coating',
      'prot.vidDesc': 'We level wash swirls, holograms, and oxidation under Scangrip inspection lights, sealing clearcoat against UV rays, coastal salt air, and road grime.',
      'prot.ppfKicker': 'MA-FRA PPF COURSE CERTIFIED',
      'prot.ppfTitle': 'Exterior PPF & Display PPF ("Heals Itself With Heat")',
      'prot.ppfDesc': 'Optically clear polyurethane film that stops stone chips and light scratches, self-healing under warmth. Available for front ends, full body, headlights, and touchscreens.',
      'prot.socKicker': 'LABOCOSMETICA OFFICIAL COLLAB',
      'prot.socTitle': 'Trusted on Ferrari, Lamborghini & Collector Cars',
      'prot.socDesc': 'Publicly thanked by <em>@labocosmetica_official</em> for restoring gloss at <strong>Supercar Owners Circle 2024</strong>: the exact same hands caring for your car in Portici.',

      'spec.eyebrow': '04 · RESTORATION & CUSTOMIZATION BAY',
      'spec.title': 'WORN STEERING WHEEL, SAGGING HEADLINER, OR DOOR DINGS? DONE IN-HOUSE.',
      'spec.intro': 'Every specialty service featured in our Instagram Story Highlights to restore cabin comfort and resale value.',
      'spec.steerCap': 'Custom new leather steering wheel re-upholstery',
      'spec.s1Title': 'Steering Wheel Re-Upholstery',
      'spec.s1Desc': 'Hand-stitched smooth or perforated leather replacement for peeling, shiny, or worn steering wheels.',
      'spec.s2Title': 'Headliner Fabric Replacement',
      'spec.s2Desc': 'Complete replacement of sagging or detached roof liner fabric using heat-resistant OEM-grade materials.',
      'spec.s3Title': 'Certified Window Tinting',
      'spec.s3Desc': 'Homologated solar and privacy window films with certificate: cooler cabin, UV blocking, and clean styling.',
      'spec.s4Title': 'Car Wrapping & Trim Styling',
      'spec.s4Desc': 'Full color wraps, gloss-black roofs, chrome-delete accents, and interior trim wrapping with cast films.',
      'spec.s5Title': 'Paintless Dent Repair (PDR)',
      'spec.s5Desc': 'Removal of parking dings and hail dents without repainting, preserving factory clearcoat and saving bodyshop downtime.',

      'reels.eyebrow': '05 · STRAIGHT FROM @DETAILINGCENTERDIAZ',
      'reels.title': 'OVER 1.2 MILLION VIEWS ACROSS OUR STUDIO REELS.',
      'reels.ctaAll': 'Explore all 2,276+ posts on Instagram ↗',
      'reels.r1Title': 'Deep Cleaning Removed Cabin Seats',
      'reels.r2Title': 'Lamborghini Urus · Passion & Brush Detailing',
      'reels.r3Title': 'Watch This Engine Bay Come Back to Life',
      'reels.r4Title': '"Happy Client: That Is Our Real Trophy"',
      'reels.watch': 'Watch Reel on IG →',

      'est.eyebrow': '06 · FAST WHATSAPP QUOTE BUILDER (081 476890)',
      'est.title': 'CONFIGURE YOUR TREATMENT & MESSAGE IGNAZIO DIRECTLY.',
      'est.intro': 'Pick your vehicle category and one or more services: we format a clean message ready for Detailing Center Diaz\'s official WhatsApp Business.',
      'est.s1': '1. Select your vehicle category',
      'est.vCity': 'City Car / Compact',
      'est.vSedan': 'Sedan / Hatchback',
      'est.vSuv': 'SUV / Crossover',
      'est.vSuper': 'Supercar / Sports',
      'est.s2': '2. Which services do you need? (select one or more)',
      'est.svWash': 'Detailing Wash & Air-Blower Dry',
      'est.svWashSub': 'Snow foam, wheels, brushes + swirl-free dry',
      'est.svInt': '180° Steam Interior & Seats',
      'est.svIntSub': 'Deep extraction + seat removal if needed',
      'est.svEng': '180° Steam Engine Bay',
      'est.svEngSub': 'Zero high-pressure water, ECU-safe',
      'est.svCer': 'Polishing & #Labocosmetica Ceramic',
      'est.svCerSub': 'Swirl removal + long-term nanotech shield',
      'est.svPpf': 'PPF Film & Display PPF',
      'est.svPpfSub': 'MA-FRA certified self-healing armor',
      'est.svRes': 'Wheel Leather / Headliner / Tint / PDR',
      'est.svResSub': 'Cabin restoration, tinting, or wrapping',
      'est.s3': '3. Current condition & vehicle model',
      'est.cNorm': 'Routine care / Good state',
      'est.cMed': 'Visible stains or swirls',
      'est.cExt': 'Deep / Extreme restoration',
      'est.carLabel': 'Car make & model *',
      'est.nameLabel': 'Your name',
      'est.notesLabel': 'Extra notes (optional)',
      'est.submitWa': 'Send Request on WhatsApp',
      'est.submitEmail': 'Or send via Email',
      'est.sumKicker': 'DCD TREATMENT SUMMARY',
      'est.timeLabel': 'Estimated studio bay time:',
      'est.timeNote': 'Includes controlled drying and final Scangrip light inspection. Exact pricing is confirmed by Ignazio via photos or in-person inspection.',
      'est.lblVeh': 'Category',
      'est.lblCond': 'Condition',
      'est.lblSrv': 'Selected services',
      'est.directWaLink': 'Open direct WhatsApp chat →',
      'est.errNoService': 'Please select at least one service before sending.',
      'est.errNoCar': 'Please enter your car make and model (e.g. Fiat 500, Audi Q3).',

      'about.eyebrow': 'THE FOUNDER',
      'about.quote': '"Do what you love and you\'ll never work a day in your life: love, passion, dedication, and craft for your car—from the family city car to a supercar."',
      'about.gReviews': '167 Google Reviews ↗',
      'faq.eyebrow': 'STUDIO FAQ',
      'faq.title': 'Common questions before booking your car.',
      'faq.q1': 'Do you actually remove the seats for interior cleaning?',
      'faq.a1': 'Yes: for deep restorations we safely unbolt the seats to steam at 180° and extract the underlying carpet and rails, returning the cabin bone-dry and odor-free.',
      'faq.q2': 'Is 180° steam engine cleaning safe for modern electronics?',
      'faq.a2': 'Completely. Because we avoid high-pressure water lances and harsh degreasers, targeted 180° dry steam melts grease without soaking ECUs, wiring, or sensors.',
      'faq.q3': 'How do I get an exact price for my car?',
      'faq.a3': 'Every car varies by size and state. Simply WhatsApp your model and 2–3 photos to +39 081 476890 (or stop by Via Armando Diaz 136/138 in Portici for a free inspection).',
      'faq.q4': 'Does the 081 476890 landline number really work on WhatsApp?',
      'faq.a4': 'Yes! Our +39 081 476890 studio line is verified on WhatsApp Business so you can send photos, videos, and book directly in one tap.',

      'loc.eyebrow': '07 · VISIT OUR STUDIO IN PORTICI (NAPLES)',
      'loc.sub': '80055 Portici (NA) · Minutes from the Portici-Ercolano highway exit.',
      'loc.callNow': 'Call now',
      'loc.hoursLbl': 'Bookings',
      'loc.hoursVal': 'By appointment in-studio or via WhatsApp',
      'loc.mapsBtn': 'Open Google Maps Directions',
      'loc.revBtn': 'Read 167 Google Reviews ★',
      'loc.osmLink': 'Open Exact Pin on Google Maps ↗',
      'footer.credit': 'Custom web experience engineered by',
      'mob.call': 'Call 081',
      'mob.quote': 'Quote'
    }
  };

  const HTML_KEYS = new Set([
    'hero.title',
    'hero.lead',
    'wash.title',
    'wash.p1Desc',
    'wash.p2Desc',
    'wash.p3Desc',
    'ba.intro',
    'prot.intro',
    'prot.socDesc'
  ]);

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
      if (HTML_KEYS.has(key)) {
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

    const carIn = document.getElementById('car-model');
    const nameIn = document.getElementById('client-name');
    const noteIn = document.getElementById('client-notes');
    if (carIn && nameIn && noteIn) {
      if (currentLang === 'en') {
        carIn.placeholder = 'e.g. Fiat 500X / Audi A3 / Porsche Macan';
        nameIn.placeholder = 'e.g. Salvatore';
        noteIn.placeholder = 'e.g. Stained light seats, looking for availability...';
      } else {
        carIn.placeholder = 'es. Fiat 500X / Audi A3 / Porsche Macan';
        nameIn.placeholder = 'es. Salvatore';
        noteIn.placeholder = 'es. Sedili chiari macchiati, vorrei sapere tempi e disponibilità...';
      }
    }

    syncConfigurator();
  }

  function getRadioLabel(name) {
    const input = document.querySelector(`input[name="${name}"]:checked`);
    if (!input) return { val: '', text: '' };
    const strong = input.parentElement.querySelector('strong');
    const span = input.parentElement.querySelector('span');
    return {
      val: input.value,
      text: strong ? strong.textContent.trim() : (span ? span.textContent.trim() : input.value)
    };
  }

  function getSelectedServices() {
    const boxes = Array.from(document.querySelectorAll('input[name="service"]:checked'));
    return boxes.map((cb) => {
      const strong = cb.parentElement.querySelector('strong');
      return {
        val: cb.value,
        hours: Number(cb.getAttribute('data-hours') || 3),
        text: strong ? strong.textContent.trim() : cb.value
      };
    });
  }

  function formatDuration(totalHours, conditionVal, vehicleVal) {
    if (totalHours === 0) {
      return currentLang === 'en' ? 'Select a service' : 'Seleziona un servizio';
    }
    let mult = 1;
    if (conditionVal === 'extreme') mult *= 1.28;
    if (conditionVal === 'normal') mult *= 0.88;
    if (vehicleVal === 'suv' || vehicleVal === 'supercar') mult *= 1.15;

    const h = Math.round(totalHours * mult);
    if (h <= 3) return currentLang === 'en' ? '2–3 hours' : '2–3 ore';
    if (h <= 5) return currentLang === 'en' ? 'Half day (4–5h)' : 'Mezza giornata (4–5h)';
    if (h <= 11) return currentLang === 'en' ? '1 full day' : '1 giornata';
    if (h <= 20) return currentLang === 'en' ? '1–2 days' : '1–2 giornate';
    if (h <= 30) return currentLang === 'en' ? '2–3 days' : '2–3 giornate';
    return currentLang === 'en' ? '3–4 days' : '3–4 giornate';
  }

  function buildInquiryMessage() {
    const veh = getRadioLabel('vehicle');
    const cond = getRadioLabel('condition');
    const services = getSelectedServices();
    const carModel = (document.getElementById('car-model')?.value || '').trim();
    const clientName = (document.getElementById('client-name')?.value || '').trim();
    const clientNotes = (document.getElementById('client-notes')?.value || '').trim();

    const totalHours = services.reduce((acc, s) => acc + s.hours, 0);
    const durText = formatDuration(totalHours, cond.val, veh.val);
    const srvList = services.length
      ? services.map((s) => s.text).join(' + ')
      : (currentLang === 'en' ? 'To be defined' : 'Da definire');

    const modelDisplay = carModel
      ? `${carModel} (${veh.text})`
      : `[${currentLang === 'en' ? 'Your car model' : 'Modello auto'}] (${veh.text})`;

    const lines = currentLang === 'en'
      ? [
          'Hi Ignazio! Coming from the DCD website 💎 I would like a quote for:',
          clientName ? `- Name: ${clientName}` : null,
          `- Car model: ${modelDisplay}`,
          `- Services: ${srvList}`,
          `- Condition: ${cond.text}`,
          `- Estimated bay time: ${durText}`,
          clientNotes ? `- Notes: ${clientNotes}` : null
        ].filter(Boolean)
      : [
          'Ciao Ignazio! Vengo dal sito DCD 💎 Vorrei un preventivo per:',
          clientName ? `- Nome: ${clientName}` : null,
          `- Modello auto: ${modelDisplay}`,
          `- Servizio richiesto: ${srvList}`,
          `- Condizione: ${cond.text}`,
          `- Fermo stimato: ${durText}`,
          clientNotes ? `- Note: ${clientNotes}` : null
        ].filter(Boolean);

    return {
      veh,
      cond,
      services,
      carModel,
      durText,
      srvList,
      message: lines.join('\n')
    };
  }

  function syncConfigurator() {
    const data = buildInquiryMessage();
    const durEl = document.getElementById('est-duration');
    const vehEl = document.getElementById('sum-vehicle');
    const condEl = document.getElementById('sum-condition');
    const srvEl = document.getElementById('sum-services');
    const prevEl = document.getElementById('wa-message-preview');
    const waAnchor = document.getElementById('wa-direct-anchor');

    if (durEl) durEl.textContent = data.durText;
    if (vehEl) vehEl.textContent = data.veh.text;
    if (condEl) condEl.textContent = data.cond.text;
    if (srvEl) srvEl.textContent = data.srvList;
    if (prevEl) prevEl.textContent = data.message;

    const waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(data.message)}`;
    if (waAnchor) waAnchor.setAttribute('href', waUrl);
    return { data, waUrl };
  }

  // Form listeners
  const cfgForm = document.getElementById('wa-config-form');
  const alertEl = document.getElementById('form-alert');

  function validateForm(data) {
    if (!data.services.length) {
      if (alertEl) {
        alertEl.textContent = dict[currentLang]['est.errNoService'];
        alertEl.hidden = false;
      }
      return false;
    }
    if (!data.carModel) {
      if (alertEl) {
        alertEl.textContent = dict[currentLang]['est.errNoCar'];
        alertEl.hidden = false;
      }
      document.getElementById('car-model')?.focus();
      return false;
    }
    if (alertEl) alertEl.hidden = true;
    return true;
  }

  if (cfgForm) {
    cfgForm.querySelectorAll('input').forEach((inp) => {
      inp.addEventListener('change', syncConfigurator);
      inp.addEventListener('input', syncConfigurator);
    });

    cfgForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const { data, waUrl } = syncConfigurator();
      if (!validateForm(data)) return;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }

  const emailBtn = document.getElementById('btn-email-fallback');
  if (emailBtn) {
    emailBtn.addEventListener('click', () => {
      const { data } = syncConfigurator();
      if (!validateForm(data)) return;
      const subject = currentLang === 'en'
        ? `DCD Quote Request — ${data.carModel}`
        : `Richiesta Preventivo DCD — ${data.carModel}`;
      window.location.href = `mailto:${EMAIL_TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(data.message)}`;
    });
  }

  // Mobile Drawer
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
      mobileDrawer.hidden = isOpen;
    });
    mobileDrawer.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        menuToggle.setAttribute('aria-expanded', 'false');
        mobileDrawer.hidden = true;
      });
    });
  }

  // Language buttons
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.getAttribute('data-lang')));
  });

  // Before / After Sliders
  document.querySelectorAll('[data-compare]').forEach((stage) => {
    const input = stage.querySelector('.compare-input');
    if (!input) return;
    const updatePos = () => stage.style.setProperty('--pos', `${input.value}%`);
    input.addEventListener('input', updatePos);
    updatePos();
  });

  // Respect prefers-reduced-motion on ambient video
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('video[autoplay]').forEach((v) => {
      v.pause();
      v.removeAttribute('autoplay');
    });
  }

  // Resilient Scroll Reveal
  const reveals = Array.from(document.querySelectorAll('.reveal'));
  function revealVisible() {
    const limit = (window.innerHeight || 900) + 140;
    reveals.forEach((el) => {
      if (el.classList.contains('is-visible')) return;
      if (el.getBoundingClientRect().top <= limit) {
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
    window.addEventListener('scroll', revealVisible, { passive: true });
    window.addEventListener('hashchange', () => setTimeout(revealVisible, 60));
    revealVisible();
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  applyLanguage(currentLang);
})();
