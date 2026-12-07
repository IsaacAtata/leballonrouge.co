import { c as createComponent, d as renderComponent, r as renderTemplate, m as maybeRenderHead, a as addAttribute } from '../../chunks/astro/server_CzyC2A-W.mjs';
import 'kleur/colors';
import 'html-escaper';
import { $ as $$BaseLayout } from '../../chunks/BaseLayout_CSaGariX.mjs';
import { $ as $$SecureImage } from '../../chunks/SecureImage_BEEAQwNV.mjs';
/* empty css                                    */
export { renderers } from '../../renderers.mjs';

const $$Index = createComponent(($$result, $$props, $$slots) => {
  const c = {
    city: "Hamilton",
    name: "Le Ballon Rouge Hamilton",
    address: "135 Bendamere Ave, Hamilton, ON L9C 1N4",
    hours: "Lundi au Vendredi 7h00 \u2014 17h30",
    phone: "905-383-8371",
    phoneTel: "19053838371",
    email: "leballonrouge@cscmonavenir.ca",
    supervisor: "Sanaa Ait El Haj",
    school: "\xC9cole \xE9l\xE9mentaire Mon Seigneur de Laval",
    programs: ["Bambins", "Pr\xE9scolaires", "Avant et Apr\xE8s \xE9cole"],
    inscriptionHref: "/inscription/hamilton/",
    mapsQuery: encodeURIComponent("135 Bendamere Ave, Hamilton, ON L9C 1N4"),
    googlePlaceUrl: "https://www.google.com/maps/place/Le+Ballon+Rouge/@43.2340612,-79.8920059,17z/data=!4m15!1m8!3m7!1s0x882c9b19663e1913:0x3b7c4b5e166434dc!2s135+Bendamere+Ave,+Hamilton,+ON+L9C+1N4!3b1!8m2!3d43.2341417!4d-79.892331!16s%2Fg%2F11bw41tzwd!3m5!1s0x882c9b19663e1913:0x5fe06c0c04a1ded3!8m2!3d43.2340319!4d-79.8917385!16s%2Fg%2F1vrqb8ch?entry=ttu",
    staff: [
      {
        name: "Sanaa",
        photo: "Staff Hamilton/Sanaa.jpg",
        description: "Superviseure douce et attentionn\xE9e, elle veille au bien-\xEAtre de chaque enfant et de l'\xE9quipe. Calme et organis\xE9e, elle cr\xE9e un environnement o\xF9 chacun se sent accueilli, respect\xE9 et en confiance."
      },
      {
        name: "Fadwa Elkhorji",
        photo: "Staff Hamilton/Fadwa.jpg",
        description: "Chaleureuse et bienveillante, elle cr\xE9e un environnement o\xF9 chaque enfant se sent en s\xE9curit\xE9, \xE9cout\xE9 et respect\xE9. Elle accompagne les enfants avec douceur et attention."
      },
      {
        name: "Nicole Nyamsi",
        photo: "Staff Hamilton/Nicole.jpg",
        description: "Passionn\xE9e et responsable, elle favorise le d\xE9veloppement global des enfants avec une approche centr\xE9e sur leurs besoins et leur rythme d'apprentissage."
      },
      {
        name: "Rawia Berkane",
        photo: "Staff Hamilton/Rawia.jpg",
        description: "Observatrice et intuitive, elle allie cr\xE9ativit\xE9 et structure pour transformer le quotidien en opportunit\xE9s d'apprentissage."
      },
      {
        name: "Alice Anzian",
        photo: "Staff Hamilton/Alice.jpg",
        description: "Curieuse et cr\xE9ative, passionn\xE9e par l'univers de l'enfance. Elle privil\xE9gie une approche bienveillante fond\xE9e sur la discipline positive."
      },
      {
        name: "Feriel Mejri",
        photo: "Staff Hamilton/Feriel.jpg",
        description: "\xC9ducatrice attentionn\xE9e et dynamique, elle cr\xE9e un environnement s\xE9curisant et stimulant o\xF9 chaque enfant peut s'\xE9panouir et d\xE9velopper sa confiance."
      },
      {
        name: "Souad El Addali",
        photo: "Staff Hamilton/Souad.jpg",
        description: "Dynamique et organis\xE9e, elle accompagne les enfants dans leur d\xE9veloppement et les encourage \xE0 devenir autonomes dans un environnement chaleureux."
      },
      {
        name: "Michelle Oko",
        photo: "Staff Hamilton/Michelle.jpg",
        description: "\xC9ducatrice depuis 2015 avec 10 ans d'exp\xE9rience au Maroc. Passionn\xE9e par l'\xE9ducation, elle cr\xE9e un environnement positif et stimulant."
      },
      {
        name: "Jeanne Matadi",
        photo: "Staff Hamilton/Jeanne.jpg",
        description: "Passionn\xE9e par la petite enfance, elle aime explorer la nature et la musique. Empathique et bienveillante, elle offre un environnement o\xF9 les enfants s'\xE9panouissent."
      },
      {
        name: "Akram",
        photo: "Staff Hamilton/Akram.JPG",
        description: "Souriant et \xE9nergique, il apporte une pr\xE9sence rassurante et ludique. Il encourage les enfants \xE0 explorer leur environnement avec curiosit\xE9 et confiance."
      },
      {
        name: "Emna",
        photo: "Staff Hamilton/Emna.JPG",
        description: "Douce et attentive, elle veille au bien-\xEAtre \xE9motionnel de chaque enfant. Elle favorise l'expression de soi et le respect mutuel au sein du groupe."
      },
      {
        name: "Majida",
        photo: "Staff Hamilton/Majida.JPG",
        description: "Patiente et d\xE9vou\xE9e, elle guide les enfants avec une grande douceur. Elle cr\xE9e des moments d'apprentissage riches en interactions positives."
      },
      {
        name: "Ketsia",
        photo: "Staff Hamilton/Ketsia.JPG",
        description: "Enthousiaste et cr\xE9ative, elle propose des activit\xE9s stimulantes qui \xE9veillent l'imagination. Elle accompagne chaque enfant avec joie et bienveillance."
      },
      {
        name: "Marwa",
        photo: "Staff Hamilton/Marwa.JPG",
        description: "Organis\xE9e et empathique, elle assure un cadre s\xE9curisant propice \xE0 l'\xE9panouissement. Elle valorise l'autonomie et la coop\xE9ration entre les enfants."
      },
      {
        name: "Ermeline",
        photo: "Staff Hamilton/Ermeline.jpg",
        description: "\xC9tudiante en \xE9ducation de la petite enfance au Coll\xE8ge Bor\xE9al, elle accompagne les enfants dans leurs d\xE9couvertes avec bienveillance et patience."
      },
      {
        name: "Michelle II.",
        photo: "Staff Hamilton/Michelle II.JPG",
        description: "Souriante et d\xE9vou\xE9e, elle apporte une \xE9nergie positive au quotidien. Elle veille \xE0 ce que chaque enfant se sente valoris\xE9 et heureux d'apprendre."
      }
    ],
    activities: [
      { src: "Activities - Hamilton/IMG_2645.jpg", alt: "Bricolage en groupe" },
      { src: "Activities - Hamilton/IMG_5090.jpg", alt: "Jeux ext\xE9rieurs" },
      { src: "Activities - Hamilton/IMG_0644.jpg", alt: "Cercle de lecture" },
      { src: "Activities - Hamilton/IMG_0080.jpg", alt: "Activit\xE9 musicale" },
      { src: "Activities - Hamilton/IMG_9332.JPG", alt: "Atelier cr\xE9atif" },
      { src: "Activities - Hamilton/IMG_9625.JPG", alt: "Sortie \xE9ducative" },
      { src: "Activities - Hamilton/IMG_0245.jpg", alt: "Activit\xE9 libre" },
      { src: "Activities - Hamilton/IMG_1013.jpg", alt: "Jeu coop\xE9ratif" },
      { src: "Activities - Hamilton/IMG_0784.jpg", alt: "Exploration sensorielle" }
    ]
  };
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "lang": "fr", "title": `${c.name} \u2014 Le Ballon Rouge`, "description": `D\xE9couvrez le centre ${c.name} \xE0 ${c.city}, en Ontario.`, "data-astro-cid-bvfmaizx": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="mx-auto max-w-6xl px-4 pb-6 pt-8 md:pt-12" data-astro-cid-bvfmaizx> <a href="/centres/" class="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-xs font-black uppercase tracking-widest text-slate-700 shadow-sm hover:bg-slate-50" data-astro-cid-bvfmaizx>
← Retour aux centres
</a> <div class="mt-6 flex flex-wrap items-start justify-between gap-4" data-astro-cid-bvfmaizx> <div data-astro-cid-bvfmaizx> <div class="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-xs font-black uppercase tracking-widest text-red-700 ring-1 ring-red-100" data-astro-cid-bvfmaizx> ${c.city} </div> <h1 class="mt-3 text-3xl font-black tracking-tight md:text-5xl" data-astro-cid-bvfmaizx>${c.name}</h1> <p class="mt-2 text-sm font-semibold text-slate-500" data-astro-cid-bvfmaizx>${c.address} · ${c.hours}</p> </div> <a${addAttribute(c.inscriptionHref, "href")} class="inline-flex items-center justify-center rounded-full bg-red-700 px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-red-700/20 hover:bg-red-800" data-astro-cid-bvfmaizx>
Inscription — ${c.city} →
</a> </div> </section>  <section class="mx-auto max-w-6xl px-4 pb-16" data-astro-cid-bvfmaizx> <div class="grid gap-5 md:grid-cols-2" data-astro-cid-bvfmaizx> <article class="rounded-[28px] border border-black/10 bg-white/70 p-6 shadow-xl shadow-black/5 md:p-8" data-astro-cid-bvfmaizx> <h3 class="text-lg font-black tracking-tight" data-astro-cid-bvfmaizx>Coordonnées</h3> <ul class="mt-4 space-y-3 text-sm font-semibold text-slate-700" data-astro-cid-bvfmaizx> <li class="flex items-start gap-3" data-astro-cid-bvfmaizx><span class="mt-0.5 text-base" data-astro-cid-bvfmaizx></span><span data-astro-cid-bvfmaizx>${c.address}</span></li> <li class="flex items-start gap-3" data-astro-cid-bvfmaizx><span class="mt-0.5 text-base" data-astro-cid-bvfmaizx>🕐</span><span data-astro-cid-bvfmaizx>${c.hours}</span></li> <li class="flex items-start gap-3" data-astro-cid-bvfmaizx><span class="mt-0.5 text-base" data-astro-cid-bvfmaizx>💼</span><span data-astro-cid-bvfmaizx><span class="font-extrabold text-slate-900" data-astro-cid-bvfmaizx>Superviseure:</span> ${c.supervisor}</span></li> <li class="flex items-start gap-3" data-astro-cid-bvfmaizx><span class="mt-0.5 text-base" data-astro-cid-bvfmaizx>🏫</span><span data-astro-cid-bvfmaizx><span class="font-extrabold text-slate-900" data-astro-cid-bvfmaizx>École:</span> ${c.school}</span></li> </ul> <div class="mt-5 space-y-2" data-astro-cid-bvfmaizx> <a${addAttribute(`tel:${c.phoneTel}`, "href")} class="flex items-center gap-3 rounded-2xl border border-black/10 bg-white/60 px-4 py-3 text-sm font-extrabold text-slate-800 hover:bg-white" data-astro-cid-bvfmaizx>📞 ${c.phone}</a> <a${addAttribute(`mailto:${c.email}`, "href")} class="flex items-center gap-3 rounded-2xl border border-black/10 bg-white/60 px-4 py-3 text-sm font-extrabold text-red-700 hover:bg-white" data-astro-cid-bvfmaizx>✉️ ${c.email}</a> </div> <div class="mt-5" data-astro-cid-bvfmaizx> <p class="text-sm font-extrabold text-slate-900" data-astro-cid-bvfmaizx>Programmes offerts</p> <div class="mt-2 flex flex-wrap gap-2" data-astro-cid-bvfmaizx> ${c.programs.map((p) => renderTemplate`<span class="rounded-full border border-black/10 bg-white/70 px-3 py-1.5 text-xs font-extrabold text-slate-700" data-astro-cid-bvfmaizx>${p}</span>`)} </div> </div> <div class="mt-6 flex flex-wrap gap-3" data-astro-cid-bvfmaizx> <a${addAttribute(c.inscriptionHref, "href")} class="inline-flex items-center justify-center rounded-full bg-red-700 px-5 py-2.5 text-sm font-extrabold text-white shadow-lg shadow-red-700/20 hover:bg-red-800" data-astro-cid-bvfmaizx>S'inscrire →</a> <a href="/programmes/" class="inline-flex items-center justify-center rounded-full border border-black/10 bg-white/80 px-5 py-2.5 text-sm font-extrabold text-slate-800 shadow-sm hover:bg-white" data-astro-cid-bvfmaizx>Nos programmes</a> <a href="/contact/" class="inline-flex items-center justify-center rounded-full border border-black/10 bg-white/80 px-5 py-2.5 text-sm font-extrabold text-slate-800 shadow-sm hover:bg-white" data-astro-cid-bvfmaizx>Nous contacter</a> </div> </article> <div class="rounded-[28px] border border-black/10 bg-white/70 p-3 shadow-xl shadow-black/5" data-astro-cid-bvfmaizx> <div class="aspect-[4/3] overflow-hidden rounded-2xl border border-black/10 bg-white" data-astro-cid-bvfmaizx> <iframe${addAttribute(`Carte \u2014 Centre ${c.city}`, "title")} class="h-full w-full" loading="lazy" referrerpolicy="no-referrer-when-downgrade"${addAttribute(`https://www.google.com/maps?q=${c.mapsQuery}&output=embed`, "src")} data-astro-cid-bvfmaizx></iframe> </div> <div class="mt-3 flex flex-wrap gap-2 px-2 pb-2" data-astro-cid-bvfmaizx> <a${addAttribute(c.googlePlaceUrl, "href")} target="_blank" rel="noopener" class="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-4 py-2 text-xs font-extrabold shadow-sm hover:bg-white/80" data-astro-cid-bvfmaizx>️ Ouvrir dans Google Maps</a> <a${addAttribute(`https://www.google.com/maps/dir/?api=1&destination=${c.mapsQuery}`, "href")} target="_blank" rel="noopener" class="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-4 py-2 text-xs font-extrabold shadow-sm hover:bg-white/80" data-astro-cid-bvfmaizx> Obtenir l'itinéraire</a> </div> </div> </div> </section>  <section class="mx-auto max-w-6xl px-4 pb-16" data-astro-cid-bvfmaizx> <h2 class="mb-1 text-lg font-black tracking-tight" data-astro-cid-bvfmaizx>Notre équipe</h2> <p class="mb-6 text-sm font-medium text-slate-500" data-astro-cid-bvfmaizx>Des éducatrices et éducateurs qualifiés, dévoués au bien-être de chaque enfant. <span class="text-xs text-slate-400" data-astro-cid-bvfmaizx>(Survolez une carte pour en savoir plus!)</span></p> <div class="grid grid-cols-2 gap-4 sm:grid-cols-4" data-astro-cid-bvfmaizx> ${c.staff.map((s) => (
    /** FLIP CARD CONTAINER */
    renderTemplate`<div class="staff-card-container" data-astro-cid-bvfmaizx> <div class="staff-card-inner" data-astro-cid-bvfmaizx> <!-- FRONT FACE (Photo + Name) - NOW SECURE --> <div class="staff-card-front rounded-[24px] border border-black/10 bg-white/70 p-4 text-center shadow-sm" data-astro-cid-bvfmaizx> <div class="aspect-square w-full overflow-hidden rounded-2xl bg-slate-100" data-astro-cid-bvfmaizx> ${renderComponent($$result2, "SecureImage", $$SecureImage, { "src": s.photo, "alt": `Photo de ${s.name}`, "class": "h-full w-full object-cover", "data-astro-cid-bvfmaizx": true })} </div> <p class="mt-3 text-sm font-extrabold text-slate-900" data-astro-cid-bvfmaizx>${s.name}</p> </div> <!-- BACK FACE (Description) --> <div class="staff-card-back rounded-[24px] border border-black/10 bg-white/70 p-6 shadow-sm flex flex-col items-center justify-center text-center" data-astro-cid-bvfmaizx> <h3 class="text-base font-black text-red-700 mb-2" data-astro-cid-bvfmaizx>${s.name}</h3> <p class="text-xs font-medium text-slate-600 leading-relaxed" data-astro-cid-bvfmaizx>${s.description}</p> </div> </div> </div>`
  ))} </div> </section>  <section class="mx-auto max-w-6xl px-4 pb-12" data-astro-cid-bvfmaizx> <h2 class="mb-1 text-lg font-black tracking-tight" data-astro-cid-bvfmaizx>La vie au centre</h2> <p class="mb-6 text-sm font-medium text-slate-500" data-astro-cid-bvfmaizx>Un aperçu des activités quotidiennes de nos petits à ${c.city}.</p> <div class="grid grid-cols-2 gap-3 sm:grid-cols-3" data-astro-cid-bvfmaizx> ${c.activities.map((img) => renderTemplate`<div class="aspect-square overflow-hidden rounded-2xl border border-black/10 bg-slate-100 shadow-sm" data-astro-cid-bvfmaizx> ${renderComponent($$result2, "SecureImage", $$SecureImage, { "src": img.src, "alt": img.alt || "Activit\xE9 au centre", "class": "h-full w-full object-cover", "sensitive": true, "data-astro-cid-bvfmaizx": true })} </div>`)} </div> </section> ` })} <!-- CSS FOR FLIP ANIMATION --> `;
}, "C:/Users/akram/Documents/Coding Projects/leballonrouge.co/src/pages/centres/hamilton/index.astro", void 0);

const $$file = "C:/Users/akram/Documents/Coding Projects/leballonrouge.co/src/pages/centres/hamilton/index.astro";
const $$url = "/centres/hamilton";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
