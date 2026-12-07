import { c as createComponent, d as renderComponent, r as renderTemplate, m as maybeRenderHead, a as addAttribute } from '../chunks/astro/server_CzyC2A-W.mjs';
import 'kleur/colors';
import 'html-escaper';
import { $ as $$BaseLayout } from '../chunks/BaseLayout_CSaGariX.mjs';
export { renderers } from '../renderers.mjs';

const $$Index = createComponent(($$result, $$props, $$slots) => {
  const exec = [
    { role: "Pr\xE9sident", name: "Mathieu Berlaud" },
    { role: "Vice-pr\xE9sidente", name: "Cindy Fierbiger" },
    { role: "Tr\xE9sori\xE8re", name: "Chantal Giroux-Podstawka" },
    { role: "Secr\xE9taire", name: "Jos\xE9e Guimond" },
    { role: "Administrateur", name: "Andrew Zadarnowski" },
    { role: "Administrateur", name: "Aur\xE9lien Assonna" },
    { role: "Administratrice", name: "Doroth\xE9e Petit-Pas" },
    { role: "Administrateur", name: "Robert Brown" },
    { role: "Pr\xE9sidente sortante", name: "Angela Wright" }
  ];
  const sectors = [
    "\xC9ducation",
    "Organisme communautaire francophone",
    "Communaut\xE9s ethnoculturelles",
    "Droit",
    "Secteur financier et comptable",
    "Communications",
    "Technologies de l'information",
    "Ressources humaines",
    "Autre (pr\xE9ciser)"
  ];
  const responsabilites = [
    { icon: "\u{1F4CB}", title: "Plan strat\xE9gique", body: "Mise en \u0153uvre et suivi du plan strat\xE9gique de l'organisme." },
    { icon: "\u{1F4DC}", title: "Politiques", body: "Approbation des politiques et proc\xE9dures du centre de garde." },
    { icon: "\u{1F4B0}", title: "Budget", body: "Analyse et approbation du budget de fonctionnement annuel." },
    { icon: "\u{1F4CA}", title: "\xC9valuation", body: "\xC9valuation du rendement de la direction g\xE9n\xE9rale." },
    { icon: "\u{1F5E3}\uFE0F", title: "Voix communautaire", body: "Repr\xE9sentation des familles et de la communaut\xE9 francophone." },
    { icon: "\u{1F3DB}\uFE0F", title: "Mandat fiduciaire", body: "Gouvernance rigoureuse et orientation strat\xE9gique efficace de l'organisme." }
  ];
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "lang": "fr", "title": "Gouvernance \u2014 Le Ballon Rouge", "description": "D\xE9couvrez le conseil d'administration du Ballon Rouge et comment vous joindre \xE0 notre \xE9quipe de gouvernance." }, { "default": ($$result2) => renderTemplate`  ${maybeRenderHead()}<section class="mx-auto max-w-6xl px-4 pb-10 pt-8 md:pt-12"> <div class="inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-1.5 text-xs font-black uppercase tracking-widest text-red-700 ring-1 ring-red-100">
Conseil d'administration
</div> <h1 class="mt-4 text-3xl font-black tracking-tight md:text-5xl">Gouvernance</h1> <p class="mt-3 max-w-prose text-base font-medium leading-7 text-slate-600 md:text-lg">
Nous accordons une grande importance à l'engagement des parents dans nos programmes, notamment par leur participation bénévole au sein du conseil d'administration.
</p> <div class="mt-6 flex flex-wrap gap-3"> <a href="#ca" class="inline-flex items-center justify-center rounded-full bg-red-700 px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-red-700/20 hover:bg-red-800">
Membres du CA →
</a> <a href="#rejoignez" class="inline-flex items-center justify-center rounded-full border border-black/10 bg-white/80 px-6 py-3 text-sm font-extrabold text-slate-800 shadow-sm hover:bg-white">
Se joindre au CA
</a> </div> <!-- Anchor nav --> <div class="mt-5 flex flex-wrap gap-2 text-sm font-bold text-slate-700"> <a href="#mandat" class="rounded-full border border-black/10 bg-white/60 px-3 py-2 hover:bg-white">Mandat</a> <a href="#ca" class="rounded-full border border-black/10 bg-white/60 px-3 py-2 hover:bg-white">Membres 2024–2025</a> <a href="#rejoignez" class="rounded-full border border-black/10 bg-white/60 px-3 py-2 hover:bg-white">Formulaire de candidature</a> </div> </section>  <section id="mandat" class="scroll-mt-28 mx-auto max-w-6xl px-4 pb-12"> <div class="grid gap-5 md:grid-cols-2"> <article class="rounded-[28px] border border-black/10 bg-white/70 p-6 shadow-xl shadow-black/5 md:p-8"> <div class="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-xs font-black uppercase tracking-widest text-red-700 ring-1 ring-red-100">
Engagement
</div> <h2 class="mt-3 text-xl font-black tracking-tight md:text-2xl">Pourquoi un conseil d'administration?</h2> <p class="mt-3 leading-7 text-slate-600">
Leur implication bénévole est essentielle au bon fonctionnement de notre organisme. Faire partie du conseil d'administration, c'est s'engager concrètement dans la vie du centre.
</p> <p class="mt-3 leading-7 text-slate-600">
Les membres apportent leur expertise et leur soutien, et prennent des décisions éclairées dans le meilleur intérêt de l'organisme.
</p> </article> <article class="rounded-[28px] border border-black/10 bg-white/70 p-6 shadow-xl shadow-black/5 md:p-8"> <div class="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-xs font-black uppercase tracking-widest text-red-700 ring-1 ring-red-100">
Fonctionnement
</div> <h2 class="mt-3 text-xl font-black tracking-tight md:text-2xl">Mandat et réunions</h2> <p class="mt-3 leading-7 text-slate-600">
En tant que voix de la communauté, le conseil d'administration joue un rôle essentiel dans l'atteinte des objectifs du Ballon Rouge. Son mandat fiduciaire, à la fois unique et crucial, assure une gouvernance rigoureuse et une orientation stratégique efficace.
</p> <div class="mt-4 flex items-center gap-3 rounded-2xl border border-black/10 bg-white/60 px-4 py-3"> <span class="text-2xl">📅</span> <p class="text-sm font-extrabold text-slate-700">
10 réunions par année — en présentiel, en alternant dans les deux centres.
</p> </div> </article> </div> </section>  <section class="mx-auto max-w-6xl px-4 pb-12"> <div class="rounded-[28px] border border-black/10 bg-white/70 p-6 shadow-xl shadow-black/5 md:p-8"> <div class="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-xs font-black uppercase tracking-widest text-red-700 ring-1 ring-red-100">
Rôle
</div> <h2 class="mt-3 text-xl font-black tracking-tight md:text-2xl">Responsabilités du conseil</h2> <p class="mt-2 leading-7 text-slate-600">
Cet engagement comprend notamment les responsabilités suivantes:
</p> <div class="mt-6 grid gap-4 md:grid-cols-3"> ${responsabilites.map((r) => renderTemplate`<article class="rounded-2xl border border-black/10 bg-white/60 p-5"> <div class="flex h-10 w-10 items-center justify-center rounded-xl border border-black/10 bg-white shadow-sm"> <span aria-hidden="true" class="text-lg">${r.icon}</span> </div> <h3 class="mt-3 font-black text-slate-900">${r.title}</h3> <p class="mt-2 text-sm font-semibold leading-6 text-slate-600">${r.body}</p> </article>`)} </div> </div> </section>  <section id="ca" class="scroll-mt-28 mx-auto max-w-6xl px-4 pb-12"> <div class="rounded-[28px] border border-black/10 bg-white/70 p-6 shadow-xl shadow-black/5 md:p-8"> <div class="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-xs font-black uppercase tracking-widest text-red-700 ring-1 ring-red-100">
2024–2025
</div> <h2 class="mt-3 text-xl font-black tracking-tight md:text-2xl">Membres de l'exécutif</h2> <p class="mt-2 leading-7 text-slate-600">
Nous remercions sincèrement nos membres actuels et anciens pour leur engagement et leur précieuse contribution à notre mission!
</p> <div class="mt-6 grid gap-3 md:grid-cols-2"> ${exec.map((m) => renderTemplate`<div class="flex items-center gap-4 rounded-2xl border border-black/10 bg-white/60 p-4"> <div class="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl border border-black/10 bg-white text-lg shadow-sm">
👤
</div> <div> <p class="text-xs font-extrabold uppercase tracking-wide text-slate-500">${m.role}</p> <p class="mt-0.5 font-black text-slate-900">${m.name}</p> </div> </div>`)} </div> </div> </section>  <section id="rejoignez" class="scroll-mt-28 mx-auto max-w-6xl px-4 pb-16"> <div class="rounded-[28px] border border-black/10 bg-white/70 p-6 shadow-xl shadow-black/5 md:p-8"> <div class="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-xs font-black uppercase tracking-widest text-red-700 ring-1 ring-red-100">
Postuler
</div> <h2 class="mt-3 text-xl font-black tracking-tight md:text-2xl">Se joindre au conseil d'administration</h2> <p class="mt-2 max-w-2xl leading-7 text-slate-600">
Remplissez ce formulaire pour soumettre votre candidature. Une vérification judiciaire sera demandée si votre candidature est retenue.
</p> <form class="mt-8 space-y-8" onsubmit="event.preventDefault(); alert('Merci! (démo)');"> <!-- Personal Info Group --> <div class="rounded-2xl border border-black/10 bg-white/60 p-6"> <h3 class="text-sm font-black uppercase tracking-wider text-slate-500">Informations personnelles</h3> <div class="mt-4 grid gap-4 md:grid-cols-2"> <div class="md:col-span-2"> <label class="block text-sm font-bold text-slate-700">Nom complet <span class="text-red-600">*</span></label> <input name="fullName" required placeholder="Prénom et nom" class="mt-1.5 w-full rounded-xl border border-black/10 bg-white px-4 py-2.5 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500"> </div> <div> <label class="block text-sm font-bold text-slate-700">Courriel <span class="text-red-600">*</span></label> <input type="email" name="email" required placeholder="exemple@courriel.com" class="mt-1.5 w-full rounded-xl border border-black/10 bg-white px-4 py-2.5 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500"> </div> <div> <label class="block text-sm font-bold text-slate-700">Téléphone <span class="text-red-600">*</span></label> <input name="phone" required placeholder="(555) 123-4567" class="mt-1.5 w-full rounded-xl border border-black/10 bg-white px-4 py-2.5 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500"> </div> </div> </div> <!-- Background Group --> <div class="rounded-2xl border border-black/10 bg-white/60 p-6"> <h3 class="text-sm font-black uppercase tracking-wider text-slate-500">Votre profil</h3> <div class="mt-4 grid gap-4 md:grid-cols-2"> <div> <label class="block text-sm font-bold text-slate-700">Statut <span class="text-red-600">*</span></label> <select name="status" required class="mt-1.5 w-full rounded-xl border border-black/10 bg-white px-4 py-2.5 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500"> <option value="">Sélectionnez...</option> <option>Parent</option> <option>Membre de la communauté</option> </select> </div> <div> <label class="block text-sm font-bold text-slate-700">Secteur d'expertise <span class="text-red-600">*</span></label> <select name="sector" required class="mt-1.5 w-full rounded-xl border border-black/10 bg-white px-4 py-2.5 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500"> <option value="">Sélectionnez...</option> ${sectors.map((s) => renderTemplate`<option${addAttribute(s, "value")}>${s}</option>`)} </select> </div> <div class="md:col-span-2"> <label class="block text-sm font-bold text-slate-700">Expérience en services de garde <span class="text-red-600">*</span></label> <p class="mt-1 text-xs text-slate-500">Connaissance de l'organisation des services de garde en Ontario</p> <select name="childcareExperience" required class="mt-1.5 w-full rounded-xl border border-black/10 bg-white px-4 py-2.5 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500"> <option value="">Sélectionnez...</option> <option>Aucune expérience</option> <option>Débutant</option> <option>Intermédiaire</option> <option>Avancé</option> </select> </div> </div> </div> <!-- Application Group --> <div class="rounded-2xl border border-black/10 bg-white/60 p-6"> <h3 class="text-sm font-black uppercase tracking-wider text-slate-500">Candidature</h3> <div class="mt-4 space-y-4"> <div> <label class="block text-sm font-bold text-slate-700">CV <span class="text-red-600">*</span></label> <p class="mt-1 text-xs text-slate-500">PDF, DOCX ou XLSX — 2MB max</p> <input type="file" name="cv" accept=".pdf,.doc,.docx,.xls,.xlsx" required class="mt-1.5 w-full rounded-xl border border-black/10 bg-white px-4 py-2.5 shadow-sm file:mr-4 file:rounded-lg file:border-0 file:bg-red-50 file:px-4 file:py-2 file:text-sm file:font-bold file:text-red-700 hover:file:bg-red-100"> </div> <div> <label class="block text-sm font-bold text-slate-700">Lettre de motivation <span class="text-red-600">*</span></label> <p class="mt-1 text-xs text-slate-500">Pourquoi souhaitez-vous joindre le conseil d'administration?</p> <textarea name="motivation" required rows="4" class="mt-1.5 w-full rounded-xl border border-black/10 bg-white px-4 py-2.5 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500" placeholder="Décrivez vos motivations..."></textarea> </div> <div class="rounded-xl border border-amber-200 bg-amber-50 p-4"> <label class="flex items-start gap-3 cursor-pointer"> <input type="checkbox" name="policeCheck" required class="mt-0.5 h-4 w-4 rounded border-slate-300 text-red-700 focus:ring-red-500"> <span class="text-sm font-semibold text-slate-700">
J'accepte de me soumettre à une vérification judiciaire si ma candidature est retenue <span class="text-red-600">*</span> </span> </label> </div> </div> </div> <button type="submit" class="inline-flex items-center gap-2 rounded-full bg-red-700 px-8 py-3 text-sm font-extrabold text-white shadow-lg shadow-red-700/20 hover:bg-red-800 transition-colors">
Soumettre ma candidature →
</button> </form> </div> </section>  <section class="mx-auto max-w-6xl px-4 pb-16"> <div class="rounded-[28px] bg-gradient-to-br from-red-700 to-red-900 p-8 text-center shadow-2xl shadow-red-900/30 md:p-12"> <p class="text-4xl font-black text-white">🎈</p> <h2 class="mt-3 text-2xl font-black text-white md:text-3xl">Merci à nos bénévoles!</h2> <p class="mx-auto mt-3 max-w-prose text-base font-semibold leading-7 text-white/80">
Nous remercions sincèrement nos membres actuels et anciens pour leur engagement et leur précieuse contribution à la mission du Ballon Rouge.
</p> <div class="mt-6 flex flex-wrap justify-center gap-3"> <a href="#rejoignez" class="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-extrabold text-red-700 shadow-lg hover:bg-red-50">
Rejoindre le CA →
</a> <a href="/contact/" class="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-extrabold text-white hover:bg-white/10">
Nous contacter
</a> </div> </div> </section> ` })}`;
}, "C:/Users/akram/Documents/Coding Projects/leballonrouge.co/src/pages/gouvernance/index.astro", void 0);

const $$file = "C:/Users/akram/Documents/Coding Projects/leballonrouge.co/src/pages/gouvernance/index.astro";
const $$url = "/gouvernance";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
