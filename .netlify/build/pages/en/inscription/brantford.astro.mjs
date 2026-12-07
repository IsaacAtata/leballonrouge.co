import { c as createComponent, d as renderComponent, r as renderTemplate, m as maybeRenderHead, a as addAttribute } from '../../../chunks/astro/server_CzyC2A-W.mjs';
import 'kleur/colors';
import 'html-escaper';
import { $ as $$BaseLayout } from '../../../chunks/BaseLayout_CSaGariX.mjs';
export { renderers } from '../../../renderers.mjs';

const $$Index = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "lang": "en", "title": "Registration \u2014 Brantford", "description": "Online registration form for Le Ballon Rouge Brantford. Submit your child's spot request directly to our team." }, { "default": ($$result2) => renderTemplate`  ${maybeRenderHead()}<section class="mx-auto max-w-6xl px-4 pb-10 pt-8 md:pt-12"> <div class="inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-1.5 text-xs font-black uppercase tracking-widest text-red-700 ring-1 ring-red-100">
Brantford
</div> <h1 class="mt-4 text-3xl font-black tracking-tight md:text-5xl">Registration — Brantford</h1> <p class="mt-3 max-w-prose text-base font-medium leading-7 text-slate-600 md:text-lg">
To register your child at the Brantford centre, you must go through the municipal centralized waitlist. Follow the guide below.
</p> <div class="mt-6 flex flex-wrap gap-3"> <a href="https://brantford.onehsn.com/" target="_blank" rel="noopener" class="inline-flex items-center justify-center rounded-full bg-red-700 px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-red-700/20 hover:bg-red-800">
Access the waitlist ↗
</a> <a href="/en/inscription/" class="inline-flex items-center justify-center rounded-full border border-black/10 bg-white/80 px-6 py-3 text-sm font-extrabold text-slate-800 shadow-sm hover:bg-white">
← Back to registration
</a> <a href="/en/inscription/hamilton/" class="inline-flex items-center justify-center rounded-full border border-black/10 bg-white/80 px-6 py-3 text-sm font-extrabold text-slate-800 shadow-sm hover:bg-white">
See Hamilton
</a> </div> </section>  <section class="mx-auto max-w-6xl px-4 pb-16"> <div class="grid gap-6 lg:grid-cols-5"> <!-- Left: info --> <aside class="space-y-4 lg:col-span-2"> <article class="rounded-[28px] border border-black/10 bg-white/70 p-6 shadow-xl shadow-black/5"> <h2 class="text-lg font-black tracking-tight">Contact information</h2> <ul class="mt-4 space-y-3 text-sm font-semibold text-slate-700"> <li class="flex items-start gap-2"><span>📍</span> 60 Clench Ave, Brantford, ON N3T 1B8</li> <li class="flex items-start gap-2"><span>🕐</span> Mon–Fri 7:30 AM–5:30 PM</li> <li class="flex items-start gap-2"><span>👶</span> Toddlers &amp; preschoolers</li> <li class="flex items-start gap-2"><span>🇫🇷</span> French every day</li> </ul> <div class="mt-4 space-y-2"> <a href="tel:5197536541" class="flex items-center gap-3 rounded-2xl border border-black/10 bg-white/60 px-4 py-3 text-sm font-extrabold text-slate-800 hover:bg-white">
📞 519-753-6541
</a> <a href="mailto:leballonrougebrantford@cscmonavenir.ca" class="flex items-center gap-3 rounded-2xl border border-black/10 bg-white/60 px-4 py-3 text-sm font-extrabold text-red-700 hover:bg-white">
✉️ leballonrougebrantford@cscmonavenir.ca
</a> </div> </article> <article class="rounded-[28px] border border-amber-100 bg-amber-50/60 p-5 shadow-lg shadow-black/5"> <p class="text-sm font-extrabold text-amber-800">⏱️ 48-hour rule</p> <p class="mt-2 text-sm font-semibold leading-6 text-amber-700">
When a spot becomes available, you have <strong>48 hours</strong> to confirm. If we don't hear back within that window, the spot will be offered to the next family.
</p> </article> <article class="rounded-[28px] border border-black/10 bg-white/70 p-5 shadow-lg shadow-black/5"> <p class="text-sm font-extrabold text-slate-900">📋 Admission priorities</p> <p class="mt-2 text-sm font-semibold leading-6 text-slate-600">
Priority is given to Francophone families, siblings of enrolled children, and children of staff. See the
<a href="/en/inscription/#conditions" class="font-extrabold text-red-700 underline underline-offset-4 hover:text-red-900">registration page</a>
for the full list.
</p> </article> </aside> <!-- Right: steps --> <div class="space-y-5 lg:col-span-3"> <article class="rounded-[28px] border border-black/10 bg-white/70 p-6 shadow-xl shadow-black/5 md:p-8"> <div class="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-xs font-black uppercase tracking-widest text-red-700 ring-1 ring-red-100">
Municipal waitlist
</div> <h2 class="mt-3 text-xl font-black tracking-tight">Registration guide — Brantford</h2> <p class="mt-2 leading-7 text-slate-600">
The Brantford centre uses the City of Brantford's centralized waitlist. Follow these three steps:
</p> <ol class="mt-6 space-y-5"> ${[
    {
      n: "1",
      icon: "\u{1F310}",
      title: "Register online",
      body: "Visit the City of Brantford portal and add your child to the centralized waitlist.",
      cta: { label: "brantford.onehsn.com \u2197", href: "https://brantford.onehsn.com/" }
    },
    {
      n: "2",
      icon: "\u{1F4CA}",
      title: "Chronological order",
      body: "The waitlist registers children in chronological order by registration date and time. To check your child's position on the list, contact our supervisor."
    },
    {
      n: "3",
      icon: "\u2705",
      title: "Confirmation of receipt",
      body: "Once your child is on the waitlist, the supervisor will confirm receipt by email or phone."
    }
  ].map((s) => renderTemplate`<li class="flex items-start gap-4 rounded-2xl border border-black/10 bg-white/60 p-5"> <div class="flex flex-col items-center gap-1"> <span class="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-red-700 text-xs font-black text-white">${s.n}</span> <span class="text-xl">${s.icon}</span> </div> <div> <h3 class="font-black text-slate-900">${s.title}</h3> <p class="mt-1 text-sm font-semibold leading-6 text-slate-600">${s.body}</p> ${s.cta && renderTemplate`<a${addAttribute(s.cta.href, "href")} target="_blank" rel="noopener" class="mt-3 inline-flex items-center gap-2 rounded-full bg-red-700 px-4 py-2 text-xs font-extrabold text-white shadow-md shadow-red-700/20 hover:bg-red-800"> ${s.cta.label} </a>`} </div> </li>`)} </ol> </article> <!-- Questions card --> <article class="rounded-[28px] border border-black/10 bg-white/70 p-6 shadow-xl shadow-black/5"> <h2 class="text-lg font-black tracking-tight">Any questions?</h2> <p class="mt-2 text-sm font-semibold leading-6 text-slate-600">
If you need help registering or checking your position on the waitlist, don't hesitate to contact our supervisor directly.
</p> <div class="mt-4 flex flex-wrap gap-3"> <a href="tel:5197536541" class="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-5 py-2.5 text-sm font-extrabold text-slate-800 shadow-sm hover:bg-slate-50">
📞 519-753-6541
</a> <a href="mailto:leballonrougebrantford@cscmonavenir.ca" class="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-5 py-2.5 text-sm font-extrabold text-red-700 shadow-sm hover:bg-red-50">
✉️ Send an email
</a> </div> </article> </div> </div> </section> ` })}`;
}, "C:/Users/akram/Documents/Coding Projects/leballonrouge.co/src/pages/en/inscription/brantford/index.astro", void 0);

const $$file = "C:/Users/akram/Documents/Coding Projects/leballonrouge.co/src/pages/en/inscription/brantford/index.astro";
const $$url = "/en/inscription/brantford";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
