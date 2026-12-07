import { c as createComponent, d as renderComponent, r as renderTemplate, m as maybeRenderHead, a as addAttribute } from '../chunks/astro/server_CzyC2A-W.mjs';
import 'kleur/colors';
import 'html-escaper';
import { $ as $$BaseLayout } from '../chunks/BaseLayout_CSaGariX.mjs';
export { renderers } from '../renderers.mjs';

const $$Index = createComponent(($$result, $$props, $$slots) => {
  const fraisDivers = [
    {
      icon: "\u23F0",
      title: "Frais de retard",
      body: "Une p\xE9nalit\xE9 de retard sera appliqu\xE9e pour tous les d\xE9parts apr\xE8s 17h30. Des frais de 10,00$ par 15 minutes, par famille, sont pay\xE9s directement au personnel en argent comptant. L'heure sur l'horloge de la garderie servira \xE0 d\xE9terminer l'heure de d\xE9part.",
      detail: [
        { range: "0 \xE0 15 minutes", amount: "10,00$ / famille" },
        { range: "16 \xE0 30 minutes", amount: "20,00$ / famille" },
        { range: "31 \xE0 45 minutes", amount: "30,00$ / famille" },
        { range: "46 \xE0 60 minutes", amount: "40,00$ / famille" }
      ],
      note: "Aucun re\xE7u pour fin d'imp\xF4t ne sera remis pour les frais de retard puisqu'il s'agit d'une p\xE9nalit\xE9 et non pas de frais de garde r\xE9gulier."
    },
    {
      icon: "\u{1F3E6}",
      title: "Paiement retourn\xE9",
      body: "Dans le cas d'un paiement par ch\xE8que, TEF ou DPA qui est retourn\xE9 ou qui n'a pas abouti, des frais de 20,00$ seront ajout\xE9s pour d\xE9frayer les frais bancaires et administratifs.",
      detail: null,
      note: null
    }
  ];
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "lang": "fr", "title": "Espace parents \u2014 Le Ballon Rouge", "description": "Guide des parents, frais, subventions, menu et ressources utiles pour les familles du Ballon Rouge." }, { "default": ($$result2) => renderTemplate`  ${maybeRenderHead()}<section class="mx-auto max-w-6xl px-4 pb-10 pt-8 md:pt-12"> <div class="inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-1.5 text-xs font-black uppercase tracking-widest text-red-700 ring-1 ring-red-100">
Familles · Hamilton &amp; Brantford
</div> <h1 class="mt-4 text-3xl font-black tracking-tight md:text-5xl">Espace parents</h1> <p class="mt-3 max-w-prose text-base font-medium leading-7 text-slate-600 md:text-lg">
Guide, frais, menu et ressources utiles pour accompagner votre enfant au Ballon Rouge.
</p> <div class="mt-6 flex flex-wrap gap-3"> <a href="/inscription/" class="inline-flex items-center justify-center rounded-full bg-red-700 px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-red-700/20 hover:bg-red-800">
Comment s'inscrire →
</a> <a href="/contact/" class="inline-flex items-center justify-center rounded-full border border-black/10 bg-white/80 px-6 py-3 text-sm font-extrabold text-slate-800 shadow-sm hover:bg-white">
Nous contacter
</a> </div> <!-- Anchor nav --> <div class="mt-5 flex flex-wrap gap-2 text-sm font-bold text-slate-700"> <a href="#guide" class="rounded-full border border-black/10 bg-white/60 px-3 py-2 hover:bg-white">Guide des parents</a> <a href="#frais" class="rounded-full border border-black/10 bg-white/60 px-3 py-2 hover:bg-white">Frais &amp; subventions</a> <a href="#divers" class="rounded-full border border-black/10 bg-white/60 px-3 py-2 hover:bg-white">Frais divers</a> <a href="#subvention" class="rounded-full border border-black/10 bg-white/60 px-3 py-2 hover:bg-white">Subvention</a> <a href="#menu" class="rounded-full border border-black/10 bg-white/60 px-3 py-2 hover:bg-white">Menu</a> <a href="#ressources" class="rounded-full border border-black/10 bg-white/60 px-3 py-2 hover:bg-white">Ressources</a> </div> </section>  <section id="guide" class="scroll-mt-28 mx-auto max-w-6xl px-4 pb-12"> <div class="rounded-[28px] border border-black/10 bg-white/70 p-6 shadow-xl shadow-black/5 md:p-8"> <div class="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-xs font-black uppercase tracking-widest text-red-700 ring-1 ring-red-100">
Ressource
</div> <h2 class="mt-3 text-xl font-black tracking-tight md:text-2xl">Guide des parents</h2> <p class="mt-2 max-w-prose leading-7 text-slate-600">
Le centre de garde fournit aux familles un guide contenant de l'information utile sur l'inscription et le retrait, les arrivées et départs, les personnes autorisées, les biens personnels, les jours fériés, les vacances, les maladies, l'administration des médicaments, la supervision, et plus encore.
</p> <div class="mt-5 flex flex-wrap gap-3"> <a href="/public/assets/pdfs/2026-01 Guide des parents BRH.pdf" target="_blank" rel="noopener" class="inline-flex items-center gap-2 rounded-full bg-red-700 px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-red-700/20 hover:bg-red-800">
📄 Télécharger le guide (PDF)
</a> <a href="/contact/" class="inline-flex items-center justify-center rounded-full border border-black/10 bg-white/80 px-6 py-3 text-sm font-extrabold text-slate-800 shadow-sm hover:bg-white">
Une question? Contactez-nous
</a> </div> </div> </section>  <section id="frais" class="scroll-mt-28 mx-auto max-w-6xl px-4 pb-12"> <div class="rounded-[28px] border border-black/10 bg-white/70 p-6 shadow-xl shadow-black/5 md:p-8"> <div class="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-xs font-black uppercase tracking-widest text-red-700 ring-1 ring-red-100">
Tarification 2025
</div> <h2 class="mt-3 text-xl font-black tracking-tight md:text-2xl">Frais et subventions</h2> <p class="mt-2 max-w-prose leading-7 text-slate-600">
Le Ballon Rouge est inscrit au système pancanadien d'apprentissage et de garde des jeunes enfants. Notez bien que ceci ne s'applique pas aux frais divers tels que les excursions, les frais de retard ou les frais d'insuffisance de fonds.
</p> <!-- Table --> <h3 class="mt-8 text-lg font-black text-slate-900">Frais de base 2025</h3> <p class="mt-1 text-sm font-semibold text-slate-500">Temps plein: 5 jours · Temps partiel: 2 jours minimum</p> <div class="mt-4 overflow-x-auto rounded-2xl border border-black/10"> <table class="w-full min-w-[640px] text-sm"> <thead> <tr class="border-b border-black/10 bg-slate-50/80"> <th class="px-4 py-3 text-left font-black text-slate-900">Centre</th> <th class="px-4 py-3 text-left font-black text-slate-900">
Bambins<br> <span class="text-xs font-semibold text-slate-500">18 à 30 mois</span> </th> <th class="px-4 py-3 text-left font-black text-slate-900">
Préscolaires<br> <span class="text-xs font-semibold text-slate-500">2,5 à 4 ans</span> </th> <th class="px-4 py-3 text-left font-black text-slate-900">
Parascolaires<br> <span class="text-xs font-semibold text-slate-500">4 à 5 ans</span> </th> <th class="px-4 py-3 text-left font-black text-slate-900">
Parascolaires<br> <span class="text-xs font-semibold text-slate-500">6 à 12 ans</span> </th> </tr> </thead> <tbody class="divide-y divide-black/5"> <tr class="bg-white/60"> <td class="px-4 py-4 font-black text-slate-900">Brantford</td> <td class="px-4 py-4"> <span class="font-black text-red-700">22,00$</span><br> <span class="text-xs text-slate-500">par jour</span> </td> <td class="px-4 py-4"> <span class="font-black text-red-700">21,48$</span><br> <span class="text-xs text-slate-500">par jour</span> </td> <td class="px-4 py-4 text-xs font-semibold leading-6 text-slate-700">
AM: 11,36$<br>PM: 11,36$<br>AM &amp; PM: 12,00$<br> <span class="text-slate-500">Péd./Congé: 18,66$</span> </td> <td class="px-4 py-4 text-xs font-semibold leading-6 text-slate-700">
AM: 11,36$<br>PM: 11,36$<br>AM &amp; PM: 20,00$<br> <span class="text-slate-500">Péd./Congé: 39,50$</span> </td> </tr> <tr class="bg-white/30"> <td class="px-4 py-4 font-black text-slate-900">Hamilton</td> <td class="px-4 py-4"> <span class="font-black text-red-700">22,00$</span><br> <span class="text-xs text-slate-500">par jour</span> </td> <td class="px-4 py-4"> <span class="font-black text-red-700">22,00$</span><br> <span class="text-xs text-slate-500">par jour</span> </td> <td class="px-4 py-4 text-xs font-semibold leading-6 text-slate-700">
AM: 11,36$<br>PM: 11,36$<br>AM &amp; PM: 12,00$<br> <span class="text-slate-500">Péd./Congé: 18,66$</span> </td> <td class="px-4 py-4 text-xs font-semibold leading-6 text-slate-700">
AM: 10,00$<br>PM: 10,00$<br>AM &amp; PM: 20,00$<br> <span class="text-slate-500">Péd./Congé: 39,50$</span> </td> </tr> </tbody> </table> </div> <!-- Tarif notes --> <div class="mt-6 rounded-2xl border border-black/10 bg-white/60 p-5"> <h3 class="font-black text-slate-900">Notes tarifaires</h3> <ul class="mt-3 space-y-3"> ${[
    "Les tarifs varient selon le programme fr\xE9quent\xE9 et la fr\xE9quence. Les frais sont calcul\xE9s selon le nombre de jours de garde durant les heures d'ouverture et de jours f\xE9ri\xE9s par mois, excluant la fermeture \xE0 No\xEBl ainsi que la semaine de fermeture estivale.",
    "Pas d'ajustement aux tarifs pour les journ\xE9es d'absence, de maladie ou de vacances d'un enfant. Le centre de garde ne pourra garantir la place de votre enfant si vous tenez un compte en souffrance.",
    "Pour les programmes \xE0 temps partiel, les journ\xE9es sont stables et non \xE9changeables afin de respecter les ratios exig\xE9s par le Minist\xE8re de l'\xC9ducation."
  ].map((note) => renderTemplate`<li class="flex items-start gap-3"> <span class="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-red-600"></span> <p class="text-sm font-semibold leading-6 text-slate-700">${note}</p> </li>`)} </ul> </div> </div> </section>  <section id="divers" class="scroll-mt-28 mx-auto max-w-6xl px-4 pb-12"> <div class="mb-6"> <h2 class="text-2xl font-black tracking-tight md:text-3xl">Frais divers</h2> <p class="mt-2 max-w-2xl text-slate-600 md:text-lg">
Ces frais s'ajoutent aux frais de garde réguliers et ne sont pas couverts par le système pancanadien.
</p> </div> <div class="grid gap-5 md:grid-cols-2"> ${fraisDivers.map((f) => renderTemplate`<article class="rounded-[28px] border border-black/10 bg-white/70 p-6 shadow-xl shadow-black/5 md:p-8"> <div class="flex h-11 w-11 items-center justify-center rounded-2xl border border-black/10 bg-white shadow-sm"> <span aria-hidden="true" class="text-xl">${f.icon}</span> </div> <h3 class="mt-4 text-xl font-black tracking-tight">${f.title}</h3> <p class="mt-3 leading-7 text-slate-600">${f.body}</p> ${f.detail && renderTemplate`<div class="mt-4 overflow-hidden rounded-2xl border border-black/10"> ${f.detail.map((row, i) => renderTemplate`<div${addAttribute(`flex items-center justify-between px-4 py-3 ${i % 2 === 0 ? "bg-white/60" : "bg-slate-50/60"}`, "class")}> <span class="text-sm font-semibold text-slate-700">${row.range}</span> <span class="font-black text-red-700">${row.amount}</span> </div>`)} </div>`} ${f.note && renderTemplate`<p class="mt-4 rounded-xl border border-amber-100 bg-amber-50/60 p-3 text-xs font-semibold leading-5 text-amber-800">
⚠️ ${f.note} </p>`} </article>`)} </div> </section>  <section id="subvention" class="scroll-mt-28 mx-auto max-w-6xl px-4 pb-12"> <div class="rounded-[28px] border border-black/10 bg-white/70 p-6 shadow-xl shadow-black/5 md:p-8"> <div class="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-xs font-black uppercase tracking-widest text-red-700 ring-1 ring-red-100">
Aide financière
</div> <h2 class="mt-3 text-xl font-black tracking-tight md:text-2xl">Subvention</h2> <p class="mt-2 max-w-prose leading-7 text-slate-600">
Les résidents de l'Ontario peuvent être admissibles à une subvention totale ou partielle selon leur situation financière. Les critères d'admissibilité sont gérés par la ville. Veuillez vous référer à votre ville respective pour déterminer si vous êtes qualifié. Vous devez communiquer avec la division <strong class="font-extrabold text-slate-800">Child Care Services</strong>.
</p> <div class="mt-6 grid gap-5 md:grid-cols-2"> <!-- Brantford --> <article class="relative overflow-hidden rounded-[26px] border border-black/10 bg-gradient-to-br from-white/80 to-red-50/60 p-6 shadow-lg shadow-black/5"> <div class="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-red-700/10 blur-2xl"></div> <div class="flex items-start gap-3"> <div class="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl border border-black/10 bg-white shadow-sm"> <span aria-hidden="true" class="text-xl">🏫</span> </div> <div> <p class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Subvention</p> <h3 class="text-xl font-black text-slate-900">Brantford</h3> </div> </div> <div class="mt-5 space-y-2 rounded-2xl border border-black/10 bg-white/70 p-4"> <p class="text-sm font-semibold text-slate-700">
📞 <a href="tel:5197597009" class="font-extrabold text-red-700 hover:text-red-900">(519) 759-7009</a> </p> <p class="text-sm font-semibold text-slate-700">
🌐 <a href="https://brantford.ca/ChildrensServices" target="_blank" rel="noopener" class="font-extrabold text-red-700 underline underline-offset-4 hover:text-red-900">brantford.ca/ChildrensServices</a> </p> <p class="text-sm font-semibold text-slate-700">
📍 220 Colborne Street, Brantford
</p> </div> </article> <!-- Hamilton --> <article class="relative overflow-hidden rounded-[26px] border border-black/10 bg-gradient-to-br from-white/80 to-orange-50/60 p-6 shadow-lg shadow-black/5"> <div class="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-orange-500/10 blur-2xl"></div> <div class="flex items-start gap-3"> <div class="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl border border-black/10 bg-white shadow-sm"> <span aria-hidden="true" class="text-xl">📝</span> </div> <div> <p class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Subvention</p> <h3 class="text-xl font-black text-slate-900">Hamilton</h3> </div> </div> <div class="mt-5 space-y-2 rounded-2xl border border-black/10 bg-white/70 p-4"> <p class="text-sm font-semibold text-slate-700">
📞 <a href="tel:9055464870" class="font-extrabold text-red-700 hover:text-red-900">(905) 546-4870</a> </p> <p class="text-sm font-semibold text-slate-700">
🌐 <a href="https://www.hamilton.ca/social-services/early-years-and-child-care-services/financial-support-child-care" target="_blank" rel="noopener" class="font-extrabold text-red-700 underline underline-offset-4 hover:text-red-900">hamilton.ca · Child Care Financial Support</a> </p> </div> </article> </div> </div> </section>  <section id="menu" class="scroll-mt-28 mx-auto max-w-6xl px-4 pb-12"> <div class="rounded-[28px] border border-black/10 bg-white/70 p-6 shadow-xl shadow-black/5 md:p-8"> <div class="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-xs font-black uppercase tracking-widest text-red-700 ring-1 ring-red-100">
Alimentation
</div> <h2 class="mt-3 text-xl font-black tracking-tight md:text-2xl">Menu</h2> <p class="mt-2 leading-7 text-slate-600">
Consultez ou téléchargez le menu du mois ci-dessous. Nos repas suivent les recommandations du Guide Alimentaire Canadien.
</p> <div class="mt-5 flex flex-wrap gap-3"> <a href="/docs/menu.pdf" target="_blank" rel="noopener" class="inline-flex items-center gap-2 rounded-full bg-red-700 px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-red-700/20 hover:bg-red-800">
📄 Télécharger le menu (PDF)
</a> </div> </div> </section>  <section id="ressources" class="scroll-mt-28 mx-auto max-w-6xl px-4 pb-12"> <div class="rounded-[28px] border border-black/10 bg-white/70 p-6 shadow-xl shadow-black/5 md:p-8"> <div class="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-xs font-black uppercase tracking-widest text-red-700 ring-1 ring-red-100">
Soutien aux familles
</div> <h2 class="mt-3 text-xl font-black tracking-tight md:text-2xl">Ressources pour les parents</h2> <p class="mt-2 leading-7 text-slate-600">
Nous collaborons avec des partenaires et des ressources communautaires afin de soutenir les enfants, les familles et le personnel, au besoin.
</p> <div class="mt-6 grid gap-4 md:grid-cols-2"> <article class="rounded-2xl border border-black/10 bg-white/60 p-6"> <div class="flex h-10 w-10 items-center justify-center rounded-xl border border-black/10 bg-white shadow-sm"> <span aria-hidden="true" class="text-lg">🤝</span> </div> <h3 class="mt-3 font-black text-slate-900">Ressources communautaires</h3> <ul class="mt-3 space-y-2"> ${[
    "EarlyON Programs",
    "Sant\xE9 publique (Hamilton / Brantford)",
    "Lansdowne Children's Centre",
    "Community Living"
  ].map((r) => renderTemplate`<li class="flex items-center gap-2 text-sm font-semibold text-slate-700"> <span class="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-red-600"></span> ${r} </li>`)} </ul> </article> <article class="rounded-2xl border border-black/10 bg-white/60 p-6"> <div class="flex h-10 w-10 items-center justify-center rounded-xl border border-black/10 bg-white shadow-sm"> <span aria-hidden="true" class="text-lg">💬</span> </div> <h3 class="mt-3 font-black text-slate-900">Communication avec les familles</h3> <p class="mt-2 text-sm font-semibold leading-6 text-slate-600">
Le personnel échange avec les familles à l'arrivée et au départ, et partage des informations via des outils de communication et des affichages pour chaque groupe.
</p> <p class="mt-3 text-sm font-semibold leading-6 text-slate-600">
La participation des parents est toujours bienvenue, y compris lors d'activités spéciales ou via le conseil d'administration.
</p> </article> <article class="rounded-2xl border border-black/10 bg-white/60 p-6 md:col-span-2"> <div class="flex h-10 w-10 items-center justify-center rounded-xl border border-black/10 bg-white shadow-sm"> <span aria-hidden="true" class="text-lg">♿</span> </div> <h3 class="mt-3 font-black text-slate-900">Accessibilité &amp; inclusion</h3> <p class="mt-2 text-sm font-semibold leading-6 text-slate-600">
Les enfants ayant des besoins particuliers peuvent être intégrés au programme avec une attitude positive. Nous favorisons le dépistage précoce, la prévention et la collaboration avec les ressources disponibles dans la communauté.
</p> </article> </div> </div> </section>  <section class="mx-auto max-w-6xl px-4 pb-16"> <div class="rounded-[28px] bg-gradient-to-br from-red-700 to-red-900 p-8 text-center shadow-2xl shadow-red-900/30 md:p-12"> <p class="text-4xl font-black text-white">🎈</p> <h2 class="mt-3 text-2xl font-black text-white md:text-3xl">Des questions?</h2> <p class="mx-auto mt-3 max-w-prose text-base font-semibold leading-7 text-white/80">
Notre équipe est là pour vous accompagner. N'hésitez pas à contacter la superviseure de votre centre.
</p> <div class="mt-6 flex flex-wrap justify-center gap-3"> <a href="/contact/" class="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-extrabold text-red-700 shadow-lg hover:bg-red-50">
Nous contacter →
</a> <a href="/inscription/" class="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-extrabold text-white hover:bg-white/10">
Inscription
</a> </div> </div> </section> ` })}`;
}, "C:/Users/akram/Documents/Coding Projects/leballonrouge.co/src/pages/espace-parents/index.astro", void 0);

const $$file = "C:/Users/akram/Documents/Coding Projects/leballonrouge.co/src/pages/espace-parents/index.astro";
const $$url = "/espace-parents";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
