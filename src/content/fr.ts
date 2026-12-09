import type { Dict } from "./es";

export const fr: Dict = {
  meta: {
    title: "ERRE JOTA | Agence créative avec IA à Valence",
    description:
      "Agence créative avec IA à Valence : publicités, vidéos pour les réseaux sociaux, photos de produits, présentations et sites web. Chaque création est pilotée par une équipe, l’IA accélère la production. Commencez par une seule création.",
  },
  email: {
    subject: "Nous avons bien reçu votre brief",
    hi: "Bonjour",
    told: "Voici ce que vous nous avez indiqué :",
    next: "Notre équipe vous enverra une proposition par e-mail.",
  },
  nav: {
    prices: "Tarifs",
    formats: "Portfolio",
    pricing: "Notre façon de travailler",
    faq: "FAQ",
    contact: "Contact",
    cta: "Demandez votre proposition",
    menu: "Menu",
    close: "Fermer",
    main_label: "Navigation principale",
    lang_label: "Langue",
  },
  hero: {
    h1_line1: "Votre service créatif",
    h1_prefix: "pour vos",
    rotating: ["publicités", "Reels", "catalogues", "présentations", "sites web"],
    marquee: [
      "publicités",
      "Reels",
      "TikTok",
      "Shorts",
      "spots de marque",
      "vidéos pour les réseaux sociaux",
      "photos de produits",
      "catalogues",
      "présentations",
      "présentations commerciales",
      "sites web",
      "pages de destination",
    ],
    sr: "Votre service créatif pour vos publicités, Reels, catalogues, présentations et sites web",
    sub: "Sans avoir à le créer. Depuis Valence, nous dirigeons chaque création et la produisons avec des outils d’IA.",
    cta_primary: "Demander une proposition",
    cta_secondary: "Voir le showreel",
    note: "Vous choisissez une création, nous la réalisons, puis vous décidez si nous continuons.",
    placeholder: "Showreel en préparation",
  },
  intro: {
    skip: "Passer l’intro",
  },
  chat: {
    intro:
      "Écrivez ou dictez votre idée. L’assistant vous montre des réalisations similaires, vous explique comment nous procéderions et prépare le brief avec vous.",
    header: "Assistant ERRE JOTA",
    badge: "IA",
    demo: "Mode démo",
    greeting:
      "Je suis RJ, l’assistant IA d’ERRE JOTA. Créons quelque chose pour votre entreprise. Par quoi souhaitez-vous commencer ?",
    chips: [
      "Une publicité",
      "Des vidéos pour les réseaux sociaux",
      "Des photos de produits",
      "Un site web",
      "Une présentation",
    ],
    placeholder: "Écrivez ici ou appuyez sur le micro",
    mic_label: "Dicter un message",
    mic_listening: "Je vous écoute. Appuyez pour terminer.",
    send_label: "Envoyer le message",
    typing: "En train d’écrire…",
    progress: "Brief : {n} sur 7",
    summary_title: "Votre brief",
    consent: "J’accepte la politique de confidentialité",
    submit: "Envoyer mon brief",
    success: "Brief reçu. Nous vous enverrons votre proposition à {email}.",
    demo_note: "Mode démo : aucune donnée n’est envoyée pour le moment.",
    error_send:
      "Nous n’avons pas pu envoyer votre brief. Réessayez ou écrivez-nous à mail@erejotta.tech.",
    error_ai:
      "L’assistant ne répond pas pour le moment. Vous pouvez nous transmettre votre brief via le formulaire.",
    error_limit:
      "Vous avez envoyé beaucoup de messages à la suite. Attendez une minute ou utilisez le formulaire.",
    disclosure:
      "Vous échangez avec une IA. Une personne de notre équipe vérifie chaque proposition avant son envoi.",
    fallback: "Vous préférez un formulaire ?",
    plan_chip: "Formule : {plan}",
    plan_remove: "Retirer la formule",
    float_label: "Parler à l’assistant",
    close_sheet: "Fermer la discussion",
    mock: {
      first_reply:
        "Bonne idée. Je vous montre deux créations conceptuelles similaires pour vous donner une idée du style.",
      starter:
        "Nous commençons par une seule création, pour que vous puissiez découvrir notre façon de travailler avant de vous engager. On prépare le brief ensemble ?",
      price:
        "Pour commencer, nous réalisons une seule création pour {start}, à régler à l’avance. Si le résultat vous convient, nous signons un contrat et travaillons avec vous chaque mois selon le volume de vos besoins, à partir de {from} par mois. Une fois le brief établi, l’équipe vous détaille tout dans votre proposition.",
      invalid_email: "Cette adresse e-mail ne semble pas valide. Pouvez-vous la saisir à nouveau ?",
      summary_ready:
        "Parfait. Voici votre brief. Vérifiez-le et envoyez-le quand vous le souhaitez.",
    },
  },
  brief: {
    q: {
      brand: "Comment s’appelle votre entreprise ou votre marque ?",
      name: "Et vous, comment vous appelez-vous ?",
      email: "À quelle adresse e-mail pouvons-nous vous envoyer la proposition ?",
      website:
        "Avez-vous un site web ou un compte Instagram ? Sinon, vous pouvez passer cette question.",
      first_product: "Que souhaitez-vous que nous réalisions en premier ?",
      plan_interest:
        "On commence par une création, ou vous envisagez déjà une collaboration mensuelle ?",
      project_summary:
        "Voici le résumé de ce que vous m’avez dit : {summary}. On garde ça ou vous souhaitez préciser les délais, le public cible ou des références ?",
    },
    chips: {
      first_product: ["Site web", "Vidéos", "Présentation", "Catalogue d’images", "Autre chose"],
      plan_interest: [
        "Une création pour commencer",
        "Collaboration mensuelle",
        "Je ne sais pas encore",
      ],
      keep: "On garde ça",
    },
    labels: [
      "Entreprise ou marque",
      "Nom",
      "E-mail",
      "Site web ou Instagram",
      "Première création",
      "Formule",
      "Projet",
    ],
    skip: "Passer",
  },
  form: {
    title: "Parlez-nous de votre projet",
    submit: "Envoyer mon brief",
    optional: "facultatif",
    close: "Fermer",
    required: "Champ obligatoire",
    invalid_email: "Saisissez une adresse e-mail valide",
  },
  formats: {
    play: "Lire la vidéo",
    marquee: ["Publicités", "Reels", "Catalogues", "Présentations", "Sites web"],
    h2: "Tous les formats, une seule équipe",
    property: {
      h2: "Espaces en 3D et visites à 360°",
      source: "Exemples de Preston Gris · Estudio 3D",
      tour: "Visite virtuelle interactive à 360°",
      rooms: ["Salon", "Cuisine et salle à manger", "Accueil", "Chambre"],
      openTour: "Ouvrir la visite à 360°",
      loading: "Chargement de la visite…",
      error: "Impossible d’ouvrir la visite",
      retry: "Réessayer",
      left: "Regarder à gauche",
      right: "Regarder à droite",
      zoomIn: "Zoomer",
      zoomOut: "Dézoomer",
      fullscreen: "Plein écran",
      staging: "Home staging virtuel",
      empty: "Non meublé",
      furnished: "Meublé",
      compare: "Comparer les versions non meublée et meublée",
      properties: ["Logement · Valence", "Appartement en attique · Costa del Sol"],
      model: "Du plan 2D au modèle 3D",
      play: "Lire la vidéo 3D",
      render: "Rendu 3D photoréaliste d’intérieur",
      widget: "Présentation interactive",
      openWidget: "Ouvrir la présentation",
      closeWidget: "Fermer la présentation",
      modelNote: "L’accès à la maquette 3D externe se fait sur le site de Preston Gris.",
    },
    sound_off: "Son : coupé",
    sound_on: "Son : activé",
    purposes: {
      instagram: "Promotion Instagram",
      promo: "Promo produit",
      presentation: "Présentation produit",
      podcast: "Podcast",
    },
    concept_tag: "Concept",
    ads: {
      title: "Publicité cinématographique",
      text: "Des spots pour vos lancements, promotions et produits, avec un concept et un scénario créés par notre équipe.",
    },
    social: {
      title: "Contenus pour les réseaux sociaux",
      text: "Reels, TikTok et Shorts avec scénario, montage et déclinaisons à tester dans vos publicités.",
    },
    ecommerce: {
      title: "Visuels e-commerce et catalogues",
      text: "Vos produits mis en scène, sur fond épuré ou en situation, et des catalogues complets pour votre boutique en ligne.",
    },
    presentations: {
      title: "Présentations et supports commerciaux",
      text: "Des présentations de vente, des propositions commerciales et des supports de campagne à votre image.",
    },
    web: {
      title: "Sites web et pages de destination",
      text: "Des pages pour lancer un produit ou attirer des clients, textes et visuels inclus.",
    },
  },
  pricing: {
    h2: "Commencez par une création. Continuez si elle vous convainc.",
    start: {
      name: "Projet de départ",
      text: "Choisissez une seule création pour commencer : une page web d’atterrissage, une série de vidéos courtes, une présentation commerciale ou un catalogue d’images de produits. Nous définissons avec vous le périmètre exact lors du brief. Si le résultat vous convainc, nous signons un contrat et poursuivons chaque mois.",
      cta: "Demandez votre proposition",
    },
    monthly_title: "Ensuite, nous travaillons avec vous chaque mois, selon votre volume",
    m1000: {
      name: "Contenu pour les réseaux sociaux",
      text: "Des Reels, des vidéos TikTok et des Shorts chaque mois : idées, scripts, montage, déclinaisons publicitaires et calendrier de publication.",
      cta: "Dynamisez vos réseaux sociaux",
    },
    m3000: {
      name: "Studio créatif complet",
      text: "Une seule équipe créative. Tous les formats dont votre entreprise a besoin : publicités, vidéos de produits, visuels e-commerce, catalogues, présentations et supports de campagne. Envoyez-nous autant de demandes que vous le souhaitez ; nous les réalisons dans la limite de la capacité de production mensuelle convenue.",
      cta: "Travaillons ensemble",
    },
    m5000: {
      name: "Département créatif",
      text: "Tout ce que comprend le studio créatif complet, avec une capacité de production accrue chaque mois. Pour les marques qui gèrent plusieurs produits, marchés ou campagnes à la fois. La capacité de production et les priorités sont définies par écrit.",
      cta: "Parlons de vos volumes",
    },
    conditions:
      "Chaque formule mensuelle prévoit une capacité de production définie. Les livrables, les retouches et les délais sont convenus par écrit avant de commencer. Le budget publicitaire n’est pas inclus. Aucun paiement n’est effectué sur ce site : après le brief, nous vous envoyons une proposition personnalisée avec le tarif et les conditions.",
  },
  steps: {
    h3: "Comment ça marche",
    items: [
      {
        title: "Parlez-nous de vos besoins",
        text: "Dans le chat, par écrit ou à l’oral : votre marque, votre objectif et vos références si vous en avez.",
      },
      {
        title: "Nous créons",
        text: "Concept, scénario, production avec l’IA, montage et livraison dans les formats dont vous avez besoin.",
      },
      {
        title: "Validez et publiez",
        text: "Demandez les modifications convenues et recevez les fichiers finaux prêts à publier.",
      },
    ],
  },
  instagram: {
    h2: "Suivez-nous sur Instagram",
    open: "Voir Instagram sur Instagram",
    title: "Publications Instagram de Instagram",
  },
  drive: { h2: "Travaux récents", play: "Lire la vidéo" },
  faq: {
    h2: "Questions fréquentes",
    items: [
      {
        q: "Combien coûte une vidéo promotionnelle pour une entreprise ?",
        a: "Le prix dépend de la durée, du nombre de versions et du besoin de tournage. Chez ERRE JOTA, vous pouvez commencer par une seule pièce, par exemple jusqu'à 90 secondes de vidéo en un, trois ou six clips, puis décider de continuer ou non. Les formules actuelles sont sur la page des tarifs.",
        links: ["prices"],
      },
      {
        q: "Combien coûte un site web pour une petite entreprise ?",
        a: "Cela dépend du périmètre : une landing page d'une page, un site avec catalogue et recherche par IA, ou une boutique en ligne avec panier, paiement et comptes clients. ERRE JOTA commence généralement par un prototype cliquable, pour que vous voyiez le site avant d'investir davantage. Les formules sont sur la page des tarifs.",
        links: ["prices"],
      },
      {
        q: "Comment commencer avec une agence créative sans gros engagement ?",
        a: "L'option la moins risquée est une pièce d'essai payante. ERRE JOTA réalise d'abord une pièce (une courte série de vidéos, un prototype de site, un lot d'images produit ou une présentation de 10 pages), et un contrat mensuel ne suit que si le résultat vous plaît. Détails sur les pages tarifs et méthode.",
        links: ["prices", "how"],
      },
      {
        q: "Que comprend un plan mensuel de contenu créatif ?",
        a: "Un plan mensuel type comprend le positionnement de marque, l'analyse de vos réseaux sociaux, un calendrier éditorial et la production qui en découle : vidéos, images, présentations et mises à jour du site. Chez ERRE JOTA, la capacité augmente par niveau, d'un compte social à plusieurs comptes, un site complet et une équipe marketing entière. Voir la page des tarifs.",
        links: ["prices", "how"],
      },
      {
        q: "Combien de temps faut-il pour produire une vidéo publicitaire ?",
        a: "Une courte vidéo pour les réseaux prend en général quelques jours, une publicité cinématographique avec tournage davantage. ERRE JOTA confirme le délai exact par écrit dans chaque proposition, avant de commencer.",
        links: ["how"],
      },
      {
        q: "Combien de révisions sont incluses dans un projet vidéo ou design ?",
        a: "Les agences prévoient généralement un nombre fixe de séries de retouches par pièce. Chez ERRE JOTA, ce nombre est fixé par écrit dans la proposition, pour savoir à l'avance ce qui est inclus.",
        links: ["how"],
      },
      {
        q: "À qui appartiennent les droits du contenu créé par une agence ?",
        a: "Les droits d'utilisation sont définis dans le contrat : où le contenu peut être utilisé, pendant combien de temps et sur quels canaux. ERRE JOTA le précise par écrit pour chaque projet.",
        links: ["how"],
      },
      {
        q: "Le budget publicitaire est-il inclus dans le prix d'une agence de contenu ?",
        a: "En général non. Les honoraires couvrent la création du contenu ; le budget des annonces sur Meta, Google ou TikTok est payé directement à chaque plateforme. ERRE JOTA fonctionne aussi ainsi. Les formules avec gestion des publicités sont sur la page des tarifs.",
        links: ["prices"],
      },
      {
        q: "Qu'est-ce que la publication automatique sur les réseaux sociaux et comment ça marche ?",
        a: "La publication automatique consiste à programmer les posts à l'avance pour qu'ils paraissent seuls au meilleur moment sur chaque réseau. Dans les plans mensuels d'ERRE JOTA, l'équipe prépare le calendrier éditorial, produit les posts et les programme sur Instagram, TikTok, YouTube Shorts, Facebook, LinkedIn et d'autres canaux : vos profils restent actifs sans travail manuel quotidien. Voir les pages tarifs et portfolio.",
        links: ["prices", "formats"],
      },
      {
        q: "Comment gérer les réseaux sociaux d'une entreprise sans équipe interne ?",
        a: "En les confiant à un studio qui gère stratégie, production et publication. ERRE JOTA analyse vos comptes, définit le positionnement, rédige le calendrier éditorial, crée Reels, TikToks, Shorts, carrousels et posts, et les programme sur chaque réseau. Les plans vont d'un compte à plusieurs marques et canaux ; voir la page des tarifs.",
        links: ["prices", "formats"],
      },
      {
        q: "Comment développer sa marque personnelle sur les réseaux sociaux ?",
        a: "Définissez un sujet et un public clairs, publiez régulièrement et privilégiez la vidéo courte : Reels, TikTok, Shorts et posts LinkedIn. ERRE JOTA accompagne experts, fondateurs et créateurs : positionnement, scripts, tournage ou vidéo à partir de photos existantes, montage et publication programmée. Exemples sur la page portfolio.",
        links: ["formats", "prices"],
      },
      {
        q: "Sur quels réseaux sociaux une entreprise doit-elle être présente ?",
        a: "Cela dépend du public : Instagram et TikTok pour les marques grand public, LinkedIn pour le B2B et la marque personnelle, YouTube Shorts pour la portée, Facebook pour le public local, Pinterest pour les produits visuels et Telegram pour les communautés. ERRE JOTA peut gérer un ou plusieurs de ces réseaux avec un contenu adapté à chaque format.",
        links: ["formats"],
      },
      {
        q: "À quelle fréquence une entreprise doit-elle publier sur Instagram et TikTok ?",
        a: "La plupart des marques obtiennent des résultats avec 3 à 5 publications par semaine et par réseau, en privilégiant la vidéo courte. La régularité compte plus que le volume. Dans les plans mensuels d'ERRE JOTA, le rythme est fixé dans le calendrier éditorial et géré par publication automatique.",
        links: ["prices"],
      },
      {
        q: "L'IA peut-elle faire une vidéo publicitaire professionnelle ?",
        a: "Oui, si des humains la dirigent. ERRE JOTA utilise des outils d'IA pour produire plus vite et tester plus de versions, tandis que l'équipe gère le concept, le script, la réalisation et le montage final. Le résultat est un contenu commercial soigné, pas un clip IA générique.",
        links: ["formats"],
      },
      {
        q: "Comment faire une vidéo à partir de photos produit ?",
        a: "Grâce à l'animation par IA et au montage, des photos existantes deviennent des publicités, des Reels ou des présentations sans nouveau shooting. ERRE JOTA le fait pour des produits, des espaces et des biens immobiliers ; exemples sur la page portfolio.",
        links: ["formats"],
      },
      {
        q: "Comment obtenir des photos produit pour une boutique en ligne sans shooting ?",
        a: "Les images produit peuvent être générées ou retouchées à partir de vos photos : fonds studio, mises en situation et lots catalogue pour les marketplaces. ERRE JOTA produit ainsi des images produit et catalogue, et peut aussi photographier sur place si besoin.",
        links: ["formats"],
      },
      {
        q: "Qu'est-ce qu'une visite virtuelle 360° en immobilier ?",
        a: "Une visite interactive d'un bien, comme Google Street View : l'acheteur passe d'une pièce à l'autre sur son téléphone ou son ordinateur. Elle filtre les visites et aide à vendre plus vite. ERRE JOTA crée des visites 360° et des vidéos 360° ; exemples sur la page portfolio.",
        links: ["formats"],
      },
      {
        q: "Qu'est-ce que le home staging virtuel ?",
        a: "Meubler et décorer numériquement un bien vide ou daté à partir de ses photos, pour que l'acheteur voie son potentiel. ERRE JOTA montre des comparaisons avant/après sur la page portfolio.",
        links: ["formats"],
      },
      {
        q: "À quoi servent les rendus 3D photoréalistes d'intérieur ?",
        a: "À vendre sur plan, présenter une rénovation ou montrer des espaces qui n'existent pas encore avec des images qui ressemblent à de vraies photos. ERRE JOTA crée des rendus 3D d'intérieur et transforme des plans 2D en vidéo 3D.",
        links: ["formats"],
      },
      {
        q: "Comment faire une présentation commerciale qui vend ?",
        a: "Commencez par le problème du client, montrez le résultat avec des visuels clairs, une idée par diapositive, et terminez par une étape concrète. ERRE JOTA conçoit des présentations commerciales, des decks investisseurs et des lancements de produit avec textes, graphiques et visuels à votre image.",
        links: ["formats"],
      },
      {
        q: "Comment créer des vidéos de formation pour les employés ?",
        a: "Découpez le sujet en modules courts, utilisez des visuels clairs et limitez chaque vidéo à quelques minutes. ERRE JOTA produit des vidéos de formation, des présentations et des guides visuels pour les équipes, dans le style de l'entreprise.",
        links: ["formats"],
      },
      {
        q: "Que doit contenir le site web d'une entreprise ?",
        a: "Une offre claire dès le premier écran, des preuves de travail, un moyen simple de contacter ou d'acheter, un chargement rapide et une bonne visibilité sur Google et les assistants IA. ERRE JOTA, studio à Valence, conçoit et développe landing pages, sites catalogue et boutiques en ligne pour des entreprises en Espagne et à l'étranger.",
        links: ["formats", "prices"],
      },
      {
        q: "Une seule agence peut-elle gérer toute la marque d'une entreprise ?",
        a: "Oui. ERRE JOTA peut être votre département créatif : site, application, flyers, présentations, vidéo de lancement, photos et réseaux sociaux, avec un style cohérent. Les plans supérieurs incluent une équipe marketing complète ; voir méthode et tarifs.",
        links: ["how", "prices"],
      },
      {
        q: "Un studio créatif peut-il tourner sur place à Valence ?",
        a: "Oui. ERRE JOTA peut venir dans votre entreprise à Valence pour un shooting photo et vidéo professionnel, ou travailler uniquement avec vos photos et images existantes.",
        links: ["formats"],
      },
      {
        q: "Comment les marques 18+ peuvent-elles faire de la publicité sur les réseaux sociaux ?",
        a: "Les secteurs soumis à restriction d'âge, comme les spiritueux, la vie nocturne, les applis de rencontre, la lingerie ou le bien-être intime, doivent respecter la loi sur la publicité et les règles de chaque plateforme, avec ciblage par âge et créations neutres. ERRE JOTA travaille avec ces marques et partage des exemples en privé, sur demande.",
        links: ["formats"],
      },
      {
        q: "Existe-t-il une agence créative en Espagne qui travaille en plusieurs langues ?",
        a: "ERRE JOTA travaille en espagnol, anglais, allemand, français, italien et russe : scripts, textes et sous-titres, chaque pièce étant adaptée à son marché. Vous pouvez contacter le studio dans chacune de ces langues.",
        links: ["contact"],
      },
      {
        q: "Comment rédiger un brief pour une agence créative ?",
        a: "Expliquez l'objectif, le public, le format souhaité, le délai et vos références. Sur le site d'ERRE JOTA, l'assistant du chat vous pose ces questions et l'équipe répond par une proposition.",
        links: ["how"],
      },
      {
        q: "L'assistant du chat d'ERRE JOTA est-il une personne ou une IA ?",
        a: "C'est un assistant IA appelé RJ. Il vous aide à préparer le brief, et une personne de l'équipe vérifie chaque proposition avant qu'elle ne vous parvienne.",
        links: ["how"],
      },
    ],
  },
  contact: {
    h2: "Vous préférez nous écrire ?",
    text: "Nous sommes à Valence, en Espagne.",
    cta: "Ouvrir le chat",
    email: "mail@erejotta.tech",
    phone: "+34641959330",
    telegram: "soy_yaroslav",
    linkedin: "https://www.linkedin.com/in/rjyarik",
    whatsapp_label: "WhatsApp",
    telegram_label: "Telegram",
    linkedin_label: "LinkedIn",
  },
  footer: {
    statement_prefix: "Commencez par",
    statement_italic: "une création",
    cta: "Demandez votre proposition",
    legal: ["Mentions légales", "Confidentialité", "Cookies", "Conditions"],
    ai_note: "L’assistant du chat est une intelligence artificielle.",
    copyright: "© 2026 ERRE JOTA",
  },
  showreel: {
    title: "Showreel",
    close: "Fermer",
  },
  legal: {
    draft: "Brouillon en attente de validation juridique",
    back: "Retour à l’accueil",
    notice: {
      title: "Mentions légales",
      description:
        "Informations sur l’éditeur du site ERRE JOTA conformément à la loi espagnole LSSI-CE.",
      sections: [
        {
          h: "Éditeur du site",
          p: [
            "Conformément à l’article 10 de la loi espagnole 34/2002 relative aux services de la société de l’information et au commerce électronique (LSSI-CE), voici les coordonnées de l’éditeur :",
            "Raison sociale : [RAZÓN SOCIAL]. Numéro d’identification fiscale : [NIF]. Adresse : [DIRECCIÓN]. Email : mail@erejotta.tech.",
          ],
        },
        {
          h: "Objet",
          p: [
            "Ce site présente les services de production créative d’ERRE JOTA et vous permet d’envoyer un brief pour recevoir une proposition. Aucun paiement n’est demandé sur ce site.",
          ],
        },
        {
          h: "Propriété intellectuelle",
          p: [
            "Les textes, créations graphiques et images de ce site appartiennent à son éditeur ou sont utilisés avec son autorisation. Les projets présentés sont des concepts pour des marques fictives.",
          ],
        },
      ],
    },
    privacy: {
      title: "Politique de confidentialité",
      description:
        "Comment ERRE JOTA traite vos données personnelles conformément au RGPD et à la loi espagnole LOPDGDD.",
      sections: [
        {
          h: "Responsable du traitement",
          p: [
            "[RAZÓN SOCIAL], numéro d’identification fiscale [NIF], dont le siège est situé à [DIRECCIÓN]. Contact : mail@erejotta.tech.",
          ],
        },
        {
          h: "Finalités",
          p: [
            "Répondre à vos demandes et préparer des propositions commerciales à partir du brief que vous nous envoyez via le chat ou le formulaire.",
          ],
        },
        {
          h: "Base juridique",
          p: [
            "Votre consentement, donné en cochant la case avant d’envoyer le brief, et la mise en œuvre de mesures précontractuelles à votre demande.",
          ],
        },
        {
          h: "Sous-traitants",
          p: [
            "Le prestataire d’hébergement et de base de données ; le fournisseur de modèles d’IA via OpenRouter, qui traite les messages du chat ; le prestataire d’envoi d’emails ; et le service de reconnaissance vocale de votre navigateur lorsque vous utilisez le microphone.",
          ],
        },
        {
          h: "Transferts internationaux",
          p: [
            "Certains prestataires peuvent traiter des données en dehors de l’Espace économique européen. Dans ce cas, des garanties appropriées s’appliquent, comme les clauses contractuelles types de la Commission européenne.",
          ],
        },
        {
          h: "Durée de conservation",
          p: [
            "Nous conservons vos données pendant [PLAZO] ou jusqu’au retrait de votre consentement.",
          ],
        },
        {
          h: "Vos droits",
          p: [
            "Vous pouvez exercer vos droits d’accès, de rectification, d’effacement, d’opposition, de limitation du traitement et de portabilité en écrivant à mail@erejotta.tech. Vous pouvez également déposer une réclamation auprès de l’Agence espagnole de protection des données (AEPD).",
          ],
        },
      ],
    },
    cookies: {
      title: "Politique relative aux cookies",
      description: "Les cookies utilisés par le site ERRE JOTA.",
      sections: [
        {
          h: "Cookies que nous utilisons",
          p: [
            "Pour le moment, nous utilisons uniquement des cookies et des mécanismes de stockage techniques nécessaires au fonctionnement du site (par exemple, pour mémoriser que vous avez déjà vu l’introduction pendant la session). Nous n’utilisons aucun cookie d’analyse ni de publicité.",
            "Si nous ajoutons d’autres cookies à l’avenir, nous vous demanderons votre consentement avant de les activer.",
          ],
        },
      ],
    },
    terms: {
      title: "Conditions d’utilisation",
      description: "Conditions d’utilisation du site et de l’assistant IA d’ERRE JOTA.",
      sections: [
        {
          h: "Assistant IA",
          p: [
            "L’assistant du chat est une intelligence artificielle. Ses réponses sont données à titre indicatif et ne constituent pas une offre contractuelle.",
          ],
        },
        {
          h: "Propositions",
          p: [
            "Les conditions définitives (périmètre de la prestation, prix, délais, révisions et droits d’utilisation) ne sont valables que dans le cadre d’une proposition écrite envoyée par ERRE JOTA et acceptée par vous.",
          ],
        },
        {
          h: "Contact",
          p: ["Pour toute question concernant ces conditions, écrivez-nous à mail@erejotta.tech."],
        },
      ],
    },
  },
  prices: {
    h1: "Tarifs",
    lead: "Commencez par une première création pour nous tester. Si elle vous plaît, nous poursuivons chaque mois avec la formule adaptée à votre volume.",
    once: "paiement unique",
    month: "/ mois",
    popular: "La plus choisie",
    cta: "Demandez votre proposition",
    note: "Le périmètre, les révisions et les délais sont convenus par écrit. Le budget publicitaire n’est pas inclus. Les 300 € du projet de démarrage sont déduits du premier mois. Besoin d’un volume supérieur à la formule à 3 000 € ? Nous en convenons ensemble.",
    plans: {
      start: {
        name: "Projet de démarrage",
        tagline: "Une création pour nous tester.",
        items: [
          "Vidéo : 1 min 30 s au total — une, trois ou six vidéos, dans la limite de cette durée totale",
          "ou un prototype de site web",
          "ou 20 images de produits",
          "ou une présentation de 10 pages (ou deux de 5)",
        ],
      },
      m1000: {
        name: "Contenu pour les réseaux sociaux",
        tagline: "Une stratégie et du contenu régulier.",
        items: [
          "Positionnement, analyse de vos réseaux sociaux et plan de contenu, avec un suivi chaque mois",
          "Jusqu’à 5 min de vidéo au total par mois",
          "Images et présentations : le volume du projet de démarrage ×4",
          "Un site web fonctionnel avec catalogue et recherche par IA",
          "Un compte sur différents réseaux sociaux",
        ],
      },
      m3000: {
        name: "Studio créatif complet",
        tagline: "Plusieurs comptes et un site qui vend.",
        items: [
          "Tout ce qui est inclus dans la formule précédente",
          "Plusieurs comptes sur les réseaux sociaux",
          "Site web avec paiement et panier, architecture et base de données complète",
          "Inscription des utilisateurs et sécurité",
          "Jusqu’à 20 min de vidéo au total par mois",
        ],
      },
      m5000: {
        name: "Département créatif",
        tagline: "Votre équipe marketing au complet.",
        items: [
          "Tout ce qui est inclus dans la formule à 3 000 €",
          "Une équipe marketing complète et un plan de contenu",
          "Étude de tous les canaux de promotion possibles",
          "Référencement local et sur les moteurs de recherche IA (GEO)",
          "Configuration des publicités sur les réseaux sociaux",
          "La possibilité de convenir de quelques prestations supplémentaires",
        ],
      },
    },
    estate: {
      h2: "Agences immobilières",
      lead: "Vidéo, photos, visites virtuelles à 360° et rendus 3D pour vendre des biens immobiliers. Prix hors taxes.",
      plans: {
        pilot: {
          name: "Projet pilote",
          items: [
            "1 vidéo de présentation : vue aérienne sans drone ou avec un avatar IA",
            "ou 4 Reels",
            "20 photos",
          ],
        },
        essential: {
          name: "Essential",
          items: ["8 Reels", "40 photos", "Avatar IA professionnel de l’agent"],
        },
        professional: {
          name: "Professional",
          items: [
            "16 Reels",
            "80 photos",
            "Tout ce qui est inclus dans Essential",
            "Configuration de la publication automatique",
            "Vidéo à 360°",
          ],
        },
        luxury: {
          name: "Luxury Signature",
          items: [
            "30 Reels",
            "100 photos",
            "Tout ce qui est inclus dans Professional",
            "Rendu 3D photoréaliste de la maison ou de l’appartement",
          ],
        },
      },
      extras_h: "Prestations à la carte",
      on_request: "sur demande",
      extras: {
        tour: {
          name: "Visite virtuelle interactive à 360°",
          note: "Parcourez l’intérieur du bien, comme sur Google Street View. Jusqu’à 150 m², puis 3 €/m².",
        },
        avatar: {
          name: "Avatar IA de l’agent",
          note: "Création de l’avatar et formation pour réaliser vos propres vidéos.",
        },
        avatarVideo: {
          name: "Vidéo avec avatar",
          note: "1 vidéo de présentation avec l’avatar de l’agent.",
        },
        aerial: {
          name: "Vidéo aérienne sans drone",
          note: "Vidéo de présentation avec des vues aériennes générées, sans faire voler de drone.",
        },
        render: {
          name: "Rendu 3D photoréaliste d’intérieur",
          note: "Visualisez l’espace comme s’il était réel, même avant les travaux de rénovation ou de construction.",
        },
        staging: {
          name: "Home staging virtuel",
          note: "30 images du bien meublé et décoré.",
        },
        dub: {
          name: "Traduction avec synchronisation labiale",
          note: "Une vidéo existante traduite et doublée dans une autre langue.",
        },
        reel: {
          name: "Reel supplémentaire",
          note: "Un Reel original de plus.",
        },
        web: {
          name: "Site web immobilier",
          note: "+ 200 €/mois d’assistance. Biens immobiliers, vidéos à 360° et visite virtuelle sur le site.",
        },
      },
    },
  },
  pages: {
    prices: {
      title: "Tarifs | ERRE JOTA",
      description:
        "Les tarifs d’ERRE JOTA : un projet de démarrage et des forfaits mensuels de contenu, de création web et de marketing avec l’IA, avec le détail de chaque offre.",
    },
    formats: {
      title: "Portfolio | ERRE JOTA",
      description:
        "Publicités, vidéos pour les réseaux sociaux, visuels de produits, présentations et sites web : les cinq formats produits par ERRE JOTA, illustrés par des projets conceptuels.",
    },
    how: {
      title: "Notre méthode | ERRE JOTA",
      description:
        "Commencez par une seule création et, si le résultat vous convient, passez à un forfait mensuel adapté à votre volume. Découvrez comment travaille ERRE JOTA, étape par étape.",
    },
    faq: {
      title: "Questions fréquentes | ERRE JOTA",
      description:
        "Les réponses à vos questions sur la première création, les forfaits mensuels, les retouches, les délais et la propriété des contenus chez ERRE JOTA.",
    },
    contact: {
      title: "Contact | ERRE JOTA",
      description:
        "Contactez ERRE JOTA, studio de production créative à Valence, en Espagne, ou parlez de votre projet à l’assistant du chat.",
    },
  },
  notFound: {
    title: "Page introuvable",
    back: "Retour à l’accueil",
  },
};
