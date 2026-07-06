(() => {
  "use strict";

  /* =========================================================
     GAME DATA
     ========================================================= */

  const PALETTES = {
    garden:     ["#F3C9CE", "#B7C9A3", "#F6EFE3", "#D9B26F"],
    neon:       ["#FF2D95", "#00E5FF", "#FFF200", "#7A00FF"],
    corporate:  ["#1B2A4A", "#4B4B4B", "#FFFFFF", "#7A1E2B"],
    goth:       ["#0D0D0D", "#4A0E1E", "#2B2B2B", "#8C8C8C"],
    boho:       ["#C1694F", "#D9A441", "#6B7A3A", "#EFE6D8"],
    mono:       ["#111111", "#FFFFFF", "#B0B0B0", "#E8E2D8"]
  };

  const ROUNDS = [
    {
      type: "options",
      title: "Palette Brief",
      tag: "Client mood",
      desc: "Read the client's mood board brief and choose the color story that actually delivers it.",
      note: "Color sets the first impression before a single garment is chosen — it should always match the brief's intent, not just look pretty on its own.",
      duration: 20,
      items: [
        {
          brief: "Romantic garden brunch — soft, feminine, daylight elegance.",
          options: [
            { label: "Blush, sage, cream, soft gold", colors: PALETTES.garden, correct: true },
            { label: "Neon pink, cyan, yellow, violet", colors: PALETTES.neon, correct: false },
            { label: "Navy, charcoal, white, burgundy", colors: PALETTES.corporate, correct: false },
            { label: "Black, maroon, charcoal, silver", colors: PALETTES.goth, correct: false }
          ]
        },
        {
          brief: "Power boardroom presentation — command the room.",
          options: [
            { label: "Navy, charcoal, white, burgundy", colors: PALETTES.corporate, correct: true },
            { label: "Blush, sage, cream, soft gold", colors: PALETTES.garden, correct: false },
            { label: "Terracotta, mustard, olive, cream", colors: PALETTES.boho, correct: false },
            { label: "Neon pink, cyan, yellow, violet", colors: PALETTES.neon, correct: false }
          ]
        },
        {
          brief: "Boho summer festival — sun-soaked and free-spirited.",
          options: [
            { label: "Terracotta, mustard, olive, cream", colors: PALETTES.boho, correct: true },
            { label: "Navy, charcoal, white, burgundy", colors: PALETTES.corporate, correct: false },
            { label: "Black, white, grey, oat", colors: PALETTES.mono, correct: false },
            { label: "Blush, sage, cream, soft gold", colors: PALETTES.garden, correct: false }
          ]
        },
        {
          brief: "Avant-garde runway after-party — dramatic and severe.",
          options: [
            { label: "Black, maroon, charcoal, silver", colors: PALETTES.goth, correct: true },
            { label: "Blush, sage, cream, soft gold", colors: PALETTES.garden, correct: false },
            { label: "Terracotta, mustard, olive, cream", colors: PALETTES.boho, correct: false },
            { label: "Neon pink, cyan, yellow, violet", colors: PALETTES.neon, correct: false }
          ]
        },
        {
          brief: "Scandinavian minimalist capsule wardrobe — quiet luxury.",
          options: [
            { label: "Black, white, grey, oat", colors: PALETTES.mono, correct: true },
            { label: "Neon pink, cyan, yellow, violet", colors: PALETTES.neon, correct: false },
            { label: "Terracotta, mustard, olive, cream", colors: PALETTES.boho, correct: false },
            { label: "Navy, charcoal, white, burgundy", colors: PALETTES.corporate, correct: false }
          ]
        }
      ]
    },
    {
      type: "options",
      title: "Silhouette Balance",
      tag: "Styling goal",
      desc: "Every silhouette choice either balances a proportion or fights it. Pick the technique that solves the goal.",
      note: "Silhouette is proportion management — the fastest lever a stylist has, before color or fabric even enter the conversation.",
      duration: 20,
      items: [
        {
          brief: "Define the waist on a straight, column-like silhouette.",
          options: [
            { icon: "👗", label: "Belted wrap dress", correct: true },
            { icon: "🧥", label: "Boxy oversized blazer", correct: false },
            { icon: "📏", label: "Straight column dress, unbelted", correct: false },
            { icon: "👚", label: "Drop-waist shift", correct: false }
          ]
        },
        {
          brief: "Balance broader shoulders by adding volume through the lower body.",
          options: [
            { icon: "🔺", label: "Full A-line skirt", correct: true },
            { icon: "🎈", label: "Puff-sleeve top", correct: false },
            { icon: "🧥", label: "Cropped boxy jacket", correct: false },
            { icon: "✏️", label: "Skinny pencil skirt", correct: false }
          ]
        },
        {
          brief: "Create a lengthening line for a petite frame.",
          options: [
            { icon: "📐", label: "Monochrome, head-to-toe", correct: true },
            { icon: "🎨", label: "Color-blocked separates", correct: false },
            { icon: "➰", label: "Wide horizontal stripes", correct: false },
            { icon: "🧣", label: "Oversized layered look", correct: false }
          ]
        },
        {
          brief: "Soften strong, structured shoulders and add curve at the hip.",
          options: [
            { icon: "👗", label: "Peplum jacket", correct: true },
            { icon: "🧥", label: "Structured shoulder-pad blazer", correct: false },
            { icon: "🧥", label: "Straight-cut trench", correct: false },
            { icon: "👕", label: "Boxy cropped tee", correct: false }
          ]
        },
        {
          brief: "Create height and a lengthening line for an editorial runway look.",
          options: [
            { icon: "👖", label: "High-waisted wide-leg trouser", correct: true },
            { icon: "👖", label: "Low-rise baggy jeans", correct: false },
            { icon: "🩱", label: "Horizontal-hem midi skirt", correct: false },
            { icon: "🩳", label: "Cropped wide pants with flats", correct: false }
          ]
        }
      ]
    },
    {
      type: "builder",
      title: "Build the Look",
      tag: "Style the brief",
      desc: "Tap an item then tap its slot on the form — or drag it straight on. Fill outfit, shoes and accessory for each brief.",
      note: "A styled look is a system, not a single garment: base, footwear and one accessory all have to argue the same point.",
      duration: 30,
      items: [
        {
          brief: "Style a gallery opening — smart-casual and creative.",
          outfit: [
            { emoji: "👔", label: "Tailored jumpsuit", correct: true },
            { emoji: "👰", label: "Ball gown", correct: false },
            { emoji: "🩳", label: "Gym leggings", correct: false }
          ],
          shoes: [
            { emoji: "👢", label: "Block-heel boot", correct: true },
            { emoji: "🩴", label: "Flip-flops", correct: false },
            { emoji: "👟", label: "Running sneakers", correct: false }
          ],
          accessory: [
            { emoji: "💍", label: "Statement earrings", correct: true },
            { emoji: "🎒", label: "Backpack", correct: false },
            { emoji: "🧢", label: "Baseball cap", correct: false }
          ]
        },
        {
          brief: "Style a beachfront resort welcome dinner.",
          outfit: [
            { emoji: "👗", label: "Linen shirt dress", correct: true },
            { emoji: "🧥", label: "Wool turtleneck", correct: false },
            { emoji: "✨", label: "Sequin gown", correct: false }
          ],
          shoes: [
            { emoji: "👡", label: "Leather sandals", correct: true },
            { emoji: "🥾", label: "Snow boots", correct: false },
            { emoji: "👠", label: "Stiletto heels", correct: false }
          ],
          accessory: [
            { emoji: "👜", label: "Straw tote", correct: true },
            { emoji: "🧣", label: "Wool scarf", correct: false },
            { emoji: "🥽", label: "Ski goggles", correct: false }
          ]
        },
        {
          brief: "Style a corporate keynote presentation.",
          outfit: [
            { emoji: "🤵", label: "Tailored suit", correct: true },
            { emoji: "🩳", label: "Denim cutoffs", correct: false },
            { emoji: "🏃", label: "Athleisure set", correct: false }
          ],
          shoes: [
            { emoji: "👠", label: "Pointed-toe pump", correct: true },
            { emoji: "🩴", label: "Flip-flops", correct: false },
            { emoji: "🥾", label: "Combat boots", correct: false }
          ],
          accessory: [
            { emoji: "👜", label: "Structured tote", correct: true },
            { emoji: "💰", label: "Fanny pack", correct: false },
            { emoji: "🕶️", label: "Festival sunglasses", correct: false }
          ]
        },
        {
          brief: "Style a streetwear music festival.",
          outfit: [
            { emoji: "👕", label: "Graphic tee + denim shorts", correct: true },
            { emoji: "🤵", label: "Business suit", correct: false },
            { emoji: "👰", label: "Evening gown", correct: false }
          ],
          shoes: [
            { emoji: "👟", label: "Chunky sneakers", correct: true },
            { emoji: "👠", label: "Stiletto heels", correct: false },
            { emoji: "🥿", label: "Dress loafers", correct: false }
          ],
          accessory: [
            { emoji: "👒", label: "Bucket hat", correct: true },
            { emoji: "📿", label: "Pearl necklace", correct: false },
            { emoji: "💼", label: "Briefcase", correct: false }
          ]
        }
      ]
    },
    {
      type: "options",
      title: "Fabric Sense",
      tag: "Fabric call",
      desc: "Fabric decides how a silhouette actually behaves in the world. Match the fabric to the mood and function.",
      note: "Fabric is function: drape, weight and hand-feel decide whether a great sketch survives contact with a real body and a real day.",
      duration: 20,
      items: [
        {
          brief: "Breathable fabric for a summer resort look.",
          options: [
            { icon: "🌾", label: "Linen", correct: true },
            { icon: "🟤", label: "Velvet", correct: false },
            { icon: "🧶", label: "Wool tweed", correct: false },
            { icon: "⚫", label: "Vinyl", correct: false }
          ]
        },
        {
          brief: "Warmth and structure for a winter statement coat.",
          options: [
            { icon: "🧶", label: "Wool tweed", correct: true },
            { icon: "🎗️", label: "Chiffon", correct: false },
            { icon: "🌾", label: "Linen", correct: false },
            { icon: "🕸️", label: "Mesh", correct: false }
          ]
        },
        {
          brief: "Fluid drape for a romantic evening gown.",
          options: [
            { icon: "🎗️", label: "Silk chiffon", correct: true },
            { icon: "🧵", label: "Denim", correct: false },
            { icon: "🟫", label: "Corduroy", correct: false },
            { icon: "🏊", label: "Neoprene", correct: false }
          ]
        },
        {
          brief: "Structure for a sculptural, avant-garde piece.",
          options: [
            { icon: "🏊", label: "Neoprene / scuba", correct: true },
            { icon: "🎗️", label: "Chiffon", correct: false },
            { icon: "👕", label: "Jersey knit", correct: false },
            { icon: "🌾", label: "Linen", correct: false }
          ]
        },
        {
          brief: "Durability for everyday streetwear.",
          options: [
            { icon: "🧵", label: "Cotton denim", correct: true },
            { icon: "✨", label: "Silk charmeuse", correct: false },
            { icon: "🎀", label: "Organza", correct: false },
            { icon: "🕸️", label: "Lace", correct: false }
          ]
        }
      ]
    }
  ];

  const RANKS = [
    { min: 0.90, title: "Creative Director", note: "That is a book-worthy portfolio round. Your eye for brief, balance and fabric is already professional-grade." },
    { min: 0.75, title: "Fashion Stylist", note: "Strong, confident calls across the board — a few briefs slipped, but your instincts are sound." },
    { min: 0.60, title: "Junior Stylist", note: "Solid foundations. Revisit the rounds you dropped points in and the pattern will jump out at you." },
    { min: 0.40, title: "Style Assistant", note: "You're reading briefs correctly some of the time — tighten up the principles round by round." },
    { min: 0,    title: "Emerging Stylist", note: "Everyone starts on the pin-board. Play again and watch your rank climb." }
  ];

  const LS_KEY = "styleSprintScores";

  /* =========================================================
     STATE
     ========================================================= */

  const state = {
    roundIndex: 0,
    itemIndex: 0,
    score: 0,
    roundScore: 0,
    breakdown: [],
    timerId: null,
    timeLeft: 0,
    duration: 20,
    selectedTray: null,     // {category, data, el}
    builderChoices: {},     // category -> {data, el}
    locked: false
  };

  const TOTAL_MAX = ROUNDS.reduce((sum, r) => {
    if (r.type === "options") return sum + r.items.length * 15;
    return sum + r.items.length * 3 * 15;
  }, 0);

  /* =========================================================
     DOM HELPERS
     ========================================================= */

  const $ = (id) => document.getElementById(id);

  function showScreen(id) {
    document.querySelectorAll("[data-screen]").forEach((el) => (el.hidden = true));
    $(id).hidden = false;
    window.scrollTo(0, 0);
  }

  function shuffled(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function showToast(correct, text) {
    const toast = $("feedback-toast");
    $("feedback-icon").textContent = correct ? "✓" : "✕";
    $("feedback-text").textContent = text;
    toast.classList.toggle("wrong", !correct);
    toast.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => { toast.hidden = true; }, 1300);
  }

  /* =========================================================
     TIMER
     ========================================================= */

  const CIRC = 97.4;

  function startTimer(duration, onExpire) {
    stopTimer();
    state.duration = duration;
    state.timeLeft = duration;
    updateTimerUI();
    state.timerId = setInterval(() => {
      state.timeLeft -= 1;
      updateTimerUI();
      if (state.timeLeft <= 0) {
        stopTimer();
        onExpire();
      }
    }, 1000);
  }

  function stopTimer() {
    if (state.timerId) clearInterval(state.timerId);
    state.timerId = null;
  }

  function updateTimerUI() {
    $("hud-timer-num").textContent = Math.max(state.timeLeft, 0);
    const ratio = Math.max(state.timeLeft, 0) / state.duration;
    $("timer-fill").style.strokeDashoffset = String(CIRC * (1 - ratio));
    $("timer-fill").style.stroke = state.timeLeft <= 5 ? "var(--color-thread)" : "var(--color-teal)";
  }

  function speedBonus() {
    return Math.round((Math.max(state.timeLeft, 0) / state.duration) * 5);
  }

  /* =========================================================
     GAME FLOW
     ========================================================= */

  function startGame() {
    state.roundIndex = 0;
    state.score = 0;
    state.breakdown = [];
    $("hud-score").textContent = "0";
    goToRoundIntro();
  }

  function goToRoundIntro() {
    const round = ROUNDS[state.roundIndex];
    $("round-intro-eyebrow").textContent = `Round ${state.roundIndex + 1} of ${ROUNDS.length}`;
    $("round-intro-title").textContent = round.title;
    $("round-intro-desc").textContent = round.desc;
    showScreen("screen-round-intro");
  }

  function startRound() {
    state.itemIndex = 0;
    state.roundScore = 0;
    renderItem();
    showScreen("screen-question");
  }

  function renderItem() {
    state.locked = false;
    const round = ROUNDS[state.roundIndex];
    const item = round.items[state.itemIndex];
    $("hud-round").textContent = `${state.roundIndex + 1}/${ROUNDS.length}`;
    $("hud-score").textContent = String(state.score);
    $("q-tag").textContent = round.tag.toUpperCase();
    $("q-brief").textContent = item.brief;

    if (round.type === "options") {
      $("q-options").hidden = false;
      $("q-builder").hidden = true;
      $("btn-submit-builder").hidden = true;
      renderOptions(item);
      startTimer(round.duration, onOptionsTimeout);
    } else {
      $("q-options").hidden = true;
      $("q-builder").hidden = false;
      $("btn-submit-builder").hidden = false;
      renderBuilder(item);
      startTimer(round.duration, onBuilderTimeout);
    }
  }

  /* ---------- OPTIONS ROUND ---------- */

  function renderOptions(item) {
    const wrap = $("q-options");
    wrap.innerHTML = "";
    shuffled(item.options).forEach((opt) => {
      const card = document.createElement("button");
      card.className = "option-card";
      card.type = "button";

      if (opt.colors) {
        const row = document.createElement("div");
        row.className = "swatch-row";
        opt.colors.forEach((hex) => {
          const dot = document.createElement("span");
          dot.className = "swatch";
          dot.style.background = hex;
          row.appendChild(dot);
        });
        card.appendChild(row);
      } else if (opt.icon) {
        const icon = document.createElement("span");
        icon.className = "silhouette-icon";
        icon.textContent = opt.icon;
        card.appendChild(icon);
      }

      const label = document.createElement("span");
      label.textContent = opt.label;
      card.appendChild(label);

      card.addEventListener("click", () => handleOptionAnswer(opt, card));
      wrap.appendChild(card);
    });
  }

  function handleOptionAnswer(opt, cardEl) {
    if (state.locked) return;
    state.locked = true;
    stopTimer();

    const cards = Array.from($("q-options").children);
    cards.forEach((c) => (c.classList.add("is-disabled")));

    if (opt.correct) {
      cardEl.classList.add("is-correct");
    } else {
      cardEl.classList.add("is-wrong");
    }
    // highlight the true correct answer regardless
    const round = ROUNDS[state.roundIndex];
    const item = round.items[state.itemIndex];
    if (!opt.correct) {
      const correctLabel = item.options.find((o) => o.correct).label;
      cards.forEach((c) => {
        if (c.textContent.trim().includes(correctLabel)) c.classList.add("is-correct");
      });
    }

    const points = opt.correct ? 10 + speedBonus() : 0;
    state.score += points;
    state.roundScore += points;
    showToast(opt.correct, opt.correct ? `+${points} pts` : "Missed that brief");

    setTimeout(advanceItem, 1200);
  }

  function onOptionsTimeout() {
    if (state.locked) return;
    state.locked = true;
    const round = ROUNDS[state.roundIndex];
    const item = round.items[state.itemIndex];
    const cards = Array.from($("q-options").children);
    cards.forEach((c) => {
      c.classList.add("is-disabled");
      const correctLabel = item.options.find((o) => o.correct).label;
      if (c.textContent.trim().includes(correctLabel)) c.classList.add("is-correct");
    });
    showToast(false, "Time's up");
    setTimeout(advanceItem, 1200);
  }

  /* ---------- BUILDER ROUND ---------- */

  function renderBuilder(item) {
    state.selectedTray = null;
    state.builderChoices = {};

    ["outfit", "shoes", "accessory"].forEach((cat) => {
      const slot = $(`slot-${cat}`);
      slot.classList.remove("filled", "drag-over");
      slot.innerHTML = `<span class="slot-hint">${cat}</span>`;
    });

    const tray = $("builder-tray");
    tray.innerHTML = "";

    ["outfit", "shoes", "accessory"].forEach((cat) => {
      shuffled(item[cat]).forEach((data) => {
        const el = document.createElement("div");
        el.className = "tray-item";
        el.draggable = true;
        el.innerHTML = `<span class="tray-emoji">${data.emoji}</span>${data.label}`;
        el.dataset.category = cat;

        el.addEventListener("click", () => selectTrayItem(cat, data, el));
        el.addEventListener("dragstart", (e) => {
          e.dataTransfer.setData("text/plain", "drag");
          el.classList.add("dragging");
          state.selectedTray = { category: cat, data, el };
        });
        el.addEventListener("dragend", () => el.classList.remove("dragging"));

        tray.appendChild(el);
      });
    });

    ["outfit", "shoes", "accessory"].forEach((cat) => {
      const slot = $(`slot-${cat}`);
      slot.ondragover = (e) => { e.preventDefault(); slot.classList.add("drag-over"); };
      slot.ondragleave = () => slot.classList.remove("drag-over");
      slot.ondrop = (e) => {
        e.preventDefault();
        slot.classList.remove("drag-over");
        if (state.selectedTray && state.selectedTray.category === cat) {
          placeInSlot(cat, state.selectedTray.data, state.selectedTray.el);
        }
      };
      slot.onclick = () => {
        if (slot.classList.contains("filled")) {
          unplaceSlot(cat);
        } else if (state.selectedTray && state.selectedTray.category === cat) {
          placeInSlot(cat, state.selectedTray.data, state.selectedTray.el);
        } else if (state.selectedTray) {
          showToast(false, "Wrong slot for that piece");
        }
      };
    });

    updateBuilderConfirmState();
  }

  function selectTrayItem(cat, data, el) {
    if (el.classList.contains("placed")) return;
    document.querySelectorAll(".tray-item.selected").forEach((e) => e.classList.remove("selected"));
    el.classList.add("selected");
    state.selectedTray = { category: cat, data, el };
  }

  function placeInSlot(cat, data, el) {
    const slot = $(`slot-${cat}`);
    slot.classList.add("filled");
    slot.innerHTML = `<span>${data.emoji}</span>`;
    el.classList.add("placed");
    el.classList.remove("selected");
    state.builderChoices[cat] = { data, el };
    state.selectedTray = null;
    updateBuilderConfirmState();
  }

  function unplaceSlot(cat) {
    const existing = state.builderChoices[cat];
    if (existing) {
      existing.el.classList.remove("placed");
      delete state.builderChoices[cat];
    }
    const slot = $(`slot-${cat}`);
    slot.classList.remove("filled");
    slot.innerHTML = `<span class="slot-hint">${cat}</span>`;
    updateBuilderConfirmState();
  }

  function updateBuilderConfirmState() {
    const done = ["outfit", "shoes", "accessory"].every((c) => state.builderChoices[c]);
    $("btn-submit-builder").disabled = !done;
    $("btn-submit-builder").style.opacity = done ? "1" : "0.5";
  }

  function handleBuilderSubmit() {
    if (state.locked) return;
    const done = ["outfit", "shoes", "accessory"].every((c) => state.builderChoices[c]);
    if (!done) return;
    evaluateBuilder();
  }

  function onBuilderTimeout() {
    if (state.locked) return;
    evaluateBuilder(true);
  }

  function evaluateBuilder(timedOut) {
    state.locked = true;
    stopTimer();
    const bonus = speedBonus();
    let correctCount = 0;
    let points = 0;

    ["outfit", "shoes", "accessory"].forEach((cat) => {
      const choice = state.builderChoices[cat];
      const slot = $(`slot-${cat}`);
      if (choice && choice.data.correct) {
        correctCount++;
        points += 10 + bonus;
        slot.style.borderColor = "#3E7C4A";
      } else {
        slot.style.borderColor = "var(--color-thread)";
      }
    });

    state.score += points;
    state.roundScore += points;

    if (timedOut) {
      showToast(false, "Time's up on that brief");
    } else {
      showToast(correctCount === 3, `${correctCount}/3 correct · +${points} pts`);
    }

    setTimeout(advanceItem, 1400);
  }

  /* ---------- SHARED ADVANCE ---------- */

  function advanceItem() {
    const round = ROUNDS[state.roundIndex];
    state.itemIndex++;
    if (state.itemIndex < round.items.length) {
      renderItem();
    } else {
      showRoundResult();
    }
  }

  function showRoundResult() {
    const round = ROUNDS[state.roundIndex];
    state.breakdown.push({ title: round.title, points: state.roundScore });
    $("round-result-title").textContent = `${round.title} — done`;
    $("round-result-points").textContent = state.roundScore;
    $("round-result-note").textContent = round.note;
    showScreen("screen-round-result");
  }

  function nextRoundOrFinal() {
    state.roundIndex++;
    if (state.roundIndex < ROUNDS.length) {
      goToRoundIntro();
    } else {
      showFinal();
    }
  }

  function showFinal() {
    const pct = state.score / TOTAL_MAX;
    const rank = RANKS.find((r) => pct >= r.min);
    $("final-rank").textContent = rank.title;
    $("final-score").textContent = String(state.score);
    $("final-score-max").textContent = String(TOTAL_MAX);
    $("final-note").textContent = rank.note;

    const breakdown = $("final-breakdown");
    breakdown.innerHTML = "";
    state.breakdown.forEach((b) => {
      const row = document.createElement("div");
      row.className = "breakdown-row";
      row.innerHTML = `<span>${b.title}</span><span>${b.points} pts</span>`;
      breakdown.appendChild(row);
    });

    $("name-input").value = "";
    showScreen("screen-final");
  }

  /* =========================================================
     LEADERBOARD (localStorage — this device only)
     ========================================================= */

  function getScores() {
    try {
      return JSON.parse(localStorage.getItem(LS_KEY)) || [];
    } catch (e) {
      return [];
    }
  }

  function saveScore(name) {
    const scores = getScores();
    scores.push({ name: name || "Anonymous stylist", score: state.score, max: TOTAL_MAX, date: new Date().toISOString() });
    scores.sort((a, b) => b.score - a.score);
    localStorage.setItem(LS_KEY, JSON.stringify(scores.slice(0, 10)));
  }

  function renderLeaderboard() {
    const scores = getScores();
    const list = $("leaderboard-list");
    list.innerHTML = "";
    $("leaderboard-empty").hidden = scores.length > 0;
    scores.forEach((s) => {
      const li = document.createElement("li");
      li.innerHTML = `<span class="leaderboard-name">${escapeHtml(s.name)}</span><span>${s.score}/${s.max}</span>`;
      list.appendChild(li);
    });
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  /* =========================================================
     WIRE UP
     ========================================================= */

  $("btn-start").addEventListener("click", startGame);
  $("btn-howto").addEventListener("click", () => showScreen("screen-howto"));
  $("btn-howto-back").addEventListener("click", () => showScreen("screen-start"));
  $("btn-leaderboard").addEventListener("click", () => { renderLeaderboard(); showScreen("screen-leaderboard"); });
  $("btn-leaderboard-back").addEventListener("click", () => showScreen("screen-start"));
  $("btn-clear-scores").addEventListener("click", () => { localStorage.removeItem(LS_KEY); renderLeaderboard(); });

  $("btn-round-start").addEventListener("click", startRound);
  $("btn-next-round").addEventListener("click", nextRoundOrFinal);
  $("btn-submit-builder").addEventListener("click", handleBuilderSubmit);

  $("btn-save-score").addEventListener("click", () => {
    saveScore($("name-input").value.trim());
    renderLeaderboard();
    showScreen("screen-leaderboard");
  });
  $("btn-play-again").addEventListener("click", () => showScreen("screen-start"));

  // Little life in the hero dress form: pins accumulate with page interactions.
  (function decorateHero() {
    const pins = $("df-pins");
    if (!pins) return;
    const spots = [[80, 60], [140, 60], [80, 160], [140, 160], [110, 210]];
    spots.forEach(([x, y], i) => {
      const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      c.setAttribute("cx", x);
      c.setAttribute("cy", y);
      c.setAttribute("r", 3);
      c.setAttribute("fill", "var(--color-brass)");
      c.style.opacity = "0";
      c.style.transition = `opacity 0.4s ease ${i * 0.15 + 0.3}s`;
      pins.appendChild(c);
      requestAnimationFrame(() => { c.style.opacity = "0.85"; });
    });
  })();
})();
