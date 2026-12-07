import { c as createComponent, d as renderComponent, r as renderTemplate, m as maybeRenderHead, a as addAttribute } from '../chunks/astro/server_CzyC2A-W.mjs';
import 'kleur/colors';
import 'html-escaper';
import { $ as $$BaseLayout } from '../chunks/BaseLayout_CSaGariX.mjs';
export { renderers } from '../renderers.mjs';

const $$Index = createComponent(($$result, $$props, $$slots) => {
  const priorites = [
    "Familles o\xF9 au moins l'un des parents ou le tuteur l\xE9gal est francophone et parle le fran\xE7ais.",
    "Enfants actuellement inscrits qui doivent \xEAtre transf\xE9r\xE9s dans un groupe d'enfants plus \xE2g\xE9s.",
    "Enfants des membres du personnel du Ballon Rouge.",
    "Fr\xE8res et s\u0153urs des enfants actuellement inscrits au centre de garde.",
    "Enfants des employ\xE9s du CSC Mon Avenir.",
    "Fr\xE8res et s\u0153urs des \xE9l\xE8ves des \xE9coles o\xF9 se situent nos centres."
  ];
  const offre48h = [
    { icon: "\u{1F4DE}", title: "Notification", body: "Les parents des enfants figurant sur la liste d'attente seront avis\xE9s par t\xE9l\xE9phone et courriel lorsqu'une place se lib\xE9rera dans le programme demand\xE9." },
    { icon: "\u23F1\uFE0F", title: "D\xE9lai de 48 heures", body: "Les parents devront r\xE9pondre dans le d\xE9lai de 48 heures, apr\xE8s quoi la place sera offerte au prochain enfant figurant sur la liste d'attente." },
    { icon: "\u27A1\uFE0F", title: "Famille suivante", body: "Si un parent n'a pas r\xE9pondu dans le d\xE9lai prescrit, la superviseure communiquera avec le parent du prochain enfant sur la liste d'attente." }
  ];
  const centres = [
    {
      name: "Hamilton",
      icon: "\u{1F4DD}",
      gradient: "from-white/80 to-orange-50/60",
      blob: "bg-orange-500/10",
      hours: "Lun\u2013Ven 7h00\u201317h30",
      waitlist: null,
      formHref: "/inscription/hamilton/",
      contactHref: "mailto:leballonrouge@cscmonavenir.ca",
      contactEmail: "leballonrouge@cscmonavenir.ca",
      phone: "905-383-8371"
    },
    {
      name: "Brantford",
      icon: "\u{1F3EB}",
      gradient: "from-white/80 to-red-50/60",
      blob: "bg-red-700/10",
      hours: "Lun\u2013Ven 7h30\u201317h30",
      waitlist: "brantford.onehsn.com",
      waitlistHref: "https://brantford.onehsn.com",
      formHref: "/inscription/brantford/",
      contactHref: "mailto:leballonrougebrantford@cscmonavenir.ca",
      contactEmail: "leballonrougebrantford@cscmonavenir.ca",
      phone: "519-753-6541"
    }
  ];
  const documents = [
    { icon: "\u{1FAAA}", label: "Acte de naissance de l'enfant" },
    { icon: "\u{1F489}", label: "Carnet de vaccination \xE0 jour" },
    { icon: "\u{1F4CB}", label: "Coordonn\xE9es compl\xE8tes des parents ou tuteurs" },
    { icon: "\u{1F3E5}", label: "Informations m\xE9dicales et besoins particuliers" },
    { icon: "\u{1F464}", label: "Photo r\xE9cente de l'enfant" },
    { icon: "\u{1F4C4}", label: "Formulaire de consentement sign\xE9" }
  ];
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "lang": "fr", "title": "Inscription \u2014 Le Ballon Rouge", "description": "Demandez une place au Ballon Rouge \xE0 Hamilton ou Brantford. Consultez les \xE9tapes d'inscription, les conditions d'admission et la liste d'attente." }, { "default": ($$result2) => renderTemplate`  ${maybeRenderHead()}<section class="mx-auto max-w-6xl px-4 pb-10 pt-8 md:pt-12"> <div class="inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-1.5 text-xs font-black uppercase tracking-widest text-red-700 ring-1 ring-red-100">
Hamilton &amp; Brantford
</div> <h1 class="mt-4 text-3xl font-black tracking-tight md:text-5xl">Inscription</h1> <p class="mt-3 max-w-prose text-base font-medium leading-7 text-slate-600 md:text-lg">
Vous êtes un parent qui cherche des services de garde ou vous êtes intéressé aux services proposés par Le Ballon Rouge? Vous trouverez ici toutes les informations nécessaires pour vous guider tout au long de votre processus d'inscription. Nous nous engageons à offrir un soutien de qualité à nos familles.
</p> <!-- Contact rapide --> <div class="mt-5 flex flex-wrap gap-3"> <a href="mailto:leballonrouge@cscmonavenir.ca" class="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/80 px-4 py-2.5 text-sm font-extrabold text-slate-800 shadow-sm hover:bg-white">
📧 Hamilton: 905-383-8371
</a> <a href="mailto:leballonrougebrantford@cscmonavenir.ca" class="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/80 px-4 py-2.5 text-sm font-extrabold text-slate-800 shadow-sm hover:bg-white">
📧 Brantford: 519-753-6541
</a> </div> <!-- Anchor nav --> <div class="mt-5 flex flex-wrap gap-2 text-sm font-bold text-slate-700"> <a href="#centres" class="rounded-full border border-black/10 bg-white/60 px-3 py-2 hover:bg-white">Nos centres</a> <a href="#conditions" class="rounded-full border border-black/10 bg-white/60 px-3 py-2 hover:bg-white">Conditions d'admission</a> <a href="#regle-48h" class="rounded-full border border-black/10 bg-white/60 px-3 py-2 hover:bg-white">Règle des 48 heures</a> <a href="#documents" class="rounded-full border border-black/10 bg-white/60 px-3 py-2 hover:bg-white">Documents requis</a> </div> </section>  <section class="mx-auto max-w-6xl px-4 pb-12"> <div class="grid grid-cols-2 gap-4 md:grid-cols-4"> ${[
    { value: "2", label: "centres" },
    { value: "48h", label: "d\xE9lai de r\xE9ponse" },
    { value: "100%", label: "fran\xE7ais" },
    { value: "1986", label: "en service depuis" }
  ].map((s) => renderTemplate`<div class="rounded-[28px] border border-black/10 bg-white/70 p-5 text-center shadow-xl shadow-black/5"> <p class="text-3xl font-black text-red-700">${s.value}</p> <p class="mt-1 text-sm font-extrabold text-slate-500">${s.label}</p> </div>`)} </div> </section>  <section id="centres" class="scroll-mt-28 mx-auto max-w-6xl px-4 pb-12"> <div class="mb-6"> <h2 class="text-2xl font-black tracking-tight md:text-3xl">Choisissez votre centre</h2> <p class="mt-2 max-w-2xl text-slate-600 md:text-lg">
Accédez directement au formulaire d'inscription du centre le plus proche de chez vous.
</p> </div> <div class="grid gap-5 md:grid-cols-2"> ${centres.map((c) => renderTemplate`<article${addAttribute(`relative overflow-hidden rounded-[28px] border border-black/10 bg-gradient-to-br ${c.gradient} p-6 shadow-xl shadow-black/5 md:p-8`, "class")}> <div${addAttribute(`absolute -right-12 -top-12 h-40 w-40 rounded-full ${c.blob} blur-2xl`, "class")}></div> <div class="flex items-start gap-3"> <div class="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl border border-black/10 bg-white shadow-sm"> <span aria-hidden="true" class="text-xl">${c.icon}</span> </div> <div> <p class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Centre</p> <h3 class="text-xl font-black text-slate-900">Le Ballon Rouge ${c.name}</h3> </div> </div> <ul class="mt-5 space-y-2 font-bold text-slate-700"> <li class="flex items-center gap-2"> <span class="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-red-600"></span>
Heures: ${c.hours} </li> <li class="flex items-center gap-2"> <span class="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-red-600"></span>
Âges: bambin, préscolaire et parascolaire
</li> <li class="flex items-center gap-2"> <span class="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-red-600"></span>
Immersion française au quotidien
</li> </ul> ${c.waitlist && renderTemplate`<p class="mt-4 text-sm font-semibold text-slate-600">
Liste d'attente municipale:${" "} <a${addAttribute(c.waitlistHref, "href")} target="_blank" rel="noopener" class="font-extrabold text-red-700 underline underline-offset-4 hover:text-red-900"> ${c.waitlist} </a> </p>`} <div class="mt-5 flex flex-wrap gap-3"> <a${addAttribute(c.formHref, "href")} class="inline-flex items-center justify-center rounded-full bg-red-700 px-5 py-2.5 text-sm font-extrabold text-white shadow-lg shadow-red-700/20 hover:bg-red-800">
Formulaire ${c.name} →
</a> <a${addAttribute(c.contactHref, "href")} class="inline-flex items-center justify-center rounded-full border border-black/10 bg-white/80 px-5 py-2.5 text-sm font-extrabold text-slate-800 shadow-sm hover:bg-white">
Écrire par courriel
</a> </div> <div class="mt-5 rounded-2xl border border-black/10 bg-white/70 p-4"> <p class="text-sm font-extrabold text-slate-900">Contact ${c.name}</p> <p class="mt-1 text-sm font-semibold text-slate-700">
Téléphone:${" "} <a${addAttribute(`tel:${c.phone.replace(/-/g, "")}`, "href")} class="text-red-700 hover:text-red-900"> ${c.phone} </a> </p> <p class="mt-1 text-sm font-semibold text-slate-700">
Courriel:${" "} <a${addAttribute(c.contactHref, "href")} class="break-all text-red-700 underline underline-offset-4 hover:text-red-900"> ${c.contactEmail} </a> </p> </div> </article>`)} </div> </section>  <section id="conditions" class="scroll-mt-28 mx-auto max-w-6xl px-4 pb-12"> <div class="rounded-[28px] border border-black/10 bg-white/70 p-6 shadow-xl shadow-black/5 md:p-8"> <div class="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-xs font-black uppercase tracking-widest text-red-700 ring-1 ring-red-100">
Admissions
</div> <h2 class="mt-3 text-xl font-black tracking-tight md:text-2xl">Conditions d'admission</h2> <p class="mt-2 max-w-prose leading-7 text-slate-600">
Le rang est influencé selon les besoins du service de garde; nous devons respecter des normes en fonction de l'âge de l'enfant, les ratios, les places disponibles ainsi que les priorités lors de la formation des groupes. Lorsqu'une place se libère, s'appliquent au familles où au moins l'un des parents ou le tuteur légal est francophone et parle le français selon les priorités suivantes:
</p> <ol class="mt-6 flex flex-col border-l-2 border-red-100 pl-6 md:pl-8"> ${priorites.map((p, i) => renderTemplate`<li class="relative mb-6 last:mb-0"> <div class="absolute -left-[2.15rem] top-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-red-600 bg-white text-xs font-black text-red-700"> ${i + 1} </div> <p class="pt-0.5 font-semibold leading-7 text-slate-700">${p}</p> </li>`)} </ol> </div> </section>  <section id="regle-48h" class="scroll-mt-28 mx-auto max-w-6xl px-4 pb-12"> <div class="rounded-[28px] border border-black/10 bg-white/70 p-6 shadow-xl shadow-black/5 md:p-8"> <div class="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-xs font-black uppercase tracking-widest text-red-700 ring-1 ring-red-100">
Important
</div> <h2 class="mt-3 text-xl font-black tracking-tight md:text-2xl">Offre de place disponible</h2> <p class="mt-2 max-w-prose leading-7 text-slate-600">
Lorsqu'une place se libère dans un programme, voici le processus qui s'applique:
</p> <div class="mt-6 grid gap-4 md:grid-cols-3"> ${offre48h.map((item) => renderTemplate`<article class="rounded-2xl border border-black/10 bg-white/60 p-5"> <div class="flex h-10 w-10 items-center justify-center rounded-xl border border-black/10 bg-white shadow-sm"> <span aria-hidden="true" class="text-lg">${item.icon}</span> </div> <h3 class="mt-3 font-black text-slate-900">${item.title}</h3> <p class="mt-2 text-sm font-semibold leading-6 text-slate-600">${item.body}</p> </article>`)} </div> </div> </section>  <section id="documents" class="scroll-mt-28 mx-auto max-w-6xl px-4 pb-12"> <div class="rounded-[28px] border border-black/10 bg-white/70 p-6 shadow-xl shadow-black/5 md:p-8"> <div class="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-xs font-black uppercase tracking-widest text-red-700 ring-1 ring-red-100">
À préparer
</div> <h2 class="mt-3 text-xl font-black tracking-tight md:text-2xl">Documents requis</h2> <p class="mt-2 max-w-prose leading-7 text-slate-600">
Préparez les documents suivants pour compléter votre inscription. La superviseure pourra vous informer si des pièces supplémentaires sont requises selon la situation de votre enfant.
</p> <ul class="mt-6 grid gap-3 md:grid-cols-2"> ${documents.map((doc) => renderTemplate`<li class="flex items-center gap-4 rounded-2xl border border-black/5 bg-white/60 p-4"> <span class="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl border border-black/10 bg-white text-lg shadow-sm" aria-hidden="true"> ${doc.icon} </span> <p class="font-semibold text-slate-700">${doc.label}</p> </li>`)} </ul> </div> </section>  <section class="mx-auto max-w-6xl px-4 pb-16"> <div class="rounded-[28px] bg-gradient-to-br from-red-700 to-red-900 p-8 text-center shadow-2xl shadow-red-900/30 md:p-12"> <p class="text-4xl font-black text-white">🎈</p> <h2 class="mt-3 text-2xl font-black text-white md:text-3xl">Prêt à rejoindre la famille?</h2> <p class="mx-auto mt-3 max-w-prose text-base font-semibold leading-7 text-white/80">
Choisissez votre centre et faites votre demande de place dès aujourd'hui. Si vous avez des questions, nos superviseurs sont là pour vous accompagner.
</p> <div class="mt-6 flex flex-wrap justify-center gap-3"> <a href="/inscription/hamilton/" class="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-extrabold text-red-700 shadow-lg hover:bg-red-50">
Hamilton →
</a> <a href="/inscription/brantford/" class="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-extrabold text-white hover:bg-white/10">
Brantford →
</a> </div> </div> </section> ` })}`;
}, "C:/Users/akram/Documents/Coding Projects/leballonrouge.co/src/pages/inscription/index.astro", void 0);

const $$file = "C:/Users/akram/Documents/Coding Projects/leballonrouge.co/src/pages/inscription/index.astro";
const $$url = "/inscription";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
