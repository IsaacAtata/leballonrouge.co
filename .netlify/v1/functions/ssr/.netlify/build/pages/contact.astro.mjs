import { c as createComponent, d as renderComponent, r as renderTemplate, m as maybeRenderHead, a as addAttribute } from '../chunks/astro/server_CzyC2A-W.mjs';
import 'kleur/colors';
import 'html-escaper';
import { $ as $$BaseLayout } from '../chunks/BaseLayout_CSaGariX.mjs';
export { renderers } from '../renderers.mjs';

const $$Index = createComponent(($$result, $$props, $$slots) => {
  const locations = [
    {
      id: "hamilton",
      city: "Hamilton",
      name: "Centre Hamilton",
      fullName: "Le Ballon Rouge Hamilton",
      address: "135 Bendamere Ave, Hamilton, ON L9C 1N4",
      phoneDisplay: "905-383-8371",
      phoneHref: "tel:19053838371",
      email: "leballonrouge@cscmonavenir.ca",
      hours: "Lundi au Vendredi 7h00 \u2014 17h30",
      mapsQuery: encodeURIComponent("135 Bendamere Ave, Hamilton, ON L9C 1N4"),
      googlePlaceUrl: "https://www.google.com/maps/place/Le+Ballon+Rouge/@43.2340612,-79.8920059,17z/data=!4m15!1m8!3m7!1s0x882c9b19663e1913:0x3b7c4b5e166434dc!2s135+Bendamere+Ave,+Hamilton,+ON+L9C+1N4!3b1!8m2!3d43.2341417!4d-79.892331!16s%2Fg%2F11bw41tzwd!3m5!1s0x882c9b19663e1913:0x5fe06c0c04a1ded3!8m2!3d43.2340319!4d-79.8917385!16s%2Fg%2F1vrqb8ch?entry=ttu&g_ep=EgoyMDI2MDIxMS4wIKXMDSoASAFQAw%3D%3D"
    },
    {
      id: "brantford",
      city: "Brantford",
      name: "Centre Brantford",
      fullName: "Le Ballon Rouge Brantford",
      address: "60 Clench Ave, Brantford, ON N3T 1B8",
      phoneDisplay: "519-753-6541",
      phoneHref: "tel:15197536541",
      email: "leballonrougebrantford@cscmonavenir.ca",
      hours: "Lundi au Vendredi 7h30 \u2014 17h30",
      mapsQuery: encodeURIComponent("60 Clench Ave, Brantford, ON N3T 1B8"),
      googlePlaceUrl: "https://www.google.com/maps/place/Ballon+Rouge+Brantford+Le/@43.1249678,-80.2692262,17z/data=!3m1!5s0x882c66224ef0d12b:0x7c74146ac0ce288b!4m15!1m8!3m7!1s0x882c662250f94ca7:0xa61c9f61580b00a2!2s60+Clench+Ave,+Brantford,+ON+N3T+1B9!3b1!8m2!3d43.1249678!4d-80.2692262!16s%2Fg%2F11c0vpmtmg!3m5!1s0x882c662248959271:0x878929e7f1c7180b!8m2!3d43.1249728!4d-80.2692683!16s%2Fg%2F1hc0sm54k?entry=ttu&g_ep=EgoyMDI2MDIxMS4wIKXMDSoASAFQAw%3D%3D"
    }
  ];
  const generalEmail = "info@ballonrouge.ca";
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "lang": "fr", "title": "Contact \u2014 Le Ballon Rouge", "description": "Contactez le Ballon Rouge \xE0 Hamilton ou Brantford. Adresses, t\xE9l\xE9phones, courriels et formulaire de contact." }, { "default": ($$result2) => renderTemplate`  ${maybeRenderHead()}<section class="mx-auto max-w-6xl px-4 pb-10 pt-8 md:pt-12"> <h1 class="text-3xl font-black tracking-tight md:text-5xl">Contact</h1> <p class="mt-3 max-w-prose text-base font-medium leading-7 text-slate-600 md:text-lg">
Contactez-nous pour toute question. Pour une demande de place, veuillez utiliser la page d'inscription.
</p> <div class="mt-6 flex flex-wrap gap-3"> <a href="/inscription/#comment-sinscrire" class="inline-flex items-center justify-center rounded-full bg-red-700 px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-red-700/20 hover:bg-red-800">
Demander une place
</a> <a${addAttribute(`mailto:${generalEmail}`, "href")} class="inline-flex items-center justify-center rounded-full border border-black/10 bg-white/80 px-6 py-3 text-sm font-extrabold text-slate-800 shadow-sm hover:bg-white">
Écrire à ${generalEmail} </a> </div> </section>  <section class="mx-auto max-w-6xl px-4 pb-12"> <div class="grid gap-6"> ${locations.map((loc) => renderTemplate`<article${addAttribute(loc.id, "id")} class="scroll-mt-28 rounded-[28px] border border-black/10 bg-white/70 p-6 shadow-xl shadow-black/5 md:p-8"> <div class="flex flex-col gap-6 md:flex-row md:items-start md:justify-between"> <div class="max-w-2xl"> <div class="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/70 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-slate-700"> <span aria-hidden="true">📍</span> <span>${loc.city}</span> </div> <h2 class="mt-3 text-2xl font-black tracking-tight text-slate-900 md:text-3xl"> ${loc.fullName} </h2> <p class="mt-3 leading-7 text-slate-600"> <span class="font-extrabold">Adresse:</span> ${loc.address} </p> <p class="mt-1 leading-7 text-slate-600"> <span class="font-extrabold">Heures:</span> ${loc.hours} </p> <div class="mt-6 flex flex-wrap gap-3"> <a${addAttribute(loc.phoneHref, "href")} class="inline-flex items-center justify-center rounded-full bg-red-700 px-5 py-2.5 text-sm font-extrabold text-white shadow-lg shadow-red-700/20 hover:bg-red-800">
Appeler: ${loc.phoneDisplay} </a> <a${addAttribute(`mailto:${loc.email}`, "href")} class="inline-flex items-center justify-center rounded-full border border-black/10 bg-white/80 px-5 py-2.5 text-sm font-extrabold text-slate-800 shadow-sm hover:bg-white">
Courriel du centre
</a> <a${addAttribute(loc.id === "hamilton" ? "/centres/hamilton/" : "/centres/brantford/", "href")} class="inline-flex items-center justify-center rounded-full border border-black/10 bg-white/80 px-5 py-2.5 text-sm font-extrabold text-slate-800 shadow-sm hover:bg-white">
Voir la page du centre
</a> </div> </div> <!-- Map --> <div class="w-full md:w-[420px]"> <div class="rounded-[26px] border border-black/10 bg-white/70 p-3 shadow-lg shadow-black/5"> <div class="aspect-[4/3] overflow-hidden rounded-2xl border border-black/10 bg-white"> <iframe${addAttribute(`Carte \u2014 ${loc.fullName}`, "title")} class="h-full w-full" loading="lazy" referrerpolicy="no-referrer-when-downgrade"${addAttribute(`https://www.google.com/maps?q=${loc.mapsQuery}&output=embed`, "src")}></iframe> </div> <div class="mt-3 flex flex-wrap gap-2"> <a${addAttribute(loc.googlePlaceUrl, "href")} target="_blank" rel="noopener" class="inline-flex items-center justify-center rounded-full border border-black/10 bg-white px-4 py-2 text-xs font-extrabold shadow-sm hover:bg-white/80">
Ouvrir dans Google Maps
</a> <a${addAttribute(loc.id === "hamilton" ? "/inscription/hamilton/" : "/inscription/brantford/", "href")} class="inline-flex items-center justify-center rounded-full border border-black/10 bg-white px-4 py-2 text-xs font-extrabold shadow-sm hover:bg-white/80">
Inscription — ${loc.city} </a> </div> </div> </div> </div> </article>`)} </div> </section>  <section class="mx-auto max-w-6xl px-4 pb-12"> <div class="rounded-[28px] border border-black/10 bg-white/70 p-6 shadow-xl shadow-black/5 md:p-8"> <h2 class="text-xl font-black tracking-tight md:text-2xl">Nous écrire</h2> <p class="mt-3 leading-7 text-slate-600">
Remplissez le formulaire ci-dessous et nous vous répondrons dans les plus brefs délais.
</p> <form class="mt-6 grid gap-4" onsubmit="event.preventDefault(); alert('Merci! (démo)');"> <div class="grid gap-4 md:grid-cols-2"> <div> <label class="text-sm font-extrabold text-slate-700">Nom complet</label> <input name="fullName" required class="mt-2 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500"> </div> <div> <label class="text-sm font-extrabold text-slate-700">Courriel</label> <input type="email" name="email" required class="mt-2 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500"> </div> </div> <div class="grid gap-4 md:grid-cols-2"> <div> <label class="text-sm font-extrabold text-slate-700">Téléphone (optionnel)</label> <input name="phone" class="mt-2 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500"> </div> <div> <label class="text-sm font-extrabold text-slate-700">Centre concerné (optionnel)</label> <select name="location" class="mt-2 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500"> <option value="">Aucun / Général</option> <option value="hamilton">Hamilton</option> <option value="brantford">Brantford</option> </select> </div> </div> <div> <label class="text-sm font-extrabold text-slate-700">Message</label> <textarea name="message" required class="mt-2 min-h-[160px] w-full rounded-2xl border border-black/10 bg-white px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500" placeholder="Écrivez votre message ici…"></textarea> </div> <button class="mt-2 inline-flex justify-center rounded-2xl bg-red-700 px-5 py-3 text-sm font-extrabold text-white hover:bg-red-800">
Envoyer
</button> </form> </div> </section> ` })}`;
}, "C:/Users/akram/Documents/Coding Projects/leballonrouge.co/src/pages/contact/index.astro", void 0);

const $$file = "C:/Users/akram/Documents/Coding Projects/leballonrouge.co/src/pages/contact/index.astro";
const $$url = "/contact";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
