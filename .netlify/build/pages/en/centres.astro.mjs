import { c as createComponent, d as renderComponent, r as renderTemplate, m as maybeRenderHead, a as addAttribute } from '../../chunks/astro/server_CzyC2A-W.mjs';
import 'kleur/colors';
import 'html-escaper';
import { $ as $$BaseLayout } from '../../chunks/BaseLayout_CSaGariX.mjs';
export { renderers } from '../../renderers.mjs';

const $$Index = createComponent(($$result, $$props, $$slots) => {
  const centres = [
    { slug: "hamilton", city: "Hamilton", name: "Le Ballon Rouge Hamilton", address: "135 Bendamere Ave, Hamilton, ON L9C 1N4" },
    { slug: "brantford", city: "Brantford", name: "Le Ballon Rouge Brantford", address: "60 Clench Ave, Brantford, ON N3T 1B8" }
  ];
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "lang": "en", "title": "Centres \u2014 Le Ballon Rouge", "description": "Discover Le Ballon Rouge's two French-language centres in Hamilton and Brantford, Ontario." }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="mx-auto max-w-6xl px-4 pb-10 pt-8 md:pt-12"> <div class="inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-1.5 text-xs font-black uppercase tracking-widest text-red-700 ring-1 ring-red-100">
Ontario · 2 centres
</div> <h1 class="mt-4 text-3xl font-black tracking-tight md:text-5xl">Our Centres</h1> <p class="mt-3 max-w-prose text-base font-medium leading-7 text-slate-600 md:text-lg">
Two French-language centres in Ontario — Hamilton and Brantford — offering licensed programs for toddlers, preschoolers, and before/after school care.
</p> </section> <section class="mx-auto max-w-6xl px-4 pb-16"> <div class="grid gap-6 md:grid-cols-2"> ${centres.map((c) => renderTemplate`<a${addAttribute(`/en/centres/${c.slug}/`, "href")} class="group rounded-[28px] border border-black/10 bg-white/70 p-6 shadow-xl shadow-black/5 transition-all hover:-translate-y-1 hover:shadow-2xl md:p-8"> <div class="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-xs font-black uppercase tracking-widest text-red-700 ring-1 ring-red-100">
📍 ${c.city} </div> <h2 class="mt-3 text-2xl font-black tracking-tight">${c.name}</h2> <p class="mt-1 text-sm font-semibold text-slate-500">${c.address}</p> <span class="mt-4 inline-flex items-center gap-2 text-sm font-extrabold text-red-700">
View centre <span class="transition-transform group-hover:translate-x-1">→</span> </span> </a>`)} </div> </section> ` })}`;
}, "C:/Users/akram/Documents/Coding Projects/leballonrouge.co/src/pages/en/centres/index.astro", void 0);

const $$file = "C:/Users/akram/Documents/Coding Projects/leballonrouge.co/src/pages/en/centres/index.astro";
const $$url = "/en/centres";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
