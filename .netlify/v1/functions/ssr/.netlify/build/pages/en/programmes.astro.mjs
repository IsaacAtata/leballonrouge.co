import { c as createComponent, d as renderComponent, r as renderTemplate, m as maybeRenderHead, a as addAttribute } from '../../chunks/astro/server_CzyC2A-W.mjs';
import 'kleur/colors';
import 'html-escaper';
import { $ as $$BaseLayout } from '../../chunks/BaseLayout_CSaGariX.mjs';
import { $ as $$EventCarousel } from '../../chunks/EventCarousel_Sxug0X10.mjs';
export { renderers } from '../../renderers.mjs';

const $$Index = createComponent(($$result, $$props, $$slots) => {
  const strategies = [
    {
      letter: "a",
      title: "Health, Safety & Well-Being",
      items: [
        "Our environment is healthy and safe through a proactive approach; we follow standards set by municipal, provincial and federal bodies (Ministry of Health, Ministry of Education, Fire Services, Public Health Unit, etc.).",
        "Children receive nutritious meals following the recommendations of Canada's Food Guide.",
        "Premises are clean and well-ventilated thanks to the janitorial services provided by CSC Mon Avenir. Staff clean and disinfect all toys, materials and equipment on a set schedule.",
        "Personal touches \u2014 family photos, transition objects, individual cubbies, displayed artwork \u2014 give children a sense of belonging and well-being."
      ]
    },
    {
      letter: "b",
      title: "Positive & Responsive Interactions",
      items: [
        "Le Ballon Rouge is a French-language centre with a welcoming environment, warm staff, inviting spaces and a learning approach centred on exploration and play.",
        "We build not just connections, but true partnerships with families. Staff value a genuine connection with each child and family, taking the time to know them in a non-judgmental way.",
        "Educators discuss children's development with families through arrival/departure conversations, assessment tools, documentation, photos and messages via HiMama / Lilio, and a monthly newsletter.",
        "The centre provides parents with a guide covering registration, withdrawal, arrivals, departures, authorized persons, statutory holidays, vacations, illness, medication, supervision, and more."
      ]
    },
    {
      letter: "c",
      title: "Interactions & Self-Regulation",
      items: [
        "Staff value the uniqueness of each child, respecting their developmental level, pace and learning style. They act as co-learners and focus on each child's strengths.",
        "Equity does not mean equality \u2014 it means giving each unique individual what they need, while supporting their communication efforts and self-regulation.",
        "Time-outs are never used. Staff focus on positive behaviours and praise children when they demonstrate desired conduct.",
        "Staff actively listen at the child's level, with respectful eye contact. Older children are encouraged to support younger ones in skill development.",
        "Children are encouraged to dress themselves, clean up spills, and participate in tidying \u2014 and are praised for their efforts. Staff anticipate difficulties rather than simply reacting."
      ]
    },
    {
      letter: "d",
      title: "Exploration, Play & Curiosity",
      items: [
        "Our educational approach supports children's initiatives and offers opportunities for exploration, play and curiosity. Activities target holistic development: emotional, social, moral, cognitive, language and motor skills.",
        "In learning centres, children have diverse experiences \u2014 express themselves without fear, take reasonable risks and make choices \u2014 building their confidence and self-esteem.",
        "Through observation, documentation and assessment tools (Nipissing, Ages & Stages, How Does Learning Happen?), staff suggest activities and interventions based on each child's interests and development."
      ]
    },
    {
      letter: "e",
      title: "Child-Initiated Experiences",
      items: [
        "Children have a strong voice in programming and the flow of their day. Through interaction, observation and assessment, we identify interests, skills and developmental levels to create unique learning situations.",
        "Staff value the process of exploration and learning more than the end result. Because every child is capable, competent and full of potential, we encourage them to take risks and embrace challenges."
      ]
    },
    {
      letter: "f",
      title: "Positive Learning Environments",
      items: [
        "The design of the spaces promotes autonomy through child-accessible equipment, toys and varied, evolving materials. Natural objects and loose parts are incorporated to create an environment rich in discovery.",
        "By creating invitations to play and reducing transitions, children have more time to invest in their exploration.",
        "Each year, educators evaluate their environment using tools such as For the Sake of Play and ROSIE to ensure it meets the needs of the children."
      ]
    },
    {
      letter: "g",
      title: "Active Play, Rest & Outdoor Time",
      items: [
        "Our practices emphasize healthy habits: physical activity, rest periods and daily outdoor activities. We have two spacious natural outdoor play areas with sun shades for summer protection.",
        "Our indoor and outdoor environments continuously evolve to meet the diverse needs of children. We work to make the environment feel like home to ease transitions.",
        "Outdoors: large sandbox, garden, pavement and grass areas. Loose parts are favoured to foster creativity. Furniture and materials are renewed based on the children's needs."
      ]
    },
    {
      letter: "h",
      title: "Parent Participation",
      items: [
        "Parent involvement is always welcome and the invitation is extended to the whole family. Come play with us, attend activities, take part in a special celebration, share your feedback or join the board of directors."
      ]
    },
    {
      letter: "i",
      title: "Community Partners",
      items: [
        "Our centres are located in CSC Mon Avenir schools, giving us access to the school gymnasium and library, and allowing us to participate in special events (Open House, Christmas Breakfast, Concert, etc.).",
        "In the community: EarlyON in Brantford and ASCY in Hamilton. All staff benefit from a membership offering training discounts and access to a resource library.",
        "Lansdowne Children's Centre (Brantford) and Community Living (Hamilton) provide resource consultants who visit our centres to support staff, children and families. Children with special needs are integrated with a positive, welcoming approach."
      ]
    },
    {
      letter: "j",
      title: "Professional Development",
      items: [
        "Each staff member follows a unique, ongoing professional learning plan developed during their annual performance review. Team meetings include discussion, sharing and reflection on learning.",
        "The centre participates in Fostering Brant's Growth (Brantford) and System Priority (Hamilton), quality measurement tools. A minimum of 4 professional development events per year is required.",
        "Each staff member must become familiar with How Does Learning Happen? \u2014 Ontario's Pedagogy for the Early Years \u2014 within their first year at Le Ballon Rouge."
      ]
    },
    {
      letter: "k",
      title: "Documentation & Evaluation",
      items: [
        "The program statement is evaluated annually through discussion and reflection with families and staff. It is the guiding pillar for all educators and staff at the daycare centre.",
        "It ensures continuity and consistency of actions within the centre, and informs parents about the educational approach of the centre they have chosen for their child."
      ]
    }
  ];
  const fondements = [
    { icon: "\u{1F3E0}", title: "Belonging", body: "Every child feels welcomed, respected and an integral part of the Le Ballon Rouge community." },
    { icon: "\u{1F49A}", title: "Well-Being", body: "We care for the physical and emotional health of every child in a safe, healthy and nurturing environment." },
    { icon: "\u{1F50D}", title: "Engagement", body: "Children are active explorers: they invest in their learning through play, curiosity and initiative." },
    { icon: "\u{1F3A8}", title: "Expression", body: "Every child is encouraged to express themselves freely \u2014 through language, movement, art and creativity." }
  ];
  const evenements = [
    {
      icon: "\u{1F388}",
      gradient: "from-white/80 to-red-50/60",
      blob: "bg-red-700/10",
      tag: "Start of year",
      title: "Welcome to Le Ballon Rouge",
      body: "A welcome activity to ease the transition, build a first connection with the team and discover the daily life of the centre in a warm and French-language setting.",
      pills: ["For: families & children", "Goal: building connections", "Style: friendly & relaxed"],
      bullets: [
        "Meet the team and tour the spaces.",
        "Mini play activities and discovery corners for children.",
        "Practical info: routines, communications and partnerships."
      ],
      href: "https://drive.google.com/file/d/1wFTA5WM50CDSKPpeQFB0z_9VfwadIwV3/view?usp=sharing"
    },
    {
      icon: "\u{1F468}\u200D\u{1F469}\u200D\u{1F467}\u200D\u{1F466}",
      gradient: "from-white/80 to-orange-50/70",
      blob: "bg-orange-500/10",
      tag: "Seasonal",
      title: "Family Celebration",
      body: "A moment to highlight the importance of our partnership with parents, strengthen our sense of community and create shared memories.",
      pills: ["For: extended families", "Activities: creative & playful", "Atmosphere: festive"],
      bullets: [
        "Creative workshops (crafts, painting, collages).",
        "Cooperative games and outdoor activities (weather permitting).",
        `"Memory" corner: children's photos and artwork.`
      ],
      href: "https://drive.google.com/file/d/1l2x-RkorwWiz3Ly7gxuIKtC_BemEw_q3/view?usp=sharing"
    },
    {
      icon: "\u{1F393}",
      gradient: "from-white/80 to-slate-50",
      blob: "bg-slate-500/10",
      tag: "End of year",
      title: "Preschool Graduation",
      body: "A celebration that honours the journey of our preschool children, highlights their achievements and marks a positive transition to the next chapter.",
      pills: ["For: preschoolers", "Focus: pride & confidence", "Memories: photos & moments"],
      bullets: [
        "Small ceremony celebrating each child.",
        "Songs, stories or a short presentation (depending on the group).",
        "Celebration moment with families."
      ],
      href: "https://drive.google.com/file/d/1Rb3BjxvXB5ewMIGgnr-QlksjdtfBo19K/view?usp=sharing"
    }
  ];
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "lang": "en", "title": "Programs \u2013 Le Ballon Rouge", "description": "Ministry-approved French-language programs in Hamilton and Brantford. Toddler, preschool and before/after school care focused on play and exploration." }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "EventCarousel", $$EventCarousel, { "lang": "en" })}  ${maybeRenderHead()}<section class="mx-auto max-w-6xl px-4 pb-10 pt-8 md:pt-12"> <div class="inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-1.5 text-xs font-black uppercase tracking-widest text-red-700 ring-1 ring-red-100">
Licensed · 100% French
</div> <h1 class="mt-4 text-3xl font-black tracking-tight md:text-5xl">Programs</h1> <p class="mt-3 max-w-prose text-base font-medium leading-7 text-slate-600 md:text-lg">
Licensed French-language programs focused on exploration and play — for every child, at every stage.
</p> <div class="mt-6 flex flex-wrap gap-3"> <a href="/en/inscription/" class="inline-flex items-center justify-center rounded-full bg-red-700 px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-red-700/20 hover:bg-red-800">
How to register →
</a> </div> <!-- Anchor nav --> <div class="mt-5 flex flex-wrap gap-2 text-sm font-bold text-slate-700"> <a href="#programmes" class="rounded-full border border-black/10 bg-white/60 px-3 py-2 hover:bg-white">Our programs</a> <a href="#enonce" class="rounded-full border border-black/10 bg-white/60 px-3 py-2 hover:bg-white">Program Statement</a> <a href="#strategies" class="rounded-full border border-black/10 bg-white/60 px-3 py-2 hover:bg-white">Strategies</a> <a href="#qualite" class="rounded-full border border-black/10 bg-white/60 px-3 py-2 hover:bg-white">Quality</a> <a href="#evenements" class="rounded-full border border-black/10 bg-white/60 px-3 py-2 hover:bg-white">Events</a> </div> </section>  <section id="programmes" class="scroll-mt-28 mx-auto max-w-6xl px-4 pb-12"> <div class="rounded-[28px] border border-black/10 bg-white/70 p-6 shadow-xl shadow-black/5 md:p-8"> <div class="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-xs font-black uppercase tracking-widest text-red-700 ring-1 ring-red-100">
Age groups
</div> <h2 class="mt-3 text-xl font-black tracking-tight md:text-2xl">Our programs</h2> <p class="mt-2 leading-7 text-slate-600">
All programs at La Garderie Française de Hamilton Inc. are licensed. We hold a permit recognized by the Ministry of Education and our programs are subject to regular inspections for the renewal of our operating licences.
</p> <p class="mt-3 leading-7 text-slate-600">
We hire staff trained in early childhood education and maintain the child-to-educator ratios required by law across all our programs.
</p> <div class="mt-8 grid gap-5 md:grid-cols-3"> ${[
    {
      icon: "\u{1F31F}",
      age: "18 months \u2013 4 years",
      title: "Toddler",
      subtitle: "Growing at Le Ballon Rouge",
      body: "Ready or not, here I come! All my senses are awake to explore, feel, taste and understand the world around me. I am welcomed with warmth, I form my first sentences and I am already showing my personality. Every day I learn new things and explore new abilities."
    },
    {
      icon: "\u{1F52D}",
      age: "2.5 \u2013 4 years",
      title: "Preschool",
      subtitle: "Ready to explore!",
      body: "I am encouraged to discover the world around me. I develop my first skills by expressing myself, handling objects, imitating gestures and observing the world with wonder. At Le Ballon Rouge, I build habits that make me more independent: I dress myself, use tools and organize myself in simple tasks."
    },
    {
      icon: "\u{1F392}",
      age: "4 \u2013 12 years",
      title: "Before & After School",
      subtitle: "Exploring new horizons",
      body: "I'm curious to discover new things before and after school, explore activities and make friends! In the before/after school program, I get to engage in enriching activities that broaden my horizons."
    }
  ].map((p) => renderTemplate`<article class="rounded-[28px] border border-black/10 bg-white/60 p-6 shadow-lg shadow-black/5"> <div class="flex h-11 w-11 items-center justify-center rounded-2xl border border-black/10 bg-white shadow-sm"> <span aria-hidden="true" class="text-xl">${p.icon}</span> </div> <p class="mt-3 text-xs font-extrabold uppercase tracking-wider text-slate-500">${p.age}</p> <h3 class="mt-1 text-lg font-black text-slate-900">${p.title}</h3> <p class="mt-1 text-xs font-extrabold text-red-700">${p.subtitle}</p> <p class="mt-3 text-sm font-semibold leading-7 text-slate-600">${p.body}</p> </article>`)} </div> </div> </section>  <section id="enonce" class="scroll-mt-28 mx-auto max-w-6xl px-4 pb-12"> <div class="rounded-[28px] border border-black/10 bg-white/70 p-6 shadow-xl shadow-black/5 md:p-8"> <div class="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-xs font-black uppercase tracking-widest text-red-700 ring-1 ring-red-100">
Educational project
</div> <h2 class="mt-3 text-xl font-black tracking-tight md:text-2xl">Program Statement</h2> <div class="mt-4 grid gap-5 md:grid-cols-2"> <div class="space-y-4 leading-7 text-slate-600"> <p>
At Le Ballon Rouge, all staff are required to review the program statement when they are hired and again every year.
</p> <p>
The implementation policy ensures that all individuals involved in child care know the requirements set by the centre: how staff, students and volunteers will apply the described approaches, practices that are prohibited, and the measures taken in cases of non-compliance.
</p> </div> <div class="space-y-4 leading-7 text-slate-600"> <p>
The program statement is built taking into account the centre's history, the values of each person who works there, and the families who attend. It is also shaped by the physical layout and outdoor environment.
</p> <p>
Its implementation ensures continuity and consistency of actions within the centre. It applies to all staff and serves as a reference tool.
</p> </div> </div> <div class="mt-6 flex flex-wrap gap-3"> <a href="/docs/enonce-de-programme.pdf" target="_blank" rel="noopener" class="inline-flex items-center gap-2 rounded-full bg-red-700 px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-red-700/20 hover:bg-red-800">
📄 Download the statement (PDF)
</a> <a href="#strategies" class="inline-flex items-center justify-center rounded-full border border-black/10 bg-white/80 px-6 py-3 text-sm font-extrabold text-slate-800 shadow-sm hover:bg-white">
View strategies ↓
</a> </div> </div> </section>  <section id="strategies" class="scroll-mt-28 mx-auto max-w-6xl px-4 pb-12"> <div class="mb-6"> <div class="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-xs font-black uppercase tracking-widest text-red-700 ring-1 ring-red-100">
Our program aims to
</div> <h2 class="mt-3 text-2xl font-black tracking-tight md:text-3xl">Implemented strategies</h2> <p class="mt-2 max-w-2xl text-slate-600 md:text-lg">
Eleven strategies guided by the program statement, covering all aspects of child development.
</p> </div> <div class="space-y-4"> ${strategies.map((s) => renderTemplate`<article class="rounded-[28px] border border-black/10 bg-white/70 p-6 shadow-xl shadow-black/5 md:p-8"> <div class="flex items-start gap-4"> <div class="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl border border-red-200 bg-red-50 text-sm font-black text-red-700"> ${s.letter} </div> <div class="flex-1"> <h3 class="text-lg font-black text-slate-900">${s.title}</h3> <ul class="mt-3 space-y-3"> ${s.items.map((item) => renderTemplate`<li class="flex items-start gap-3"> <span class="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-red-600"></span> <p class="text-sm font-semibold leading-7 text-slate-600">${item}</p> </li>`)} </ul> </div> </div> </article>`)} </div> </section>  <section id="qualite" class="scroll-mt-28 mx-auto max-w-6xl px-4 pb-12"> <div class="rounded-[28px] border border-black/10 bg-white/70 p-6 shadow-xl shadow-black/5 md:p-8"> <div class="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-xs font-black uppercase tracking-widest text-red-700 ring-1 ring-red-100">
Excellence
</div> <h2 class="mt-3 text-xl font-black tracking-tight md:text-2xl">Quality</h2> <div class="mt-4 grid gap-5 md:grid-cols-2"> <div class="space-y-4 leading-7 text-slate-600"> <p>
The purpose of La Garderie Française de Hamilton Inc. is to provide quality French-language childcare and to develop the local Francophone community in partnership with municipalities and French-language school boards.
</p> <p>
At Le Ballon Rouge, we are passionate about early childhood and we strive to foster autonomy and self-esteem in children; they are encouraged to practise respect for themselves, others and their environment.
</p> </div> <div class="space-y-4 leading-7 text-slate-600"> <p>
Our practices emphasize healthy habits such as physical activity, rest periods, daily outdoor activities and nutritious meals following Canada's Food Guide.
</p> <p>
Children have a strong voice in programming and the flow of their day. Because we believe every child is capable, competent and full of potential, we encourage them to take risks and embrace challenges.
</p> </div> </div> <!-- How Does Learning Happen link --> <div class="mt-5 rounded-2xl border border-black/10 bg-white/60 p-4"> <p class="text-sm font-semibold text-slate-600">
Our pedagogical approach is inspired by${" "} <a href="https://files.ontario.ca/edu-how-does-learning-happen-en-2021-06-01.pdf" target="_blank" rel="noopener" class="font-extrabold text-red-700 underline underline-offset-4 hover:text-red-900">
How Does Learning Happen? Ontario's Pedagogy for the Early Years
</a>
, structured around four essential foundations.
</p> </div> <!-- 4 foundations --> <div class="mt-6 grid gap-4 md:grid-cols-4"> ${fondements.map((f) => renderTemplate`<article class="rounded-2xl border border-black/10 bg-white/60 p-5 text-center"> <div class="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-black/10 bg-white shadow-sm"> <span aria-hidden="true" class="text-2xl">${f.icon}</span> </div> <h3 class="mt-3 font-black text-slate-900">${f.title}</h3> <p class="mt-2 text-xs font-semibold leading-5 text-slate-600">${f.body}</p> </article>`)} </div> <!-- Quality program cards --> <div class="mt-6 grid gap-4 md:grid-cols-2"> ${[
    {
      icon: "\u{1F6E1}\uFE0F",
      title: "Healthy & safe environment",
      body: "We follow health and safety standards from municipal, provincial and federal bodies, and conduct regular follow-ups using daily, monthly and annual checklists, as well as inspection visits."
    },
    {
      icon: "\u{1F4DA}",
      title: "Continuous professional development",
      body: "Each staff member maintains a professional learning plan based on self-reflection, with a minimum of 4 professional development events per year. The centre participates in Fostering Brant's Growth (Brantford) and System Priority (Hamilton)."
    },
    {
      icon: "\u{1F91D}",
      title: "Support & inclusion",
      body: "Resource consultants from Lansdowne Children's Centre and Community Living visit our centres to support staff, children and families. Children with special needs are integrated with a positive and welcoming approach."
    },
    {
      icon: "\u{1F4CB}",
      title: "Assessment tools",
      body: "Educators use recognized tools (For the Sake of Play, ROSIE, Nipissing, Ages & Stages) to evaluate the environment and children's development, and adapt their interventions accordingly."
    }
  ].map((card) => renderTemplate`<article class="rounded-2xl border border-black/10 bg-white/60 p-6"> <div class="flex h-10 w-10 items-center justify-center rounded-xl border border-black/10 bg-white shadow-sm"> <span aria-hidden="true" class="text-lg">${card.icon}</span> </div> <h3 class="mt-3 font-black text-slate-900">${card.title}</h3> <p class="mt-2 text-sm font-semibold leading-6 text-slate-600">${card.body}</p> </article>`)} </div> </div> </section>  <section id="evenements" class="scroll-mt-28 mx-auto max-w-6xl px-4 pb-12"> <div class="rounded-[28px] border border-black/10 bg-white/70 p-6 shadow-xl shadow-black/5 md:p-8"> <div class="flex flex-col gap-2 md:flex-row md:items-end md:justify-between"> <div> <div class="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-xs font-black uppercase tracking-widest text-red-700 ring-1 ring-red-100">
Community life
</div> <h2 class="mt-3 text-xl font-black tracking-tight md:text-2xl">Events</h2> <p class="mt-2 max-w-prose leading-7 text-slate-600">
At Le Ballon Rouge, we love creating opportunities for children, families and team members to come together, celebrate and have fun. Throughout the year, we organize a variety of events: seasonal celebrations, theme days, performances, creative workshops, and more.
</p> </div> <a href="/en/inscription/" class="mt-3 inline-flex flex-shrink-0 items-center justify-center rounded-full bg-red-700 px-5 py-2.5 text-sm font-extrabold text-white shadow-lg shadow-red-700/20 hover:bg-red-800 md:mt-0">
How to register
</a> </div> <div class="mt-8 grid gap-5"> ${evenements.map((ev) => renderTemplate`<article${addAttribute(`group relative overflow-hidden rounded-[26px] border border-black/10 bg-gradient-to-br ${ev.gradient} p-6 shadow-lg shadow-black/5 transition hover:-translate-y-0.5 hover:shadow-xl`, "class")}> <div${addAttribute(`absolute -right-12 -top-12 h-40 w-40 rounded-full ${ev.blob} blur-2xl`, "class")}></div> <div class="flex flex-col gap-4 md:flex-row md:items-start md:gap-6"> <div class="flex items-center gap-3 md:flex-col md:items-start"> <div class="flex h-12 w-12 items-center justify-center rounded-2xl border border-black/10 bg-white shadow-sm"> <span aria-hidden="true" class="text-xl">${ev.icon}</span> </div> <div> <p class="text-xs font-extrabold uppercase tracking-wider text-slate-500">${ev.tag}</p> <h3 class="text-lg font-black text-slate-900">${ev.title}</h3> </div> </div> <div class="flex-1"> <p class="leading-7 text-slate-600">${ev.body}</p> <div class="mt-4 flex flex-wrap gap-2 text-xs font-extrabold"> ${ev.pills.map((pill) => renderTemplate`<span class="rounded-full border border-black/10 bg-white px-3 py-2 text-slate-700">${pill}</span>`)} </div> <ul class="mt-4 space-y-2 font-semibold text-slate-700"> ${ev.bullets.map((b) => renderTemplate`<li class="flex items-start gap-2"> <span class="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-red-600"></span> ${b} </li>`)} </ul> <div class="mt-5"> <a${addAttribute(ev.href, "href")} target="_blank" rel="noopener" class="inline-flex items-center gap-2 rounded-full bg-red-700 px-5 py-2.5 text-sm font-extrabold text-white shadow-lg shadow-red-700/20 hover:bg-red-800">
📄 View document →
</a> </div> </div> </div> </article>`)} </div> <div class="mt-8 rounded-2xl border border-black/10 bg-white/70 p-5"> <p class="font-extrabold text-slate-900">Note</p> <p class="mt-2 leading-7 text-slate-600">
Events vary by centre, group and time of year. Details (date/time) are communicated to families as they become available via HiMama / Lilio and group notice boards.
</p> </div> </div> </section>  <section class="mx-auto max-w-6xl px-4 pb-16"> <div class="rounded-[28px] bg-gradient-to-br from-red-700 to-red-900 p-8 text-center shadow-2xl shadow-red-900/30 md:p-12"> <p class="text-4xl font-black text-white">🎈</p> <h2 class="mt-3 text-2xl font-black text-white md:text-3xl">The sky is the limit!</h2> <p class="mx-auto mt-3 max-w-prose text-base font-semibold leading-7 text-white/80">
Join the Le Ballon Rouge family and give your child a warm French-language environment where they can truly thrive.
</p> <div class="mt-6 flex flex-wrap justify-center gap-3"> <a href="/en/inscription/" class="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-extrabold text-red-700 shadow-lg hover:bg-red-50">
Request a spot →
</a> <a href="/en/contact/" class="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-extrabold text-white hover:bg-white/10">
Contact us
</a> </div> </div> </section> ` })}`;
}, "C:/Users/akram/Documents/Coding Projects/leballonrouge.co/src/pages/en/programmes/index.astro", void 0);

const $$file = "C:/Users/akram/Documents/Coding Projects/leballonrouge.co/src/pages/en/programmes/index.astro";
const $$url = "/en/programmes";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
