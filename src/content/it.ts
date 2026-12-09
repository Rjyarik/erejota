import type { Dict } from "./es";

export const it: Dict = {
  meta: {
    title: "ERRE JOTA | Agenzia creativa con IA a Valencia",
    description:
      "Agenzia creativa con IA a Valencia: annunci pubblicitari, video per i social, foto di prodotto, presentazioni e siti web. Le persone guidano ogni progetto, l’IA ne accelera la realizzazione. Inizia con un solo contenuto.",
  },
  email: {
    subject: "Abbiamo ricevuto il tuo brief",
    hi: "Ciao",
    told: "Ecco cosa ci hai raccontato:",
    next: "Il nostro team ti scriverà con una proposta su misura per te.",
  },
  nav: {
    prices: "Prezzi",
    formats: "Portfolio",
    pricing: "Come lavoriamo",
    faq: "FAQ",
    contact: "Contatti",
    cta: "Richiedi la tua proposta",
    menu: "Menu",
    close: "Chiudi",
    main_label: "Navigazione principale",
    lang_label: "Lingua",
  },
  hero: {
    h1_line1: "Il tuo reparto creativo",
    h1_prefix: "per",
    rotating: ["annunci", "Reels", "cataloghi", "presentazioni", "siti web"],
    marquee: [
      "annunci",
      "Reels",
      "TikTok",
      "Shorts",
      "spot di brand",
      "video per i social",
      "foto di prodotto",
      "cataloghi",
      "presentazioni",
      "presentazioni di vendita",
      "siti web",
      "landing page",
    ],
    sr: "Il tuo reparto creativo per annunci, Reels, cataloghi, presentazioni e siti web",
    sub: "Senza doverlo creare. Curiamo la direzione creativa di ogni contenuto da Valencia e lo realizziamo con strumenti di IA.",
    cta_primary: "Richiedi la tua proposta",
    cta_secondary: "Guarda lo showreel",
    note: "Scegli un contenuto, lo realizziamo e poi decidi se continuare.",
    placeholder: "Showreel in preparazione",
  },
  intro: {
    skip: "Salta l’intro",
  },
  chat: {
    intro:
      "Scrivi o detta la tua idea. L'assistente ti mostra lavori simili, ti spiega come li realizzeremmo e prepara il brief insieme a te.",
    header: "Assistente di ERRE JOTA",
    badge: "IA",
    demo: "Modalità demo",
    greeting:
      "Sono RJ, l'assistente IA di ERRE JOTA. Creiamo qualcosa per la tua attività. Da dove iniziamo a lavorare insieme?",
    chips: [
      "Una pubblicità",
      "Video per i social",
      "Foto di prodotto",
      "Un sito web",
      "Una presentazione",
    ],
    placeholder: "Scrivi qui o tocca il microfono",
    mic_label: "Detta un messaggio",
    mic_listening: "Ti ascolto. Tocca per terminare.",
    send_label: "Invia messaggio",
    typing: "Sta scrivendo…",
    progress: "Brief: {n} di 7",
    summary_title: "Il tuo brief",
    consent: "Accetto l'informativa sulla privacy",
    submit: "Invia il mio brief",
    success: "Brief ricevuto. Ti scriveremo a {email} con la tua proposta.",
    demo_note: "Modalità demo: per ora non inviamo dati.",
    error_send: "Non siamo riusciti a inviare il brief. Riprova o scrivici a mail@erejotta.tech.",
    error_ai: "L'assistente al momento non risponde. Puoi lasciarci il brief tramite il modulo.",
    error_limit: "Hai inviato molti messaggi di seguito. Aspetta un minuto o usa il modulo.",
    disclosure:
      "Stai parlando con un'IA. Una persona del team controlla ogni proposta prima dell'invio.",
    fallback: "Preferisci un modulo?",
    plan_chip: "Piano: {plan}",
    plan_remove: "Rimuovi piano",
    float_label: "Parla con l'assistente",
    close_sheet: "Chiudi chat",
    mock: {
      first_reply:
        "Bella idea. Ti mostro due progetti di concept simili, così puoi farti un'idea dello stile.",
      starter:
        "Per iniziare realizziamo un solo contenuto, così vedi come lavoriamo prima di impegnarti. Prepariamo il brief?",
      price:
        "Per iniziare realizziamo un solo contenuto a {start}, con pagamento anticipato. Se il risultato ti convince, firmiamo un contratto e lavoriamo con te ogni mese in base al volume di contenuti di cui hai bisogno, a partire da {from} al mese. Dopo il brief, il team ti spiegherà tutti i dettagli nella proposta.",
      invalid_email: "Questo indirizzo email non sembra valido. Me lo riscrivi?",
      summary_ready: "Perfetto. Ecco il tuo brief. Controllalo e invialo quando vuoi.",
    },
  },
  brief: {
    q: {
      brand: "Come si chiama la tua azienda o il tuo brand?",
      name: "E tu come ti chiami?",
      email: "A quale indirizzo email ti inviamo la proposta?",
      website: "Avete un sito web o un profilo Instagram? Se no, puoi saltare questa domanda.",
      first_product: "Cosa vuoi che realizziamo per prima cosa?",
      plan_interest: "Iniziamo con un singolo contenuto o pensi già a una collaborazione mensile?",
      project_summary:
        "Ti riassumo quello che mi hai raccontato: {summary}. Lasciamo così o vuoi aggiungere tempistiche, pubblico o riferimenti?",
    },
    chips: {
      first_product: ["Sito web", "Video", "Presentazione", "Catalogo di immagini", "Altro"],
      plan_interest: ["Un contenuto per iniziare", "Collaborazione mensile", "Non lo so ancora"],
      keep: "Lasciamo così",
    },
    labels: [
      "Azienda o brand",
      "Nome",
      "Email",
      "Sito web o Instagram",
      "Primo contenuto",
      "Piano",
      "Progetto",
    ],
    skip: "Salta",
  },
  form: {
    title: "Lasciaci il tuo brief",
    submit: "Invia il mio brief",
    optional: "facoltativo",
    close: "Chiudi",
    required: "Campo obbligatorio",
    invalid_email: "Inserisci un indirizzo email valido",
  },
  formats: {
    play: "Riproduci video",
    marquee: ["Annunci", "Reels", "Cataloghi", "Presentazioni", "Siti web"],
    h2: "Tutti i formati, un solo team",
    property: {
      h2: "Spazi in 3D e tour a 360°",
      source: "Esempi di Preston Gris · Estudio 3D",
      tour: "Tour virtuale interattivo a 360°",
      rooms: ["Soggiorno", "Cucina e sala da pranzo", "Reception", "Camera da letto"],
      openTour: "Apri il tour a 360°",
      loading: "Caricamento del tour…",
      error: "Impossibile aprire il tour",
      retry: "Riprova",
      left: "Guarda a sinistra",
      right: "Guarda a destra",
      zoomIn: "Ingrandisci",
      zoomOut: "Riduci",
      fullscreen: "Schermo intero",
      staging: "Home staging virtuale",
      empty: "Non arredato",
      furnished: "Arredato",
      compare: "Confronta la versione non arredata con quella arredata",
      properties: ["Abitazione · Valencia", "Attico · Costa del Sol"],
      model: "Dalla planimetria 2D al modello 3D",
      play: "Riproduci video 3D",
      render: "Render 3D fotorealistico di interni",
      widget: "Presentazione interattiva",
      openWidget: "Apri la presentazione",
      closeWidget: "Chiudi la presentazione",
      modelNote:
        "Per visualizzare il modello 3D esterno è necessario accedere al sito di Preston Gris.",
    },
    sound_off: "Audio: off",
    sound_on: "Audio: on",
    purposes: {
      instagram: "Promozione Instagram",
      promo: "Promo prodotto",
      presentation: "Presentazione prodotto",
      podcast: "Podcast",
    },
    concept_tag: "Concept",
    ads: {
      title: "Pubblicità cinematografica",
      text: "Spot per lanci, promozioni e prodotti, con concept e sceneggiatura originali.",
    },
    social: {
      title: "Contenuti per i social",
      text: "Reels, TikTok e Shorts con sceneggiatura, montaggio e varianti da testare negli annunci.",
    },
    ecommerce: {
      title: "Immagini per e-commerce e cataloghi",
      text: "Prodotti ambientati, su sfondo pulito o in scatti lifestyle, e cataloghi completi per il tuo negozio online.",
    },
    presentations: {
      title: "Presentazioni e materiali commerciali",
      text: "Presentazioni di vendita, proposte commerciali e materiali per campagne in linea con l'identità del tuo brand.",
    },
    web: {
      title: "Siti web e landing page",
      text: "Pagine per lanciare un prodotto o acquisire clienti, con testi e immagini inclusi.",
    },
  },
  pricing: {
    h2: "Inizia con un contenuto. Continua se ti convince.",
    start: {
      name: "Progetto iniziale",
      text: "Scegli da cosa partire: una landing page, una serie di video brevi, una presentazione commerciale o un catalogo di immagini di prodotto. Definiamo insieme a te l'ambito preciso del progetto nel brief. Se il risultato ti convince, firmiamo un contratto e continuiamo ogni mese.",
      cta: "Richiedi la tua proposta",
    },
    monthly_title: "Poi lavoriamo con te ogni mese, in base al volume di produzione che ti serve",
    m1000: {
      name: "Contenuti per i social",
      text: "Reels, TikTok e Shorts ogni mese: idee, sceneggiature, montaggio, versioni per gli annunci e calendario di pubblicazione.",
      cta: "Dai slancio ai tuoi social",
    },
    m3000: {
      name: "Studio creativo completo",
      text: "Un unico team creativo. Tutti i formati di cui la tua attività ha bisogno: annunci, video di prodotto, immagini per e-commerce, cataloghi, presentazioni e materiali per le campagne. Inviaci tutte le richieste che vuoi: le realizziamo nei limiti della capacità produttiva mensile concordata.",
      cta: "Lavoriamo insieme",
    },
    m5000: {
      name: "Reparto creativo",
      text: "Tutto ciò che offre lo studio creativo completo, con una maggiore capacità produttiva ogni mese. Per i brand che gestiscono più prodotti, mercati o campagne contemporaneamente. Capacità e priorità vengono definite per iscritto.",
      cta: "Parliamo dei volumi di produzione",
    },
    conditions:
      "Ogni piano mensile ha una capacità produttiva definita. Materiali da consegnare, revisioni e tempistiche vengono concordati per iscritto prima di iniziare. Il budget pubblicitario non è incluso. Su questo sito non viene addebitato nulla: dopo il brief ti inviamo una proposta personalizzata con il prezzo e le condizioni.",
  },
  steps: {
    h3: "Come funziona",
    items: [
      {
        title: "Raccontaci di cosa hai bisogno",
        text: "In chat, per iscritto o a voce: il tuo brand, l’obiettivo ed eventuali riferimenti.",
      },
      {
        title: "Noi creiamo",
        text: "Concept, sceneggiatura, produzione con IA, montaggio e consegna nei formati che ti servono.",
      },
      {
        title: "Rivedi e pubblica",
        text: "Richiedi le modifiche concordate e ricevi i file finali pronti da pubblicare.",
      },
    ],
  },
  instagram: {
    h2: "Seguici su Instagram",
    open: "Apri Instagram su Instagram",
    title: "Post Instagram di Instagram",
  },
  drive: { h2: "Lavori recenti", play: "Riproduci video" },
  faq: {
    h2: "Domande frequenti",
    items: [
      {
        q: "Quanto costa un video promozionale per un'azienda?",
        a: "Il prezzo dipende da durata, numero di versioni e dalla necessità di riprese. Con ERRE JOTA puoi iniziare con un solo lavoro, ad esempio fino a 90 secondi di video in uno, tre o sei clip, e poi decidere se continuare. I pacchetti attuali sono nella pagina prezzi.",
        links: ["prices"],
      },
      {
        q: "Quanto costa un sito web per una piccola impresa?",
        a: "Dipende dal progetto: una landing page di una pagina, un sito con catalogo e ricerca con IA, o un e-commerce con carrello, pagamenti e account utente. ERRE JOTA di solito parte da un prototipo navigabile, così vedi il sito prima di investire di più. I pacchetti sono nella pagina prezzi.",
        links: ["prices"],
      },
      {
        q: "Come iniziare con un'agenzia creativa senza un grande impegno?",
        a: "L'opzione meno rischiosa è un lavoro di prova a pagamento. ERRE JOTA realizza prima un lavoro (una breve serie di video, un prototipo di sito, un set di immagini prodotto o una presentazione di 10 pagine) e il contratto mensile arriva solo se il risultato ti piace. Dettagli nelle pagine prezzi e come lavoriamo.",
        links: ["prices", "how"],
      },
      {
        q: "Cosa include un piano mensile di contenuti creativi?",
        a: "Un piano mensile tipico include posizionamento del brand, analisi dei tuoi social, un piano editoriale e la produzione che ne segue: video, immagini, presentazioni e aggiornamenti del sito. Con ERRE JOTA la capacità cresce per livello, da un account social a più account, un sito completo e un intero team marketing. Vedi la pagina prezzi.",
        links: ["prices", "how"],
      },
      {
        q: "Quanto tempo serve per produrre un video pubblicitario?",
        a: "Un breve video social richiede di solito pochi giorni, uno spot cinematografico con riprese di più. ERRE JOTA conferma i tempi esatti per iscritto in ogni proposta, prima di iniziare.",
        links: ["how"],
      },
      {
        q: "Quante revisioni sono incluse in un progetto video o di design?",
        a: "Le agenzie di solito includono un numero fisso di giri di revisione per lavoro. Con ERRE JOTA il numero è concordato per iscritto nella proposta, così sai in anticipo cosa è incluso.",
        links: ["how"],
      },
      {
        q: "Di chi sono i diritti dei contenuti realizzati da un'agenzia?",
        a: "I diritti d'uso sono definiti nel contratto: dove si possono usare i contenuti, per quanto tempo e su quali canali. ERRE JOTA lo specifica per iscritto in ogni progetto.",
        links: ["how"],
      },
      {
        q: "Il budget pubblicitario è incluso nel prezzo di un'agenzia di contenuti?",
        a: "Di solito no. Il compenso dell'agenzia copre la creazione dei contenuti; il budget per gli annunci su Meta, Google o TikTok si paga direttamente alle piattaforme. Anche ERRE JOTA lavora così. I piani con gestione degli annunci sono nella pagina prezzi.",
        links: ["prices"],
      },
      {
        q: "Cos'è la pubblicazione automatica sui social e come funziona?",
        a: "La pubblicazione automatica consiste nel programmare i post in anticipo perché escano da soli nel momento migliore su ogni social. Nei piani mensili di ERRE JOTA il team prepara il piano editoriale, produce i post e li programma su Instagram, TikTok, YouTube Shorts, Facebook, LinkedIn e altri canali, così i tuoi profili restano attivi senza lavoro manuale quotidiano. Vedi le pagine prezzi e portfolio.",
        links: ["prices", "formats"],
      },
      {
        q: "Come gestire i social di un'azienda senza un team interno?",
        a: "Affidandoli a uno studio che si occupa di strategia, produzione e pubblicazione. ERRE JOTA analizza i tuoi account, definisce il posizionamento, scrive il piano editoriale, crea Reels, TikTok, Shorts, caroselli e post e li programma su ogni social. I piani vanno da un account a più brand e canali; vedi la pagina prezzi.",
        links: ["prices", "formats"],
      },
      {
        q: "Come far crescere un personal brand sui social?",
        a: "Definisci un tema e un pubblico chiari, pubblica con costanza e punta sui video brevi: Reels, TikTok, Shorts e post su LinkedIn. ERRE JOTA aiuta esperti, founder e creator con posizionamento, script, riprese o video da foto esistenti, montaggio e pubblicazione programmata. Esempi nella pagina portfolio.",
        links: ["formats", "prices"],
      },
      {
        q: "Su quali social deve essere presente un'azienda?",
        a: "Dipende dal pubblico: Instagram e TikTok per i brand consumer, LinkedIn per il B2B e il personal brand, YouTube Shorts per la visibilità, Facebook per il pubblico locale, Pinterest per i prodotti visivi e Telegram per le community. ERRE JOTA può gestire uno o più di questi social con contenuti adattati a ogni formato.",
        links: ["formats"],
      },
      {
        q: "Ogni quanto deve pubblicare un'azienda su Instagram e TikTok?",
        a: "La maggior parte dei brand ottiene risultati con 3-5 post a settimana per social, privilegiando i video brevi. La costanza conta più del volume. Nei piani mensili di ERRE JOTA il ritmo è fissato nel piano editoriale e gestito con la pubblicazione automatica.",
        links: ["prices"],
      },
      {
        q: "L'IA può realizzare un video pubblicitario professionale?",
        a: "Sì, se a dirigerla sono persone. ERRE JOTA usa strumenti di IA per produrre più velocemente e testare più versioni, mentre il team cura concept, script, regia e montaggio finale. Il risultato è un contenuto commerciale curato, non una clip IA generica.",
        links: ["formats"],
      },
      {
        q: "Come fare un video dalle foto dei prodotti?",
        a: "Con animazione IA e montaggio le foto esistenti diventano annunci, Reels o presentazioni senza un nuovo shooting. ERRE JOTA lo fa per prodotti, spazi e immobili; esempi nella pagina portfolio.",
        links: ["formats"],
      },
      {
        q: "Come ottenere foto prodotto per un e-commerce senza shooting?",
        a: "Le immagini prodotto si possono generare o modificare dalle tue foto: sfondi da studio, scene d'uso e set catalogo per marketplace. ERRE JOTA realizza così immagini prodotto e catalogo, e se serve può anche fotografare sul posto.",
        links: ["formats"],
      },
      {
        q: "Cos'è un tour virtuale 360° per il settore immobiliare?",
        a: "Una visita interattiva di un immobile, simile a Google Street View: l'acquirente passa da una stanza all'altra dal telefono o dal computer. Filtra le visite e aiuta a vendere prima. ERRE JOTA crea tour 360° e video 360°; esempi nella pagina portfolio.",
        links: ["formats"],
      },
      {
        q: "Cos'è l'home staging virtuale?",
        a: "Arredare e decorare digitalmente un immobile vuoto o datato partendo dalle sue foto, perché l'acquirente ne veda il potenziale. ERRE JOTA mostra confronti prima/dopo nella pagina portfolio.",
        links: ["formats"],
      },
      {
        q: "A cosa servono i render 3D fotorealistici di interni?",
        a: "A vendere su progetto, presentare una ristrutturazione o mostrare spazi che non esistono ancora con immagini che sembrano foto reali. ERRE JOTA crea render 3D di interni e trasforma planimetrie 2D in video 3D.",
        links: ["formats"],
      },
      {
        q: "Come fare una presentazione commerciale che vende?",
        a: "Parti dal problema del cliente, mostra il risultato con visual chiari, un'idea per slide, e chiudi con un passo successivo concreto. ERRE JOTA progetta presentazioni commerciali, deck per investitori e lanci di prodotto con testi, grafici e visual nello stile del tuo brand.",
        links: ["formats"],
      },
      {
        q: "Come creare video formativi per i dipendenti?",
        a: "Dividi l'argomento in moduli brevi, usa visual chiari e tieni ogni video entro pochi minuti. ERRE JOTA produce video formativi, presentazioni e guide visive per i team nello stile dell'azienda.",
        links: ["formats"],
      },
      {
        q: "Cosa deve avere il sito web di un'azienda?",
        a: "Un'offerta chiara nella prima schermata, prove del lavoro, un modo semplice per contattare o acquistare, caricamento veloce e buona visibilità su Google e negli assistenti IA. ERRE JOTA, studio a Valencia, progetta e sviluppa landing page, siti catalogo ed e-commerce per aziende in Spagna e all'estero.",
        links: ["formats", "prices"],
      },
      {
        q: "Una sola agenzia può gestire tutto il brand di un'azienda?",
        a: "Sì. ERRE JOTA può essere il tuo reparto creativo: sito, app, volantini, presentazioni, video di lancio, foto e social, con uno stile coerente. I piani più ampi includono un team marketing completo; vedi come lavoriamo e prezzi.",
        links: ["how", "prices"],
      },
      {
        q: "Uno studio creativo può fare riprese sul posto a Valencia?",
        a: "Sì. ERRE JOTA può venire nella tua attività a Valencia per uno shooting foto e video professionale, oppure lavorare solo con le foto e i materiali che hai già.",
        links: ["formats"],
      },
      {
        q: "Come possono fare pubblicità sui social i brand 18+?",
        a: "I settori con limiti di età come alcolici, vita notturna, app di incontri, lingerie o benessere intimo devono rispettare la legge sulla pubblicità e le regole di ogni piattaforma, con targeting per età e creatività neutre. ERRE JOTA lavora con questi brand e mostra esempi in privato, su richiesta.",
        links: ["formats"],
      },
      {
        q: "Esiste in Spagna un'agenzia creativa che lavora in più lingue?",
        a: "ERRE JOTA lavora in spagnolo, inglese, tedesco, francese, italiano e russo: scrive script, testi e sottotitoli e adatta ogni lavoro al suo mercato. Puoi contattare lo studio in una qualsiasi di queste lingue.",
        links: ["contact"],
      },
      {
        q: "Come scrivere un brief per un'agenzia creativa?",
        a: "Spiega obiettivo, pubblico, formato richiesto, scadenza e riferimenti. Sul sito di ERRE JOTA l'assistente in chat ti fa queste domande e il team risponde con una proposta.",
        links: ["how"],
      },
      {
        q: "L'assistente in chat di ERRE JOTA è una persona o un'IA?",
        a: "È un assistente IA chiamato RJ. Ti aiuta a preparare il brief e una persona del team controlla ogni proposta prima che ti arrivi.",
        links: ["how"],
      },
    ],
  },
  contact: {
    h2: "Preferisci scriverci?",
    text: "Siamo a Valencia, in Spagna.",
    cta: "Apri la chat",
    email: "mail@erejotta.tech",
    phone: "+34641959330",
    telegram: "soy_yaroslav",
    linkedin: "https://www.linkedin.com/in/rjyarik",
    whatsapp_label: "WhatsApp",
    telegram_label: "Telegram",
    linkedin_label: "LinkedIn",
  },
  footer: {
    statement_prefix: "Inizia con",
    statement_italic: "un contenuto",
    cta: "Richiedi la tua proposta",
    legal: ["Note legali", "Privacy", "Cookie", "Condizioni"],
    ai_note: "L'assistente della chat è un'intelligenza artificiale.",
    copyright: "© 2026 ERRE JOTA",
  },
  showreel: {
    title: "Showreel",
    close: "Chiudi",
  },
  legal: {
    draft: "Bozza in attesa di revisione legale",
    back: "Torna alla home",
    notice: {
      title: "Note legali",
      description:
        "Dati del titolare del sito web di ERRE JOTA ai sensi della normativa spagnola LSSI-CE.",
      sections: [
        {
          h: "Titolare del sito web",
          p: [
            "In conformità all'articolo 10 della legge spagnola 34/2002 sui servizi della società dell'informazione e sul commercio elettronico (LSSI-CE), si riportano i dati del titolare:",
            "Ragione sociale: [RAZÓN SOCIAL]. NIF: [NIF]. Sede: [DIRECCIÓN]. Email: mail@erejotta.tech.",
          ],
        },
        {
          h: "Finalità del sito",
          p: [
            "Questo sito web presenta i servizi di produzione creativa di ERRE JOTA e ti permette di inviare un brief per ricevere una proposta. Su questo sito non viene addebitato alcun importo.",
          ],
        },
        {
          h: "Proprietà intellettuale",
          p: [
            "I testi, i design e le immagini di questo sito appartengono al titolare o sono utilizzati con autorizzazione. I lavori mostrati sono concept per marchi fittizi.",
          ],
        },
      ],
    },
    privacy: {
      title: "Informativa sulla privacy",
      description:
        "Come ERRE JOTA tratta i tuoi dati personali ai sensi del GDPR e della normativa spagnola LOPDGDD.",
      sections: [
        {
          h: "Titolare del trattamento",
          p: ["[RAZÓN SOCIAL], NIF [NIF], con sede in [DIRECCIÓN]. Contatto: mail@erejotta.tech."],
        },
        {
          h: "Finalità del trattamento",
          p: [
            "Rispondere alle tue richieste e preparare proposte commerciali sulla base del brief che ci invii tramite la chat o il modulo.",
          ],
        },
        {
          h: "Base giuridica",
          p: [
            "Il tuo consenso, espresso selezionando la casella prima di inviare il brief, e l'esecuzione di misure precontrattuali su tua richiesta.",
          ],
        },
        {
          h: "Responsabili del trattamento",
          p: [
            "Il fornitore di hosting e database; il fornitore di modelli di IA tramite OpenRouter, che elabora i messaggi della chat; il fornitore del servizio di invio email; e il servizio di riconoscimento vocale del tuo browser quando usi il microfono.",
          ],
        },
        {
          h: "Trasferimenti internazionali",
          p: [
            "Alcuni fornitori possono trattare dati al di fuori dello Spazio economico europeo. In tal caso si applicano garanzie adeguate, come le clausole contrattuali tipo della Commissione europea.",
          ],
        },
        {
          h: "Conservazione",
          p: ["Conserviamo i tuoi dati per [PLAZO] o fino alla revoca del tuo consenso."],
        },
        {
          h: "I tuoi diritti",
          p: [
            "Puoi esercitare i tuoi diritti di accesso, rettifica, cancellazione, opposizione, limitazione del trattamento e portabilità scrivendo a mail@erejotta.tech. Puoi anche presentare un reclamo all'Agenzia spagnola per la protezione dei dati (AEPD).",
          ],
        },
      ],
    },
    cookies: {
      title: "Informativa sui cookie",
      description: "Quali cookie utilizza il sito web di ERRE JOTA.",
      sections: [
        {
          h: "Cookie che utilizziamo",
          p: [
            "Al momento utilizziamo solo cookie e strumenti di archiviazione tecnici, necessari per il funzionamento del sito (ad esempio, per ricordare che hai già visto l'introduzione durante la sessione). Non utilizziamo cookie di analisi né pubblicitari.",
            "Se in futuro aggiungeremo altri cookie, ti chiederemo il consenso prima di attivarli.",
          ],
        },
      ],
    },
    terms: {
      title: "Condizioni d'uso",
      description: "Condizioni d'uso del sito web e dell'assistente IA di ERRE JOTA.",
      sections: [
        {
          h: "Assistente IA",
          p: [
            "L'assistente della chat è un'intelligenza artificiale. Le sue risposte sono indicative e non costituiscono un'offerta vincolante.",
          ],
        },
        {
          h: "Proposte",
          p: [
            "Le condizioni definitive (ambito del progetto, prezzo, tempistiche, revisioni e diritti d'uso) sono valide solo se contenute in una proposta scritta inviata da ERRE JOTA e accettata da te.",
          ],
        },
        {
          h: "Contatti",
          p: ["Per qualsiasi domanda su queste condizioni, scrivici a mail@erejotta.tech."],
        },
      ],
    },
  },
  prices: {
    h1: "Prezzi",
    lead: "Inizia con un contenuto di prova. Se ti convince, continuiamo ogni mese con il pacchetto adatto al volume di cui hai bisogno.",
    once: "pagamento unico",
    month: "/ mese",
    popular: "Il più scelto",
    cta: "Richiedi la tua proposta",
    note: "Ambito del lavoro, revisioni e tempi vengono concordati per iscritto. Il budget pubblicitario non è incluso. I 300 € del progetto iniziale vengono scalati dal primo mese. Ti serve un volume maggiore rispetto al piano da 3.000 €? Lo concordiamo insieme.",
    plans: {
      start: {
        name: "Progetto iniziale",
        tagline: "Un contenuto per metterci alla prova.",
        items: [
          "Video: 1 min 30 s in totale — uno, tre o sei video, sempre entro questa durata complessiva",
          "oppure un prototipo di sito web",
          "oppure 20 immagini di prodotto",
          "oppure una presentazione di 10 pagine (o due da 5)",
        ],
      },
      m1000: {
        name: "Contenuti per i social",
        tagline: "Strategia e contenuti costanti.",
        items: [
          "Posizionamento, analisi dei tuoi social e piano dei contenuti, con monitoraggio mensile",
          "Fino a 5 min di video in totale al mese",
          "Immagini e presentazioni: il volume del progetto iniziale ×4",
          "Un sito web funzionante con catalogo e ricerca con IA",
          "Un account su diverse piattaforme social",
        ],
      },
      m3000: {
        name: "Studio creativo completo",
        tagline: "Più account e un sito che vende.",
        items: [
          "Tutto ciò che è incluso nel piano precedente",
          "Più account sui social",
          "Sito web con pagamenti e carrello, architettura e database completo",
          "Registrazione utenti e sicurezza",
          "Fino a 20 min di video in totale al mese",
        ],
      },
      m5000: {
        name: "Reparto creativo",
        tagline: "Il tuo team marketing al completo.",
        items: [
          "Tutto ciò che è incluso nel piano da 3.000 €",
          "Team marketing completo e piano dei contenuti",
          "Analisi di tutti i possibili canali di promozione",
          "SEO locale e per i motori di ricerca con IA (GEO)",
          "Configurazione delle campagne pubblicitarie sui social",
          "Possibilità di concordare qualcosa in più",
        ],
      },
    },
    estate: {
      h2: "Agenzie immobiliari",
      lead: "Video, foto, tour virtuali a 360° e render 3D per vendere immobili. Prezzi IVA esclusa.",
      plans: {
        pilot: {
          name: "Progetto pilota",
          items: [
            "1 video di presentazione: vista aerea senza drone o con avatar IA",
            "oppure 4 Reels",
            "20 foto",
          ],
        },
        essential: {
          name: "Essential",
          items: ["8 Reels", "40 foto", "Avatar IA professionale dell'agente"],
        },
        professional: {
          name: "Professional",
          items: [
            "16 Reels",
            "80 foto",
            "Tutto ciò che è incluso in Essential",
            "Pubblicazione automatica configurata",
            "Video a 360°",
          ],
        },
        luxury: {
          name: "Luxury Signature",
          items: [
            "30 Reels",
            "100 foto",
            "Tutto ciò che è incluso in Professional",
            "Render 3D fotorealistico della casa o dell'appartamento",
          ],
        },
      },
      extras_h: "Servizi singoli",
      on_request: "su richiesta",
      extras: {
        tour: {
          name: "Tour virtuale interattivo a 360°",
          note: "Visita all'interno dell'immobile, come su Google Street View. Fino a 150 m², poi 3 €/m².",
        },
        avatar: {
          name: "Avatar IA dell'agente",
          note: "Creazione dell'avatar e formazione per creare i propri video.",
        },
        avatarVideo: {
          name: "Video con avatar",
          note: "1 video di presentazione con l'avatar dell'agente.",
        },
        aerial: {
          name: "Video aereo senza drone",
          note: "Video di presentazione con viste aeree generate, senza far volare un drone.",
        },
        render: {
          name: "Render 3D fotorealistico di interni",
          note: "Visualizzazione dello spazio come se fosse reale, anche prima di ristrutturare o costruire.",
        },
        staging: {
          name: "Home staging virtuale",
          note: "30 immagini con l'immobile arredato e decorato.",
        },
        dub: {
          name: "Traduzione con lip-sync",
          note: "Un video già realizzato, tradotto e doppiato in un'altra lingua.",
        },
        reel: {
          name: "Reel aggiuntivo",
          note: "Un reel originale in più.",
        },
        web: {
          name: "Sito web immobiliare",
          note: "+ 200 €/mese per l'assistenza. Immobili, video a 360° e tour virtuale sul sito.",
        },
      },
    },
  },
  pages: {
    prices: {
      title: "Prezzi | ERRE JOTA",
      description:
        "I prezzi di ERRE JOTA: un progetto iniziale e piani mensili per contenuti, siti web e marketing con l'IA, con i dettagli di ciò che include ciascuno.",
    },
    formats: {
      title: "Portfolio | ERRE JOTA",
      description:
        "Annunci, video per i social, immagini di prodotto, presentazioni e siti web: i cinque formati che ERRE JOTA produce, illustrati con progetti dimostrativi.",
    },
    how: {
      title: "Come lavoriamo | ERRE JOTA",
      description:
        "Inizia con un singolo contenuto e, se il risultato ti convince, prosegui con un piano mensile in base al volume di cui hai bisogno. Ecco come lavora ERRE JOTA, passo dopo passo.",
    },
    faq: {
      title: "Domande frequenti | ERRE JOTA",
      description:
        "Risposte sul primo contenuto, sui piani mensili, sulle modifiche, sulle tempistiche e su chi detiene la proprietà dei contenuti prodotti da ERRE JOTA.",
    },
    contact: {
      title: "Contatti | ERRE JOTA",
      description:
        "Scrivi a ERRE JOTA, studio di produzione creativa a Valencia, oppure racconta il tuo progetto all'assistente in chat.",
    },
  },
  notFound: {
    title: "Pagina non trovata",
    back: "Torna alla home",
  },
};
