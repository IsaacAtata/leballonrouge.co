import { c as createComponent, d as renderComponent, r as renderTemplate, m as maybeRenderHead } from '../chunks/astro/server_CzyC2A-W.mjs';
import 'kleur/colors';
import 'html-escaper';
import { $ as $$BaseLayout } from '../chunks/BaseLayout_CSaGariX.mjs';
export { renderers } from '../renderers.mjs';

const $$Index = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "lang": "fr", "title": "Qui sommes-nous \u2014 Le Ballon Rouge", "description": "D\xE9couvrez l'histoire, les valeurs et la mission du Ballon Rouge, garderie francophone \xE0 Hamilton et Brantford depuis 1986." }, { "default": ($$result2) => renderTemplate`  ${maybeRenderHead()}<section class="mx-auto max-w-6xl px-4 pb-10 pt-8 md:pt-12"> <div class="grid gap-6 md:grid-cols-2 md:items-center"> <div> <div class="inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-1.5 text-xs font-black uppercase tracking-widest text-red-700 ring-1 ring-red-100">
Depuis 1986 · Hamilton &amp; Brantford
</div> <h1 class="mt-4 text-3xl font-black tracking-tight md:text-5xl">
Le ciel est la limite.
</h1> <p class="mt-3 max-w-prose text-base font-medium leading-7 text-slate-600 md:text-lg">
Garderie francophone accueillante, chaleureuse et axée sur l'exploration et le jeu — où chaque enfant se développe à son plein potentiel.
</p> <div class="mt-6 flex flex-wrap gap-3"> <a href="/inscription/" class="inline-flex items-center justify-center rounded-full bg-red-700 px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-red-700/20 hover:bg-red-800">
Demander une place →
</a> <a href="/programmes/" class="inline-flex items-center justify-center rounded-full border border-black/10 bg-white/80 px-6 py-3 text-sm font-extrabold text-slate-800 shadow-sm hover:bg-white">
Nos programmes
</a> </div> <!-- Anchor nav --> <div class="mt-5 flex flex-wrap gap-2 text-sm font-bold text-slate-700"> <a href="#histoire" class="rounded-full border border-black/10 bg-white/60 px-3 py-2 hover:bg-white">Notre histoire</a> <a href="#vmv" class="rounded-full border border-black/10 bg-white/60 px-3 py-2 hover:bg-white">Vision, Mission, Valeurs</a> <a href="#partenariats" class="rounded-full border border-black/10 bg-white/60 px-3 py-2 hover:bg-white">Partenariats</a> <a href="#temoignages" class="rounded-full border border-black/10 bg-white/60 px-3 py-2 hover:bg-white">Témoignages</a> </div> </div> </div> </section>  <section class="mx-auto max-w-6xl px-4 pb-12"> <div class="grid grid-cols-2 gap-4 md:grid-cols-4"> ${[
    { value: "40+", label: "ans d'exp\xE9rience" },
    { value: "2", label: "centres" },
    { value: "100%", label: "fran\xE7ais" },
    { value: "\u221E", label: "potentiel" }
  ].map((s) => renderTemplate`<div class="rounded-[28px] border border-black/10 bg-white/70 p-5 text-center shadow-xl shadow-black/5"> <p class="text-3xl font-black text-red-700">${s.value}</p> <p class="mt-1 text-sm font-extrabold text-slate-500">${s.label}</p> </div>`)} </div> </section>  <section id="histoire" class="scroll-mt-28 mx-auto max-w-6xl px-4 pb-12"> <div class="rounded-[28px] border border-black/10 bg-white/70 p-6 shadow-xl shadow-black/5 md:p-8"> <div class="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-xs font-black uppercase tracking-widest text-red-700 ring-1 ring-red-100">
Notre histoire
</div> <h2 class="mt-3 text-xl font-black tracking-tight md:text-2xl">De 1986 à aujourd'hui</h2> <div class="mt-5 space-y-4 leading-7 text-slate-600"> <p>
C'est en <strong class="font-extrabold text-slate-800">1986</strong> qu'un groupe de parents incorpore la Garderie Française de Hamilton Inc. et que la garderie Le Ballon Rouge ouvre ses portes dans l'école élémentaire catholique Monseigneur-de-Laval à Hamilton.
</p> <p>
En <strong class="font-extrabold text-slate-800">2011</strong>, la Garderie Française de Hamilton Inc. implante un deuxième centre de garde en partenariat avec le Conseil Scolaire Catholique Mon Avenir (CSC Mon Avenir). Le Ballon Rouge Brantford ouvre ses portes à l'école élémentaire catholique Sainte-Marguerite-Bourgeoys à Brantford.
</p> <p>
Notre environnement intérieur et extérieur est en constante évolution afin de répondre aux besoins diversifiés des enfants. On travaille fort à rendre notre environnement semblable à celui de la maison pour faciliter la transition des enfants.
</p> </div> <!-- Timeline --> <div class="mt-8 flex flex-col border-l-2 border-red-100 pl-6 md:pl-8"> ${[
    { year: "1986", text: "Fondation de la Garderie Fran\xE7aise de Hamilton Inc. et ouverture du centre de Hamilton \xE0 l'\xE9cole Monseigneur-de-Laval." },
    { year: "2011", text: "Ouverture du deuxi\xE8me centre \xE0 Brantford en partenariat avec CSC Mon Avenir, \xE0 l'\xE9cole Sainte-Marguerite-Bourgeoys." },
    { year: "Aujourd'hui", text: "Deux centres actifs, une \xE9quipe passionn\xE9e, et des g\xE9n\xE9rations d'enfants \xE9panouis dans un milieu 100% francophone." }
  ].map((item) => renderTemplate`<div class="relative mb-8 last:mb-0"> <div class="absolute -left-[2.15rem] top-1 h-4 w-4 rounded-full border-2 border-red-600 bg-white"></div> <p class="text-xs font-black uppercase tracking-widest text-red-700">${item.year}</p> <p class="mt-1 leading-7 text-slate-600">${item.text}</p> </div>`)} </div> </div> </section>  <section class="mx-auto max-w-6xl px-4 pb-12"> <div class="grid gap-5 md:grid-cols-2"> ${[
    {
      icon: "\u{1F3E1}",
      title: "Notre environnement",
      body: "Notre environnement int\xE9rieur et ext\xE9rieur est en constante \xE9volution afin de r\xE9pondre aux besoins diversifi\xE9s des enfants. On travaille fort \xE0 rendre notre environnement semblable \xE0 celui de la maison pour faciliter la transition des enfants."
    },
    {
      icon: "\u{1F957}",
      title: "Saines habitudes de vie",
      body: "Nos pratiques mettent l'accent sur de saines habitudes de vie telles que l'activit\xE9 physique, une p\xE9riode de repos, des activit\xE9s ext\xE9rieures quotidiennes ainsi qu'une saine alimentation en suivant les recommandations du Guide Alimentaire Canadien."
    },
    {
      icon: "\u{1F5E3}\uFE0F",
      title: "Le fran\xE7ais au quotidien",
      body: "Au Ballon Rouge, nous mettons un accent particulier sur l'utilisation du fran\xE7ais au quotidien. Les enfants \xE9voluent dans un environnement o\xF9 le fran\xE7ais est la langue principale de communication, que ce soit \xE0 travers des chansons, des histoires, des jeux ou des activit\xE9s cr\xE9atives."
    },
    {
      icon: "\u{1F331}",
      title: "\xC0 son propre rythme",
      body: "Chaque enfant se d\xE9veloppe \xE0 son rythme avec l'accompagnement et l'encouragement d'\xE9ducatrices et \xE9ducateurs en petite enfance passionn\xE9s et comp\xE9tents."
    }
  ].map((card) => renderTemplate`<article class="rounded-[28px] border border-black/10 bg-white/70 p-6 shadow-xl shadow-black/5 md:p-8"> <div class="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-black/10 bg-white shadow-sm"> <span aria-hidden="true" class="text-xl">${card.icon}</span> </div> <h2 class="mt-4 text-xl font-black tracking-tight">${card.title}</h2> <p class="mt-3 leading-7 text-slate-600">${card.body}</p> </article>`)} </div> </section>  <section id="vmv" class="scroll-mt-28 mx-auto max-w-6xl px-4 pb-12"> <div class="mb-6"> <h2 class="text-2xl font-black tracking-tight md:text-3xl">Vision, Mission, Valeurs</h2> <p class="mt-2 max-w-2xl text-slate-600 md:text-lg">
Un cadre clair, humain et cohérent pour guider nos décisions au quotidien.
</p> </div> <div class="grid gap-5 md:grid-cols-3"> <article class="rounded-[28px] border border-black/10 bg-white/70 p-6 shadow-xl shadow-black/5 md:p-7"> <div class="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-black/10 bg-white shadow-sm"> <span aria-hidden="true" class="text-xl">🔭</span> </div> <h3 class="mt-4 text-lg font-black text-slate-900">Vision</h3> <p class="mt-3 leading-7 text-slate-600">
Préparer des générations d'enfants à une scolarité réussie en français.
</p> </article> <article class="rounded-[28px] border border-black/10 bg-white/70 p-6 shadow-xl shadow-black/5 md:p-7"> <div class="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-black/10 bg-white shadow-sm"> <span aria-hidden="true" class="text-xl">🎯</span> </div> <h3 class="mt-4 text-lg font-black text-slate-900">Mission</h3> <p class="mt-3 leading-7 text-slate-600">
Offrir des expériences éducatives francophones de qualité qui favorisent l'épanouissement et l'autonomie des enfants, soutiennent les familles et contribuent au développement d'une communauté francophone forte et inclusive.
</p> </article> <article class="rounded-[28px] border border-black/10 bg-white/70 p-6 shadow-xl shadow-black/5 md:p-7"> <div class="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-black/10 bg-white shadow-sm"> <span aria-hidden="true" class="text-xl">💎</span> </div> <h3 class="mt-4 text-lg font-black text-slate-900">Valeurs</h3> <ul class="mt-3 space-y-2 font-bold text-slate-700"> <li class="flex items-center gap-2"><span class="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-red-600"></span>Bienveillance et respect</li> <li class="flex items-center gap-2"><span class="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-red-600"></span>Sécurité et routines rassurantes</li> <li class="flex items-center gap-2"><span class="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-red-600"></span>Inclusion et diversité</li> <li class="flex items-center gap-2"><span class="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-red-600"></span>Partenariat avec les parents</li> <li class="flex items-center gap-2"><span class="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-red-600"></span>Excellence et amélioration continue</li> </ul> </article> </div> <!-- Values list --> <div class="mt-6 rounded-[28px] border border-black/10 bg-white/70 p-6 shadow-xl shadow-black/5 md:p-8"> <div class="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-xs font-black uppercase tracking-widest text-red-700 ring-1 ring-red-100">
Au Ballon Rouge
</div> <h3 class="mt-3 text-xl font-black tracking-tight md:text-2xl">Ce qui nous définit</h3> <p class="mt-2 max-w-prose leading-7 text-slate-600">
Un centre de garde francophone dont l'environnement est accueillant, le personnel est chaleureux, les locaux sont invitants et l'apprentissage est axé sur l'exploration et le jeu.
</p> <ul class="mt-6 grid gap-3 md:grid-cols-2"> ${[
    { icon: "\u2B50", text: "Chaque enfant est unique, capable, comp\xE9tent et riche en potentiel." },
    { icon: "\u{1F33F}", text: "Environnement accueillant, invitant, naturel et riche en d\xE9couverte." },
    { icon: "\u{1F9E9}", text: "Apprentissage ax\xE9 sur l'exploration et le jeu \xE0 travers des objets et mat\xE9riaux naturels, vari\xE9s et \xE9volutifs ainsi que des pi\xE8ces d\xE9tach\xE9es." },
    { icon: "\u{1F49B}", text: "D\xE9velopper toutes les dimensions: affective, sociale, morale, cognitive, langagi\xE8re, physique et motrice." },
    { icon: "\u{1F450}", text: "Personnel chaleureux, mettant l'accent sur le potentiel de chaque enfant et offrant des opportunit\xE9s d'exploration par le jeu." },
    { icon: "\u{1F680}", text: "Soutient la curiosit\xE9 naturelle, les int\xE9r\xEAts, les initiatives et les d\xE9fis \xE0 relever. Le ciel est la limite!" },
    { icon: "\u{1F98B}", text: "Encourage l'autonomie, l'estime de soi, le respect de soi, des autres et de l'environnement." },
    { icon: "\u{1F3E0}", text: "Chez nous, c'est chez vous! L'engagement parental est important et la participation des parents est toujours bienvenue." }
  ].map((item) => renderTemplate`<li class="flex items-start gap-4 rounded-2xl border border-black/5 bg-white/60 p-4"> <span class="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl border border-black/10 bg-white text-lg shadow-sm" aria-hidden="true"> ${item.icon} </span> <p class="pt-1.5 font-semibold leading-7 text-slate-700">${item.text}</p> </li>`)} </ul> </div> </section>  <section id="partenariats" class="scroll-mt-28 mx-auto max-w-6xl px-4 pb-12"> <div class="rounded-[28px] border border-black/10 bg-white/70 p-6 shadow-xl shadow-black/5 md:p-8"> <div class="flex flex-col gap-3 md:flex-row md:items-end md:justify-between"> <div> <h2 class="text-2xl font-black tracking-tight md:text-3xl">Partenariats</h2> <p class="mt-2 max-w-2xl text-slate-600 md:text-lg">
Un réseau de partenaires communautaires et institutionnels qui soutiennent nos familles.
</p> </div> <a href="/contact/" class="inline-flex rounded-full border border-black/10 bg-white px-5 py-2.5 text-sm font-extrabold shadow-sm hover:bg-white/80">
Nous contacter
</a> </div> <div class="mt-6 flex flex-wrap gap-2"> ${["City of Hamilton", "City of Brantford", "EarlyON", "Coll\xE8ge Bor\xE9al", "\xC9coles francophones", "Organismes locaux"].map((p) => renderTemplate`<span class="rounded-full border border-black/10 bg-white/60 px-3 py-2 text-sm font-bold text-slate-700">${p}</span>`)} </div> <div class="mt-6 grid gap-5 md:grid-cols-2"> <article class="rounded-3xl border border-black/10 bg-white/60 p-6"> <h3 class="text-lg font-black text-slate-900">Pourquoi ces partenariats?</h3> <p class="mt-3 leading-7 text-slate-600">
Ils nous aident à mieux orienter les familles, enrichir nos activités et renforcer la francophonie locale.
</p> </article> <article class="rounded-3xl border border-black/10 bg-white/60 p-6"> <h3 class="text-lg font-black text-slate-900">Comment ça se traduit?</h3> <p class="mt-3 leading-7 text-slate-600">
Ateliers, ressources pour les parents, événements spéciaux et liens avec des services de soutien à la communauté.
</p> </article> </div> </div> </section>  <section id="temoignages" class="scroll-mt-28 mx-auto max-w-6xl px-4 pb-12"> <div class="flex flex-col gap-3 md:flex-row md:items-end md:justify-between"> <div> <h2 class="text-2xl font-black tracking-tight md:text-3xl">Témoignages</h2> <p class="mt-2 max-w-2xl text-slate-600 md:text-lg">
Quelques retours de parents qui nous font confiance.
</p> </div> <a href="/inscription/" class="hidden rounded-full border border-black/10 bg-white px-5 py-2.5 text-sm font-extrabold shadow-sm hover:bg-white/80 md:inline-flex">
Inscription
</a> </div> <div class="mt-7 grid gap-6 md:grid-cols-3"> ${[
    { location: "Hamilton", quote: "Une \xE9quipe attentive et une communication claire. Notre enfant se sent en confiance et progresse beaucoup." },
    { location: "Brantford", quote: "On adore l'ambiance francophone et les activit\xE9s. Les routines sont rassurantes et bien structur\xE9es." },
    { location: "Ontario", quote: "Tr\xE8s bon accueil d\xE8s le d\xE9part. On sent une vraie \xE9quipe et un environnement pens\xE9 pour les enfants." }
  ].map((t) => renderTemplate`<article class="rounded-[28px] border border-black/10 bg-white/70 p-6 shadow-xl shadow-black/5 md:p-7"> <div class="inline-flex rounded-full border border-black/10 bg-white/80 px-3 py-2 text-xs font-extrabold text-slate-600"> ${t.location} </div> <p class="mt-5 text-[1.05rem] font-semibold leading-8 text-slate-800">
"${t.quote}"
</p> <p class="mt-5 font-black text-slate-900">— Parent</p> </article>`)} </div> <!-- Bottom CTA banner --> <!-- <div class="mt-8 rounded-[28px] border border-black/10 bg-gradient-to-r from-red-50 to-orange-50 p-6 shadow-xl shadow-black/5 md:p-8">
      <div class="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div class="max-w-2xl">
          <h3 class="text-xl font-black tracking-tight md:text-2xl">Envie de nous rencontrer?</h3>
          <p class="mt-2 leading-7 text-slate-600">
            Faites une demande de place ou contactez-nous pour en savoir plus sur nos centres et notre approche.
          </p>
        </div>
        <div class="flex flex-wrap gap-3">
          <a
            href="/inscription/"
            class="inline-flex items-center justify-center rounded-full bg-red-700 px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-red-700/20 hover:bg-red-800"
          >
            Demander une place
          </a>
          <a
            href="/centres/"
            class="inline-flex items-center justify-center rounded-full border border-black/10 bg-white/80 px-6 py-3 text-sm font-extrabold text-slate-800 shadow-sm hover:bg-white"
          >
            Voir nos centres
          </a>
        </div>
      </div>
    </div> --> <!-- Mobile CTA --> <a href="/inscription/" class="mt-6 inline-flex w-full justify-center rounded-full border border-black/10 bg-white px-5 py-3 text-sm font-extrabold shadow-sm hover:bg-white/80 md:hidden">
Inscription
</a> </section>  <section class="mx-auto max-w-6xl px-4 pb-16"> <div class="rounded-[28px] bg-gradient-to-br from-red-700 to-red-900 p-8 text-center shadow-2xl shadow-red-900/30 md:p-12"> <p class="text-4xl font-black text-white">🎈</p> <h2 class="mt-3 text-2xl font-black text-white md:text-3xl">Le ciel est la limite!</h2> <p class="mx-auto mt-3 max-w-prose text-base font-semibold leading-7 text-white/80">
Rejoignez la famille du Ballon Rouge et offrez à votre enfant un environnement francophone chaleureux où il peut s'épanouir pleinement.
</p> <div class="mt-6 flex flex-wrap justify-center gap-3"> <a href="/inscription/" class="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-extrabold text-red-700 shadow-lg hover:bg-red-50">
Demander une place →
</a> <a href="/contact/" class="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-extrabold text-white hover:bg-white/10">
Nous contacter
</a> </div> </div> </section> ` })}`;
}, "C:/Users/akram/Documents/Coding Projects/leballonrouge.co/src/pages/qui-sommes-nous/index.astro", void 0);

const $$file = "C:/Users/akram/Documents/Coding Projects/leballonrouge.co/src/pages/qui-sommes-nous/index.astro";
const $$url = "/qui-sommes-nous";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
