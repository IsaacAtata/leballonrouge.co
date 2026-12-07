import { c as createComponent, d as renderComponent, r as renderTemplate, m as maybeRenderHead, a as addAttribute } from '../../chunks/astro/server_CzyC2A-W.mjs';
import 'kleur/colors';
import 'html-escaper';
import { $ as $$BaseLayout } from '../../chunks/BaseLayout_CSaGariX.mjs';
export { renderers } from '../../renderers.mjs';

const $$Index = createComponent(($$result, $$props, $$slots) => {
  const priorities = [
    "Families where at least one parent or legal guardian is Francophone and speaks French.",
    "Children of Le Ballon Rouge staff members.",
    "Children currently enrolled who need to be moved to an older age group.",
    "Siblings of children currently enrolled at the daycare centre.",
    "Children of CSC Mon Avenir employees.",
    "Siblings of students at the schools where our centres are located."
  ];
  const offer48h = [
    { icon: "\u{1F4DE}", title: "Notification", body: "Parents of children on the waitlist will be notified by phone and email when a spot becomes available in the requested program." },
    { icon: "\u23F1\uFE0F", title: "48-hour window", body: "Parents must respond within 48 hours, after which the spot will be offered to the next child on the waitlist." },
    { icon: "\u27A1\uFE0F", title: "Next family", body: "If a parent has not responded within the prescribed timeframe, the supervisor will contact the parent of the next child on the waitlist." }
  ];
  const centres = [
    {
      name: "Hamilton",
      icon: "\u{1F4DD}",
      gradient: "from-white/80 to-orange-50/60",
      blob: "bg-orange-500/10",
      hours: "Mon\u2013Fri 7:00 AM\u20135:30 PM",
      waitlist: null,
      formHref: "/en/inscription/hamilton/",
      contactHref: "mailto:leballonrouge@cscmonavenir.ca",
      contactEmail: "leballonrouge@cscmonavenir.ca",
      phone: "905-383-8371"
    },
    {
      name: "Brantford",
      icon: "\u{1F3EB}",
      gradient: "from-white/80 to-red-50/60",
      blob: "bg-red-700/10",
      hours: "Mon\u2013Fri 7:30 AM\u20135:30 PM",
      waitlist: "brantford.onehsn.com",
      waitlistHref: "https://brantford.onehsn.com",
      formHref: "/en/inscription/brantford/",
      contactHref: "mailto:leballonrougebrantford@cscmonavenir.ca",
      contactEmail: "leballonrougebrantford@cscmonavenir.ca",
      phone: "519-753-6541"
    }
  ];
  const documents = [
    { icon: "\u{1FAAA}", label: "Child's birth certificate" },
    { icon: "\u{1F489}", label: "Up-to-date vaccination record" },
    { icon: "\u{1F4CB}", label: "Complete contact information for parents or guardians" },
    { icon: "\u{1F3E5}", label: "Medical information and special needs" },
    { icon: "\u{1F464}", label: "Recent photo of the child" },
    { icon: "\u{1F4C4}", label: "Signed consent form" }
  ];
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "lang": "en", "title": "Registration", "description": "Request a spot at Le Ballon Rouge in Hamilton or Brantford. Review admission conditions, the 48-hour rule and required documents." }, { "default": ($$result2) => renderTemplate`  ${maybeRenderHead()}<section class="mx-auto max-w-6xl px-4 pb-10 pt-8 md:pt-12"> <div class="inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-1.5 text-xs font-black uppercase tracking-widest text-red-700 ring-1 ring-red-100">
Hamilton &amp; Brantford
</div> <h1 class="mt-4 text-3xl font-black tracking-tight md:text-5xl">Registration</h1> <p class="mt-3 max-w-prose text-base font-medium leading-7 text-slate-600 md:text-lg">
Are you a parent looking for childcare or interested in the services offered by Le Ballon Rouge? You will find all the information you need here to guide you through the registration process. We are committed to offering quality support to our families.
</p> <!-- Quick contact --> <div class="mt-5 flex flex-wrap gap-3"> <a href="tel:9053838371" class="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/80 px-4 py-2.5 text-sm font-extrabold text-slate-800 shadow-sm hover:bg-white">
📞 Hamilton: 905-383-8371
</a> <a href="tel:5197536541" class="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/80 px-4 py-2.5 text-sm font-extrabold text-slate-800 shadow-sm hover:bg-white">
📞 Brantford: 519-753-6541
</a> </div> <!-- Anchor nav --> <div class="mt-5 flex flex-wrap gap-2 text-sm font-bold text-slate-700"> <a href="#centres" class="rounded-full border border-black/10 bg-white/60 px-3 py-2 hover:bg-white">Our centres</a> <a href="#conditions" class="rounded-full border border-black/10 bg-white/60 px-3 py-2 hover:bg-white">Admission conditions</a> <a href="#regle-48h" class="rounded-full border border-black/10 bg-white/60 px-3 py-2 hover:bg-white">48-hour rule</a> <a href="#documents" class="rounded-full border border-black/10 bg-white/60 px-3 py-2 hover:bg-white">Required documents</a> </div> </section>  <section class="mx-auto max-w-6xl px-4 pb-12"> <div class="grid grid-cols-2 gap-4 md:grid-cols-4"> ${[
    { value: "2", label: "centres" },
    { value: "48h", label: "response window" },
    { value: "100%", label: "French" },
    { value: "1986", label: "serving since" }
  ].map((s) => renderTemplate`<div class="rounded-[28px] border border-black/10 bg-white/70 p-5 text-center shadow-xl shadow-black/5"> <p class="text-3xl font-black text-red-700">${s.value}</p> <p class="mt-1 text-sm font-extrabold text-slate-500">${s.label}</p> </div>`)} </div> </section>  <section id="centres" class="scroll-mt-28 mx-auto max-w-6xl px-4 pb-12"> <div class="mb-6"> <h2 class="text-2xl font-black tracking-tight md:text-3xl">Choose your centre</h2> <p class="mt-2 max-w-2xl text-slate-600 md:text-lg">
Go directly to the registration form for the centre closest to you.
</p> </div> <div class="grid gap-5 md:grid-cols-2"> ${centres.map((c) => renderTemplate`<article${addAttribute(`relative overflow-hidden rounded-[28px] border border-black/10 bg-gradient-to-br ${c.gradient} p-6 shadow-xl shadow-black/5 md:p-8`, "class")}> <div${addAttribute(`absolute -right-12 -top-12 h-40 w-40 rounded-full ${c.blob} blur-2xl`, "class")}></div> <div class="flex items-start gap-3"> <div class="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl border border-black/10 bg-white shadow-sm"> <span aria-hidden="true" class="text-xl">${c.icon}</span> </div> <div> <p class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Centre</p> <h3 class="text-xl font-black text-slate-900">Le Ballon Rouge ${c.name}</h3> </div> </div> <ul class="mt-5 space-y-2 font-bold text-slate-700"> <li class="flex items-center gap-2"> <span class="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-red-600"></span>
Hours: ${c.hours} </li> <li class="flex items-center gap-2"> <span class="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-red-600"></span>
Ages: infants to preschool
</li> <li class="flex items-center gap-2"> <span class="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-red-600"></span>
Daily French immersion
</li> </ul> ${c.waitlist && renderTemplate`<p class="mt-4 text-sm font-semibold text-slate-600">
Municipal waitlist:${" "} <a${addAttribute(c.waitlistHref, "href")} target="_blank" rel="noopener" class="font-extrabold text-red-700 underline underline-offset-4 hover:text-red-900"> ${c.waitlist} </a> </p>`} <div class="mt-5 flex flex-wrap gap-3"> <a${addAttribute(c.formHref, "href")} class="inline-flex items-center justify-center rounded-full bg-red-700 px-5 py-2.5 text-sm font-extrabold text-white shadow-lg shadow-red-700/20 hover:bg-red-800"> ${c.name} form →
</a> <a${addAttribute(c.contactHref, "href")} class="inline-flex items-center justify-center rounded-full border border-black/10 bg-white/80 px-5 py-2.5 text-sm font-extrabold text-slate-800 shadow-sm hover:bg-white">
Send an email
</a> </div> <div class="mt-5 rounded-2xl border border-black/10 bg-white/70 p-4"> <p class="text-sm font-extrabold text-slate-900">${c.name} contact</p> <p class="mt-1 text-sm font-semibold text-slate-700">
Phone:${" "} <a${addAttribute(`tel:${c.phone.replace(/-/g, "")}`, "href")} class="text-red-700 hover:text-red-900"> ${c.phone} </a> </p> <p class="mt-1 text-sm font-semibold text-slate-700">
Email:${" "} <a${addAttribute(c.contactHref, "href")} class="break-all text-red-700 underline underline-offset-4 hover:text-red-900"> ${c.contactEmail} </a> </p> </div> </article>`)} </div> </section>  <section id="conditions" class="scroll-mt-28 mx-auto max-w-6xl px-4 pb-12"> <div class="rounded-[28px] border border-black/10 bg-white/70 p-6 shadow-xl shadow-black/5 md:p-8"> <div class="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-xs font-black uppercase tracking-widest text-red-700 ring-1 ring-red-100">
Admissions
</div> <h2 class="mt-3 text-xl font-black tracking-tight md:text-2xl">Admission conditions</h2> <p class="mt-2 max-w-prose leading-7 text-slate-600">
Ranking is influenced by the needs of the daycare; we must comply with standards based on the child's age, ratios, available spots and priorities when forming groups. When a spot becomes available, the following priorities apply:
</p> <ol class="mt-6 flex flex-col border-l-2 border-red-100 pl-6 md:pl-8"> ${priorities.map((p, i) => renderTemplate`<li class="relative mb-6 last:mb-0"> <div class="absolute -left-[2.15rem] top-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-red-600 bg-white text-xs font-black text-red-700"> ${i + 1} </div> <p class="pt-0.5 font-semibold leading-7 text-slate-700">${p}</p> </li>`)} </ol> </div> </section>  <section id="regle-48h" class="scroll-mt-28 mx-auto max-w-6xl px-4 pb-12"> <div class="rounded-[28px] border border-black/10 bg-white/70 p-6 shadow-xl shadow-black/5 md:p-8"> <div class="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-xs font-black uppercase tracking-widest text-red-700 ring-1 ring-red-100">
Important
</div> <h2 class="mt-3 text-xl font-black tracking-tight md:text-2xl">Available spot offer</h2> <p class="mt-2 max-w-prose leading-7 text-slate-600">
When a spot becomes available in a program, the following process applies:
</p> <div class="mt-6 grid gap-4 md:grid-cols-3"> ${offer48h.map((item) => renderTemplate`<article class="rounded-2xl border border-black/10 bg-white/60 p-5"> <div class="flex h-10 w-10 items-center justify-center rounded-xl border border-black/10 bg-white shadow-sm"> <span aria-hidden="true" class="text-lg">${item.icon}</span> </div> <h3 class="mt-3 font-black text-slate-900">${item.title}</h3> <p class="mt-2 text-sm font-semibold leading-6 text-slate-600">${item.body}</p> </article>`)} </div> </div> </section>  <section id="documents" class="scroll-mt-28 mx-auto max-w-6xl px-4 pb-12"> <div class="rounded-[28px] border border-black/10 bg-white/70 p-6 shadow-xl shadow-black/5 md:p-8"> <div class="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-xs font-black uppercase tracking-widest text-red-700 ring-1 ring-red-100">
To prepare
</div> <h2 class="mt-3 text-xl font-black tracking-tight md:text-2xl">Required documents</h2> <p class="mt-2 max-w-prose leading-7 text-slate-600">
Please prepare the following documents to complete your registration. The supervisor can let you know if additional items are required based on your child's situation.
</p> <ul class="mt-6 grid gap-3 md:grid-cols-2"> ${documents.map((doc) => renderTemplate`<li class="flex items-center gap-4 rounded-2xl border border-black/5 bg-white/60 p-4"> <span class="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl border border-black/10 bg-white text-lg shadow-sm" aria-hidden="true"> ${doc.icon} </span> <p class="font-semibold text-slate-700">${doc.label}</p> </li>`)} </ul> </div> </section>  <section class="mx-auto max-w-6xl px-4 pb-16"> <div class="rounded-[28px] bg-gradient-to-br from-red-700 to-red-900 p-8 text-center shadow-2xl shadow-red-900/30 md:p-12"> <p class="text-4xl font-black text-white">🎈</p> <h2 class="mt-3 text-2xl font-black text-white md:text-3xl">Ready to join the family?</h2> <p class="mx-auto mt-3 max-w-prose text-base font-semibold leading-7 text-white/80">
Choose your centre and submit your request today. If you have any questions, our supervisors are here to help.
</p> <div class="mt-6 flex flex-wrap justify-center gap-3"> <a href="/en/inscription/hamilton/" class="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-extrabold text-red-700 shadow-lg hover:bg-red-50">
Hamilton →
</a> <a href="/en/inscription/brantford/" class="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-extrabold text-white hover:bg-white/10">
Brantford →
</a> </div> </div> </section> ` })}`;
}, "C:/Users/akram/Documents/Coding Projects/leballonrouge.co/src/pages/en/inscription/index.astro", void 0);

const $$file = "C:/Users/akram/Documents/Coding Projects/leballonrouge.co/src/pages/en/inscription/index.astro";
const $$url = "/en/inscription";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
