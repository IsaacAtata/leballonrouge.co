import { c as createComponent, m as maybeRenderHead, a as addAttribute, r as renderTemplate, b as createAstro, d as renderComponent } from '../chunks/astro/server_CzyC2A-W.mjs';
import 'kleur/colors';
import 'html-escaper';
import { $ as $$BaseLayout } from '../chunks/BaseLayout_CSaGariX.mjs';
import { $ as $$EventCarousel } from '../chunks/EventCarousel_Sxug0X10.mjs';
import 'clsx';
export { renderers } from '../renderers.mjs';

const $$Astro$1 = createAstro();
const $$EventAccordionCard = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$EventAccordionCard;
  const {
    icon,
    tag,
    title,
    body,
    pills,
    bullets,
    href,
    gradient,
    blob
  } = Astro2.props;
  return renderTemplate`<!-- REMOVED the 'name' attribute so they act independently -->${maybeRenderHead()}<details class="event-item group overflow-hidden rounded-[26px] border border-black/10 bg-white shadow-lg shadow-black/5 transition-all"> <!-- Collapsed Header --> <summary class="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 transition-colors duration-200 group-open:border-b group-open:border-black/5 group-open:bg-red-50/40 md:px-8 md:py-6"> <div class="flex items-center gap-4"> <div class="flex h-12 w-12 items-center justify-center rounded-2xl border border-black/10 bg-white shadow-sm"> <span aria-hidden="true" class="text-xl">${icon}</span> </div> <div> <p class="text-xs font-extrabold uppercase tracking-wider text-red-700">${tag}</p> <h3 class="text-lg font-black text-slate-900">${title}</h3> </div> </div> <!-- Animated Chevron --> <span aria-hidden="true" class="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white text-red-700 shadow-sm transition-transform duration-300 group-open:rotate-180"> <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"> <path d="M6 9l6 6 6-6"></path> </svg> </span> </summary> <!-- Expanded Body (Animated) --> <!-- ADDED: transition-[grid-template-rows] duration-300 ease-in-out --> <div class="event-body overflow-hidden transition-[grid-template-rows] duration-300 ease-in-out"> <div${addAttribute(`relative px-6 pb-6 pt-4 md:px-8 md:pb-8 md:pt-6 bg-gradient-to-br ${gradient}`, "class")}> <!-- Decorative Blob --> <div${addAttribute(`absolute -right-12 -top-12 h-40 w-40 rounded-full ${blob} blur-2xl pointer-events-none`, "class")}></div> <div class="relative z-10"> <p class="leading-7 text-slate-600">${body}</p> <!-- Pills --> <div class="mt-4 flex flex-wrap gap-2 text-xs font-extrabold"> ${pills.map((pill) => renderTemplate`<span class="rounded-full border border-black/10 bg-white/80 px-3 py-2 text-slate-700 backdrop-blur-sm"> ${pill} </span>`)} </div> <!-- Bullets --> <ul class="mt-4 space-y-2 font-semibold text-slate-700"> ${bullets.map((b) => renderTemplate`<li class="flex items-start gap-2"> <span class="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-red-600"></span> ${b} </li>`)} </ul> <!-- CTA --> <div class="mt-6"> <a${addAttribute(href, "href")} target="_blank" rel="noopener" class="inline-flex items-center gap-2 rounded-full bg-red-700 px-5 py-2.5 text-sm font-extrabold text-white shadow-lg shadow-red-700/20 hover:bg-red-800 transition-colors">
📄 Voir le document →
</a> </div> </div> </div> </div> </details>`;
}, "C:/Users/akram/Documents/Coding Projects/leballonrouge.co/src/components/EventAccordionCard.astro", void 0);

var __freeze$1 = Object.freeze;
var __defProp$1 = Object.defineProperty;
var __template$1 = (cooked, raw) => __freeze$1(__defProp$1(cooked, "raw", { value: __freeze$1(raw || cooked.slice()) }));
var _a$1;
const $$Astro = createAstro();
const $$StrategySection = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$StrategySection;
  const { strategies } = Astro2.props;
  return renderTemplate(_a$1 || (_a$1 = __template$1(["", '<section class="mx-auto max-w-4xl px-4 pb-12"> <div class="mb-8 text-center md:text-left"> <div class="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-xs font-black uppercase tracking-widest text-red-700 ring-1 ring-red-100">\nNotre programme vise aux\n</div> <h2 class="mt-3 text-2xl font-black tracking-tight md:text-3xl">Strat\xE9gies mises en \u0153uvre</h2> <p class="mt-2 max-w-2xl text-slate-600 md:text-lg">\nCliquez sur un point pour voir les d\xE9tails de notre approche.\n</p> </div> <div class="flex flex-col gap-6 md:flex-row md:gap-8"> <!-- Left Side: The "Highlighted Bulletpoints" List --> <div class="w-full md:w-1/2 flex flex-col gap-2"> ', ' </div> <!-- Right Side (or Bottom on mobile): The Detail Panel --> <div class="w-full md:w-1/2"> <div class="sticky top-28 rounded-[28px] border border-black/10 bg-white p-6 shadow-xl shadow-black/5 md:p-8"> ', ` </div> </div> </div> </section> <script>
  const buttons = document.querySelectorAll('.strategy-btn');
  const contents = document.querySelectorAll('.strategy-content');

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const index = btn.getAttribute('data-index');

      // 1. Reset all buttons to "idle" style
      buttons.forEach((b) => {
        b.className = 'strategy-btn group flex items-center gap-3 rounded-xl border px-4 py-3 text-left transition-all duration-200 border-black/10 bg-white hover:border-red-200 hover:bg-red-50/50';
        
        const badge = b.querySelector('span:first-child');
        const title = b.querySelector('span:last-child');
        if(badge) badge.className = 'flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-black transition-colors bg-red-100 text-red-700 group-hover:bg-red-200';
        if(title) title.className = 'text-sm font-bold leading-tight transition-colors text-slate-700 group-hover:text-red-800';
      });

      // 2. Set clicked button to "active/highlighted" style
      btn.className = 'strategy-btn group flex items-center gap-3 rounded-xl border px-4 py-3 text-left transition-all duration-200 border-red-200 bg-red-50 shadow-md ring-1 ring-red-100';
      const activeBadge = btn.querySelector('span:first-child');
      const activeTitle = btn.querySelector('span:last-child');
      if(activeBadge) activeBadge.className = 'flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-black transition-colors bg-red-700 text-white';
      if(activeTitle) activeTitle.className = 'text-sm font-bold leading-tight transition-colors text-red-900';

      // 3. Hide all contents, show selected (FIXED OPACITY BUG)
      contents.forEach((c) => {
        c.classList.add('hidden', 'opacity-0', 'translate-y-2');
        c.classList.remove('block', 'opacity-100', 'translate-y-0');
      });
      
      const activeContent = document.querySelector(\`[data-content-index="\${index}"]\`);
      if (activeContent) {
        activeContent.classList.remove('hidden', 'opacity-0', 'translate-y-2');
        activeContent.classList.add('block', 'opacity-100', 'translate-y-0');
      }
    });
  });
<\/script>`], ["", '<section class="mx-auto max-w-4xl px-4 pb-12"> <div class="mb-8 text-center md:text-left"> <div class="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-xs font-black uppercase tracking-widest text-red-700 ring-1 ring-red-100">\nNotre programme vise aux\n</div> <h2 class="mt-3 text-2xl font-black tracking-tight md:text-3xl">Strat\xE9gies mises en \u0153uvre</h2> <p class="mt-2 max-w-2xl text-slate-600 md:text-lg">\nCliquez sur un point pour voir les d\xE9tails de notre approche.\n</p> </div> <div class="flex flex-col gap-6 md:flex-row md:gap-8"> <!-- Left Side: The "Highlighted Bulletpoints" List --> <div class="w-full md:w-1/2 flex flex-col gap-2"> ', ' </div> <!-- Right Side (or Bottom on mobile): The Detail Panel --> <div class="w-full md:w-1/2"> <div class="sticky top-28 rounded-[28px] border border-black/10 bg-white p-6 shadow-xl shadow-black/5 md:p-8"> ', ` </div> </div> </div> </section> <script>
  const buttons = document.querySelectorAll('.strategy-btn');
  const contents = document.querySelectorAll('.strategy-content');

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const index = btn.getAttribute('data-index');

      // 1. Reset all buttons to "idle" style
      buttons.forEach((b) => {
        b.className = 'strategy-btn group flex items-center gap-3 rounded-xl border px-4 py-3 text-left transition-all duration-200 border-black/10 bg-white hover:border-red-200 hover:bg-red-50/50';
        
        const badge = b.querySelector('span:first-child');
        const title = b.querySelector('span:last-child');
        if(badge) badge.className = 'flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-black transition-colors bg-red-100 text-red-700 group-hover:bg-red-200';
        if(title) title.className = 'text-sm font-bold leading-tight transition-colors text-slate-700 group-hover:text-red-800';
      });

      // 2. Set clicked button to "active/highlighted" style
      btn.className = 'strategy-btn group flex items-center gap-3 rounded-xl border px-4 py-3 text-left transition-all duration-200 border-red-200 bg-red-50 shadow-md ring-1 ring-red-100';
      const activeBadge = btn.querySelector('span:first-child');
      const activeTitle = btn.querySelector('span:last-child');
      if(activeBadge) activeBadge.className = 'flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-black transition-colors bg-red-700 text-white';
      if(activeTitle) activeTitle.className = 'text-sm font-bold leading-tight transition-colors text-red-900';

      // 3. Hide all contents, show selected (FIXED OPACITY BUG)
      contents.forEach((c) => {
        c.classList.add('hidden', 'opacity-0', 'translate-y-2');
        c.classList.remove('block', 'opacity-100', 'translate-y-0');
      });
      
      const activeContent = document.querySelector(\\\`[data-content-index="\\\${index}"]\\\`);
      if (activeContent) {
        activeContent.classList.remove('hidden', 'opacity-0', 'translate-y-2');
        activeContent.classList.add('block', 'opacity-100', 'translate-y-0');
      }
    });
  });
<\/script>`])), maybeRenderHead(), strategies.map((s, i) => renderTemplate`<button${addAttribute(`strategy-btn group flex items-center gap-3 rounded-xl border px-4 py-3 text-left transition-all duration-200 ${i === 0 ? "border-red-200 bg-red-50 shadow-md ring-1 ring-red-100" : "border-black/10 bg-white hover:border-red-200 hover:bg-red-50/50"}`, "class")}${addAttribute(i, "data-index")}> <!-- The "Bullet" --> <span${addAttribute(`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-black transition-colors ${i === 0 ? "bg-red-700 text-white" : "bg-red-100 text-red-700 group-hover:bg-red-200"}`, "class")}> ${s.letter} </span> <!-- The Title --> <span${addAttribute(`text-sm font-bold leading-tight transition-colors ${i === 0 ? "text-red-900" : "text-slate-700 group-hover:text-red-800"}`, "class")}> ${s.title} </span> </button>`), strategies.map((s, i) => renderTemplate`<div${addAttribute(`strategy-content transition-all duration-300 ${i === 0 ? "block opacity-100 translate-y-0" : "hidden opacity-0 translate-y-2"}`, "class")}${addAttribute(i, "data-content-index")}> <div class="flex items-center gap-3 mb-6 pb-4 border-b border-black/5"> <div class="flex h-10 w-10 items-center justify-center rounded-full bg-red-700 text-lg font-black text-white shadow-lg shadow-red-700/20"> ${s.letter} </div> <h3 class="text-lg font-black text-slate-900 md:text-xl">${s.title}</h3> </div> <ul class="space-y-4"> ${s.items.map((item) => renderTemplate`<li class="flex items-start gap-3"> <span class="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-red-500"></span> <p class="text-sm font-medium leading-relaxed text-slate-600 md:text-base">${item}</p> </li>`)} </ul> </div>`));
}, "C:/Users/akram/Documents/Coding Projects/leballonrouge.co/src/components/StrategySection.astro", void 0);

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Index = createComponent(($$result, $$props, $$slots) => {
  const strategies = [
    {
      letter: "a",
      title: "Sant\xE9, s\xE9curit\xE9 et bien-\xEAtre",
      items: [
        "Notre environnement est sain et s\xE9curitaire gr\xE2ce \xE0 une approche pr\xE9coce; nous suivons les normes \xE9tablies par les organismes municipaux, provinciaux et f\xE9d\xE9raux (Minist\xE8re de la Sant\xE9, Minist\xE8re de l'\xC9ducation, Service d'incendie, Bureau de Sant\xE9 Publique, etc.).",
        "Les enfants re\xE7oivent une saine alimentation en suivant les recommandations du Guide Alimentaire Canadien.",
        "Les locaux sont propres et a\xE9r\xE9s gr\xE2ce au service de conciergerie fourni par le CSC Mon Avenir. Le personnel nettoie et d\xE9sinfecte tous les jouets, mat\xE9riaux et \xE9quipements selon un horaire pr\xE9\xE9tabli.",
        "Les petites touches personnelles \u2014 photos de famille, objet de transition, casier personnel, cr\xE9ations affich\xE9es \u2014 donnent aux enfants un sentiment d'appartenance et de bien-\xEAtre."
      ]
    },
    {
      letter: "b",
      title: "Interactions positives et r\xE9ceptives",
      items: [
        "Le Ballon Rouge est un centre francophone dont l'environnement est accueillant, le personnel est chaleureux, les locaux sont invitants et l'apprentissage est ax\xE9 sur l'exploration et le jeu.",
        "Nous cr\xE9ons non seulement des connexions, mais un partenariat avec nos familles. Le personnel valorise une connexion avec chaque enfant et famille, en prenant le temps de les conna\xEEtre dans une approche non-jugeante.",
        "Les \xE9ducatrices discutent du d\xE9veloppement des enfants avec les familles via des conversations \xE0 l'arriv\xE9e/d\xE9part, des outils d'\xE9valuation, de la documentation, des photos et des messages via HiMama / Lilio, ainsi qu'un communiqu\xE9 mensuel.",
        "Le centre fournit un guide aux parents couvrant l'inscription, le retrait, les arriv\xE9es, les d\xE9parts, les personnes autoris\xE9es, les jours f\xE9ri\xE9s, les vacances, les maladies, l'administration des m\xE9dicaments, la supervision, et plus."
      ]
    },
    {
      letter: "c",
      title: "Interactions et autor\xE9gulation",
      items: [
        "Le personnel valorise l'unicit\xE9 de chaque enfant, respecte son niveau de d\xE9veloppement, son rythme et son style d'apprentissage. Ils agissent comme co-apprenants et mettent l'accent sur les forces de chaque enfant.",
        "L'\xE9quit\xE9 ne veut pas dire \xE9galit\xE9 \u2014 il s'agit de donner \xE0 chacun, unique et diff\xE9rent, ce dont il a besoin, tout en soutenant ses efforts de communication et d'autor\xE9gulation.",
        "Aucun time-out n'est tol\xE9r\xE9. Le personnel se concentre sur les aspects positifs du comportement et f\xE9licite les enfants lorsqu'ils adoptent les comportements souhait\xE9s.",
        "Le personnel \xE9coute activement les enfants \xE0 leur hauteur, avec un contact visuel respectueux. Les enfants plus \xE2g\xE9s sont encourag\xE9s \xE0 soutenir les plus jeunes dans le d\xE9veloppement d'habilet\xE9s.",
        "L'enfant est encourag\xE9 \xE0 s'habiller, nettoyer un d\xE9g\xE2t, participer au rangement et est f\xE9licit\xE9 pour ses efforts. Le personnel anticipe les difficult\xE9s plut\xF4t que de r\xE9agir."
      ]
    },
    {
      letter: "d",
      title: "Exploration, jeu et curiosit\xE9",
      items: [
        "Notre approche p\xE9dagogique vise \xE0 soutenir les initiatives et offrir des opportunit\xE9s d'exploration, de jeu et de curiosit\xE9. Les activit\xE9s ciblent le d\xE9veloppement global: affectif, social, moral, cognitif, langagier et psychomoteur.",
        "Dans les centres d'apprentissage, les enfants font des exp\xE9riences diversifi\xE9es \u2014 s'expriment sans peur, prennent des risques raisonnables et font des choix \u2014 favorisant leur confiance et leur estime de soi.",
        "Par l'observation, la documentation et des outils d'\xE9valuation (Nipissing, Ages & Stages, Comment apprend-on?), le personnel sugg\xE8re des activit\xE9s et interventions bas\xE9es sur les int\xE9r\xEAts et le d\xE9veloppement de chaque enfant."
      ]
    },
    {
      letter: "e",
      title: "Exp\xE9riences initi\xE9es par les enfants",
      items: [
        "Les enfants ont une grande voix sur la programmation et le d\xE9roulement de leur journ\xE9e. Par l'interaction, l'observation et l'\xE9valuation, nous d\xE9terminons les int\xE9r\xEAts, habilet\xE9s et niveaux de d\xE9veloppement afin de cr\xE9er des situations d'apprentissage uniques.",
        "Le personnel valorise davantage le processus d'exploration et d'apprentissage que le r\xE9sultat final. Parce que chaque enfant est capable, comp\xE9tent et plein de potentiel, nous les encourageons \xE0 prendre des risques et relever des d\xE9fis."
      ]
    },
    {
      letter: "f",
      title: "Milieux d'apprentissage positifs",
      items: [
        "L'am\xE9nagement des locaux favorise l'autonomie par une accessibilit\xE9 \xE0 la port\xE9e des enfants: \xE9quipements, jouets et mat\xE9riaux vari\xE9s et \xE9volutifs. On incorpore des objets naturels et des pi\xE8ces d\xE9tach\xE9es pour un environnement riche en d\xE9couverte.",
        "En cr\xE9ant des invitations au jeu et en limitant les transitions, les enfants ont plus de temps pour s'investir dans leur exploration.",
        "Chaque ann\xE9e, les \xE9ducatrices \xE9valuent leur environnement via des outils comme For the Sake of Play et ROSIE afin de s'assurer qu'il r\xE9pond aux besoins des enfants."
      ]
    },
    {
      letter: "g",
      title: "Jeux actifs, repos et plein air",
      items: [
        "Nos pratiques mettent l'accent sur de saines habitudes de vie: activit\xE9 physique, p\xE9riode de repos et activit\xE9s ext\xE9rieures quotidiennes. Nous avons deux cours ext\xE9rieures naturelles spacieuses avec parasol pour la protection solaire estivale.",
        "Notre environnement int\xE9rieur et ext\xE9rieur \xE9volue constamment pour r\xE9pondre aux besoins diversifi\xE9s des enfants. On travaille \xE0 rendre l'environnement semblable \xE0 la maison pour faciliter la transition.",
        "\xC0 l'ext\xE9rieur: grand carr\xE9 de sable, jardin, asphalte et surface de gazon. Les pi\xE8ces d\xE9tach\xE9es sont pr\xE9conis\xE9es pour d\xE9velopper la cr\xE9ativit\xE9. Le mobilier est renouvel\xE9 en tenant compte des besoins des enfants."
      ]
    },
    {
      letter: "h",
      title: "Participation des parents",
      items: [
        "La participation des parents est toujours bienvenue et l'invitation est \xE9tendue \xE0 toute la famille. Venez jouer avec nous, assister aux activit\xE9s, participer \xE0 une c\xE9l\xE9bration sp\xE9ciale, transmettre vos commentaires ou si\xE9ger sur le conseil d'administration."
      ]
    },
    {
      letter: "i",
      title: "Partenaires communautaires",
      items: [
        "Nos centres \xE9tant situ\xE9s dans des \xE9coles du CSC Mon Avenir, nous avons acc\xE8s au gymnase et \xE0 la biblioth\xE8que de l'\xE9cole, et participons aux c\xE9l\xE9brations sp\xE9ciales (Portes Ouvertes, D\xE9jeuner de No\xEBl, Concert, etc.).",
        "Dans la communaut\xE9: Early ON \xE0 Brantford et ASCY \xE0 Hamilton. Tout le personnel b\xE9n\xE9ficie d'une adh\xE9sion offrant des rabais sur les formations et l'acc\xE8s \xE0 une mat\xE9riath\xE8que.",
        "Lansdowne Children's Centre (Brantford) et Community Living (Hamilton) mettent \xE0 notre disposition des conseill\xE8res en ressource qui visitent nos centres pour soutenir le personnel, les enfants et les familles. Les enfants ayant des besoins sp\xE9ciaux sont int\xE9gr\xE9s avec une attitude positive."
      ]
    },
    {
      letter: "j",
      title: "Perfectionnement professionnel",
      items: [
        "Chaque membre du personnel suit un plan d'apprentissage professionnel continu unique, d\xE9velopp\xE9 lors du rendement annuel. Des rencontres d'\xE9quipe incluent discussion, partage et r\xE9flexion sur l'apprentissage.",
        "Le centre participe \xE0 Fostering Brant's Growth (Brantford) et System Priority (Hamilton), outils de mesure de qualit\xE9. Un minimum de 4 \xE9v\xE9nements de d\xE9veloppement professionnel par ann\xE9e est requis.",
        "Chaque membre du personnel doit se familiariser avec Comment apprend-on? \u2014 P\xE9dagogie de l'Ontario pour la petite enfance \u2014 dans sa premi\xE8re ann\xE9e au Ballon Rouge."
      ]
    },
    {
      letter: "k",
      title: "Documentation et \xE9valuation",
      items: [
        "L'\xE9nonc\xE9 de programme est \xE9valu\xE9 annuellement par discussion et r\xE9flexion avec les familles et le personnel. C'est le pilier principal qui guide les \xE9ducatrices et toutes les intervenantes du centre de garde.",
        "Il assure une continuit\xE9 et une coh\xE9rence des actions au sein du centre de garde, et informe les parents sur le projet \xE9ducatif du centre qu'ils ont choisi pour leur enfant."
      ]
    }
  ];
  const fondements = [
    { icon: "\u{1F3E0}", title: "Appartenance", body: "Chaque enfant se sent accueilli, respect\xE9 et fait partie int\xE9grante de la communaut\xE9 du Ballon Rouge." },
    { icon: "\u{1F49A}", title: "Bien-\xEAtre", body: "Nous veillons \xE0 la sant\xE9 physique et \xE9motionnelle de chaque enfant, avec un environnement sain, s\xE9curitaire et bienveillant." },
    { icon: "\u{1F50D}", title: "Engagement", body: "Les enfants sont des explorateurs actifs: ils s'investissent dans leur apprentissage par le jeu, la curiosit\xE9 et la prise d'initiative." },
    { icon: "\u{1F3A8}", title: "Expression", body: "Chaque enfant est encourag\xE9 \xE0 s'exprimer librement \u2014 par le langage, le mouvement, l'art et la cr\xE9ativit\xE9." }
  ];
  const evenements = [
    {
      icon: "\u{1F388}",
      gradient: "from-white/80 to-red-50/60",
      blob: "bg-red-700/10",
      tag: "D\xE9but d'ann\xE9e",
      title: "Bienvenue au Ballon Rouge",
      body: "Une activit\xE9 d'accueil pour faciliter la transition, cr\xE9er un premier lien avec l'\xE9quipe et d\xE9couvrir le quotidien du centre dans une ambiance rassurante et francophone.",
      pills: ["Pour: familles & enfants", "Objectif: cr\xE9er le lien", "Style: convivial"],
      bullets: [
        "Rencontre avec l'\xE9quipe et visite des espaces.",
        "Mini-activit\xE9s de jeux et coins d\xE9couverte pour les enfants.",
        "Info pratique: routines, communications, partenariats."
      ],
      href: "https://drive.google.com/file/d/1wFTA5WM50CDSKPpeQFB0z_9VfwadIwV3/view?usp=sharing"
    },
    {
      icon: "\u{1F468}\u200D\u{1F469}\u200D\u{1F467}\u200D\u{1F466}",
      gradient: "from-white/80 to-orange-50/70",
      blob: "bg-orange-500/10",
      tag: "Saisonnier",
      title: "C\xE9l\xE9bration de la Famille",
      body: "Un moment pour souligner l'importance du partenariat avec les parents, renforcer le sentiment d'appartenance et cr\xE9er des souvenirs en communaut\xE9.",
      pills: ["Pour: familles \xE9largies", "Activit\xE9s: cr\xE9atives & ludiques", "Ambiance: festive"],
      bullets: [
        "Ateliers cr\xE9atifs (bricolage, peinture, collages).",
        "Jeux coop\xE9ratifs et activit\xE9s ext\xE9rieures (selon la m\xE9t\xE9o).",
        'Espace "souvenir": photos et \u0153uvres des enfants.'
      ],
      href: "https://drive.google.com/file/d/1l2x-RkorwWiz3Ly7gxuIKtC_BemEw_q3/view?usp=sharing"
    },
    {
      icon: "\u{1F393}",
      gradient: "from-white/80 to-slate-50",
      blob: "bg-slate-500/10",
      tag: "Fin d'ann\xE9e",
      title: "Graduation des Pr\xE9scolaires",
      body: "Une c\xE9l\xE9bration qui souligne le parcours des enfants du pr\xE9scolaire, met en valeur leurs apprentissages et marque une transition positive vers la prochaine \xE9tape.",
      pills: ["Pour: pr\xE9scolaires", "Focus: fiert\xE9 & confiance", "Souvenirs: photos & moments"],
      bullets: [
        "Petite c\xE9r\xE9monie et mise en valeur des enfants.",
        "Chansons, histoires ou pr\xE9sentation selon le groupe.",
        "Moment de c\xE9l\xE9bration avec les familles."
      ],
      href: "https://drive.google.com/file/d/1Rb3BjxvXB5ewMIGgnr-QlksjdtfBo19K/view?usp=sharing"
    }
  ];
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "lang": "fr", "title": "Programmes \u2014 Le Ballon Rouge", "description": "Programmes agr\xE9\xE9s en fran\xE7ais pour bambins, pr\xE9scolaires et parascolaires \xE0 Hamilton et Brantford." }, { "default": ($$result2) => renderTemplate(_a || (_a = __template([" ", "  ", `<section class="mx-auto max-w-6xl px-4 pb-10 pt-8 md:pt-12"> <h1 class="mt-4 text-3xl font-black tracking-tight md:text-5xl">Programmes</h1> <p class="mt-3 max-w-prose text-base font-medium leading-7 text-slate-600 md:text-lg">
Des programmes agr\xE9\xE9s, en fran\xE7ais, ax\xE9s sur l'exploration et le jeu \u2014 pour chaque enfant, \xE0 chaque \xE9tape.
</p> <div class="mt-6 flex flex-wrap gap-3"> <a href="/inscription/" class="inline-flex items-center justify-center rounded-full bg-red-700 px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-red-700/20 hover:bg-red-800">
Comment s'inscrire \u2192
</a> </div> <!-- Anchor nav --> <div class="mt-5 flex flex-wrap gap-2 text-sm font-bold text-slate-700"> <a href="#programmes" class="rounded-full border border-black/10 bg-white/60 px-3 py-2 hover:bg-white">Nos programmes</a> <a href="#enonce" class="rounded-full border border-black/10 bg-white/60 px-3 py-2 hover:bg-white">\xC9nonc\xE9 de programme</a> <a href="#strategies" class="rounded-full border border-black/10 bg-white/60 px-3 py-2 hover:bg-white">Strat\xE9gies</a> <a href="#qualite" class="rounded-full border border-black/10 bg-white/60 px-3 py-2 hover:bg-white">Qualit\xE9</a> <a href="#evenements" class="rounded-full border border-black/10 bg-white/60 px-3 py-2 hover:bg-white">\xC9v\xE9nements</a> </div> </section>  <section id="programmes" class="scroll-mt-28 mx-auto max-w-6xl px-4 pb-12"> <div class="rounded-[28px] border border-black/10 bg-white/70 p-6 shadow-xl shadow-black/5 md:p-8"> <div class="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-xs font-black uppercase tracking-widest text-red-700 ring-1 ring-red-100">
Groupes d'\xE2ge
</div> <h2 class="mt-3 text-xl font-black tracking-tight md:text-2xl">Nos programmes</h2> <p class="mt-2 leading-7 text-slate-600">
Tous les programmes de la Garderie Fran\xE7aise de Hamilton Inc. sont agr\xE9\xE9s. Nous d\xE9tenons un permis reconnu par le Minist\xE8re de l'\xC9ducation et nos programmes font l'objet d'inspections r\xE9guli\xE8res pour le renouvellement de nos permis d'exploitation.
</p> <p class="mt-3 leading-7 text-slate-600">
Nous embauchons du personnel form\xE9 en \xE9ducation de la petite enfance et respectons les ratios enfants/\xE9ducatrices prescrits par la Loi dans tous nos programmes.
</p> <div class="mt-8 grid gap-5 md:grid-cols-3"> `, ` </div> </div> </section>  <section id="enonce" class="scroll-mt-28 mx-auto max-w-6xl px-4 pb-12"> <div class="rounded-[28px] border border-black/10 bg-white/70 p-6 shadow-xl shadow-black/5 md:p-8"> <div class="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-xs font-black uppercase tracking-widest text-red-700 ring-1 ring-red-100">
Projet \xE9ducatif
</div> <h2 class="mt-3 text-xl font-black tracking-tight md:text-2xl">\xC9nonc\xE9 de programme</h2> <div class="mt-4 grid gap-5 md:grid-cols-2"> <div class="space-y-4 leading-7 text-slate-600"> <p>
Au Ballon Rouge, toutes les employ\xE9es sont tenues de prendre connaissance de l'\xE9nonc\xE9 de programme d\xE8s leur embauche, puis de le revoir chaque ann\xE9e.
</p> <p>
La politique sur la mise en \u0153uvre vise \xE0 ce que toutes les personnes qui participent \xE0 la garde des enfants connaissent les exigences d\xE9finies par le centre: la fa\xE7on dont le personnel, les \xE9tudiantes et les b\xE9n\xE9voles appliqueront les approches d\xE9crites, les pratiques qui sont interdites et les mesures prises en cas de contravention.
</p> </div> <div class="space-y-4 leading-7 text-slate-600"> <p>
L'\xE9nonc\xE9 de programme est construit en tenant compte de l'historique du centre, des valeurs profondes de chaque individu qui y travaille ainsi que des familles qui le fr\xE9quentent. Il est \xE9galement teint\xE9 par la structure des locaux et l'environnement ext\xE9rieur.
</p> <p>
La mise en \u0153uvre assure une continuit\xE9 et une coh\xE9rence des actions au sein du centre de garde. Elle concerne toutes les intervenantes et sert d'outil de r\xE9f\xE9rence.
</p> </div> </div> <div class="mt-6 flex flex-wrap gap-3"> <a href="/docs/enonce-de-programme.pdf" target="_blank" rel="noopener" class="inline-flex items-center gap-2 rounded-full bg-red-700 px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-red-700/20 hover:bg-red-800">
\u{1F4C4} T\xE9l\xE9charger l'\xE9nonc\xE9 (PDF)
</a> <a href="#strategies" class="inline-flex items-center justify-center rounded-full border border-black/10 bg-white/80 px-6 py-3 text-sm font-extrabold text-slate-800 shadow-sm hover:bg-white">
Voir les strat\xE9gies \u2193
</a> </div> </div> </section>  <section id="strategies" class="scroll-mt-28 mx-auto max-w-6xl px-4 pb-12"> `, ` </section>  <section id="qualite" class="scroll-mt-28 mx-auto max-w-6xl px-4 pb-12"> <div class="rounded-[28px] border border-black/10 bg-white/70 p-6 shadow-xl shadow-black/5 md:p-8"> <div class="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-xs font-black uppercase tracking-widest text-red-700 ring-1 ring-red-100">
Excellence
</div> <h2 class="mt-3 text-xl font-black tracking-tight md:text-2xl">Qualit\xE9</h2> <div class="mt-4 grid gap-5 md:grid-cols-2"> <div class="space-y-4 leading-7 text-slate-600"> <p>
La raison d'\xEAtre de la Garderie Fran\xE7aise de Hamilton Inc. est d'offrir un service de garde de qualit\xE9 en fran\xE7ais et de d\xE9velopper la francophonie locale en partenariat avec les municipalit\xE9s et les conseils scolaires francophones.
</p> <p>
Au Ballon Rouge, nous sommes passionn\xE9s pour la petite enfance et on cherche \xE0 ressortir l'autonomie et l'estime de soi chez les enfants; ils sont encourag\xE9s \xE0 pratiquer le respect de soi, des autres et de leur environnement.
</p> </div> <div class="space-y-4 leading-7 text-slate-600"> <p>
Nos pratiques mettent l'accent sur de saines habitudes de vie telles que l'activit\xE9 physique, une p\xE9riode de repos, des activit\xE9s ext\xE9rieures quotidiennes ainsi qu'une saine alimentation en suivant les recommandations du Guide Alimentaire Canadien.
</p> <p>
Les enfants ont une grande voix sur la programmation et le d\xE9roulement de leur journ\xE9e. Parce que nous croyons que chaque enfant est capable, comp\xE9tent et plein de potentiel, nous les encourageons \xE0 prendre des risques et relever des d\xE9fis.
</p> </div> </div> <!-- Comment apprend-on link --> <div class="mt-5 rounded-2xl border border-black/10 bg-white/60 p-4"> <p class="text-sm font-semibold text-slate-600">
Notre approche p\xE9dagogique s'inspire du document`, ` <a href="https://files.ontario.ca/edu-how-does-learning-happen-fr-2021-03-23.pdf" target="_blank" rel="noopener" class="font-extrabold text-red-700 underline underline-offset-4 hover:text-red-900">
Comment apprend-on? P\xE9dagogie de l'Ontario pour la petite enfance
</a>
, structur\xE9e \xE0 partir de quatre fondements essentiels.
</p> </div> <!-- 4 fondements --> <div class="mt-6 grid gap-4 md:grid-cols-4"> `, ' </div> <!-- Quality programs --> <div class="mt-6 grid gap-4 md:grid-cols-2"> ', ` </div> </div> </section>  <section id="evenements" class="scroll-mt-28 mx-auto max-w-6xl px-4 pb-12"> <div class="rounded-[28px] border border-black/10 bg-white/70 p-6 shadow-xl shadow-black/5 md:p-8"> <div class="flex flex-col gap-2 md:flex-row md:items-end md:justify-between"> <div> <div class="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-xs font-black uppercase tracking-widest text-red-700 ring-1 ring-red-100">
Vie communautaire
</div> <h2 class="mt-3 text-xl font-black tracking-tight md:text-2xl">\xC9v\xE9nements</h2> <p class="mt-2 max-w-prose leading-7 text-slate-600">
Au Ballon Rouge, nous aimons cr\xE9er des occasions o\xF9 enfants, familles et membres de l'\xE9quipe peuvent se retrouver, c\xE9l\xE9brer et s'amuser ensemble.
</p> </div> <a href="/inscription/" class="mt-3 inline-flex flex-shrink-0 items-center justify-center rounded-full bg-red-700 px-5 py-2.5 text-sm font-extrabold text-white shadow-lg shadow-red-700/20 hover:bg-red-800 md:mt-0">
Comment s'inscrire
</a> </div> <!-- Accordion Event Cards --> <div class="mt-8 flex flex-col gap-4"> `, ` </div> <div class="mt-8 rounded-2xl border border-black/10 bg-white/70 p-5"> <p class="font-extrabold text-slate-900">Note</p> <p class="mt-2 leading-7 text-slate-600">
Les \xE9v\xE9nements varient selon les centres, les groupes et la p\xE9riode de l'ann\xE9e. Les d\xE9tails (date/heure) sont communiqu\xE9s aux familles au fur et \xE0 mesure via HiMama / Lilio et les tableaux d'affichage des groupes.
</p> </div> </div> </section>  <section class="mx-auto max-w-6xl px-4 pb-16"> <div class="rounded-[28px] bg-gradient-to-br from-red-700 to-red-900 p-8 text-center shadow-2xl shadow-red-900/30 md:p-12"> <p class="text-4xl font-black text-white">\u{1F388}</p> <h2 class="mt-3 text-2xl font-black text-white md:text-3xl">Le ciel est la limite!</h2> <p class="mx-auto mt-3 max-w-prose text-base font-semibold leading-7 text-white/80">
Rejoignez la famille du Ballon Rouge et offrez \xE0 votre enfant un environnement francophone chaleureux o\xF9 il peut s'\xE9panouir pleinement.
</p> <div class="mt-6 flex flex-wrap justify-center gap-3"> <a href="/inscription/" class="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-extrabold text-red-700 shadow-lg hover:bg-red-50">
Demander une place \u2192
</a> <a href="/contact/" class="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-extrabold text-white hover:bg-white/10">
Nous contacter
</a> </div> </div> </section> <script>
    document.querySelectorAll("details.event-item").forEach((details) => {
      const summary = details.querySelector("summary");
      const body = details.querySelector(".event-body");
      if (!summary || !body) return;

      // 1. Force all cards to start completely closed on load
      details.removeAttribute("open");
      body.style.display = "none";
      body.style.gridTemplateRows = "0fr";

      // 2. Handle clicks
      summary.addEventListener("click", (e) => {
        e.preventDefault(); // Stop native browser toggle
        
        const isOpen = details.hasAttribute("open");

        if (isOpen) {
          // --- CLOSING ---
          body.style.gridTemplateRows = "0fr";
          
          // Wait for the CSS transition to finish, then hide it
          const finishClose = () => {
            details.removeAttribute("open");
            body.style.display = "none";
            body.removeEventListener("transitionend", finishClose);
          };
          body.addEventListener("transitionend", finishClose);
        } else {
          // --- OPENING ---
          details.setAttribute("open", "");
          body.style.display = "grid";
          
          // Force browser reflow so it knows it's 'grid' before animating height
          void body.offsetHeight; 
          
          body.style.gridTemplateRows = "1fr";
        }
      });
    });
  <\/script> `])), renderComponent($$result2, "EventCarousel", $$EventCarousel, { "lang": "fr" }), maybeRenderHead(), [
    {
      icon: "\u{1F31F}",
      age: "18 mois \u2013 2.5 ans",
      title: "Bambin",
      subtitle: "Grandir au Ballon Rouge",
      body: "Pr\xEAt ou pas, me voil\xE0! Tous mes sens sont en \xE9veil pour explorer, ressentir, go\xFBter et comprendre le monde qui m'entoure. Je suis accueilli avec bienveillance, j'exprime mes premi\xE8res phrases et j'affirme ma personnalit\xE9. Chaque jour, j'apprends de nouveaux gestes et j'explore de nouvelles capacit\xE9s."
    },
    {
      icon: "\u{1F52D}",
      age: "2.5 \u2013 4 ans",
      title: "Pr\xE9scolaire",
      subtitle: "Pr\xEAt \xE0 explorer!",
      body: "Je suis encourag\xE9 \xE0 explorer le monde qui m'entoure. Je d\xE9veloppe mes premi\xE8res comp\xE9tences en m'exprimant, en manipulant des objets, en imitant des gestes et en observant le monde avec \xE9merveillement. Au Ballon Rouge, je d\xE9veloppe des habilet\xE9s qui me rendent plus autonome: je m'habille seul, je manipule des outils et je m'organise dans des t\xE2ches simples."
    },
    {
      icon: "\u{1F392}",
      age: "4 \u2013 12 ans",
      title: "Parascolaire",
      subtitle: "Explorer de nouveaux horizons",
      body: "Je suis curieux de d\xE9couvrir de nouvelles choses avant et apr\xE8s l'\xE9cole, d'explorer des activit\xE9s et de me faire des amis! Dans le programme avant/apr\xE8s \xE9cole, j'ai l'opportunit\xE9 de m'engager dans des activit\xE9s enrichissantes qui \xE9largissent mes horizons."
    }
  ].map((p) => renderTemplate`<article class="rounded-[28px] border border-black/10 bg-white/60 p-6 shadow-lg shadow-black/5"> <div class="flex h-11 w-11 items-center justify-center rounded-2xl border border-black/10 bg-white shadow-sm"> <span aria-hidden="true" class="text-xl">${p.icon}</span> </div> <p class="mt-3 text-xs font-extrabold uppercase tracking-wider text-slate-500">${p.age}</p> <h3 class="mt-1 text-lg font-black text-slate-900">${p.title}</h3> <p class="mt-1 text-xs font-extrabold text-red-700">${p.subtitle}</p> <p class="mt-3 text-sm font-semibold leading-7 text-slate-600">${p.body}</p> </article>`), renderComponent($$result2, "StrategySection", $$StrategySection, { "strategies": strategies }), " ", fondements.map((f) => renderTemplate`<article class="rounded-2xl border border-black/10 bg-white/60 p-5 text-center"> <div class="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-black/10 bg-white shadow-sm"> <span aria-hidden="true" class="text-2xl">${f.icon}</span> </div> <h3 class="mt-3 font-black text-slate-900">${f.title}</h3> <p class="mt-2 text-xs font-semibold leading-5 text-slate-600">${f.body}</p> </article>`), [
    {
      icon: "\u{1F6E1}\uFE0F",
      title: "Milieu sain et s\xE9curitaire",
      body: "Nous suivons les normes en sant\xE9 et s\xE9curit\xE9 des organismes municipaux, provinciaux et f\xE9d\xE9raux, et effectuons des suivis via des listes de contr\xF4le journali\xE8res, mensuelles et annuelles, ainsi que des visites d'inspection."
    },
    {
      icon: "\u{1F4DA}",
      title: "Perfectionnement continu",
      body: "Chaque membre du personnel maintient un plan d'apprentissage professionnel fond\xE9 sur l'autor\xE9flexion, avec un minimum de 4 \xE9v\xE9nements de d\xE9veloppement professionnel par ann\xE9e. Le centre participe \xE0 Fostering Brant's Growth (Brantford) et System Priority (Hamilton)."
    },
    {
      icon: "\u{1F91D}",
      title: "Soutien et inclusion",
      body: "Des conseill\xE8res en ressources de Lansdowne Children's Centre et Community Living visitent nos centres pour soutenir le personnel, les enfants et les familles. Les enfants ayant des besoins sp\xE9ciaux sont int\xE9gr\xE9s avec une attitude positive."
    },
    {
      icon: "\u{1F4CB}",
      title: "Outils d'\xE9valuation",
      body: "Les \xE9ducatrices utilisent des outils reconnus (For the Sake of Play, ROSIE, Nipissing, Ages & Stages) pour \xE9valuer l'environnement et le d\xE9veloppement des enfants, et adapter leurs interventions en cons\xE9quence."
    }
  ].map((card) => renderTemplate`<article class="rounded-2xl border border-black/10 bg-white/60 p-6"> <div class="flex h-10 w-10 items-center justify-center rounded-xl border border-black/10 bg-white shadow-sm"> <span aria-hidden="true" class="text-lg">${card.icon}</span> </div> <h3 class="mt-3 font-black text-slate-900">${card.title}</h3> <p class="mt-2 text-sm font-semibold leading-6 text-slate-600">${card.body}</p> </article>`), evenements.map((ev) => renderTemplate`${renderComponent($$result2, "EventAccordionCard", $$EventAccordionCard, { "icon": ev.icon, "tag": ev.tag, "title": ev.title, "body": ev.body, "pills": ev.pills, "bullets": ev.bullets, "href": ev.href, "gradient": ev.gradient, "blob": ev.blob })}`)) })}`;
}, "C:/Users/akram/Documents/Coding Projects/leballonrouge.co/src/pages/programmes/index.astro", void 0);

const $$file = "C:/Users/akram/Documents/Coding Projects/leballonrouge.co/src/pages/programmes/index.astro";
const $$url = "/programmes";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
