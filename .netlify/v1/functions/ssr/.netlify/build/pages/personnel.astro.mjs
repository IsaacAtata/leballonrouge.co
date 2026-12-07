import { c as createComponent, d as renderComponent, r as renderTemplate, a as addAttribute, m as maybeRenderHead } from '../chunks/astro/server_CzyC2A-W.mjs';
import 'kleur/colors';
import 'html-escaper';
import { $ as $$BaseLayout } from '../chunks/BaseLayout_CSaGariX.mjs';
export { renderers } from '../renderers.mjs';

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Index = createComponent(($$result, $$props, $$slots) => {
  const offres = [
    {
      titre: "\xC9ducatrice qualifi\xE9e",
      centre: "Hamilton",
      type: "Temps plein",
      description: "Nous recherchons une \xE9ducatrice qualifi\xE9e...",
      dateAffichage: "Mars 2026"
    },
    {
      titre: "Assistante \xE9ducatrice",
      centre: "Brantford",
      type: "Temps partiel",
      description: "Poste d'assistante \xE9ducatrice disponible \xE0 Brantford...",
      dateAffichage: "Mars 2026"
    }
  ];
  const recognitions = [
    {
      title: "D\xE9veloppement professionnel continu",
      body: "Chaque membre du personnel suit un plan d'apprentissage professionnel continu fond\xE9 sur l'autor\xE9flexion. Le centre requiert un minimum de quatre \xE9v\xE9nements de d\xE9veloppement professionnel par ann\xE9e, et le personnel se familiarise avec \xAB Comment apprend-on? P\xE9dagogie de l'Ontario pour la petite enfance \xBB.",
      icon: "\u{1F4DA}"
    },
    {
      title: "Milieu francophone et bienveillant",
      body: "Notre \xE9quipe soutient le d\xE9veloppement global des enfants dans un environnement accueillant, s\xE9curitaire et francophone, en valorisant l'exploration et le jeu.",
      icon: "\u{1F91D}"
    },
    {
      title: "Partenariats et ressources",
      body: "Nous collaborons avec des ressources communautaires afin de soutenir les enfants, les familles et le personnel lorsque requis.",
      icon: "\u{1F9E9}"
    }
  ];
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "lang": "fr", "title": "Personnel \u2014 Le Ballon Rouge", "description": "D\xE9couvrez l'\xE9quipe qualifi\xE9e du Ballon Rouge, notre organigramme et nos offres d'emploi \xE0 Hamilton et Brantford." }, { "default": ($$result2) => renderTemplate(_a || (_a = __template(["  ", `<section class="mx-auto max-w-6xl px-4 pb-10 pt-8 md:pt-12"> <div class="inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-1.5 text-xs font-black uppercase tracking-widest text-red-700 ring-1 ring-red-100">
Hamilton &amp; Brantford
</div> <h1 class="mt-4 text-3xl font-black tracking-tight md:text-5xl">Personnel</h1> <p class="mt-3 max-w-prose text-base font-medium leading-7 text-slate-600 md:text-lg">
Une \xE9quipe chaleureuse et qualifi\xE9e, engag\xE9e envers le bien-\xEAtre, la s\xE9curit\xE9 et l'apprentissage des enfants.
</p> <div class="mt-6 flex flex-wrap gap-3"> <a href="#equipe" class="inline-flex items-center justify-center rounded-full bg-red-700 px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-red-700/20 hover:bg-red-800">
Notre \xE9quipe \u2192
</a> <a href="#emplois" class="inline-flex items-center justify-center rounded-full border border-black/10 bg-white/80 px-6 py-3 text-sm font-extrabold text-slate-800 shadow-sm hover:bg-white">
Offres d'emploi
</a> <a href="#rejoignez" class="inline-flex items-center justify-center rounded-full border border-black/10 bg-white/80 px-6 py-3 text-sm font-extrabold text-slate-800 shadow-sm hover:bg-white">
Rejoignez notre \xE9quipe
</a> </div> <!-- Anchor nav --> <div class="mt-5 flex flex-wrap gap-2 text-sm font-bold text-slate-700"> <a href="#equipe" class="rounded-full border border-black/10 bg-white/60 px-3 py-2 hover:bg-white">Notre \xE9quipe</a> <a href="#organigramme" class="rounded-full border border-black/10 bg-white/60 px-3 py-2 hover:bg-white">Organigramme</a> <a href="#reconnaissances" class="rounded-full border border-black/10 bg-white/60 px-3 py-2 hover:bg-white">Reconnaissances</a> <a href="#emplois" class="rounded-full border border-black/10 bg-white/60 px-3 py-2 hover:bg-white">Offres d'emploi</a> <a href="#rejoignez" class="rounded-full border border-black/10 bg-white/60 px-3 py-2 hover:bg-white">Rejoignez-nous</a> </div> </section>  <section id="equipe" class="scroll-mt-28 mx-auto max-w-6xl px-4 pb-12"> <div class="rounded-[28px] border border-black/10 bg-white/70 p-6 shadow-xl shadow-black/5 md:p-8"> <div class="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-xs font-black uppercase tracking-widest text-red-700 ring-1 ring-red-100">
Qui nous sommes
</div> <h2 class="mt-3 text-xl font-black tracking-tight md:text-2xl">Une \xE9quipe qualifi\xE9e</h2> <div class="mt-4 grid gap-5 md:grid-cols-2"> <div class="space-y-4 leading-7 text-slate-600"> <p>
Le Ballon Rouge embauche des \xE9ducatrices qualifi\xE9es ainsi que des assistantes \xE9ducatrices, en fonction du nombre d'inscriptions et des exigences du Minist\xE8re en mati\xE8re de ratios \xE9ducatrice-enfants.
</p> <p>
\xC0 l'occasion, nous accueillons des \xE9tudiantes du programme \xC9ducation en services \xE0 l'enfance du coll\xE8ge, qui viennent effectuer un stage au sein de notre garderie pour enrichir leur exp\xE9rience professionnelle.
</p> </div> <div class="rounded-2xl border border-amber-100 bg-amber-50/60 p-5"> <p class="text-sm font-extrabold text-amber-800">\u{1F4CB} Note aux stagiaires</p> <p class="mt-2 text-sm font-semibold leading-6 text-amber-700">
Avant d'int\xE9grer nos programmes, toutes les \xE9tudiantes doivent se familiariser avec nos politiques internes et fournir tous les documents exig\xE9s par le Minist\xE8re.
</p> </div> </div> <!-- Roles grid --> <div class="mt-6 grid gap-4 md:grid-cols-3"> `, ` </div> </div> </section>  <section id="organigramme" class="scroll-mt-28 mx-auto max-w-6xl px-4 pb-12"> <div class="rounded-[28px] border border-black/10 bg-white/70 p-6 shadow-xl shadow-black/5 md:p-8"> <div class="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-xs font-black uppercase tracking-widest text-red-700 ring-1 ring-red-100">
Structure
</div> <h2 class="mt-3 text-xl font-black tracking-tight md:text-2xl">Organigramme</h2> <p class="mt-2 leading-7 text-slate-600">
La structure organisationnelle du Ballon Rouge assure une gouvernance claire et un encadrement de qualit\xE9 \xE0 chaque niveau.
</p> <div class="mt-8 flex flex-col items-center"> <!-- Tier 1 \u2014 Gouvernance --> <div class="rounded-2xl border border-red-200 bg-red-50 px-6 py-4 text-center shadow-sm"> <p class="text-xs font-extrabold uppercase tracking-wider text-red-500">Gouvernance</p> <p class="mt-1 font-black text-slate-900">Conseil d'administration</p> <p class="text-xs font-semibold text-slate-500">Garderie Fran\xE7aise de Hamilton Inc.</p> </div> <!-- Connector: trunk down from Conseil --> <div class="h-6 w-px bg-black/25"></div> <!-- Tier 2 \u2014 Direction + Comptable, joined by centered T-bar --> <div class="grid w-full max-w-md grid-cols-2 gap-4"> <div class="col-span-2 relative h-6"> <div class="absolute left-1/4 right-1/4 top-0 h-px bg-black/25"></div> <div class="absolute left-1/4 top-0 h-6 w-px bg-black/25"></div> <div class="absolute right-1/4 top-0 h-6 w-px bg-black/25"></div> </div> <div class="rounded-2xl border border-black/10 bg-white/80 px-4 py-4 text-center shadow-sm"> <p class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Direction</p> <p class="mt-1 font-black text-slate-900">Directrice g\xE9n\xE9rale</p> </div> <div class="rounded-2xl border border-black/10 bg-white/80 px-4 py-4 text-center shadow-sm"> <p class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Administration</p> <p class="mt-1 font-black text-slate-900">Comptable</p> </div> </div> <!-- Connector: trunk down from Direction only (Comptable is a dead-end, no reports) --> <div class="grid w-full max-w-md grid-cols-2"> <div class="flex justify-center"> <div class="h-6 w-px bg-black/25"></div> </div> <div></div> </div> <!-- Tier 3 \u2014 two superviseurs, split by centre, joined by centered T-bar from Direction --> <div class="grid w-full max-w-2xl grid-cols-2 gap-6"> <div class="col-span-2 relative h-6"> <div class="absolute left-1/4 right-1/4 top-0 h-px bg-black/25"></div> <div class="absolute left-1/4 top-0 h-6 w-px bg-black/25"></div> <div class="absolute right-1/4 top-0 h-6 w-px bg-black/25"></div> </div> <!-- Hamilton branch --> <div class="flex flex-col items-center gap-0"> <div class="w-full rounded-2xl border border-black/10 bg-white/80 p-4 text-center shadow-sm"> <p class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Supervision</p> <p class="mt-1 font-black text-slate-900">Superviseure</p> <p class="text-xs font-semibold text-red-700">Hamilton</p> </div> <div class="h-6 w-px bg-black/25"></div> <div class="grid w-full grid-cols-3 gap-2"> <div class="col-span-3 relative h-6"> <div class="absolute left-[16.66%] right-[16.66%] top-0 h-px bg-black/25"></div> <div class="absolute left-[16.66%] top-0 h-6 w-px bg-black/25"></div> <div class="absolute left-1/2 top-0 h-6 w-px -translate-x-1/2 bg-black/25"></div> <div class="absolute right-[16.66%] top-0 h-6 w-px bg-black/25"></div> </div> `, ' </div> </div> <!-- Brantford branch --> <div class="flex flex-col items-center gap-0"> <div class="w-full rounded-2xl border border-black/10 bg-white/80 p-4 text-center shadow-sm"> <p class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Supervision</p> <p class="mt-1 font-black text-slate-900">Superviseure</p> <p class="text-xs font-semibold text-red-700">Brantford</p> </div> <div class="h-6 w-px bg-black/25"></div> <div class="grid w-full grid-cols-3 gap-2"> <div class="col-span-3 relative h-6"> <div class="absolute left-[16.66%] right-[16.66%] top-0 h-px bg-black/25"></div> <div class="absolute left-[16.66%] top-0 h-6 w-px bg-black/25"></div> <div class="absolute left-1/2 top-0 h-6 w-px -translate-x-1/2 bg-black/25"></div> <div class="absolute right-[16.66%] top-0 h-6 w-px bg-black/25"></div> </div> ', ` </div> </div> </div> </div> <p class="mt-6 text-center text-xs font-semibold text-slate-400">
Organigramme simplifi\xE9 \u2014 les \xE9ducatrices, assistantes et stagiaires rel\xE8vent de la superviseure de leur centre respectif.
</p> </div> </section>  <section id="reconnaissances" class="scroll-mt-28 mx-auto max-w-6xl px-4 pb-12"> <div class="rounded-[28px] border border-black/10 bg-white/70 p-6 shadow-xl shadow-black/5 md:p-8"> <div class="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-xs font-black uppercase tracking-widest text-red-700 ring-1 ring-red-100">
Notre engagement
</div> <h2 class="mt-3 text-xl font-black tracking-tight md:text-2xl">Reconnaissances des employ\xE9s</h2> <p class="mt-2 max-w-prose leading-7 text-slate-600">
Nous valorisons l'engagement de notre \xE9quipe et le d\xE9veloppement professionnel continu.
</p> <div class="mt-6 grid gap-5 md:grid-cols-3"> `, ' </div> </div> </section>  <section id="emplois" class="scroll-mt-28 mx-auto max-w-6xl px-4 pb-12"> <div class="rounded-[28px] border border-black/10 bg-white/70 p-6 shadow-xl shadow-black/5 md:p-8"> <div class="flex flex-col gap-2 md:flex-row md:items-end md:justify-between"> <div> <div class="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-xs font-black uppercase tracking-widest text-red-700 ring-1 ring-red-100">\nCarri\xE8res\n</div> <h2 class="mt-3 text-xl font-black tracking-tight md:text-2xl">Rejoignez notre \xE9quipe</h2> <p class="mt-2 max-w-prose leading-7 text-slate-600">\nQue vous soyez \xE9ducatrice qualifi\xE9e, assistante ou \xE9tudiante en stage, nous avons peut-\xEAtre une opportunit\xE9 pour vous. Consultez nos offres ci-dessous ou soumettez une candidature spontan\xE9e.\n</p> </div> <a href="/gouvernance/#rejoignez" class="mt-3 inline-flex flex-shrink-0 items-center justify-center rounded-full bg-red-700 px-5 py-2.5 text-sm font-extrabold text-white shadow-lg shadow-red-700/20 hover:bg-red-800 md:mt-0">\nCandidature spontan\xE9e \u2192\n</a> </div> ', ' <!-- Types de postes (reference cards) --> <div class="mt-10 border-t border-black/10 pt-8"> <h3 class="text-sm font-black uppercase tracking-wider text-slate-500">Types de postes</h3> <div class="mt-4 grid gap-4 md:grid-cols-3"> ', ` </div> </div> <!-- CTA buttons --> <div class="mt-8 flex flex-wrap gap-3"> <a href="/gouvernance/#rejoignez" class="inline-flex items-center gap-2 rounded-full bg-red-700 px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-red-700/20 hover:bg-red-800">
Soumettre ma candidature \u2192
</a> <a href="/contact/" class="inline-flex items-center justify-center rounded-full border border-black/10 bg-white/80 px-6 py-3 text-sm font-extrabold text-slate-800 shadow-sm hover:bg-white">
Nous contacter
</a> </div> </div> </section> <script>
    // Accordion toggle for job cards
    document.querySelectorAll('.job-toggle').forEach((btn) => {
      btn.addEventListener('click', () => {
        const card = btn.closest('.job-card');
        const details = card.querySelector('.job-details');
        const chevron = card.querySelector('.chevron');
        const isOpen = btn.getAttribute('aria-expanded') === 'true';

        if (isOpen) {
          btn.setAttribute('aria-expanded', 'false');
          details.style.maxHeight = '0';
          chevron.style.transform = 'rotate(0deg)';
        } else {
          btn.setAttribute('aria-expanded', 'true');
          details.style.maxHeight = details.scrollHeight + 'px';
          chevron.style.transform = 'rotate(180deg)';
        }
      });
    });

    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');
        const cards = document.querySelectorAll('.job-card');

        document.querySelectorAll('.filter-btn').forEach((b) => {
          b.classList.remove('bg-red-700', 'text-white');
          b.classList.add('border-black/10', 'bg-white');
        });
        btn.classList.add('bg-red-700', 'text-white');
        btn.classList.remove('border-black/10', 'bg-white');

        cards.forEach((card) => {
          const centre = card.getAttribute('data-centre');
          const type = card.getAttribute('data-type');
          if (filter === 'all' || centre === filter || type === filter) {
            card.style.display = 'block';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  <\/script>  <section class="mx-auto max-w-6xl px-4 pb-16"> <div class="rounded-[28px] bg-gradient-to-br from-red-700 to-red-900 p-8 text-center shadow-2xl shadow-red-900/30 md:p-12"> <p class="text-4xl font-black text-white">\u{1F388}</p> <h2 class="mt-3 text-2xl font-black text-white md:text-3xl">Faites partie de la famille!</h2> <p class="mx-auto mt-3 max-w-prose text-base font-semibold leading-7 text-white/80">
Rejoignez une \xE9quipe passionn\xE9e par la petite enfance, engag\xE9e envers la francophonie et le d\xE9veloppement de chaque enfant.
</p> <div class="mt-6 flex flex-wrap justify-center gap-3"> <a href="/gouvernance/#rejoignez" class="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-extrabold text-red-700 shadow-lg hover:bg-red-50">
Postuler maintenant \u2192
</a> <a href="/contact/" class="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-extrabold text-white hover:bg-white/10">
Nous contacter
</a> </div> </div> </section> `])), maybeRenderHead(), [
    { icon: "\u{1F469}\u200D\u{1F3EB}", title: "\xC9ducatrices", body: "Personnel qualifi\xE9 en \xE9ducation de la petite enfance, form\xE9 selon les exigences du Minist\xE8re de l'\xC9ducation de l'Ontario." },
    { icon: "\u{1F932}", title: "Assistantes \xE9ducatrices", body: "Soutiennent les \xE9ducatrices qualifi\xE9es dans l'encadrement des groupes, selon les ratios prescrits." },
    { icon: "\u{1F393}", title: "Stagiaires", body: "\xC9tudiantes du programme \xC9ducation en services \xE0 l'enfance accueillies pour enrichir leur exp\xE9rience professionnelle." }
  ].map((role) => renderTemplate`<article class="rounded-2xl border border-black/10 bg-white/60 p-5"> <div class="flex h-10 w-10 items-center justify-center rounded-xl border border-black/10 bg-white shadow-sm"> <span aria-hidden="true" class="text-lg">${role.icon}</span> </div> <h3 class="mt-3 font-black text-slate-900">${role.title}</h3> <p class="mt-2 text-sm font-semibold leading-6 text-slate-600">${role.body}</p> </article>`), [
    { role: "\xC9ducatrices", icon: "\u{1F469}\u200D\u{1F3EB}" },
    { role: "Assistantes", icon: "\u{1F932}" },
    { role: "Stagiaires", icon: "\u{1F393}" }
  ].map((s) => renderTemplate`<div class="rounded-2xl border border-black/10 bg-white/60 px-2 py-2.5 text-center shadow-sm"> <span aria-hidden="true" class="text-base">${s.icon}</span> <p class="mt-1 text-[11px] font-black leading-tight text-slate-700">${s.role}</p> </div>`), [
    { role: "\xC9ducatrices", icon: "\u{1F469}\u200D\u{1F3EB}" },
    { role: "Assistantes", icon: "\u{1F932}" },
    { role: "Stagiaires", icon: "\u{1F393}" }
  ].map((s) => renderTemplate`<div class="rounded-2xl border border-black/10 bg-white/60 px-2 py-2.5 text-center shadow-sm"> <span aria-hidden="true" class="text-base">${s.icon}</span> <p class="mt-1 text-[11px] font-black leading-tight text-slate-700">${s.role}</p> </div>`), recognitions.map((r) => renderTemplate`<article class="group rounded-[28px] border border-black/10 bg-white/70 p-6 shadow-lg shadow-black/5 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-black/10"> <div class="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-black/10 bg-white shadow-sm"> <span aria-hidden="true" class="text-xl">${r.icon}</span> </div> <h3 class="mt-4 text-lg font-black text-slate-900">${r.title}</h3> <p class="mt-2 leading-7 text-slate-600">${r.body}</p> </article>`), offres.length === 0 ? renderTemplate`<div class="mt-8 rounded-2xl border border-dashed border-black/15 bg-white/50 p-8 text-center"> <span class="text-4xl">📭</span> <p class="mt-3 font-extrabold text-slate-900">Aucune offre affichée pour le moment</p> <p class="mt-2 text-sm font-semibold text-slate-500">
Mais nous acceptons toujours les candidatures spontanées!
</p> </div>` : renderTemplate`<div class="mt-8"> <!-- Filter bar --> <div class="mb-4 flex flex-wrap items-center gap-2 text-xs font-bold text-slate-600"> <span class="text-slate-400">Filtrer:</span> <button class="filter-btn active rounded-full bg-red-700 px-3 py-1.5 text-white" data-filter="all">
Toutes (${offres.length})
</button> <button class="filter-btn rounded-full border border-black/10 bg-white px-3 py-1.5 hover:bg-red-50" data-filter="Hamilton">
Hamilton
</button> <button class="filter-btn rounded-full border border-black/10 bg-white px-3 py-1.5 hover:bg-red-50" data-filter="Brantford">
Brantford
</button> </div> <!-- Job list --> <div class="flex flex-col gap-3" id="job-list"> ${offres.map((o, i) => renderTemplate`<article class="job-card group overflow-hidden rounded-2xl border border-black/10 bg-white transition-all hover:border-red-200 hover:shadow-md"${addAttribute(o.centre, "data-centre")}${addAttribute(o.type, "data-type")}> <!-- Compact header --> <button class="job-toggle w-full flex items-center justify-between gap-4 px-5 py-4 text-left md:px-6" aria-expanded="false"> <div class="flex items-center gap-4 min-w-0"> <div class="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-red-50 text-sm font-black text-red-700"> ${String(i + 1).padStart(2, "0")} </div> <div class="min-w-0"> <h3 class="text-base font-black text-slate-900 truncate md:text-lg">${o.titre}</h3> <div class="mt-1 flex flex-wrap items-center gap-2 text-xs font-semibold"> <span class="inline-flex items-center gap-1 text-slate-600">
📍 ${o.centre} </span> <span class="h-1 w-1 rounded-full bg-slate-300"></span> <span class="text-slate-600">${o.type}</span> <span class="h-1 w-1 rounded-full bg-slate-300"></span> <span class="text-slate-400">${o.dateAffichage}</span> </div> </div> </div> <svg class="chevron h-5 w-5 flex-shrink-0 text-slate-400 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path> </svg> </button> <!-- Expanded details --> <div class="job-details max-h-0 overflow-hidden transition-[max-height] duration-300 ease-in-out"> <div class="border-t border-black/5 px-5 py-5 md:px-6"> <p class="text-sm font-semibold leading-7 text-slate-600">${o.description}</p> <div class="mt-4 flex flex-wrap gap-3"> <a href="/gouvernance/#rejoignez" class="inline-flex items-center gap-2 rounded-full bg-red-700 px-5 py-2.5 text-sm font-extrabold text-white shadow-lg shadow-red-700/20 hover:bg-red-800">
Postuler →
</a> <a href="/contact/" class="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-5 py-2.5 text-sm font-extrabold text-slate-700 hover:bg-red-50">
Poser une question
</a> </div> </div> </div> </article>`)} </div> </div>`, [
    { icon: "\u200D\u{1F3EB}", title: "\xC9ducatrice qualifi\xE9e", body: "Vous d\xE9tenez un dipl\xF4me en \xE9ducation de la petite enfance et souhaitez travailler dans un milieu francophone bienveillant." },
    { icon: "\u{1F932}", title: "Assistante \xE9ducatrice", body: "Vous souhaitez soutenir une \xE9quipe d'\xE9ducatrices qualifi\xE9es et contribuer au d\xE9veloppement des enfants au quotidien." },
    { icon: "\u{1F393}", title: "Stage", body: "Vous \xEAtes \xE9tudiante en \xE9ducation en services \xE0 l'enfance et cherchez un milieu de stage enrichissant en fran\xE7ais." }
  ].map((r) => renderTemplate`<article class="rounded-2xl border border-black/10 bg-white/60 p-5"> <div class="flex h-10 w-10 items-center justify-center rounded-xl border border-black/10 bg-white shadow-sm"> <span aria-hidden="true" class="text-lg">${r.icon}</span> </div> <h4 class="mt-3 font-black text-slate-900">${r.title}</h4> <p class="mt-2 text-sm font-semibold leading-6 text-slate-600">${r.body}</p> </article>`)) })}`;
}, "C:/Users/akram/Documents/Coding Projects/leballonrouge.co/src/pages/personnel/index.astro", void 0);

const $$file = "C:/Users/akram/Documents/Coding Projects/leballonrouge.co/src/pages/personnel/index.astro";
const $$url = "/personnel";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
