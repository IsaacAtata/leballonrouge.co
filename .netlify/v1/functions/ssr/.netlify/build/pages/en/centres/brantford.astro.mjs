import { c as createComponent, d as renderComponent, r as renderTemplate, m as maybeRenderHead, a as addAttribute } from '../../../chunks/astro/server_CzyC2A-W.mjs';
import 'kleur/colors';
import 'html-escaper';
import { $ as $$BaseLayout } from '../../../chunks/BaseLayout_CSaGariX.mjs';
export { renderers } from '../../../renderers.mjs';

const $$Index = createComponent(($$result, $$props, $$slots) => {
  const c = {
    city: "Brantford",
    name: "Le Ballon Rouge Brantford",
    address: "60 Clench Ave, Brantford, ON N3T 1B8",
    hours: "Monday to Friday 7:30 AM \u2014 5:30 PM",
    phone: "519-753-6541",
    phoneTel: "15197536541",
    email: "leballonrougebrantford@cscmonavenir.ca",
    supervisor: "Awatef Belghiti",
    school: "Sainte Marguerite Bourgeoys Elementary School",
    programs: ["Toddlers", "Preschool", "Before & After School"],
    inscriptionHref: "/en/inscription/brantford/",
    mapsQuery: encodeURIComponent("60 Clench Ave, Brantford, ON N3T 1B8"),
    googlePlaceUrl: "https://www.google.com/maps/place/Ballon+Rouge+Brantford+Le/@43.1249678,-80.2692262,17z/data=!3m1!5s0x882c66224ef0d12b:0x7c74146ac0ce288b!4m15!1m8!3m7!1s0x882c662250f94ca7:0xa61c9f61580b00a2!2s60+Clench+Ave,+Brantford,+ON+N3T+1B9!3b1!8m2!3d43.1249678!4d-80.2692262!16s%2Fg%2F11c0vpmtmg!3m5!1s0x882c662248959271:0x878929e7f1c7180b!8m2!3d43.1249728!4d-80.2692683!16s%2Fg%2F1hc0sm54k?entry=ttu",
    gallery: [
      { src: "", alt: "Play room \u2014 toddlers in activity" },
      { src: "", alt: "Our educator team" },
      { src: "", alt: "Outdoor play area" },
      { src: "", alt: "Preschool activities" },
      { src: "", alt: "Reading corner" },
      { src: "", alt: "After-school program" }
    ]
  };
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "lang": "en", "title": `${c.name} \u2014 Le Ballon Rouge`, "description": `Discover the ${c.name} centre in ${c.city}, Ontario.` }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="mx-auto max-w-6xl px-4 pb-6 pt-8 md:pt-12"> <a href="/en/centres/" class="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-xs font-black uppercase tracking-widest text-slate-700 shadow-sm hover:bg-slate-50">
← Back to centres
</a> <div class="mt-6 flex flex-wrap items-start justify-between gap-4"> <div> <div class="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-xs font-black uppercase tracking-widest text-red-700 ring-1 ring-red-100">
📍 ${c.city} </div> <h1 class="mt-3 text-3xl font-black tracking-tight md:text-5xl">${c.name}</h1> <p class="mt-2 text-sm font-semibold text-slate-500">${c.address} · ${c.hours}</p> </div> <a${addAttribute(c.inscriptionHref, "href")} class="inline-flex items-center justify-center rounded-full bg-red-700 px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-red-700/20 hover:bg-red-800">
Register — ${c.city} →
</a> </div> </section>  <section class="mx-auto max-w-6xl px-4 pb-16"> <div class="grid gap-5 md:grid-cols-2"> <article class="rounded-[28px] border border-black/10 bg-white/70 p-6 shadow-xl shadow-black/5 md:p-8"> <h3 class="text-lg font-black tracking-tight">Contact Details</h3> <ul class="mt-4 space-y-3 text-sm font-semibold text-slate-700"> <li class="flex items-start gap-3"><span class="mt-0.5 text-base">📍</span><span>${c.address}</span></li> <li class="flex items-start gap-3"><span class="mt-0.5 text-base">🕐</span><span>${c.hours}</span></li> <li class="flex items-start gap-3"><span class="mt-0.5 text-base">👩‍🏫</span><span><span class="font-extrabold text-slate-900">Supervisor:</span> ${c.supervisor}</span></li> <li class="flex items-start gap-3"><span class="mt-0.5 text-base">🏫</span><span><span class="font-extrabold text-slate-900">School:</span> ${c.school}</span></li> </ul> <div class="mt-5 space-y-2"> <a${addAttribute(`tel:${c.phoneTel}`, "href")} class="flex items-center gap-3 rounded-2xl border border-black/10 bg-white/60 px-4 py-3 text-sm font-extrabold text-slate-800 hover:bg-white">📞 ${c.phone}</a> <a${addAttribute(`mailto:${c.email}`, "href")} class="flex items-center gap-3 rounded-2xl border border-black/10 bg-white/60 px-4 py-3 text-sm font-extrabold text-red-700 hover:bg-white">✉️ ${c.email}</a> </div> <div class="mt-5"> <p class="text-sm font-extrabold text-slate-900">Programs Offered</p> <div class="mt-2 flex flex-wrap gap-2"> ${c.programs.map((p) => renderTemplate`<span class="rounded-full border border-black/10 bg-white/70 px-3 py-1.5 text-xs font-extrabold text-slate-700">${p}</span>`)} </div> </div> <div class="mt-6 flex flex-wrap gap-3"> <a${addAttribute(c.inscriptionHref, "href")} class="inline-flex items-center justify-center rounded-full bg-red-700 px-5 py-2.5 text-sm font-extrabold text-white shadow-lg shadow-red-700/20 hover:bg-red-800">Register →</a> <a href="/en/programmes/" class="inline-flex items-center justify-center rounded-full border border-black/10 bg-white/80 px-5 py-2.5 text-sm font-extrabold text-slate-800 shadow-sm hover:bg-white">Our Programs</a> <a href="/en/contact/" class="inline-flex items-center justify-center rounded-full border border-black/10 bg-white/80 px-5 py-2.5 text-sm font-extrabold text-slate-800 shadow-sm hover:bg-white">Contact Us</a> </div> </article> <div class="rounded-[28px] border border-black/10 bg-white/70 p-3 shadow-xl shadow-black/5"> <div class="aspect-[4/3] overflow-hidden rounded-2xl border border-black/10 bg-white"> <iframe${addAttribute(`Map \u2014 ${c.city} Centre`, "title")} class="h-full w-full" loading="lazy" referrerpolicy="no-referrer-when-downgrade"${addAttribute(`https://www.google.com/maps?q=${c.mapsQuery}&output=embed`, "src")}></iframe> </div> <div class="mt-3 flex flex-wrap gap-2 px-2 pb-2"> <a${addAttribute(c.googlePlaceUrl, "href")} target="_blank" rel="noopener" class="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-4 py-2 text-xs font-extrabold shadow-sm hover:bg-white/80">🗺️ Open in Google Maps</a> <a${addAttribute(`https://www.google.com/maps/dir/?api=1&destination=${c.mapsQuery}`, "href")} target="_blank" rel="noopener" class="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-4 py-2 text-xs font-extrabold shadow-sm hover:bg-white/80">🧭 Get Directions</a> </div> </div> </div> </section>  <section class="mx-auto max-w-6xl px-4 pb-12"> <h2 class="mb-4 text-lg font-black tracking-tight">Our Centre in Photos</h2> <div class="grid grid-cols-2 gap-3 sm:grid-cols-3"> ${c.gallery.map((img) => renderTemplate`<div class="hero-img-skeleton aspect-square"> <div class="hero-img-skeleton-content"> <span class="hero-img-balloon">🎈</span> <p class="hero-img-label px-3 text-center">${img.alt}</p> </div> </div>`)} </div> <p class="mt-3 text-xs font-semibold text-slate-400">Photos coming soon — staff and children from the ${c.city} centre.</p> </section> ` })}`;
}, "C:/Users/akram/Documents/Coding Projects/leballonrouge.co/src/pages/en/centres/brantford/index.astro", void 0);

const $$file = "C:/Users/akram/Documents/Coding Projects/leballonrouge.co/src/pages/en/centres/brantford/index.astro";
const $$url = "/en/centres/brantford";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
