import { c as createComponent, d as renderComponent, r as renderTemplate, m as maybeRenderHead, a as addAttribute } from '../../chunks/astro/server_CzyC2A-W.mjs';
import 'kleur/colors';
import 'html-escaper';
import { $ as $$BaseLayout } from '../../chunks/BaseLayout_CSaGariX.mjs';
import { $ as $$SecureImage } from '../../chunks/SecureImage_BEEAQwNV.mjs';
/* empty css                                    */
export { renderers } from '../../renderers.mjs';

const $$Index = createComponent(($$result, $$props, $$slots) => {
  const c = {
    city: "Brantford",
    name: "Le Ballon Rouge Brantford",
    address: "60 Clench Ave, Brantford, ON N3T 1B8",
    hours: "Lundi au Vendredi 7h30 \u2014 17h30",
    phone: "519-753-6541",
    phoneTel: "15197536541",
    email: "leballonrougebrantford@cscmonavenir.ca",
    supervisor: "Hortencia Kangu",
    school: "La Garderie Le Ballon Rouge Brantford",
    programs: ["Bambins", "Pr\xE9scolaires", "Avant et Apr\xE8s \xE9cole"],
    inscriptionHref: "/inscription/brantford/",
    mapsQuery: encodeURIComponent("60 Clench Ave, Brantford, ON N3T 1B8"),
    googlePlaceUrl: "https://www.google.com/maps/place/Ballon+Rouge+Brantford+Le/@43.1249678,-80.2692262,17z/data=!3m1!5s0x882c66224ef0d12b:0x7c74146ac0ce288b!4m15!1m8!3m7!1s0x882c662250f94ca7:0xa61c9f61580b00a2!2s60+Clench+Ave,+Brantford,+ON+N3T+1B9!3b1!8m2!3d43.1249678!4d-80.2692262!16s%2Fg%2F11c0vpmtmg!3m5!1s0x882c662248959271:0x878929e7f1c7180b!8m2!3d43.1249728!4d-80.2692683!16s%2Fg%2F1hc0sm54k?entry=ttu",
    staff: [
      {
        name: "Hortencia",
        photo: "Staff Brantford/Hortencia.jpg",
        description: "Superviseure passionn\xE9e avec 8 ans d'exp\xE9rience. Elle allie cr\xE9ativit\xE9, danse et contes pour offrir un milieu de vie joyeux, s\xE9curisant et stimulant pour les enfants."
      },
      {
        name: "Emma",
        photo: "Staff Brantford/IMG_4776.jpg",
        description: "\xC9ducatrice depuis 6 ans, originaire de France. Calme et douce, elle transmet la langue fran\xE7aise avec bienveillance dans un milieu s\xE9curisant."
      },
      {
        name: "Sarah",
        photo: "Staff Brantford/IMG_6078.jpg",
        description: "Assistante dynamique et joyeuse. Passionn\xE9e par son m\xE9tier, elle apporte de l'\xE9nergie, de la lecture et de la musique au quotidien."
      },
      {
        name: "Alyssa",
        photo: "Staff Brantford/IMG_6094.jpg",
        description: "Au Ballon Rouge depuis 2022. Amoureuse de la nature, elle adore rire, jouer et cr\xE9er de beaux souvenirs avec les enfants."
      },
      {
        name: "Jess",
        photo: "Staff Brantford/IMG_6018.jpg",
        description: "\xC9ducatrice exp\xE9riment\xE9e depuis 14 ans. Chaleureuse et dynamique, elle cr\xE9e un milieu stimulant o\xF9 chaque enfant \xE9volue \xE0 son rythme."
      },
      {
        name: "Sana",
        photo: "Staff Brantford/IMG_6096.jpg",
        description: "\xC9ducatrice patiente et \xE0 l'\xE9coute depuis plus de 2 ans. Elle adore accompagner les enfants dans leurs d\xE9couvertes et le bricolage."
      },
      {
        name: "Silvia",
        photo: "Staff Brantford/IMG_4771.jpg",
        description: "Dynamique et \xE9nergique, elle cr\xE9e une ambiance positive et amusante o\xF9 chaque enfant peut \xEAtre lui-m\xEAme et s'\xE9panouir."
      },
      {
        name: "Karlee",
        photo: "Staff Brantford/IMG_4780.jpg",
        description: "\xC9ducatrice passionn\xE9e et maman. Elle encourage la cr\xE9ativit\xE9, la curiosit\xE9 et l'autonomie des enfants dans un milieu chaleureux."
      },
      {
        name: "St\xE9phanie",
        photo: "Staff Brantford/IMG_4794.jpg",
        description: "\xC9ducatrice polyvalente et adaptable depuis 5 ans. Elle adore accompagner les enfants au quotidien et les voir grandir."
      }
    ],
    activities: [
      { src: "", alt: "Bricolage en groupe" },
      { src: "", alt: "Jeux ext\xE9rieurs" },
      { src: "", alt: "Cercle de lecture" },
      { src: "", alt: "Activit\xE9 musicale" },
      { src: "", alt: "Atelier cr\xE9atif" },
      { src: "", alt: "Sortie \xE9ducative" }
    ]
  };
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "lang": "fr", "title": `${c.name} \u2014 Le Ballon Rouge`, "description": `D\xE9couvrez le centre ${c.name} \xE0 ${c.city}, en Ontario.`, "data-astro-cid-sayqbiby": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="mx-auto max-w-6xl px-4 pb-6 pt-8 md:pt-12" data-astro-cid-sayqbiby> <a href="/centres/" class="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-xs font-black uppercase tracking-widest text-slate-700 shadow-sm hover:bg-slate-50" data-astro-cid-sayqbiby>
← Retour aux centres
</a> <div class="mt-6 flex flex-wrap items-start justify-between gap-4" data-astro-cid-sayqbiby> <div data-astro-cid-sayqbiby> <div class="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-xs font-black uppercase tracking-widest text-red-700 ring-1 ring-red-100" data-astro-cid-sayqbiby>
📍 ${c.city} </div> <h1 class="mt-3 text-3xl font-black tracking-tight md:text-5xl" data-astro-cid-sayqbiby>${c.name}</h1> <p class="mt-2 text-sm font-semibold text-slate-500" data-astro-cid-sayqbiby>${c.address} · ${c.hours}</p> </div> <a${addAttribute(c.inscriptionHref, "href")} class="inline-flex items-center justify-center rounded-full bg-red-700 px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-red-700/20 hover:bg-red-800" data-astro-cid-sayqbiby>
Inscription — ${c.city} →
</a> </div> </section>  <section class="mx-auto max-w-6xl px-4 pb-16" data-astro-cid-sayqbiby> <div class="grid gap-5 md:grid-cols-2" data-astro-cid-sayqbiby> <article class="rounded-[28px] border border-black/10 bg-white/70 p-6 shadow-xl shadow-black/5 md:p-8" data-astro-cid-sayqbiby> <h3 class="text-lg font-black tracking-tight" data-astro-cid-sayqbiby>Coordonnées</h3> <ul class="mt-4 space-y-3 text-sm font-semibold text-slate-700" data-astro-cid-sayqbiby> <li class="flex items-start gap-3" data-astro-cid-sayqbiby><span class="mt-0.5 text-base" data-astro-cid-sayqbiby>📍</span><span data-astro-cid-sayqbiby>${c.address}</span></li> <li class="flex items-start gap-3" data-astro-cid-sayqbiby><span class="mt-0.5 text-base" data-astro-cid-sayqbiby>🕐</span><span data-astro-cid-sayqbiby>${c.hours}</span></li> <li class="flex items-start gap-3" data-astro-cid-sayqbiby><span class="mt-0.5 text-base" data-astro-cid-sayqbiby>👩‍🏫</span><span data-astro-cid-sayqbiby><span class="font-extrabold text-slate-900" data-astro-cid-sayqbiby>Superviseure:</span> ${c.supervisor}</span></li> <li class="flex items-start gap-3" data-astro-cid-sayqbiby><span class="mt-0.5 text-base" data-astro-cid-sayqbiby>🏫</span><span data-astro-cid-sayqbiby><span class="font-extrabold text-slate-900" data-astro-cid-sayqbiby>École:</span> ${c.school}</span></li> </ul> <div class="mt-5 space-y-2" data-astro-cid-sayqbiby> <a${addAttribute(`tel:${c.phoneTel}`, "href")} class="flex items-center gap-3 rounded-2xl border border-black/10 bg-white/60 px-4 py-3 text-sm font-extrabold text-slate-800 hover:bg-white" data-astro-cid-sayqbiby>📞 ${c.phone}</a> <a${addAttribute(`mailto:${c.email}`, "href")} class="flex items-center gap-3 rounded-2xl border border-black/10 bg-white/60 px-4 py-3 text-sm font-extrabold text-red-700 hover:bg-white" data-astro-cid-sayqbiby>✉️ ${c.email}</a> </div> <div class="mt-5" data-astro-cid-sayqbiby> <p class="text-sm font-extrabold text-slate-900" data-astro-cid-sayqbiby>Programmes offerts</p> <div class="mt-2 flex flex-wrap gap-2" data-astro-cid-sayqbiby> ${c.programs.map((p) => renderTemplate`<span class="rounded-full border border-black/10 bg-white/70 px-3 py-1.5 text-xs font-extrabold text-slate-700" data-astro-cid-sayqbiby>${p}</span>`)} </div> </div> <div class="mt-6 flex flex-wrap gap-3" data-astro-cid-sayqbiby> <a${addAttribute(c.inscriptionHref, "href")} class="inline-flex items-center justify-center rounded-full bg-red-700 px-5 py-2.5 text-sm font-extrabold text-white shadow-lg shadow-red-700/20 hover:bg-red-800" data-astro-cid-sayqbiby>S'inscrire →</a> <a href="/programmes/" class="inline-flex items-center justify-center rounded-full border border-black/10 bg-white/80 px-5 py-2.5 text-sm font-extrabold text-slate-800 shadow-sm hover:bg-white" data-astro-cid-sayqbiby>Nos programmes</a> <a href="/contact/" class="inline-flex items-center justify-center rounded-full border border-black/10 bg-white/80 px-5 py-2.5 text-sm font-extrabold text-slate-800 shadow-sm hover:bg-white" data-astro-cid-sayqbiby>Nous contacter</a> </div> </article> <div class="rounded-[28px] border border-black/10 bg-white/70 p-3 shadow-xl shadow-black/5" data-astro-cid-sayqbiby> <div class="aspect-[4/3] overflow-hidden rounded-2xl border border-black/10 bg-white" data-astro-cid-sayqbiby> <iframe${addAttribute(`Carte \u2014 Centre ${c.city}`, "title")} class="h-full w-full" loading="lazy" referrerpolicy="no-referrer-when-downgrade"${addAttribute(`https://www.google.com/maps?q=${c.mapsQuery}&output=embed`, "src")} data-astro-cid-sayqbiby></iframe> </div> <div class="mt-3 flex flex-wrap gap-2 px-2 pb-2" data-astro-cid-sayqbiby> <a${addAttribute(c.googlePlaceUrl, "href")} target="_blank" rel="noopener" class="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-4 py-2 text-xs font-extrabold shadow-sm hover:bg-white/80" data-astro-cid-sayqbiby>🗺️ Ouvrir dans Google Maps</a> <a${addAttribute(`https://www.google.com/maps/dir/?api=1&destination=${c.mapsQuery}`, "href")} target="_blank" rel="noopener" class="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-4 py-2 text-xs font-extrabold shadow-sm hover:bg-white/80" data-astro-cid-sayqbiby> Obtenir l'itinéraire</a> </div> </div> </div> </section>  <section class="mx-auto max-w-6xl px-4 pb-16" data-astro-cid-sayqbiby> <h2 class="mb-1 text-lg font-black tracking-tight" data-astro-cid-sayqbiby>Notre équipe</h2> <p class="mb-6 text-sm font-medium text-slate-500" data-astro-cid-sayqbiby>Des éducatrices et éducateurs qualifiés, dévoués au bien-être de chaque enfant. <span class="text-xs text-slate-400" data-astro-cid-sayqbiby>(Survolez une carte pour en savoir plus!)</span></p> <div class="grid grid-cols-2 gap-4 sm:grid-cols-4" data-astro-cid-sayqbiby> ${c.staff.map((s) => (
    /** FLIP CARD CONTAINER */
    renderTemplate`<div class="staff-card-container" data-astro-cid-sayqbiby> <div class="staff-card-inner" data-astro-cid-sayqbiby> <!-- FRONT FACE (Photo + Name) - SECURE BUT PUBLIC --> <div class="staff-card-front rounded-[24px] border border-black/10 bg-white/70 p-4 text-center shadow-sm" data-astro-cid-sayqbiby> <div class="aspect-square w-full overflow-hidden rounded-2xl bg-slate-100" data-astro-cid-sayqbiby> ${renderComponent($$result2, "SecureImage", $$SecureImage, { "src": s.photo, "alt": `Photo de ${s.name}`, "class": "h-full w-full object-cover", "data-astro-cid-sayqbiby": true })} </div> <p class="mt-3 text-sm font-extrabold text-slate-900" data-astro-cid-sayqbiby>${s.name}</p> </div> <!-- BACK FACE (Description) --> <div class="staff-card-back rounded-[24px] border border-black/10 bg-white/70 p-6 shadow-sm flex flex-col items-center justify-center text-center" data-astro-cid-sayqbiby> <h3 class="text-base font-black text-red-700 mb-2" data-astro-cid-sayqbiby>${s.name}</h3> <p class="text-xs font-medium text-slate-600 leading-relaxed" data-astro-cid-sayqbiby>${s.description}</p> </div> </div> </div>`
  ))} </div> </section>  <section class="mx-auto max-w-6xl px-4 pb-12" data-astro-cid-sayqbiby> <h2 class="mb-1 text-lg font-black tracking-tight" data-astro-cid-sayqbiby>La vie au centre</h2> <p class="mb-6 text-sm font-medium text-slate-500" data-astro-cid-sayqbiby>Un aperçu des activités quotidiennes de nos petits à ${c.city}.</p> <div class="grid grid-cols-2 gap-3 sm:grid-cols-3" data-astro-cid-sayqbiby> ${c.activities.map((img) => renderTemplate`<div class="aspect-square overflow-hidden rounded-2xl border border-black/10 bg-slate-100 shadow-sm" data-astro-cid-sayqbiby> ${img.src ? renderTemplate`${renderComponent($$result2, "SecureImage", $$SecureImage, { "src": img.src, "alt": img.alt, "class": "h-full w-full object-cover", "sensitive": true, "data-astro-cid-sayqbiby": true })}` : renderTemplate`<div class="h-full w-full flex flex-col items-center justify-center text-slate-400 bg-slate-50" data-astro-cid-sayqbiby> <span class="text-3xl mb-2" data-astro-cid-sayqbiby>🎈</span> <p class="text-xs font-semibold text-center px-3" data-astro-cid-sayqbiby>${img.alt}</p> <p class="text-[10px] mt-1" data-astro-cid-sayqbiby>Photo à venir</p> </div>`} </div>`)} </div> </section> ` })} <!-- CSS FOR SMOOTH FLIP ANIMATION --> `;
}, "C:/Users/akram/Documents/Coding Projects/leballonrouge.co/src/pages/centres/brantford/index.astro", void 0);

const $$file = "C:/Users/akram/Documents/Coding Projects/leballonrouge.co/src/pages/centres/brantford/index.astro";
const $$url = "/centres/brantford";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
