const $ = (s, e = document) => e.querySelector(s);

/* ---------- Content ---------- */
const S = [
  { k: "t-violet", emoji: "🎨", tab: "Yibo’s Session", tag: "Part 1",
    title: "Vibe Coding & Claude Tools",
    intro: "Describe what you want, let Claude build it, then refine. Good prompts and a basic map of web files make that loop fast.",
    cards: [
      ["🎭", "Role", "Tell Claude who to be: “You’re a front-end developer.”"],
      ["🎯", "Goal", "Name the one job to finish: “Build a one-page club site.”"],
      ["👥", "Audience", "Say who it’s for so tone and level fit: “first-year students.”"],
      ["📦", "Output", "Ask for the format you want back: “three files, no extra chatter.”"],
      ["🛠️", "Claude Design & Claude Code", "Claude Design explores the look and layout visually. Claude Code writes and edits the real files in your project."],
      ["🌐", "Web essentials", "index.html is the structure, styles.css is the look, script.js is the behavior."]
    ] },
  { k: "t-sun", emoji: "🚀", tab: "Nirvan’s Session", tag: "Part 2",
    title: "Git, GitHub & Vercel",
    intro: "Version control keeps every change safe, and Vercel turns each merged change into a live website automatically.",
    cards: [
      ["🍴", "Fork", "Copy someone’s repo into your own GitHub account."],
      ["📥", "Clone", "Download your repo to your computer to work on it."],
      ["💾", "Commit", "Save a snapshot of your changes with a short message."],
      ["⬆️", "Push", "Send your commits from your computer up to GitHub."],
      ["🔀", "Pull Request", "Ask the project to merge your changes after a review."],
      ["▲", "Vercel hosting", "Connect the repo once. Every merge rebuilds and publishes your site."]
    ] },
  { k: "t-mint", emoji: "🔐", tab: "Rishabh’s Session", tag: "Part 3",
    title: "Backend, Auth & Supabase",
    intro: "A page alone can’t remember anything. A backend stores data and knows who each visitor is.",
    cards: [
      ["🧠", "Why websites forget", "Variables live in the browser tab. Refresh and they’re gone. Lasting data needs a database."],
      ["🎫", "Signup, login, tokens", "Signup creates a user. Login proves who you are and returns a token your app attaches to later requests."],
      ["🗄️", "Supabase", "Hosted Postgres database plus built-in auth. Row Level Security decides who may read or write each row."]
    ] },
  { k: "t-green", emoji: "🤖", tab: "Nick’s Session", tag: "Part 4",
    title: "Building an AI Marketing Team",
    intro: "Instead of one giant prompt, split the work across specialist agents that hand off to each other. Nick built a lite agentic team in Claude for a fictional Louis Vuitton handbag called Terra.",
    cards: [
      ["📰", "Why now", "Companies are shifting work toward AI, and agency groups are merging their creative units. Marketers who can run an AI team stand out."],
      ["📝", "Brief Writer", "Drafts the brief from Project context: goal, audience, budget, message, metric."],
      ["🔍", "Brief Validator", "Works in a new chat with fresh eyes. Checks objective and audience, then returns a verdict and top fixes."],
      ["🧭", "Strategist", "Digests the validated brief, shapes the Big Idea and writes a one-pager."],
      ["🎨", "Designer / Art Director", "Creates key visuals (KVs) with connectors such as Higgsfield, from concepts and assets."],
      ["✍️", "Copywriter", "Builds the messaging hierarchy and adapts it per channel and platform."],
      ["✅", "Reviewer", "Checks the work against brand voice, confirms it matches the brief and Big Idea, then signs off."],
      ["🧰", "Claude setup", "Skills hold each role’s instructions. A Project holds the knowledge base. An email trigger or a scheduled task starts the Brief Builder automatically."],
      ["🧑‍⚖️", "You stay in charge", "You approve each stage and save it to the knowledge base. A Creative Score even rated the Instagram options against BBH, Ogilvy and McCann standards."]
    ] },
  { k: "t-blue", emoji: "💼", tab: "Cindy’s Session", tag: "Part 5",
    title: "LinkedIn: Connect & Influence",
    intro: "Cindy Leong (LinkedIn Marketing Solutions, APAC) showed how to reach B2B buyers who decide in groups, shortlist early and now ask AI before they ask sales. Figures come from her deck and the research it cites.",
    cards: [
      ["🌏", "Scale and trust", "1.3B+ members worldwide, 427M+ in APAC and 5.5M in Singapore. 130M+ decision-makers and 100M verified profiles."],
      ["🎯", "Targeting on first-party data", "Target by job title, seniority, function, company, skills and groups, plus account lists, contact lists and retargeting. Custom segments like CEO networks or high net worth come only through a LinkedIn rep."],
      ["🧩", "Buying is a group sport", "The average B2B journey runs 10.1 months. Buying groups hold about 6 people in SMBs and 20+ in enterprises. Most buyers aren’t in-market today (the 95:5 rule)."],
      ["🧱", "Four rules for B2B", "Indecision is the enemy: 40–60% of deals die from it. Sell buyability, not capability. Reach the hidden buyers. Let your customers sell for you."],
      ["🧑‍💻", "Digital natives are the buyers", "The average buyer group is 39.6 years old and roughly 7 in 10 B2B buyers are Millennials or Gen Z. 93% of them dislike traditional buying cycles and expect ungated content, video and AI transparency."],
      ["💎", "High-consideration B2C", "75% of members in a July 2025 India study say they share more of their life moments and aspirations. 85% of HNW and UHNW members are senior decision-makers (VP and above)."],
      ["🤖", "AI is the new first search", "94% of buying groups use LLMs before talking to sales, and 83% of AI-assisted searches end with no click. LinkedIn is the #2 most cited domain across major AI search platforms."],
      ["📝", "What AI cites", "Long-form articles earn 6.5x the citations of standard posts. Aim for 800–1200 word articles and 200–300 word posts, with clear headings, lists and hard data. 75% of citations come from individuals, and 35% from members with under 10K followers."],
      ["🔁", "Paid powers the loop", "Paid amplification doesn’t buy citations. It feeds the loop of engagement, LLM indexing, recommendation and more discovery. Boosted organic, Thought Leader Ads, boosted video and article ads all fit."],
      ["🧾", "Ad formats", "Thought Leader, Single Image, Video, Carousel, Event, Connected TV, Conversation and Message Ads."]
    ] },
  { k: "t-orange", emoji: "🦸", tab: "Vitaliy’s Session", tag: "Part 6",
    title: "Cape.io: Careers and Creative at Scale",
    intro: "Vitaliy Nechaev (Head of ASEAN, Cape.io) paired a frank talk on careers and starting up with a look at how feed-powered creative scales ads across channels.",
    cards: [
      ["🔁", "New rules every 10 years", "Market rules reset about once a decade. His slide: 5 years = 5 jobs = 5x salary."],
      ["🌏", "Be in Asia while you’re young", "He showed the Professional Services salary table for staying in Singapore. For a 25-year-old it ran from 7,010 SGD (10 points) to 11,014 SGD (20 points) per month."],
      ["⏳", "Starting up is slow", "His own timeline: first contact in Jun 2027, a 100,000$ PO in Jan 2028, the invoice in Mar 2028 and the cash in Jun 2028. A year from hello to payment."],
      ["🧭", "Go where competition is thin", "Don’t go where the crowd already is. His picture was one man lounging above a packed cricket field."],
      ["🤝", "Your network travels with you", "It’s the only asset that follows you from job to job. He asked how many coffee meetings, dinners and flights you’re willing to invest."],
      ["🧱", "One platform, five steps", "Plan the campaign, build interactive templates, hyper-personalise the offer (geo, pricing, seats), publish to Meta, TikTok, Google and X, then monitor and A/B test."],
      ["⚙️", "Less production, more creative", "Cape claims automation cuts manual ad production by 70% and lifts ad performance by 30% through stronger creative focus. These are the company’s own figures."],
      ["📡", "Feed-powered creative", "Live product, price, stock and location data drives the ads. A price drop swaps the ad automatically, and low stock pauses it until the refill."],
      ["🎛️", "Creative versioning", "Four levers: tailor offers, refresh product details, adapt brand themes and localise for any market."],
      ["📬", "Your move", "Cape.io is hiring interns for 2027. Vitaliy asked for a one-slide ASEAN go-to-market vision, sent to vitaliy.nechaev@cape.io."]
    ] },
  { k: "t-pink", emoji: "📱", tab: "Yinren’s Session", tag: "Part 7",
    title: "TikTok: Mobile First Strategies",
    intro: "Yinren (Head of Global Accounts APAC & METAP, TikTok) shared the stage with M+C Saatchi Performance. The message: design for the phone, not the TV. Figures come from the course recap of this session, and cards marked Extension go beyond what was shown.",
    cards: [
      ["📱", "The phone is the first screen", "TikTok reaches 75.4% of adults in Singapore, who spend 1h 39m a day on it, and has 460M+ users in Southeast Asia. Mobile first means a vertical, sound-on, thumb-scrolling feed, not a shrunk TV ad."],
      ["😂", "Entertain first, sell second", "Hooks, humour, creators and micro-dramas beat polished ads. Organic engagement averages 2.60% on TikTok against 0.48% on Instagram. Even luxury can play: LOEWE wins with wit and personality."],
      ["🎬", "Creators are the media", "TikTok One and Creator AI Search match brands with creators. Spark Ads boost a creator’s organic post as an ad, so it keeps the creator’s voice and social proof."],
      ["🤖", "AI builds and buys the ads", "Smart+ automates targeting, bidding and creative selection. Symphony generates and localises videos, avatars and translations. The marketer brings the idea, the guardrails and the measurement."],
      ["🛍️", "Watch, discover and buy in one scroll", "TikTok Shop’s GMV in Southeast Asia doubled to US$45.6B in 2025, and video and live commerce made up 32% of the region’s platform e-commerce. GMV Max automates Shop campaigns, and app promotion drives installs, in-app events and retention."],
      ["🪝", "Extension: Hook, Hold, Action", "A simple way to brief a short video: win the first seconds with a hook, keep people with the story, then end on one clear next step."],
      ["🪜", "Extension: tools by goal", "Fame and reach: creators plus Spark Ads. Shop sales: GMV Max. Installs and retention: app promotion. Speed and scale: Smart+ and Symphony."],
      ["🧪", "Extension: test, then boost", "Publish several creator or brand posts, see which ones earn real engagement organically, then put paid behind the winner with Spark Ads."],
      ["🔎", "Extension: read the numbers carefully", "The 2.60% vs 0.48% gap depends on how each platform defines engagement and which accounts are measured. Treat it as a direction, not a law."]
    ] },
  { k: "t-cyan", emoji: "🎯", tab: "M+C’s Session", tag: "Part 8",
    title: "M+C Saatchi Performance: The Agency View",
    intro: "Melissa Yik and Shiva Grover (M+C Saatchi Performance) were the only agency voices to share a stage with a platform this season. M+C sat on the side of the brand, TikTok on the side of the feed. Cards marked Extension go beyond what was shown in class.",
    cards: [
      ["🤝", "Two chairs, one stage", "An agency on the brand’s side and a platform on the feed’s side. Together they covered both what the brand wants and how people actually scroll."],
      ["📲", "Mobile first is a way of thinking", "It’s not a format. The hook, the creator and the path to purchase are designed for the phone from the start."],
      ["👜", "Luxury without the discount", "A luxury brand should use TikTok for culture and personality, like LOEWE, without slipping into discount live-selling, which the course reminded us is not luxury."],
      ["🧭", "Extension: what the agency owns", "Turning business goals into briefs and budgets, directing the creative, and measuring results across platforms, not just inside one."],
      ["🔬", "Extension: the creative testing loop", "Test hooks, creators and formats in small batches, keep the winners, retire the losers, then feed the learning into the next brief."],
      ["🛡️", "Extension: guardrails for automation", "Tools like Smart+ and GMV Max do the buying. The marketer sets the goal, the limits and the measurement, and checks the output."]
    ] }
];

/* ---------- Tabs ---------- */
S.forEach((s, i) => {
  $("#nav").insertAdjacentHTML("beforeend", `<button role="tab" id="tab${i}" aria-controls="p${i}" class="tab ${s.k}">${s.emoji} ${s.tab}</button>`);
  $("#main").insertAdjacentHTML("beforeend", `<section id="p${i}" role="tabpanel" aria-labelledby="tab${i}" class="panel ${s.k}">
    <span class="pill">${s.tag}</span>
    <h2 class="text-3xl sm:text-5xl font-extrabold mt-3">${s.title}</h2>
    <p class="mt-2 max-w-2xl text-lg opacity-80">${s.intro}</p>
    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mt-6">${s.cards.map(c => `<div class="card p-4"><span class="ico">${c[0]}</span><h3 class="font-bold text-lg mt-2">${c[1]}</h3><p class="opacity-80">${c[2]}</p></div>`).join("")}</div>
    <h3 class="text-2xl font-bold mt-10 mb-3">🎮 Mini-games</h3>
    <div id="g${i}" class="space-y-6"></div></section>`);
  $("#tab" + i).onclick = () => show(i);
});
function show(i) {
  S.forEach((_, j) => {
    $("#p" + j).classList.toggle("on", i === j);
    $("#tab" + j).setAttribute("aria-selected", i === j);
  });
  history.replaceState(null, "", "#t" + (i + 1));
  $("#tab" + i).scrollIntoView({ inline: "center", block: "nearest" });
  scrollTo({ top: 0 });
}
const mount = (g, id) => { $("#g" + g).insertAdjacentHTML("beforeend", `<div id="${id}"></div>`); return $("#" + id); };

/* ---------- Quiz engine (used by games 1 and 3) ---------- */
function quiz(el, o) {
  let n = 0, sc = 0;
  const len = o.items.length;
  const draw = () => {
    if (n >= len) {
      el.innerHTML = `<div class="card p-6 text-center"><div class="text-5xl">${sc === len ? "🏆" : "⭐"}</div><p class="disp text-2xl font-bold mt-2">${sc}/${len} on the first try</p><p class="opacity-70 mt-1">${o.end}</p><button class="btn solid mt-4" id="rs">Play again</button></div>`;
      $("#rs", el).onclick = () => { n = sc = 0; o.reset && o.reset(); draw(); };
      return;
    }
    const it = o.items[n]; let done = false, tried = false;
    el.innerHTML = `<div class="card p-5 sm:p-6"><p class="font-bold" style="color:var(--ac)">${o.name}</p>
      <div class="flex justify-between text-sm font-semibold opacity-70"><span>${o.label} ${n + 1} of ${len}</span><span>Score ${sc}</span></div>
      <p class="disp text-xl sm:text-2xl font-bold my-3">${it.q}</p>
      <div class="grid gap-3 ${o.cols || ""}">${it.o.map((t, i) => `<button class="btn text-left ${o.mono ? "font-mono text-sm" : ""}" data-i="${i}">${t}</button>`).join("")}</div>
      <div class="fb mt-4" aria-live="polite"></div></div>`;
    const fb = $(".fb", el);
    el.querySelectorAll("[data-i]").forEach(b => b.onclick = () => {
      if (done) return;
      if (+b.dataset.i === it.a) {
        done = true; if (!tried) sc++;
        b.classList.add("ok"); o.fx && o.fx(n);
        fb.innerHTML = `<p class="font-semibold">✅ ${it.w}</p><button class="btn solid mt-3" id="nx">${n + 1 === len ? "See score" : "Next"}</button>`;
        $("#nx", el).onclick = () => { n++; draw(); };
      } else {
        tried = true; b.classList.add("bad"); b.disabled = true;
        fb.innerHTML = `<p class="font-semibold">🤔 Not quite. Try another one.</p>`;
      }
    });
  };
  draw();
}

/* ---------- Game 1: Prompt Doctor + Code Matcher ---------- */
const P = "Which prompt would get a better result from Claude?";
quiz(mount(0, "g0a"), { name: "Prompt Doctor", label: "Patient", end: "A good prompt covers Role, Goal, Audience and Output.", cols: "md:grid-cols-2",
  items: [
    { q: P, a: 1, o: ["Make a website for my club.", "You’re a front-end developer. Build a one-page site for the Photography Club to recruit members. Audience: first-year students. Output: index.html, styles.css, script.js."], w: "It has all four: Role, Goal, Audience and Output." },
    { q: P, a: 0, o: ["You’re a UX designer. Design a login screen for a campus food app used by busy students. Output: three layout options as a short list.", "Design something cool and modern, make it good, thanks!"], w: "“Cool and modern” gives Claude nothing to aim at. The first prompt is specific." },
    { q: P, a: 1, o: ["Fix my code.", "You’re a senior JavaScript reviewer. The delete button in my to-do app does nothing. Explain the bug for a beginner, then show only the fixed function."], w: "It names the problem, the audience and the output format." },
    { q: P, a: 0, o: ["You’re a patient tutor. Explain commit vs push to a first-year student with a pizza-delivery analogy. Output: 5 bullets maximum.", "Write everything about Git."], w: "Limits on audience and length make the answer usable." }
  ] });
const F = ["index.html", "styles.css", "script.js"];
quiz(mount(0, "g0b"), { name: "Code Matcher", label: "Clue", end: "Structure, style, behavior: three files, three jobs.", cols: "sm:grid-cols-3", mono: true,
  items: [
    ["Holds the headings, buttons and text on the page", 0, "HTML is the structure."],
    ["Sets colors, fonts and spacing", 1, "CSS handles the look."],
    ["Makes the quiz react when you click a button", 2, "JavaScript adds behavior."],
    ["The first file a browser opens for your site", 0, "Browsers look for index.html by default."],
    ["Switches the layout to one column on phones", 1, "Responsive layout rules live in CSS."],
    ["Counts the score and updates it on screen", 2, "Logic and live updates are JavaScript."]
  ].map(([q, a, w]) => ({ q, a, w, o: F })) });

/* ---------- Game 2: Git workflow drag-and-drop ---------- */
function seqGame(el, cfg) {
  const { ST, shuffled } = cfg;
  const N = ST.length;
  let seq = [], res = null, msg = "";
  const chip = id => `<div class="btn chip" draggable="true" tabindex="0" data-id="${id}">${ST[id][0]} <b>${ST[id][1]}</b><small class="block opacity-70">${ST[id][2]}</small></div>`;
  const draw = () => {
    el.innerHTML = `<div class="card p-5"><p class="font-bold" style="color:var(--ac)">${cfg.name}</p>
      <p class="font-semibold my-2">${cfg.prompt} Drag them, or tap to add. Tap a placed step to remove it.</p>
      <div id="pool" class="flex flex-wrap gap-3 mb-5 min-h-[4rem] p-2 rounded-xl border-2 border-dashed border-[#1e1b3b]">${shuffled.filter(i => !seq.includes(i)).map(chip).join("") || "<span class='opacity-60 p-2'>All steps placed. Check your order.</span>"}</div>
      <ol class="grid gap-2">${ST.map((_, i) => `<li class="slot ${res ? (res[i] ? "ok" : "bad") : ""}" data-s="${i}"><span class="num">${i + 1}</span>${seq[i] !== undefined ? chip(seq[i]) : "<span class='opacity-60'>Drop step here</span>"}</li>`).join("")}</ol>
      <div class="mt-4 flex gap-3 flex-wrap items-center"><button class="btn solid" id="ck">Check order</button><button class="btn" id="rs">Reset</button><span class="font-semibold" aria-live="polite">${msg}</span></div></div>`;
    const set = (s, m) => { seq = s; res = null; msg = m || ""; draw(); };
    el.querySelectorAll(".chip").forEach(c => {
      const id = +c.dataset.id, toggle = () => set(seq.includes(id) ? seq.filter(x => x !== id) : [...seq, id]);
      c.onclick = toggle;
      c.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } };
      c.ondragstart = e => e.dataTransfer.setData("text/plain", id);
    });
    el.querySelectorAll(".slot").forEach(s => {
      s.ondragover = e => { e.preventDefault(); s.classList.add("over"); };
      s.ondragleave = () => s.classList.remove("over");
      s.ondrop = e => {
        e.preventDefault();
        const id = +e.dataTransfer.getData("text/plain"), rest = seq.filter(x => x !== id);
        rest.splice(Math.min(+s.dataset.s, rest.length), 0, id); set(rest);
      };
    });
    $("#pool", el).ondragover = e => e.preventDefault();
    $("#pool", el).ondrop = e => set(seq.filter(x => x !== +e.dataTransfer.getData("text/plain")));
    $("#rs", el).onclick = () => set([]);
    $("#ck", el).onclick = () => {
      if (seq.length < N) { msg = "Place all " + N + " steps first."; return draw(); }
      res = seq.map((id, i) => id === i);
      const n = res.filter(Boolean).length;
      msg = n === N ? cfg.win : `${n}/${N} in the right spot. ${cfg.hint}`;
      draw();
    };
  };
  draw();
}
seqGame(mount(1, "g1"), {
  name: "Git Workflow Drag-and-Drop",
  prompt: "Put the steps in order, from a fresh fork to a live site.",
  win: "🎉 Perfect! Merging triggers Vercel to rebuild and publish with no manual step.",
  hint: "Hint: you can’t push what you haven’t committed.",
  shuffled: [3, 0, 5, 2, 4, 1],
  ST: [
    ["🍴", "Fork the repo", "Copy it to your GitHub"], ["📥", "git clone", "Download it to your computer"],
    ["💾", "git commit", "Save a snapshot"], ["⬆️", "git push", "Send commits to GitHub"],
    ["🔀", "Open a Pull Request", "Ask to merge"], ["▲", "Merge and auto-deploy", "Vercel publishes the site"]
  ]
});

seqGame(mount(3, "g3a"), {
  name: "Handoff Chain: Build the AI Team",
  prompt: "Put Nick’s marketing workflow in order, from the first draft to the final sign-off.",
  win: "🎉 Perfect! Each agent hands off to the next, and a human approves in the middle.",
  hint: "Hint: validate the brief before strategy starts, and review the work last.",
  shuffled: [4, 1, 5, 0, 3, 2],
  ST: [
    ["📝", "Brief Writer", "Drafts the brief from Project context"],
    ["🔍", "Brief Validator", "New chat, fresh eyes"],
    ["🧭", "Strategist", "Digests the brief, shapes the Big Idea"],
    ["🧑‍⚖️", "You approve", "Save to the knowledge base"],
    ["🎨", "Designer + Copywriter", "KVs via Higgsfield, plus channel messaging"],
    ["✅", "Reviewer", "Checks brand voice and signs off"]
  ]
});


/* ---------- Game 3: Auth & database simulator ---------- */
(function authSim(el) {
  const base = { b: "Logged out. No token.", a: "No users yet.", d: "notes table: empty" };
  let st = { ...base };
  const box = (ic, t, k) => `<div class="card p-4"><b>${ic} ${t}</b><p class="state mt-2" id="st-${k}"></p></div>`;
  el.innerHTML = `<p class="font-bold" style="color:var(--ac)">Auth & Database Simulator: Campus Notes app</p>
    <div class="grid sm:grid-cols-3 gap-3 my-3">${box("🧑‍💻", "Browser", "b")}${box("🔐", "Supabase Auth", "a")}${box("🗄️", "Database", "d")}</div><div id="q"></div>`;
  const paint = () => ["b", "a", "d"].forEach(k => $("#st-" + k, el).textContent = st[k]);
  const fx = [
    () => st.a = "1 user created. Password stored hashed 🔒",
    () => st.b = "Token: eyJhbGciOi… (expires in 1h)",
    () => st.b = "Token saved in browser storage ✓ survives refresh",
    () => st.d = "notes: 1 row, owner = your user id",
    () => st.d += " | RLS on: strangers blocked 🛡️",
    () => st.b = "Logged out. Token deleted."
  ];
  paint();
  quiz($("#q", el), { name: "Scenario", label: "Step", end: "Signup creates a user, login returns a token, and every request carries it.", cols: "",
    reset: () => { st = { ...base }; paint(); }, fx: n => { fx[n](); paint(); },
    items: [
      { q: "You sign up with email and password. What should the app do?", a: 0, o: ["Send them to Supabase Auth, which creates the user and hashes the password", "Save the password in script.js", "Put the password in the page’s HTML"], w: "Passwords never belong in front-end code. Auth stores only a hash." },
      { q: "You log in. What does Supabase send back?", a: 1, o: ["Your password", "A session token (JWT) that proves who you are", "Nothing, the browser just remembers"], w: "The token is your temporary ID badge." },
      { q: "You refresh the page and its variables reset. How does the app still know you?", a: 2, o: ["It asks you to log in on every click", "It guesses from your IP address", "The Supabase client keeps the token in browser storage and reloads it"], w: "That’s why you stay logged in after a refresh." },
      { q: "You save a note. What must the database request include?", a: 1, o: ["Your password again", "The token, so Supabase knows which user owns the row", "Nothing, anyone can write"], w: "The token lets the database tag the row with your user id." },
      { q: "A stranger with no token tries to read your notes. With Row Level Security on, what happens?", a: 0, o: ["The request is blocked", "They see every note", "They see only the newest note"], w: "RLS rules run inside the database, so the front end can’t bypass them." },
      { q: "You click Log out. What happens to the token?", a: 2, o: ["It lives forever", "It moves to the database", "It’s deleted, so the app forgets you"], w: "No token means no access. You’d log in again to get a new one." }
    ] });
})(mount(2, "g2"));

/* ---------- Game 4b/4c: Role Matcher + Claude Setup quiz ---------- */
const R = ["Brief Writer", "Brief Validator", "Strategist", "Designer", "Copywriter", "Reviewer"];
quiz(mount(3, "g3b"), { name: "Who Does What?", label: "Task", end: "Specialist agents keep each job small and checkable.", cols: "sm:grid-cols-2 lg:grid-cols-3",
  items: [
    ["Drafts the brief from Project context: goal, audience, budget, message, metric", 0, "The Brief Writer starts the chain."],
    ["Critiques the brief in a new chat and returns a verdict and top fixes", 1, "A fresh chat gives it fresh eyes, so it isn’t biased by the drafting."],
    ["Delivers the Big Idea one-pager", 2, "The Strategist turns the validated brief into the Big Idea."],
    ["Creates the key visuals with a connector like Higgsfield", 3, "The Designer / Art Director makes the KVs."],
    ["Builds the messaging hierarchy and adapts it per channel", 4, "The Copywriter writes channel-by-channel copy."],
    ["Checks everything against brand voice and gives sign-off", 5, "The Reviewer closes the loop."]
  ].map(([q, a, w]) => ({ q, a, w, o: R })) });
quiz(mount(3, "g3c"), { name: "Claude Setup", label: "Question", end: "Skills, Projects and triggers turn one chat into a repeatable team.", cols: "",
  items: [
    { q: "Where do you store each agent’s reusable instructions, like Marketing Brief Builder?", a: 1, o: ["In your browser bookmarks", "As a Skill in Claude’s settings", "In the footer of each email"], w: "A Skill packages instructions so the same role behaves the same way every time." },
    { q: "Where do the approved brief, research and strategy live so later agents can use them?", a: 0, o: ["In the Project’s knowledge base", "Only in your memory", "On a sticky note"], w: "Saving approved work to the Project gives every agent shared context." },
    { q: "You want the Brief Builder to run every day at a set time without you opening Claude. What do you set up?", a: 2, o: ["A longer prompt", "A new Skill", "A scheduled task"], w: "A scheduled task, like Marketing Brief Builder running daily, starts the work for you." },
    { q: "You email a brief to your inbox and want Claude to pick it up and respond. What is this called in the session?", a: 1, o: ["Prompt injection", "The email trigger", "A fork"], w: "The email trigger starts the Brief Builder from the email’s contents." },
    { q: "Creative Score rated the Instagram story options. What was the human’s job?", a: 2, o: ["Nothing, the AI decides", "Only to post the result", "Judge the results, approve and decide what ships"], w: "Agents prepare and critique. You stay the decision maker." }
  ] });

/* ---------- Session 5 (LinkedIn): Rule Matcher + AI Visibility ---------- */
const RL = ["Indecision is the enemy", "Sell buyability", "Reach hidden buyers", "Customers sell for you"];
quiz(mount(4, "g4a"), { name: "Rule Matcher", label: "Clue", end: "Fear of messing up, buyability, hidden buyers and peer voices: four rules for group buying.", cols: "sm:grid-cols-2",
  items: [
    ["40% of deals get stuck because the buyer group cannot agree", 0, "Fear of messing up is bigger than fear of missing out."],
    ["The top decision driver (34%) was feeling able to defend the decision if it went wrong", 1, "3 of the top 5 drivers are group dynamics, not price or features."],
    ["Vendors known by the whole buyer group are 20x more likely to be bought", 2, "Being known by a few experts is not enough."],
    ["Once vendors are shortlisted, previous success counts 4x and heavy recommendation 3x", 3, "Peer voices decide who gets bought."],
    ["Only 4% of purchases went to vendors known by just a few decision makers", 2, "The hidden buyers matter."],
    ["Making the decision feel easy to defend matters more than adding one more feature", 1, "Sell buyability, not capability."]
  ].map(([q, a, w]) => ({ q, a, w, o: RL })) });
quiz(mount(4, "g4b"), { name: "AI Visibility", label: "Question", end: "Be useful, structured and human, and let paid amplify what already works.", cols: "",
  items: [
    { q: "Which type of LinkedIn content do AI search tools cite most?", a: 1, o: ["Company Page updates", "Long-form articles", "Event Ads"], w: "Long-form articles lead on Google AI Mode, ChatGPT Search and Perplexity, with about 6.5x the citations of a standard post." },
    { q: "Who writes most of the LinkedIn content that AI cites?", a: 0, o: ["Individual creators (about 75%)", "Company Pages (about 75%)", "LinkedIn’s own staff only"], w: "People beat pages, and 35% of citations came from members with under 10K followers." },
    { q: "What article length does the deck recommend?", a: 2, o: ["100–200 words", "5,000+ words", "800–1200 words"], w: "Aim for 800–1200 words for articles and 200–300 words for posts." },
    { q: "What does paid amplification do for AI visibility?", a: 1, o: ["It buys citations directly", "It powers the loop of engagement, indexing and recommendation", "Nothing at all"], w: "Paid doesn’t buy citations. It feeds the loop that earns them." },
    { q: "Which voices should a brand activate?", a: 0, o: ["Executives, employees, influencers, analysts and journalists with 3K+ followers", "Only the CEO", "Anonymous accounts"], w: "Aim for real voices and about 10+ quality comments per post." }
  ] });

/* ---------- Session 6 (Cape.io): Feed Reacts + Cape & Career ---------- */
seqGame(mount(5, "g5a"), {
  name: "Feed Reacts: Live Creative",
  prompt: "Put the events of a feed-powered campaign in order, from connecting the data to pausing the ad.",
  win: "🎉 Perfect! The feed drives the creative, so nobody edits the ads by hand.",
  hint: "Hint: the price change comes on day 4 and the low stock on day 12.",
  shuffled: [3, 5, 1, 4, 0, 2],
  ST: [
    ["🔌", "Connect the feed", "Products, price, image, stock"],
    ["🚀", "Campaign goes live", "Generated and published to Meta"],
    ["🏷️", "Feed update detected", "Price drops from €149 to €119"],
    ["🔄", "Ad is replaced", "New price shows, no manual edit"],
    ["📉", "Stock hits the floor", "Only 20 items left"],
    ["⏸️", "Ad goes on hold", "Paused until stock is refilled"]
  ]
});
quiz(mount(5, "g5b"), { name: "Cape & Career", label: "Question", end: "Slow cash cycles, thin competition and a strong network: Vitaliy’s three career lessons.", cols: "",
  items: [
    { q: "In Vitaliy’s example, how long did it take to go from first contact to cash?", a: 1, o: ["About 3 months", "About a year", "About 5 years"], w: "First contact in Jun 2027, payment in Jun 2028." },
    { q: "Which asset follows you from job to job?", a: 1, o: ["Your job title", "Your network", "Your first salary"], w: "Your network is the only asset that travels with you." },
    { q: "Where should you aim, according to the deck?", a: 0, o: ["Where competition is thin", "Where the crowd already is", "Wherever your friends are"], w: "Go where competition is thin, not where the crowd already is." },
    { q: "Which of these is NOT one of the four creative versioning levers?", a: 2, o: ["Tailor your offers", "Localise for any market", "Replace the media buyer"], w: "The four levers are offers, product details, brand themes and localisation." },
    { q: "By how much does Cape claim automation cuts manual ad production work?", a: 1, o: ["10%", "70%", "95%"], w: "Cape’s deck says -70% manual work and +30% ad performance. Those are the company’s own numbers." }
  ] });

/* ---------- Session 7 (TikTok): Which Tool? + Numbers that Stuck ---------- */
const TT = ["TikTok One", "Spark Ads", "Smart+", "Symphony", "GMV Max", "App promotion"];
quiz(mount(6, "g6a"), { name: "Which TikTok Tool?", label: "Job", end: "Match the job to the tool: creators, boosting, automation, creative, Shop and apps.", cols: "sm:grid-cols-2 lg:grid-cols-3",
  items: [
    ["Matches brands with creators, alongside Creator AI Search", 0, "TikTok One is the creator marketplace."],
    ["Boosts a creator’s organic post as an ad, keeping their voice and social proof", 1, "Spark Ads turn an organic post into an ad."],
    ["Automates targeting, bidding and creative selection", 2, "Smart+ runs the buying."],
    ["Generates and localises videos, avatars and translations", 3, "Symphony is the creative generator."],
    ["Automates TikTok Shop campaigns", 4, "GMV Max works on Shop sales."],
    ["Drives installs, in-app events and retention for mobile-first businesses", 5, "App promotion campaigns are built for apps."]
  ].map(([q, a, w]) => ({ q, a, w, o: TT })) });
quiz(mount(6, "g6b"), { name: "Numbers that Stuck", label: "Question", end: "Phone first, entertainment first, shop in the same scroll.", cols: "",
  items: [
    { q: "What share of Singapore adults does TikTok reach?", a: 1, o: ["45.7%", "75.4%", "95.0%"], w: "TikTok reaches 75.4% of adults in Singapore, who spend 1h 39m a day on it." },
    { q: "How does organic engagement on TikTok compare with Instagram?", a: 0, o: ["2.60% vs 0.48%", "0.48% vs 2.60%", "They’re about equal"], w: "TikTok averages 2.60% against 0.48% on Instagram." },
    { q: "What did TikTok Shop’s GMV in Southeast Asia reach in 2025?", a: 1, o: ["US$4.6B", "US$45.6B", "US$456B"], w: "It doubled to US$45.6B." },
    { q: "What does ‘mobile first’ mean here?", a: 2, o: ["Shrinking a TV ad to fit a phone", "Building a mobile website only", "Designing for a vertical, sound-on, thumb-scrolling feed"], w: "Mobile first is a way of thinking, not a smaller TV ad." },
    { q: "Which luxury brand was the example of winning on TikTok with wit and personality?", a: 0, o: ["LOEWE", "A discount live-seller", "None, luxury can’t work there"], w: "LOEWE wins with personality, not polish." }
  ] });

/* ---------- Session 8 (M+C): Brief Builder + Agency or Platform ---------- */
seqGame(mount(7, "g7a"), {
  name: "Mobile-First Brief Builder",
  prompt: "Put the steps of a mobile-first campaign in order, from the first idea to scaling.",
  win: "🎉 Perfect! Design for the phone first, then boost and automate what already works.",
  hint: "Hint: you can’t boost a post that doesn’t exist yet, and automation comes last.",
  shuffled: [4, 2, 5, 0, 3, 1],
  ST: [
    ["📱", "Start with the phone moment", "Vertical, sound-on, thumb-scroll"],
    ["🪝", "Write the hook", "Win the first seconds"],
    ["🧑‍🎤", "Pick the creator", "A voice the audience trusts"],
    ["🔥", "Boost the winner", "Spark Ads on the best organic post"],
    ["🛒", "Shorten the path to purchase", "Shop or app in the same scroll"],
    ["🤖", "Automate with guardrails", "Smart+ or GMV Max, and you measure"]
  ]
});
const AP = ["Agency side", "Platform side", "Both together"];
quiz(mount(7, "g7b"), { name: "Agency or Platform?", label: "Scenario", end: "The agency speaks for the brand and the platform for the feed. Mobile first needs both.", cols: "sm:grid-cols-3",
  items: [
    { q: "Knows the brand’s goals, budget and sales targets", a: 0, o: AP, w: "M+C sat on the side of the brand." },
    { q: "Knows how people actually behave in the feed", a: 1, o: AP, w: "TikTok sat on the side of the feed." },
    { q: "Designs the hook, the creator and the path to purchase for the phone", a: 2, o: AP, w: "Mobile first is a way of thinking that needs both views." },
    { q: "Builds the automation tools like Smart+, Symphony and GMV Max", a: 1, o: AP, w: "The platform ships the tools. The marketer sets the guardrails." },
    { q: "A luxury brand joins TikTok. What’s the smart move?", a: 1, o: ["Run discount live-selling to lift sales", "Use culture, wit and personality, like LOEWE", "Copy the TV ad onto the app"], w: "Luxury uses TikTok for culture and personality. Discount live-selling is not luxury." }
  ] });

show(Math.min(S.length - 1, Math.max(0, (parseInt(location.hash.slice(2)) || 1) - 1)));
