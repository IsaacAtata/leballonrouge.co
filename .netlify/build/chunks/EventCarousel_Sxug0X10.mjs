import { c as createComponent, r as renderTemplate, a as addAttribute, m as maybeRenderHead, b as createAstro } from './astro/server_CzyC2A-W.mjs';
import 'kleur/colors';
import 'html-escaper';
import 'clsx';

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Astro = createAstro();
const $$EventCarousel = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$EventCarousel;
  const { lang = "fr" } = Astro2.props;
  const slidesData = {
    fr: [
      {
        emoji: "\u{1F3A8}",
        title: "Semaine des arts cr\xE9atifs",
        description: "Une semaine d\xE9di\xE9e \xE0 l'expression artistique : peinture, bricolage, musique et danse pour \xE9veiller la cr\xE9ativit\xE9 de chaque enfant dans un environnement francophone.",
        date: "Octobre 2026",
        cta: { label: "Voir les programmes", href: "/programmes/" },
        bg: "from-amber-500 to-orange-600",
        badge: "Activit\xE9 sp\xE9ciale"
      },
      {
        emoji: "\u{1F342}",
        title: "F\xEAte de l'automne en famille",
        description: "Venez c\xE9l\xE9brer l'automne avec nous ! Activit\xE9s ext\xE9rieures, r\xE9colte de pommes, contes d'automne et collation saisonni\xE8re pour toute la famille.",
        date: "Novembre 2026",
        cta: { label: "En savoir plus", href: "/programmes/#evenements" },
        bg: "from-red-600 to-red-800",
        badge: "\xC9v\xE9nement communautaire"
      },
      {
        emoji: "\u2744\uFE0F",
        title: "Journ\xE9e portes ouvertes hivernale",
        description: "D\xE9couvrez nos centres, rencontrez notre \xE9quipe passionn\xE9e et visitez nos locaux chaleureux. Une occasion id\xE9ale pour poser vos questions sur l'immersion fran\xE7aise.",
        date: "Janvier 2027",
        cta: { label: "Demander une place", href: "/inscription/" },
        bg: "from-sky-500 to-blue-700",
        badge: "Portes ouvertes"
      }
    ],
    en: [
      {
        emoji: "",
        title: "Creative Arts Week",
        description: "A week dedicated to artistic expression: painting, crafts, music and dance to awaken every child's creativity in a French-language environment.",
        date: "October 2026",
        cta: { label: "View programs", href: "/en/programmes/" },
        bg: "from-amber-500 to-orange-600",
        badge: "Special activity"
      },
      {
        emoji: "\u{1F342}",
        title: "Fall Family Festival",
        description: "Come celebrate autumn with us! Outdoor activities, apple picking, fall stories and seasonal snacks for the whole family.",
        date: "November 2026",
        cta: { label: "Learn more", href: "/en/programmes/#evenements" },
        bg: "from-red-600 to-red-800",
        badge: "Community event"
      },
      {
        emoji: "\uFE0F",
        title: "Winter Open House",
        description: "Discover our centres, meet our passionate team and tour our warm spaces. A perfect opportunity to ask questions about French immersion.",
        date: "January 2027",
        cta: { label: "Request a spot", href: "/en/inscription/" },
        bg: "from-sky-500 to-blue-700",
        badge: "Open house"
      }
    ]
  };
  const slides = slidesData[lang];
  const labels = {
    fr: {
      prevSlide: "Diapositive pr\xE9c\xE9dente",
      nextSlide: "Diapositive suivante",
      selectSlide: "S\xE9lectionner une diapositive",
      slideLabel: (i) => `Diapositive ${i + 1}`,
      ariaLabel: "\xC9v\xE9nements et c\xE9l\xE9brations"
    },
    en: {
      prevSlide: "Previous slide",
      nextSlide: "Next slide",
      selectSlide: "Select a slide",
      slideLabel: (i) => `Slide ${i + 1}`,
      ariaLabel: "Events and celebrations"
    }
  };
  const l = labels[lang];
  return renderTemplate(_a || (_a = __template(["", '<section id="event-carousel"', ' class="relative overflow-hidden rounded-[28px] mx-auto max-w-7xl my-8 shadow-xl shadow-black/5"> <!-- Slides wrapper --> <div id="carousel-track" class="flex transition-transform duration-500 ease-in-out" style="transform: translateX(0%)"> ', ' </div> <!-- Prev / Next buttons --> <button id="carousel-prev"', ' class="absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition hover:bg-white/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"> <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3" aria-hidden="true"> <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7"></path> </svg> </button> <button id="carousel-next"', ' class="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition hover:bg-white/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"> <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3" aria-hidden="true"> <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"></path> </svg> </button> <!-- Dot indicators --> <div id="carousel-dots" class="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2" role="tablist"', "> ", " </div> </section> <script>\n  // Wrap in DOMContentLoaded to ensure HTML exists before JS runs\n  document.addEventListener('DOMContentLoaded', function () {\n    var track   = document.getElementById('carousel-track');\n    var dots    = document.querySelectorAll('.carousel-dot');\n    var slides  = document.querySelectorAll('.carousel-slide');\n    var prev    = document.getElementById('carousel-prev');\n    var next    = document.getElementById('carousel-next');\n    var carousel = document.getElementById('event-carousel');\n\n    // Safety check: if elements don't exist, stop execution\n    if (!track || !prev || !next || !carousel || slides.length === 0) return;\n\n    var total   = slides.length;\n    var current = 0;\n    var timer   = null;\n    var DELAY   = 5000; // 5 seconds\n\n    function goTo(index) {\n      current = (index + total) % total;\n      track.style.transform = 'translateX(-' + (current * 100) + '%)';\n      \n      slides.forEach(function (s, i) {\n        s.setAttribute('aria-hidden', i !== current ? 'true' : 'false');\n      });\n      \n      dots.forEach(function (d, i) {\n        var active = i === current;\n        d.setAttribute('aria-selected', active ? 'true' : 'false');\n        d.className = 'carousel-dot h-2 rounded-full transition-all duration-300 ' +\n          (active ? 'w-6 bg-white' : 'w-2 bg-white/40');\n      });\n    }\n\n    function startAuto() {\n      clearInterval(timer);\n      timer = setInterval(function () { goTo(current + 1); }, DELAY);\n    }\n\n    function stopAuto() { \n      clearInterval(timer); \n    }\n\n    // Event listeners\n    prev.addEventListener('click', function () { goTo(current - 1); stopAuto(); startAuto(); });\n    next.addEventListener('click', function () { goTo(current + 1); stopAuto(); startAuto(); });\n\n    dots.forEach(function (d) {\n      d.addEventListener('click', function () {\n        goTo(parseInt(d.dataset.index));\n        stopAuto(); startAuto();\n      });\n    });\n\n    // Pause on hover\n    track.addEventListener('mouseenter', stopAuto);\n    track.addEventListener('mouseleave', startAuto);\n\n    // Keyboard navigation\n    carousel.addEventListener('keydown', function (e) {\n      if (e.key === 'ArrowLeft')  { goTo(current - 1); stopAuto(); startAuto(); }\n      if (e.key === 'ArrowRight') { goTo(current + 1); stopAuto(); startAuto(); }\n    });\n\n    // Start auto-play (respecting reduced motion preference)\n    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {\n      track.style.transition = 'none';\n    } else {\n      startAuto();\n    }\n  });\n<\/script>"])), maybeRenderHead(), addAttribute(l.ariaLabel, "aria-label"), slides.map((slide, i) => renderTemplate`<div${addAttribute(`carousel-slide min-w-full bg-gradient-to-r ${slide.bg} relative`, "class")}${addAttribute(i !== 0 ? "true" : "false", "aria-hidden")}> <div class="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 py-12 text-center md:flex-row md:py-14 md:text-left"> <!-- Emoji / image placeholder --> <div class="flex-shrink-0"> <div class="flex h-24 w-24 items-center justify-center rounded-3xl bg-white/20 shadow-xl backdrop-blur-sm md:h-28 md:w-28"> <span class="text-5xl md:text-6xl" aria-hidden="true">${slide.emoji}</span> </div> </div> <!-- Text content --> <div class="flex-1"> <span class="inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-black uppercase tracking-widest text-white/90"> ${slide.badge} </span> <h2 class="mt-2 text-2xl font-black text-white md:text-3xl"> ${slide.title} </h2> <p class="mt-1 text-sm font-bold text-white/70">${slide.date}</p> <p class="mt-2 max-w-prose text-base font-semibold leading-7 text-white/90"> ${slide.description} </p> ${slide.cta && renderTemplate`<a${addAttribute(slide.cta.href, "href")} class="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-extrabold text-red-700 shadow-lg transition hover:bg-red-50"> ${slide.cta.label} <span aria-hidden="true">→</span> </a>`} </div> <!-- Slide number --> <div class="hidden flex-shrink-0 md:block"> <span class="select-none text-6xl font-black text-white/10">
0${i + 1} </span> </div> </div> </div>`), addAttribute(l.prevSlide, "aria-label"), addAttribute(l.nextSlide, "aria-label"), addAttribute(l.selectSlide, "aria-label"), slides.map((_, i) => renderTemplate`<button role="tab"${addAttribute(i === 0 ? "true" : "false", "aria-selected")}${addAttribute(l.slideLabel(i), "aria-label")}${addAttribute(i, "data-index")}${addAttribute(`carousel-dot h-2 rounded-full transition-all duration-300 ${i === 0 ? "w-6 bg-white" : "w-2 bg-white/40"}`, "class")}></button>`));
}, "C:/Users/akram/Documents/Coding Projects/leballonrouge.co/src/components/EventCarousel.astro", void 0);

export { $$EventCarousel as $ };
