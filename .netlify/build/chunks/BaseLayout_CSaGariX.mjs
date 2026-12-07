import { c as createComponent, m as maybeRenderHead, a as addAttribute, r as renderTemplate, b as createAstro, d as renderComponent, F as Fragment, e as renderSlot, f as renderHead } from './astro/server_CzyC2A-W.mjs';
import 'kleur/colors';
import 'html-escaper';
/* empty css                             */
import 'clsx';

const fr = {
  nav: {
    tagline: "Garderie francophone",
    about: "Qui sommes-nous?",
    aboutDropdown: {
      vmv: "Vision, Mission, Valeurs",
      partnerships: "Partenariats",
      testimonials: "Témoignages"
    },
    inscription: "Inscription",
    parents: "Espace Parents",
    parentsDropdown: {
      guide: "Guide des parents",
      fees: "Frais et subventions",
      menu: "Menu",
      resources: "Ressources pour les parents"
    },
    programmes: "Programmes",
    programmesDropdown: {
      statement: "Énoncé de programme",
      quality: "Qualité",
      events: "Événements"
    },
    personnel: "Personnel",
    personnelDropdown: {
      recognition: "Reconnaissances des employés",
      jobs: "Offres d'emploi",
      join: "Rejoignez notre équipe"
    },
    gouvernance: "Gouvernance",
    contact: "Contact",
    centres: "Centres",
    cta: "Inscription",
    menu: "Menu",
    langLabel: "Français",
    ariaNav: "Navigation",
    ariaLang: "Changer de langue"
  },
  layout: {
    skipLinkFr: "Aller au contenu principal",
    skipLinkEn: "Skip to main content"
  },
  footer: {
    brandName: "Le Ballon Rouge",
    brandSubtitle: "Garderie francophone",
    description: "Service de garde francophone en Ontario, axé sur l'exploration, le jeu et un milieu sécuritaire.",
    socialTitle: "Réseaux sociaux",
    socialNote: "(Tu peux remplacer les liens # par vos URLs réelles.)",
    quickLinksTitle: "Liens rapides",
    links: {
      home: "Accueil",
      programmes: "Programmes",
      centres: "Centres",
      about: "Qui sommes-nous?",
      inscription: "Inscription",
      parents: "Espace parents",
      personnel: "Personnel",
      gouvernance: "Gouvernance",
      contact: "Contact"
    },
    contactTitle: "Nous joindre",
    hamiltonTitle: "Centre — Hamilton",
    brantfordTitle: "Centre — Brantford",
    phoneLabel: "Téléphone:",
    emailLabel: "Courriel:",
    hoursHamilton: "Heures: Lun–Ven 7h00–17h30",
    hoursBrantford: "Heures: Lun–Ven 7h30–17h30",
    seeOnMap: "Voir sur la carte →",
    newsletterTitle: "Infolettre",
    newsletterDesc: "Recevez des nouvelles et événements (optionnel).",
    newsletterEmailPlaceholder: "Votre courriel",
    newsletterEmailLabel: "Votre courriel",
    newsletterSubmit: "S'abonner",
    bottomRights: "Tous droits réservés",
    privacy: "Politique de confidentialité",
    terms: "Conditions d'utilisation",
    requestSpot: "Demander une place"
  },
  trueStats: {
    stat1: "En service depuis",
    stat2: "Centres francophones",
    stat3: "Agréé Ministère",
    stat4: "Immersion quotidienne"
  },
  testimonialsPreview: {
    title: "Témoignages",
    subtitle: "Ce que des parents apprécient le plus au Ballon Rouge.",
    cta: "Voir tous les témoignages",
    testimonials: [
      {
        quote: "Une équipe attentionnée et un environnement vraiment sécuritaire. Notre enfant s'épanouit chaque semaine.",
        name: "Parent",
        location: "Hamilton"
      },
      {
        quote: "On adore l'immersion en français au quotidien. Les routines sont claires et le personnel est chaleureux.",
        name: "Parent",
        location: "Brantford"
      },
      {
        quote: "Communication facile et une belle approche par le jeu. Ça nous a beaucoup rassurés dès le début.",
        name: "Parent",
        location: "Ontario"
      }
    ]
  },
  storyBlock: {
    title: "Le ciel est la limite.",
    body: "C'est en 1986 qu'un groupe de parents incorpore la Garderie Française de Hamilton Inc. et que la garderie Le Ballon Rouge ouvre ses portes dans l'école élémentaire catholique Monseigneur-de-Laval (Hamilton). En 2011, un deuxième centre ouvre à Brantford en partenariat avec le CSC Mon Avenir. Notre environnement intérieur et extérieur évolue constamment pour répondre aux besoins des enfants.",
    learnMore: "En savoir plus",
    visionTitle: "Vision",
    visionBody: "Préparer des générations d'enfants à une scolarité réussie en français.",
    missionTitle: "Mission",
    missionBody: "Offrir des expériences éducatives francophones de qualité qui favorisent l'épanouissement et l'autonomie des enfants, soutiennent les familles et contribuent au développement d'une communauté francophone forte et inclusive.",
    valuesTitle: "Valeurs",
    values: [
      "Bienveillance",
      "Respect",
      "Sécurité",
      "Inclusion et diversité",
      "Partenariat",
      "Excellence"
    ]
  },
  solidInfoCards: {
    sectionTitle: "Pourquoi choisir Le Ballon Rouge?",
    sectionSubtitle: "Un environnement francophone unique, axé sur le jeu et l'exploration.",
    card1: {
      tag: "Environnement francophone",
      title: "Langue au quotidien",
      body: "Français comme langue principale à travers chansons, histoires, jeux et activités créatives.",
      link: "Voir nos programmes "
    },
    card2: {
      tag: "Petits groupes",
      title: "Attention personnalisée",
      body: "Groupes adaptés au rythme de developement de chaque enfant.",
      link: "Nos centres "
    },
    card3: {
      tag: "Habitudes saines",
      title: "Repas & activités",
      body: "Guide alimentaire canadien, activités physiques quotidiennes et repos structuré.",
      link: "Espace parents "
    }
  },
  partnerTeaser: {
    title: "Partenariats",
    subtitle: "Un réseau de partenaires communautaires et institutionnels.",
    cta: "Voir la liste",
    andMore: "…et plus"
  },
  faqAccordion: {
    title: "Questions fréquentes",
    subtitle: "Tout ce qu'il faut savoir avant de faire une demande.",
    cta: "Espace parents",
    openLabel: "Ouvrir",
    items: [
      {
        q: "Quels sont vos horaires?",
        a: 'Nos heures varient selon le centre. Consultez "Nos centres" pour les horaires détaillés (Hamilton et Brantford).'
      },
      {
        q: "Comment puis-je demander une place?",
        a: `Cliquez sur "Demander une place" et remplissez le formulaire d'inscription. Nous vous contacterons pour la suite.`
      },
      {
        q: "Est-ce une immersion française au quotidien?",
        a: "Oui. Le français est utilisé au quotidien dans les routines, activités et jeux."
      },
      {
        q: "Y a-t-il des frais et des subventions?",
        a: `Consultez la page "Frais et subventions" dans l'Espace parents pour les infos à jour.`
      }
    ]
  },
  centresPreview: {
    title: "Nos centres",
    subtitle: "Hamilton et Brantford — coordonnées et horaires.",
    cta: "Voir tous les centres",
    ctaMobile: "Voir tous nos centres",
    phoneLabel: "Téléphone:",
    hoursHamilton: "Heures: Lun–Ven 7h00–17h30",
    hoursBrantford: "Heures: Lun–Ven 7h30–17h30",
    details: "Détails"
  },
  bottomCTA: {
    title: "Prêt(e) à faire une demande de place?",
    body: "Dites-nous quel centre vous intéresse, et on vous guidera pour la suite.",
    primaryText: "Demander une place",
    secondaryText: "Voir nos centres"
  }
};

const en = {
  nav: {
    tagline: "French-language daycare",
    about: "About Us",
    aboutDropdown: {
      vmv: "Vision, Mission, Values",
      partnerships: "Partnerships",
      testimonials: "Testimonials"
    },
    inscription: "Registration",
    parents: "Parent Portal",
    parentsDropdown: {
      guide: "Parent Guide",
      fees: "Fees & Subsidies",
      menu: "Menu",
      resources: "Parent Resources"
    },
    programmes: "Programs",
    programmesDropdown: {
      statement: "Program Statement",
      quality: "Quality",
      events: "Events"
    },
    personnel: "Staff",
    personnelDropdown: {
      recognition: "Employee Recognition",
      jobs: "Job Openings",
      join: "Join Our Team"
    },
    gouvernance: "Governance",
    contact: "Contact",
    centres: "Centres",
    cta: "Register",
    menu: "Menu",
    langLabel: "English",
    ariaNav: "Navigation",
    ariaLang: "Change language"
  },
  layout: {
    skipLinkFr: "Aller au contenu principal",
    skipLinkEn: "Skip to main content"
  },
  footer: {
    brandName: "Le Ballon Rouge",
    brandSubtitle: "French-language daycare",
    description: "French-language daycare in Ontario focused on exploration, play, and a safe environment.",
    socialTitle: "Social media",
    socialNote: "(You can replace the # links with your real URLs.)",
    quickLinksTitle: "Quick links",
    links: {
      home: "Home",
      programmes: "Programs",
      centres: "Centres",
      about: "About Us",
      inscription: "Registration",
      parents: "Parent Portal",
      personnel: "Staff",
      gouvernance: "Governance",
      contact: "Contact"
    },
    contactTitle: "Contact us",
    hamiltonTitle: "Hamilton Centre",
    brantfordTitle: "Brantford Centre",
    phoneLabel: "Phone:",
    emailLabel: "Email:",
    hoursHamilton: "Hours: Mon–Fri 7:00–17:30",
    hoursBrantford: "Hours: Mon–Fri 7:30–17:30",
    seeOnMap: "See on map →",
    newsletterTitle: "Newsletter",
    newsletterDesc: "Receive news and events (optional).",
    newsletterEmailPlaceholder: "Your email",
    newsletterEmailLabel: "Email",
    newsletterSubmit: "Subscribe",
    bottomRights: "All rights reserved",
    privacy: "Privacy Policy",
    terms: "Terms of Use",
    requestSpot: "Request a spot"
  },
  trueStats: {
    stat1: "Serving since",
    stat2: "French-language centres",
    stat3: "Ministry approved",
    stat4: "Daily French immersion"
  },
  testimonialsPreview: {
    title: "Testimonials",
    subtitle: "What parents appreciate most at Le Ballon Rouge.",
    cta: "View all testimonials",
    testimonials: [
      {
        quote: "A caring team and a truly safe environment. Our child thrives every week.",
        name: "Parent",
        location: "Hamilton"
      },
      {
        quote: "We love the daily French immersion. The routines are clear and the staff is warm.",
        name: "Parent",
        location: "Brantford"
      },
      {
        quote: "Easy communication and a wonderful play-based approach. It reassured us right from the start.",
        name: "Parent",
        location: "Ontario"
      }
    ]
  },
  storyBlock: {
    title: "The sky is the limit.",
    body: "In 1986, a group of parents incorporated La Garderie Française de Hamilton Inc. and Le Ballon Rouge opened its doors at École élémentaire catholique Monseigneur-de-Laval (Hamilton). In 2011, a second centre opened in Brantford in partnership with CSC Mon Avenir. Our indoor and outdoor environments continuously evolve to meet the needs of children.",
    learnMore: "Learn more",
    visionTitle: "Vision",
    visionBody: "Preparing generations of children for successful schooling in French.",
    missionTitle: "Mission",
    missionBody: "To provide quality French-language educational experiences that foster children's growth and independence, support families, and contribute to building a strong, inclusive Francophone community.",
    valuesTitle: "Values",
    values: [
      "Kindness",
      "Respect",
      "Safety",
      "Inclusion & diversity",
      "Partnership",
      "Excellence"
    ]
  },
  solidInfoCards: {
    sectionTitle: "Why choose Le Ballon Rouge?",
    sectionSubtitle: "A unique French-language environment focused on play and exploration.",
    card1: {
      tag: "French immersion",
      title: "French every day",
      body: "French as the main language through songs, stories, games and creative activities.",
      link: "View our programs →"
    },
    card2: {
      tag: "Small groups",
      title: "Personalized attention",
      body: "Groups adapted to each child's pace with Ministry-compliant ratios.",
      link: "Our centres →"
    },
    card3: {
      tag: "Healthy habits",
      title: "Meals & activities",
      body: "Canada's food guide, daily physical activities and structured rest.",
      link: "Parents area →"
    }
  },
  partnerTeaser: {
    title: "Partnerships",
    subtitle: "A network of community and institutional partners.",
    cta: "See the list",
    andMore: "…and more"
  },
  faqAccordion: {
    title: "Frequently Asked Questions",
    subtitle: "Everything you need to know before applying.",
    cta: "Parent Portal",
    openLabel: "Open",
    items: [
      {
        q: "What are your hours?",
        a: 'Hours vary by centre. See "Our Centres" for detailed schedules (Hamilton and Brantford).'
      },
      {
        q: "How do I request a spot?",
        a: 'Click "Request a spot" and fill out the registration form. We will follow up with you shortly.'
      },
      {
        q: "Is French used every day?",
        a: "Yes. French is used daily in routines, activities and play."
      },
      {
        q: "Are there fees and subsidies available?",
        a: 'Visit the "Fees & Subsidies" page in the Parent Portal for up-to-date information.'
      }
    ]
  },
  centresPreview: {
    title: "Our centres",
    subtitle: "Hamilton and Brantford — contacts and hours.",
    cta: "View all centres",
    ctaMobile: "View all our centres",
    phoneLabel: "Phone:",
    hoursHamilton: "Hours: Mon–Fri 7:00–17:30",
    hoursBrantford: "Hours: Mon–Fri 7:30–17:30",
    details: "Details"
  },
  bottomCTA: {
    title: "Ready to apply?",
    body: "Tell us which centre interests you, and we'll guide you through the next steps.",
    primaryText: "Request a spot",
    secondaryText: "See our centres"
  }
};

const translations = { fr, en };
function useTranslations(lang) {
  return translations[lang];
}

const $$Astro$5 = createAstro();
const $$FloatingApplyBtn = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$5, $$props, $$slots);
  Astro2.self = $$FloatingApplyBtn;
  const { lang = "fr" } = Astro2.props;
  const base = lang === "en" ? "/en" : "";
  const applyLink = `${base}/personnel/#emplois`;
  const label = lang === "en" ? "Apply" : "Postuler";
  return renderTemplate`${maybeRenderHead()}<a${addAttribute(applyLink, "href")}${addAttribute(label, "aria-label")} class="fixed bottom-6 left-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-red-700 text-white shadow-xl shadow-red-900/30 hover:bg-red-800 hover:scale-110 transition-all duration-200 group"> <!-- Briefcase Icon --> <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"> <path stroke-linecap="round" stroke-linejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path> </svg> <!-- Tooltip on Hover --> <span class="absolute left-full ml-3 whitespace-nowrap rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none"> ${label} →
</span> </a>`;
}, "C:/Users/akram/Documents/Coding Projects/leballonrouge.co/src/components/FloatingApplyBtn.astro", void 0);

const $$Astro$4 = createAstro();
const $$FloatingFeedbackBtn = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$4, $$props, $$slots);
  Astro2.self = $$FloatingFeedbackBtn;
  const { lang = "fr" } = Astro2.props;
  const label = lang === "en" ? "Feedback" : "Feedback";
  const tooltipText = lang === "en" ? "Send feedback" : "Envoyer un feedback";
  return renderTemplate`${maybeRenderHead()}<a href="mailto:leballonrouge@cscmonavenir.ca?subject=Feedback%20Site%20Web&body=Bonjour,%0A%0AVoici%20mes%20suggestions%20pour%20améliorer%20le%20site%20:%0A%0A-%20" target="_blank" rel="noopener noreferrer"${addAttribute(label, "aria-label")} class="fixed bottom-[90px] left-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-red-700 text-white shadow-xl shadow-red-900/30 hover:bg-red-800 hover:scale-110 transition-all duration-200 group"> <!-- Message Icon --> <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"> <path stroke-linecap="round" stroke-linejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path> </svg> <!-- Tooltip on Hover --> <span class="absolute left-full ml-3 whitespace-nowrap rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none"> ${tooltipText} →
</span> </a>`;
}, "C:/Users/akram/Documents/Coding Projects/leballonrouge.co/src/components/FloatingFeedbackBtn.astro", void 0);

var __freeze$4 = Object.freeze;
var __defProp$4 = Object.defineProperty;
var __template$4 = (cooked, raw) => __freeze$4(__defProp$4(cooked, "raw", { value: __freeze$4(cooked.slice()) }));
var _a$4;
const $$Astro$3 = createAstro();
const $$Nav = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$3, $$props, $$slots);
  Astro2.self = $$Nav;
  const { lang = "fr" } = Astro2.props;
  const t = useTranslations(lang).nav;
  const base = lang === "en" ? "/en" : "";
  const { user } = Astro2.locals;
  const isAuthenticated = !!user;
  const centreLinks = {
    hamilton: `${base}/centres/hamilton/`,
    brantford: `${base}/centres/brantford/`
  };
  return renderTemplate(_a$4 || (_a$4 = __template$4(["", '<header class="border-b border-black/10 bg-white/95 backdrop-blur-xl"> <div class="mx-auto max-w-screen-2xl px-3 py-3 md:px-4 md:py-4"> <div class="flex items-center justify-between"> <!-- Logo --> <a', ' class="flex min-h-0 items-center gap-2 md:gap-3 shrink-0"> <img src="/assets/images/LBR_No_Name.png" alt="Le Ballon Rouge" class="h-9 w-9 rounded-full object-contain bg-white shadow-lg md:h-11 md:w-11" loading="eager" decoding="async" width="44" height="44"> <div class="hidden sm:block"> <p class="text-sm font-black text-slate-900 md:text-base">Le Ballon Rouge</p> <p class="text-[10px] font-semibold text-slate-600 md:text-xs">', '</p> </div> </a> <!-- Desktop nav (Centered) --> <nav class="hidden xl:flex items-center justify-center flex-1 px-4"', '> <div class="flex items-center gap-1"> <div class="nav-group"> <a', ' class="nav-trigger"> ', ' <span class="arrow" aria-hidden="true"></span> </a> <div class="nav-dropdown"> <a', ' class="dropdown-item">', "</a> <a", ' class="dropdown-item">', "</a> <a", ' class="dropdown-item">', '</a> </div> </div> <div class="nav-group"> <a', ' class="nav-trigger"> ', ' <span class="arrow" aria-hidden="true"></span> </a> <div class="nav-dropdown"> <a', ' class="dropdown-item">Le Ballon Rouge \u2014 Hamilton</a> <a', ' class="dropdown-item">Le Ballon Rouge \u2014 Brantford</a> </div> </div> <div class="nav-group"> <a', ' class="nav-trigger"> ', ' <span class="arrow" aria-hidden="true"></span> </a> <div class="nav-dropdown"> <a', ' class="dropdown-item">', "</a> <a", ' class="dropdown-item">', "</a> <a", ' class="dropdown-item">', "</a> <a", ' class="dropdown-item">', '</a> </div> </div> <div class="nav-group"> <a', ' class="nav-trigger"> ', ' <span class="arrow" aria-hidden="true"></span> </a> <div class="nav-dropdown"> <a', ' class="dropdown-item">', "</a> <a", ' class="dropdown-item">', "</a> <a", ' class="dropdown-item">', '</a> </div> </div> <div class="nav-group"> <a', ' class="nav-trigger"> ', ' <span class="arrow" aria-hidden="true">\u25BE</span> </a> <div class="nav-dropdown"> <a', ' class="dropdown-item">', "</a> <a", ' class="dropdown-item">', '</a> </div> </div> <div class="nav-group"> <a', ' class="nav-trigger">', '</a> </div> <div class="nav-group"> <a', ' class="nav-trigger">', '</a> </div> <div class="nav-group"> <a', ' class="nav-trigger"> ', ' <span class="arrow" aria-hidden="true"></span> </a> <div class="nav-dropdown"> <a', ' class="dropdown-item">Le Ballon Rouge \u2014 Hamilton</a> <a', ' class="dropdown-item">Le Ballon Rouge \u2014 Brantford</a> </div> </div> </div> </nav> <!-- Right side actions (Far Right) --> <div class="flex items-center gap-2 md:gap-3 shrink-0"> <!-- Language Switcher --> <div class="nav-group hidden sm:block"> <button type="button" class="nav-trigger lang-trigger cursor-pointer" id="langToggle" aria-haspopup="true" aria-expanded="false"', '> <span class="lang-current font-bold"', "> ", ' </span> <span class="arrow" aria-hidden="true"></span> </button> <div class="nav-dropdown lang-dropdown"> <a id="lang-opt-fr" href="/" class="dropdown-item lang-option" data-lang="fr">\nFran\xE7ais\n</a> <a id="lang-opt-en" href="/en/" class="dropdown-item lang-option" data-lang="en">\nEnglish\n</a> </div> </div> <!-- Inscription CTA --> <a', ' class="hidden lg:inline-flex items-center gap-2 rounded-full bg-red-700 px-4 py-2.5 text-sm font-extrabold text-white hover:bg-red-800 shadow-lg shadow-red-700/25 transition-all duration-150"> ', ' <span aria-hidden="true">\u2192</span> </a> <!-- \u2705 AUTH-AWARE PROFILE DROPDOWN / LOGIN BUTTON --> ', ' <!-- Mobile Menu Toggle --> <button id="menuBtn" type="button" class="mobile-menu-btn flex cursor-pointer items-center justify-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-extrabold text-slate-700 hover:bg-slate-50 active:bg-slate-100 select-none transition-colors duration-150" aria-expanded="false" aria-controls="mobileMenu" aria-label="Menu"> <svg id="menuIconOpen" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" aria-hidden="true"> <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"></path> </svg> <svg id="menuIconClose" class="h-4 w-4 icon-hidden" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" aria-hidden="true"> <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"></path> </svg> <span id="menuLabel">', '</span> </button> </div> </div> </div> <!-- Mobile menu panel --> <div id="mobileMenu" class="mobile-menu-panel" aria-hidden="true"> <div class="border-t border-slate-100 bg-white/98 backdrop-blur-xl shadow-2xl shadow-black/10"> <div class="mx-auto max-w-7xl px-4 pb-6 pt-4"> <p class="mb-3 text-[10px] font-black uppercase tracking-[0.15em] text-slate-400">Navigation</p> <nav aria-label="Mobile navigation" class="grid grid-cols-2 gap-2"> <a', ' class="mobile-nav-link group flex items-center gap-2 rounded-2xl border border-transparent px-4 py-3.5 text-sm font-bold text-slate-700 transition-all duration-150 hover:border-red-100 hover:bg-red-50 hover:text-red-700"> <span class="h-1.5 w-1.5 rounded-full bg-slate-300 transition-colors duration-150 group-hover:bg-red-400"></span> ', " </a> <a", ' class="mobile-nav-link group flex items-center gap-2 rounded-2xl border border-transparent px-4 py-3.5 text-sm font-bold text-slate-700 transition-all duration-150 hover:border-red-100 hover:bg-red-50 hover:text-red-700"> <span class="h-1.5 w-1.5 rounded-full bg-slate-300 transition-colors duration-150 group-hover:bg-red-400"></span> ', " </a> <a", ' class="mobile-nav-link group flex items-center gap-2 rounded-2xl border border-transparent px-4 py-3.5 text-sm font-bold text-slate-700 transition-all duration-150 hover:border-red-100 hover:bg-red-50 hover:text-red-700"> <span class="h-1.5 w-1.5 rounded-full bg-slate-300 transition-colors duration-150 group-hover:bg-red-400"></span> ', " </a> <a", ' class="mobile-nav-link group flex items-center gap-2 rounded-2xl border border-transparent px-4 py-3.5 text-sm font-bold text-slate-700 transition-all duration-150 hover:border-red-100 hover:bg-red-50 hover:text-red-700"> <span class="h-1.5 w-1.5 rounded-full bg-slate-300 transition-colors duration-150 group-hover:bg-red-400"></span> ', " </a> <a", ' class="mobile-nav-link group flex items-center gap-2 rounded-2xl border border-transparent px-4 py-3.5 text-sm font-bold text-slate-700 transition-all duration-150 hover:border-red-100 hover:bg-red-50 hover:text-red-700"> <span class="h-1.5 w-1.5 rounded-full bg-slate-300 transition-colors duration-150 group-hover:bg-red-400"></span>\nLe Ballon Rouge \u2014 Hamilton\n</a> <a', ' class="mobile-nav-link group flex items-center gap-2 rounded-2xl border border-transparent px-4 py-3.5 text-sm font-bold text-slate-700 transition-all duration-150 hover:border-red-100 hover:bg-red-50 hover:text-red-700"> <span class="h-1.5 w-1.5 rounded-full bg-slate-300 transition-colors duration-150 group-hover:bg-red-400"></span>\nLe Ballon Rouge \u2014 Brantford\n</a> <a', ' class="mobile-nav-link group flex items-center gap-2 rounded-2xl border border-transparent px-4 py-3.5 text-sm font-bold text-slate-700 transition-all duration-150 hover:border-red-100 hover:bg-red-50 hover:text-red-700"> <span class="h-1.5 w-1.5 rounded-full bg-slate-300 transition-colors duration-150 group-hover:bg-red-400"></span> ', " </a> <a", ' class="mobile-nav-link group flex items-center gap-2 rounded-2xl border border-transparent px-4 py-3.5 text-sm font-bold text-slate-700 transition-all duration-150 hover:border-red-100 hover:bg-red-50 hover:text-red-700"> <span class="h-1.5 w-1.5 rounded-full bg-slate-300 transition-colors duration-150 group-hover:bg-red-400"></span> ', " </a> <a", ' class="mobile-nav-link group flex items-center gap-2 rounded-2xl border border-transparent px-4 py-3.5 text-sm font-bold text-slate-700 transition-all duration-150 hover:border-red-100 hover:bg-red-50 hover:text-red-700"> <span class="h-1.5 w-1.5 rounded-full bg-slate-300 transition-colors duration-150 group-hover:bg-red-400"></span> ', " </a> <a", ' class="mobile-nav-link group flex items-center gap-2 rounded-2xl border border-transparent px-4 py-3.5 text-sm font-bold text-slate-700 transition-all duration-150 hover:border-red-100 hover:bg-red-50 hover:text-red-700"> <span class="h-1.5 w-1.5 rounded-full bg-slate-300 transition-colors duration-150 group-hover:bg-red-400"></span> ', ' </a> </nav> <!-- Mobile CTA Buttons --> <div class="mt-6 flex flex-col gap-3"> <a', ' class="flex items-center justify-center gap-2 rounded-full bg-red-700 px-4 py-3 text-sm font-extrabold text-white hover:bg-red-800 shadow-lg shadow-red-700/25 transition-all duration-150"> ', ' <span aria-hidden="true">\u2192</span> </a> ', " </div> </div> </div> </div> <!-- Nav inline script for mobile menu toggle --> <script>\n    const menuBtn = document.getElementById('menuBtn');\n    const mobileMenu = document.getElementById('mobileMenu');\n    const menuIconOpen = document.getElementById('menuIconOpen');\n    const menuIconClose = document.getElementById('menuIconClose');\n    const menuLabel = document.getElementById('menuLabel');\n\n    if (menuBtn && mobileMenu) {\n      menuBtn.addEventListener('click', () => {\n        const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';\n        menuBtn.setAttribute('aria-expanded', String(!isOpen));\n        mobileMenu.setAttribute('aria-hidden', String(isOpen));\n        \n        if (!isOpen) {\n          menuIconOpen.classList.add('icon-hidden');\n          menuIconClose.classList.remove('icon-hidden');\n          mobileMenu.classList.add('open');\n        } else {\n          menuIconOpen.classList.remove('icon-hidden');\n          menuIconClose.classList.add('icon-hidden');\n          mobileMenu.classList.remove('open');\n        }\n      });\n    }\n  <\/script> </header>"])), maybeRenderHead(), addAttribute(`${base}/`, "href"), t.tagline, addAttribute(t.ariaNav, "aria-label"), addAttribute(`${base}/qui-sommes-nous/`, "href"), t.about, addAttribute(`${base}/qui-sommes-nous/#vmv`, "href"), t.aboutDropdown.vmv, addAttribute(`${base}/qui-sommes-nous/#partenariats`, "href"), t.aboutDropdown.partnerships, addAttribute(`${base}/qui-sommes-nous/#temoignages`, "href"), t.aboutDropdown.testimonials, addAttribute(`${base}/inscription/`, "href"), t.inscription, addAttribute(`${base}/inscription/hamilton/`, "href"), addAttribute(`${base}/inscription/brantford/`, "href"), addAttribute(`${base}/espace-parents/`, "href"), t.parents, addAttribute(`${base}/espace-parents/#guide`, "href"), t.parentsDropdown.guide, addAttribute(`${base}/espace-parents/#frais`, "href"), t.parentsDropdown.fees, addAttribute(`${base}/espace-parents/#menu`, "href"), t.parentsDropdown.menu, addAttribute(`${base}/espace-parents/#ressources`, "href"), t.parentsDropdown.resources, addAttribute(`${base}/programmes/`, "href"), t.programmes, addAttribute(`${base}/programmes/#enonce`, "href"), t.programmesDropdown.statement, addAttribute(`${base}/programmes/#qualite`, "href"), t.programmesDropdown.quality, addAttribute(`${base}/programmes/#evenements`, "href"), t.programmesDropdown.events, addAttribute(`${base}/personnel/`, "href"), t.personnel, addAttribute(`${base}/personnel/#reconnaissances`, "href"), t.personnelDropdown.recognition, addAttribute(`${base}/personnel/#emplois`, "href"), t.personnelDropdown.jobs, addAttribute(`${base}/gouvernance/`, "href"), t.gouvernance, addAttribute(`${base}/contact/`, "href"), t.contact, addAttribute(`${base}/centres/`, "href"), t.centres, addAttribute(centreLinks.hamilton, "href"), addAttribute(centreLinks.brantford, "href"), addAttribute(t.ariaLang, "aria-label"), addAttribute(lang, "data-lang"), t.langLabel, addAttribute(`${base}/inscription/`, "href"), t.cta, isAuthenticated ? renderTemplate`<div class="relative group hidden sm:block"> <!-- Trigger Button --> <button class="flex items-center gap-2 rounded-full bg-slate-900 pl-1 pr-3 py-1 text-sm font-bold text-white hover:bg-slate-800 transition-all duration-150 cursor-pointer"> <div class="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center text-xs font-black"> ${user.email?.charAt(0).toUpperCase() || "P"} </div> <span class="max-w-[100px] truncate">${user.email?.split("@")[0]}</span> <svg class="w-4 h-4 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg> </button> <!-- Dropdown Menu (Streamlined: No Profile Link) --> <div class="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-xl border border-black/5 py-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-right z-50"> <a href="/accounts/dashboard" class="block px-4 py-3 text-sm font-bold text-slate-700 hover:bg-red-50 hover:text-red-700 transition-colors">
Tableau de bord
</a> <div class="h-px bg-black/5 my-1"></div> <a href="/api/auth/signout" class="block px-4 py-3 text-sm font-bold text-red-600 hover:bg-red-50 transition-colors">
Se déconnecter
</a> </div> </div>` : renderTemplate`<a id="global-login-btn"${addAttribute(`${base}/accounts/login`, "href")} class="hidden sm:inline-flex items-center gap-2 rounded-full border-2 border-red-700 bg-white px-4 py-2 text-sm font-extrabold text-red-700 hover:bg-red-50 transition-all duration-150"> <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"> <path stroke-linecap="round" stroke-linejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path> </svg>
Se Connecter!
</a>`, t.menu, addAttribute(`${base}/qui-sommes-nous/`, "href"), t.about, addAttribute(`${base}/inscription/`, "href"), t.inscription, addAttribute(`${base}/espace-parents/`, "href"), t.parents, addAttribute(`${base}/centres/`, "href"), t.centres, addAttribute(centreLinks.hamilton, "href"), addAttribute(centreLinks.brantford, "href"), addAttribute(`${base}/programmes/`, "href"), t.programmes, addAttribute(`${base}/personnel/`, "href"), t.personnel, addAttribute(`${base}/gouvernance/`, "href"), t.gouvernance, addAttribute(`${base}/contact/`, "href"), t.contact, addAttribute(`${base}/inscription/`, "href"), t.cta, isAuthenticated ? renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result2) => renderTemplate` <a href="/accounts/dashboard" class="flex items-center justify-center gap-2 rounded-full bg-slate-900 px-4 py-3 text-sm font-extrabold text-white hover:bg-slate-800 transition-all duration-150">
Mon Espace →
</a> <a href="/api/auth/signout" class="flex items-center justify-center gap-2 rounded-full border-2 border-red-200 bg-red-50 px-4 py-3 text-sm font-extrabold text-red-700 hover:bg-red-100 transition-all duration-150">
Se déconnecter
</a> ` })}` : renderTemplate`<a${addAttribute(`${base}/accounts/login`, "href")} class="flex items-center justify-center gap-2 rounded-full border-2 border-red-700 bg-white px-4 py-3 text-sm font-extrabold text-red-700 hover:bg-red-50 transition-all duration-150">
Espace Parents →
</a>`);
}, "C:/Users/akram/Documents/Coding Projects/leballonrouge.co/src/components/nav.astro", void 0);

var __freeze$3 = Object.freeze;
var __defProp$3 = Object.defineProperty;
var __template$3 = (cooked, raw) => __freeze$3(__defProp$3(cooked, "raw", { value: __freeze$3(cooked.slice()) }));
var _a$3;
const $$Astro$2 = createAstro();
const $$Footer = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$2, $$props, $$slots);
  Astro2.self = $$Footer;
  const { lang = "fr" } = Astro2.props;
  const t = useTranslations(lang).footer;
  const isEn = lang === "en";
  const base = isEn ? "/en" : "";
  const currentPath = Astro2.url.pathname;
  return renderTemplate(_a$3 || (_a$3 = __template$3(["", '<footer class="border-t border-black/10 bg-[#171717] text-white"> <div class="mx-auto max-w-7xl px-4 py-14"> <!-- Top row --> <div class="grid gap-10 lg:grid-cols-4"> <!-- Brand / about --> <div class="lg:col-span-1"> <div class="flex items-center gap-3"> <img src="/assets/images/LBR_No_Name.png" alt="Le Ballon Rouge" class="h-11 w-11 rounded-full object-contain bg-white shadow-lg" loading="eager" decoding="async"> <div class="leading-tight"> <p class="text-lg font-extrabold">', '</p> <p class="text-sm font-semibold text-white/70">', '</p> </div> </div> <p class="mt-4 text-white/70 leading-7">', '</p> <!-- Social links --> <div class="mt-6"> <p class="text-sm font-black uppercase tracking-wider text-white/60"> ', ' </p> <div class="mt-3 flex flex-wrap gap-2"> <!-- Facebook --> <a href="#" aria-label="Facebook" class="footer-social-pill"> <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"> <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"></path> </svg>\nFacebook\n</a> <!-- Instagram --> <a href="#" aria-label="Instagram" class="footer-social-pill"> <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"> <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"></path> </svg>\nInstagram\n</a> <!-- YouTube --> <a href="#" aria-label="YouTube" class="footer-social-pill"> <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"> <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"></path> </svg>\nYouTube\n</a> </div> </div> </div> <!-- Quick links \u2014 active page highlighted with red dot --> <div> <p class="text-sm font-black uppercase tracking-wider text-white/60"> ', ' </p> <ul class="mt-4 space-y-1"> ', ' </ul> </div> <!-- Centres contact --> <div class="lg:col-span-2"> <p class="text-sm font-black uppercase tracking-wider text-white/60"> ', ' </p> <div class="mt-4 grid gap-5 md:grid-cols-2"> <!-- Hamilton --> <div class="contact-card rounded-3xl border border-white/10 bg-white/5 p-6 transition-colors hover:bg-white/8"> <div class="flex items-center gap-2 mb-3"> <!-- Location pin --> <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" class="text-red-500 shrink-0" aria-hidden="true"> <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"></path> </svg> <p class="text-lg font-extrabold">', '</p> </div> <p class="text-white/70 leading-7 text-sm">\n135 Bendamere Ave<br>\nHamilton, ON L9C 1N4\n</p> <div class="mt-3 space-y-2"> <!-- Phone --> <p class="flex items-center gap-2 text-white/80 font-semibold text-sm"> <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="currentColor" class="text-white/40 shrink-0" aria-hidden="true"> <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"></path> </svg> <a class="hover:text-white underline underline-offset-4" href="tel:+19053838371">905-383-8371</a> </p> <!-- Email --> <p class="flex items-start gap-2 text-white/80 font-semibold text-sm"> <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="currentColor" class="text-white/40 shrink-0 mt-0.5" aria-hidden="true"> <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"></path> </svg> <a class="hover:text-white underline underline-offset-4 break-all" href="mailto:leballonrouge@cscmonavenir.ca">\nleballonrouge@cscmonavenir.ca\n</a> </p> <!-- Hours --> <p class="flex items-center gap-2 text-white/70 text-sm"> <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="currentColor" class="text-white/40 shrink-0" aria-hidden="true"> <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z"></path> </svg> ', " </p> </div> <a", ' class="mt-4 inline-flex items-center gap-1.5 rounded-full bg-red-700 px-4 py-2 text-sm font-extrabold hover:bg-red-800 transition-colors"> ', ' <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"> <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"></path> </svg> </a> </div> <!-- Brantford --> <div class="contact-card rounded-3xl border border-white/10 bg-white/5 p-6 transition-colors hover:bg-white/8"> <div class="flex items-center gap-2 mb-3"> <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" class="text-red-500 shrink-0" aria-hidden="true"> <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"></path> </svg> <p class="text-lg font-extrabold">', '</p> </div> <p class="text-white/70 leading-7 text-sm">\n60 Clench Ave<br>\nBrantford, ON N3T 1B8\n</p> <div class="mt-3 space-y-2"> <!-- Phone --> <p class="flex items-center gap-2 text-white/80 font-semibold text-sm"> <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="currentColor" class="text-white/40 shrink-0" aria-hidden="true"> <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"></path> </svg> <a class="hover:text-white underline underline-offset-4" href="tel:+15197536541">519-753-6541</a> </p> <!-- Email --> <p class="flex items-start gap-2 text-white/80 font-semibold text-sm"> <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="currentColor" class="text-white/40 shrink-0 mt-0.5" aria-hidden="true"> <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"></path> </svg> <a class="hover:text-white underline underline-offset-4 break-all" href="mailto:leballonrougebrantford@cscmonavenir.ca">\nleballonrougebrantford@cscmonavenir.ca\n</a> </p> <!-- Hours --> <p class="flex items-center gap-2 text-white/70 text-sm"> <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="currentColor" class="text-white/40 shrink-0" aria-hidden="true"> <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z"></path> </svg> ', " </p> </div> <a", ' class="mt-4 inline-flex items-center gap-1.5 rounded-full bg-red-700 px-4 py-2 text-sm font-extrabold hover:bg-red-800 transition-colors"> ', ' <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"> <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"></path> </svg> </a> </div> </div> <!-- Newsletter --> <div class="mt-6 rounded-3xl border border-white/10 bg-white/5 p-6"> <div class="flex flex-col gap-4 md:flex-row md:items-center md:justify-between"> <div> <p class="text-lg font-extrabold">', '</p> <p class="mt-1 text-white/70 text-sm">', `</p> </div> <form class="flex w-full max-w-md gap-2" onsubmit="event.preventDefault(); alert('Merci! (Demo)');"> <label class="sr-only" for="newsletterEmail">`, '</label> <input id="newsletterEmail" type="email" required class="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-red-500"', '> <button class="rounded-2xl bg-red-700 px-5 py-3 font-extrabold hover:bg-red-800 transition-colors shrink-0"> ', ' </button> </form> </div> </div> </div> </div> <!-- Bottom row --> <div class="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 md:flex-row md:items-center md:justify-between"> <p class="text-sm text-white/60">\n\xA9 <span id="year"></span> ', ". ", '.\n</p> <div class="flex flex-wrap gap-4 text-sm font-semibold text-white/70"> <a href="#" class="hover:text-white transition-colors">', '</a> <a href="#" class="hover:text-white transition-colors">', "</a> <a", ' class="hover:text-white transition-colors">', "</a> </div> </div> </div> <script>\n    const yearEl = document.getElementById('year');\n    if (yearEl) yearEl.textContent = String(new Date().getFullYear());\n  <\/script> </footer>"])), maybeRenderHead(), t.brandName, t.brandSubtitle, t.description, t.socialTitle, t.quickLinksTitle, [
    { href: `${base}/`, label: t.links.home },
    { href: `${base}/programmes/`, label: t.links.programmes },
    { href: `${base}/centres/`, label: t.links.centres },
    { href: `${base}/qui-sommes-nous/`, label: t.links.about },
    { href: `${base}/inscription/`, label: t.links.inscription },
    { href: `${base}/espace-parents/`, label: t.links.parents },
    { href: `${base}/personnel/`, label: t.links.personnel },
    { href: `${base}/gouvernance/`, label: t.links.gouvernance },
    { href: `${base}/contact/`, label: t.links.contact }
  ].map(({ href, label }) => {
    const isActive = href === `${base}/` ? currentPath === `${base}/` || currentPath === "/" : currentPath.startsWith(href);
    return renderTemplate`<li> <a${addAttribute(href, "href")}${addAttribute(`footer-nav-link ${isActive ? "footer-nav-active" : ""}`, "class")}${addAttribute(isActive ? "page" : void 0, "aria-current")}>  <span class="footer-nav-dot" aria-hidden="true"></span> ${label} </a> </li>`;
  }), t.contactTitle, t.hamiltonTitle, t.hoursHamilton, addAttribute(`${base}/centres/#hamilton`, "href"), t.seeOnMap, t.brantfordTitle, t.hoursBrantford, addAttribute(`${base}/centres/#brantford`, "href"), t.seeOnMap, t.newsletterTitle, t.newsletterDesc, t.newsletterEmailLabel, addAttribute(t.newsletterEmailPlaceholder, "placeholder"), t.newsletterSubmit, t.brandName, t.bottomRights, t.privacy, t.terms, addAttribute(`${base}/inscription/`, "href"), t.requestSpot);
}, "C:/Users/akram/Documents/Coding Projects/leballonrouge.co/src/components/Footer.astro", void 0);

var __freeze$2 = Object.freeze;
var __defProp$2 = Object.defineProperty;
var __template$2 = (cooked, raw) => __freeze$2(__defProp$2(cooked, "raw", { value: __freeze$2(cooked.slice()) }));
var _a$2;
const $$Astro$1 = createAstro();
const $$BackToTop = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$BackToTop;
  return renderTemplate(_a$2 || (_a$2 = __template$2(["<!-- Back to top button \u2014 hidden by default, shown via JS scroll listener -->", `<button id="backToTop" aria-label="Retour en haut de page" class="back-to-top"> <!-- Up arrow SVG --> <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"> <path d="M12 19V5M5 12l7-7 7 7"></path> </svg> </button> <script>
  function initBackToTop() {
    var btn = document.getElementById('backToTop');
    if (!btn) return;

    // Show button after scrolling 400px down
    function onScroll() {
      if (window.scrollY > 400) {
        btn.classList.add('is-visible');
      } else {
        btn.classList.remove('is-visible');
      }
    }

    // Smooth scroll back to top on click
    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Listen for scroll \u2014 passive for performance
    window.addEventListener('scroll', onScroll, { passive: true });

    // Run once on init in case page loads already scrolled
    onScroll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initBackToTop);
  } else {
    initBackToTop();
  }

  // Re-init on Astro page transitions
  document.addEventListener('astro:after-swap', initBackToTop);
<\/script>`])), maybeRenderHead());
}, "C:/Users/akram/Documents/Coding Projects/leballonrouge.co/src/components/BackToTop.astro", void 0);

var __freeze$1 = Object.freeze;
var __defProp$1 = Object.defineProperty;
var __template$1 = (cooked, raw) => __freeze$1(__defProp$1(cooked, "raw", { value: __freeze$1(cooked.slice()) }));
var _a$1;
const $$Toast = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate(_a$1 || (_a$1 = __template$1(["<!--\n  Branded success toast \u2014 shown after any form submission.\n  JS in each page calls: window.showToast('Your message here')\n  Auto-dismisses after 5 seconds.\n-->", `<div id="toast" role="status" aria-live="polite" aria-atomic="true" class="fixed bottom-6 left-1/2 z-[9999] flex items-center gap-3 rounded-2xl border border-green-100 bg-white px-5 py-4 shadow-2xl shadow-black/10 transition-all duration-300" data-astro-cid-5i5fqekp> <!-- Icon --> <div class="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-green-50" data-astro-cid-5i5fqekp> <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5" aria-hidden="true" data-astro-cid-5i5fqekp> <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" data-astro-cid-5i5fqekp></path> </svg> </div> <!-- Text --> <div data-astro-cid-5i5fqekp> <p id="toast-title" class="text-sm font-black text-slate-900" data-astro-cid-5i5fqekp>Merci!</p> <p id="toast-body" class="text-xs font-semibold text-slate-500" data-astro-cid-5i5fqekp>Votre demande a bien \xE9t\xE9 envoy\xE9e.</p> </div> <!-- Close button --> <button id="toast-close" aria-label="Fermer" class="ml-2 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-slate-600" data-astro-cid-5i5fqekp> <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3" aria-hidden="true" data-astro-cid-5i5fqekp> <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" data-astro-cid-5i5fqekp></path> </svg> </button> </div>  <script>
  (function () {
    var toast      = document.getElementById('toast');
    var toastTitle = document.getElementById('toast-title');
    var toastBody  = document.getElementById('toast-body');
    var closeBtn   = document.getElementById('toast-close');
    var hideTimer  = null;

    function hideToast() {
      clearTimeout(hideTimer);
      toast.classList.remove('toast-visible');
    }

    window.showToast = function (title, body) {
      toastTitle.textContent = title || 'Merci!';
      toastBody.textContent  = body  || 'Votre demande a bien \xE9t\xE9 envoy\xE9e.';
      toast.classList.add('toast-visible');
      clearTimeout(hideTimer);
      hideTimer = setTimeout(hideToast, 5000);
    };

    window.handleFormSubmit = function (event, form, title, body) {
      event.preventDefault();

      var data = new FormData(form);

      fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(data).toString(),
      })
      .then(function () {
        window.showToast(title, body);
        form.reset();
      })
      .catch(function () {
        window.showToast(
          'Erreur r\xE9seau',
          'Veuillez r\xE9essayer ou nous contacter directement.'
        );
      });
    };

    closeBtn.addEventListener('click', hideToast);
  })();
<\/script>`])), maybeRenderHead());
}, "C:/Users/akram/Documents/Coding Projects/leballonrouge.co/src/components/Toast.astro", void 0);

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(raw || cooked.slice()) }));
var _a;
const $$Astro = createAstro();
const $$BaseLayout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$BaseLayout;
  const {
    title = "TODO: Page title",
    lang = "fr",
    description = "TODO: Page description"
  } = Astro2.props;
  const t = useTranslations(lang);
  return renderTemplate(_a || (_a = __template(["<html", '> <head><meta charset="utf-8"><link rel="icon" type="image/svg+xml" href="/favicon.svg"><meta name="viewport" content="width=device-width, initial-scale=1.0"><!-- Primary SEO --><title>', ' | Le Ballon Rouge</title><meta name="description"', '><meta name="robots" content="index, follow"><link rel="canonical"', '><!-- Open Graph --><meta property="og:type" content="website"><meta property="og:site_name" content="Le Ballon Rouge"><meta property="og:title"', '><meta property="og:description"', '><meta property="og:url"', '><meta property="og:image" content="https://leballonrouge.ca/og-image.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:locale"', '><!-- Twitter / X card --><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title"', '><meta name="twitter:description"', '><meta name="twitter:image" content="https://leballonrouge.ca/og-image.jpg"><!-- Iconify --><script src="https://code.iconify.design/3/3.1.1/iconify.min.js" defer><\/script><!-- \u2705 FIX: Declare global type FIRST so TS knows window.supabase exists --><script>\n      /** @type {any} */\n      window.supabase = null;\n    <\/script>', '</head> <body class="min-h-screen text-slate-800 antialiased"> <a href="#main" class="sr-only focus:not-sr-only fixed left-4 top-4 z-50 rounded-xl bg-white px-3 py-2 shadow-lg focus:outline-none focus:ring-2 focus:ring-red-500"> ', " </a> ", ' <main id="main"> ', " </main> ", " ", " ", ` <!-- Smart sticky nav script (Existing - Unchanged) --> <script>
      (function () {
        var header = document.querySelector('header');
        if (!header) return;

        function setBodyPadding() {
          var h = header.offsetHeight;
          if (h > 0) document.body.style.paddingTop = h + 'px';
        }

        requestAnimationFrame(setBodyPadding);
        window.addEventListener('load',   setBodyPadding, { passive: true });
        window.addEventListener('resize', setBodyPadding, { passive: true });

        var lastY     = window.scrollY;
        var ticking   = false;
        var THRESHOLD = 80;

        function update() {
          var currentY = window.scrollY;
          header.classList.toggle('is-scrolled', currentY > 10);
          if (currentY > THRESHOLD) {
            header.classList.toggle('nav-hidden', currentY > lastY);
          } else {
            header.classList.remove('nav-hidden');
          }
          lastY   = currentY;
          ticking = false;
        }

        window.addEventListener('scroll', function () {
          if (!ticking) { requestAnimationFrame(update); ticking = true; }
        }, { passive: true });

        document.addEventListener('astro:after-swap', function () {
          setBodyPadding();
          lastY = window.scrollY;
          header.classList.remove('nav-hidden', 'is-scrolled');
        });
      })();
    <\/script> <!-- \u2705 PRIVACY GUARD: Blurs protected content when not logged in --> <script>
      // Wrap in a named function so we can call it on page swaps
      function initPrivacyGuard() {
        if (!window.supabase) return;
        
        window.supabase.auth.getSession().then(({ data: { session } }) => {
          const isLoggedIn = !!session;
          
          // Find all protected elements
          const protectedItems = document.querySelectorAll('.protected-media, .protected-content');
          
          protectedItems.forEach(el => {
            if (isLoggedIn) {
              el.classList.remove('blurred', 'locked-overlay');
              el.removeAttribute('aria-hidden');
              const overlay = el.querySelector('.lock-overlay');
              if (overlay) overlay.remove();
            } else {
              el.classList.add('blurred');
              el.setAttribute('aria-hidden', 'true');
              
              if (!el.querySelector('.lock-overlay')) {
                const overlay = document.createElement('div');
                overlay.className = 'lock-overlay absolute inset-0 flex items-center justify-center bg-white/60 backdrop-blur-sm z-10 rounded-[28px] cursor-pointer';
                overlay.innerHTML = \`
                  <div class="text-center p-4 pointer-events-none">
                    <span class="text-3xl mb-2 block">\u{1F512}</span>
                    <p class="text-sm font-bold text-slate-700">Contenu r\xE9serv\xE9 aux familles</p>
                    <a href="/espace-parents/login" class="mt-2 inline-block text-xs font-extrabold text-red-700 hover:underline pointer-events-auto">Se connecter \u2192</a>
                  </div>
                \`;
                el.style.position = 'relative';
                el.appendChild(overlay);
              }
            }
          });

          // Update Nav Button if exists
          const loginBtn = document.getElementById('global-login-btn');
          if (loginBtn) {
            loginBtn.textContent = isLoggedIn ? 'Mon Compte' : 'Espace Parents';
            loginBtn.href = isLoggedIn ? '/espace-parents/dashboard' : '/espace-parents/login';
          }
        }).catch(err => console.error('Privacy Guard Error:', err));
      }

      // Run on initial load
      document.addEventListener('DOMContentLoaded', initPrivacyGuard);
      
      // \u2705 CRITICAL: Re-run on Astro page transitions so blur updates without refresh
      document.addEventListener('astro:after-swap', initPrivacyGuard);
    <\/script> <!-- Global Styles for Protected Content -->  <!-- legacy.js --> <script src="/assets/scripts/legacy.js"><\/script> <!-- \u2705 EXISTING: Floating Job Application Button --> `, " <!-- \u2705 NEW: Global Feedback Button (Sits above the Apply button) --> ", " </body></html>"], ["<html", '> <head><meta charset="utf-8"><link rel="icon" type="image/svg+xml" href="/favicon.svg"><meta name="viewport" content="width=device-width, initial-scale=1.0"><!-- Primary SEO --><title>', ' | Le Ballon Rouge</title><meta name="description"', '><meta name="robots" content="index, follow"><link rel="canonical"', '><!-- Open Graph --><meta property="og:type" content="website"><meta property="og:site_name" content="Le Ballon Rouge"><meta property="og:title"', '><meta property="og:description"', '><meta property="og:url"', '><meta property="og:image" content="https://leballonrouge.ca/og-image.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:locale"', '><!-- Twitter / X card --><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title"', '><meta name="twitter:description"', '><meta name="twitter:image" content="https://leballonrouge.ca/og-image.jpg"><!-- Iconify --><script src="https://code.iconify.design/3/3.1.1/iconify.min.js" defer><\/script><!-- \u2705 FIX: Declare global type FIRST so TS knows window.supabase exists --><script>\n      /** @type {any} */\n      window.supabase = null;\n    <\/script>', '</head> <body class="min-h-screen text-slate-800 antialiased"> <a href="#main" class="sr-only focus:not-sr-only fixed left-4 top-4 z-50 rounded-xl bg-white px-3 py-2 shadow-lg focus:outline-none focus:ring-2 focus:ring-red-500"> ', " </a> ", ' <main id="main"> ', " </main> ", " ", " ", ` <!-- Smart sticky nav script (Existing - Unchanged) --> <script>
      (function () {
        var header = document.querySelector('header');
        if (!header) return;

        function setBodyPadding() {
          var h = header.offsetHeight;
          if (h > 0) document.body.style.paddingTop = h + 'px';
        }

        requestAnimationFrame(setBodyPadding);
        window.addEventListener('load',   setBodyPadding, { passive: true });
        window.addEventListener('resize', setBodyPadding, { passive: true });

        var lastY     = window.scrollY;
        var ticking   = false;
        var THRESHOLD = 80;

        function update() {
          var currentY = window.scrollY;
          header.classList.toggle('is-scrolled', currentY > 10);
          if (currentY > THRESHOLD) {
            header.classList.toggle('nav-hidden', currentY > lastY);
          } else {
            header.classList.remove('nav-hidden');
          }
          lastY   = currentY;
          ticking = false;
        }

        window.addEventListener('scroll', function () {
          if (!ticking) { requestAnimationFrame(update); ticking = true; }
        }, { passive: true });

        document.addEventListener('astro:after-swap', function () {
          setBodyPadding();
          lastY = window.scrollY;
          header.classList.remove('nav-hidden', 'is-scrolled');
        });
      })();
    <\/script> <!-- \u2705 PRIVACY GUARD: Blurs protected content when not logged in --> <script>
      // Wrap in a named function so we can call it on page swaps
      function initPrivacyGuard() {
        if (!window.supabase) return;
        
        window.supabase.auth.getSession().then(({ data: { session } }) => {
          const isLoggedIn = !!session;
          
          // Find all protected elements
          const protectedItems = document.querySelectorAll('.protected-media, .protected-content');
          
          protectedItems.forEach(el => {
            if (isLoggedIn) {
              el.classList.remove('blurred', 'locked-overlay');
              el.removeAttribute('aria-hidden');
              const overlay = el.querySelector('.lock-overlay');
              if (overlay) overlay.remove();
            } else {
              el.classList.add('blurred');
              el.setAttribute('aria-hidden', 'true');
              
              if (!el.querySelector('.lock-overlay')) {
                const overlay = document.createElement('div');
                overlay.className = 'lock-overlay absolute inset-0 flex items-center justify-center bg-white/60 backdrop-blur-sm z-10 rounded-[28px] cursor-pointer';
                overlay.innerHTML = \\\`
                  <div class="text-center p-4 pointer-events-none">
                    <span class="text-3xl mb-2 block">\u{1F512}</span>
                    <p class="text-sm font-bold text-slate-700">Contenu r\xE9serv\xE9 aux familles</p>
                    <a href="/espace-parents/login" class="mt-2 inline-block text-xs font-extrabold text-red-700 hover:underline pointer-events-auto">Se connecter \u2192</a>
                  </div>
                \\\`;
                el.style.position = 'relative';
                el.appendChild(overlay);
              }
            }
          });

          // Update Nav Button if exists
          const loginBtn = document.getElementById('global-login-btn');
          if (loginBtn) {
            loginBtn.textContent = isLoggedIn ? 'Mon Compte' : 'Espace Parents';
            loginBtn.href = isLoggedIn ? '/espace-parents/dashboard' : '/espace-parents/login';
          }
        }).catch(err => console.error('Privacy Guard Error:', err));
      }

      // Run on initial load
      document.addEventListener('DOMContentLoaded', initPrivacyGuard);
      
      // \u2705 CRITICAL: Re-run on Astro page transitions so blur updates without refresh
      document.addEventListener('astro:after-swap', initPrivacyGuard);
    <\/script> <!-- Global Styles for Protected Content -->  <!-- legacy.js --> <script src="/assets/scripts/legacy.js"><\/script> <!-- \u2705 EXISTING: Floating Job Application Button --> `, " <!-- \u2705 NEW: Global Feedback Button (Sits above the Apply button) --> ", " </body></html>"])), addAttribute(lang, "lang"), title, addAttribute(description, "content"), addAttribute(`https://leballonrouge.ca${Astro2.url.pathname}`, "href"), addAttribute(`${title} | Le Ballon Rouge`, "content"), addAttribute(description, "content"), addAttribute(`https://leballonrouge.ca${Astro2.url.pathname}`, "content"), addAttribute(lang === "en" ? "en_CA" : "fr_CA", "content"), addAttribute(`${title} | Le Ballon Rouge`, "content"), addAttribute(description, "content"), renderHead(), lang === "en" ? t.layout.skipLinkEn : t.layout.skipLinkFr, renderComponent($$result, "Nav", $$Nav, { "lang": lang }), renderSlot($$result, $$slots["default"]), renderComponent($$result, "Footer", $$Footer, { "lang": lang }), renderComponent($$result, "BackToTop", $$BackToTop, {}), renderComponent($$result, "Toast", $$Toast, {}), renderComponent($$result, "FloatingApplyBtn", $$FloatingApplyBtn, { "lang": lang }), renderComponent($$result, "FloatingFeedbackBtn", $$FloatingFeedbackBtn, { "lang": lang }));
}, "C:/Users/akram/Documents/Coding Projects/leballonrouge.co/src/layouts/BaseLayout.astro", void 0);

export { $$BaseLayout as $, $$BackToTop as a, useTranslations as u };
