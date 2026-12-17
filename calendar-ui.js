(() => {
  "use strict";

  const auth = window.QikoAuth;
  if (!auth || !auth.requireAuth()) return;

  const session = auth.readSession();
  const authUserEl = document.getElementById("auth-user");
  const authLogoutEl = document.getElementById("auth-logout");
  if (authUserEl && session?.email) authUserEl.textContent = session.email;
  if (authLogoutEl) {
    authLogoutEl.addEventListener("click", () => auth.logout());
  }

  const POSTS = [
    {
      id: "P01",
      date: "2026-12-17",
      format: "Static",
      topic: "Is your company AI ready?",
      hook: "Is your company AI ready?",
      status: "Draft",
      claims: "posts/P01/claims.md",
      slides: [
        "posts/P01/exports/P01_v2_option-a.png",
        "posts/P01/exports/P01_v1_option-c.png",
        "posts/P01/exports/P01_v10_option-b.png",
      ],
      caption: `Is your company AI ready?

Not “do you use AI tools” — but whether AI systems can find your business, understand what you offer, and trust the information you publish.

Search and AI answers are different discovery experiences. If buyers ask an assistant before they reach your site, it is worth checking how you show up.

Explore Signal and see how your business appears in AI answers.
→ https://qiko.ai
(CTA destination pending Ali confirmation)

#AIvisibility #Signal #Qiko`,
    },
    {
      id: "P02",
      date: "2026-12-19",
      format: "Carousel",
      topic: "The four layers of AI readiness",
      hook: "AI can find you. But can it recommend you?",
      status: "Draft",
      claims: "posts/P02/claims.md",
      slides: [
        "posts/P02/exports/P02_v5_slide-01.png",
        "posts/P02/exports/P02_v4_slide-02.png",
        "posts/P02/exports/P02_v4_slide-03.png",
        "posts/P02/exports/P02_v4_slide-04.png",
        "posts/P02/exports/P02_v4_slide-05.png",
        "posts/P02/exports/P02_v4_slide-06.png",
      ],
      caption: `AI can find you. But can it recommend you?

Being discoverable is only the first layer. AI readiness also depends on whether systems can understand what you offer, trust your information, and eventually help customers take action.

Signal helps you assess AI visibility readiness. It does not claim to enable transactions for you.

Swipe through the four layers, then check where you stand.
→ https://qiko.ai
(CTA destination pending Ali confirmation)

#AIvisibility #Signal #Qiko`,
    },
    {
      id: "P03",
      date: "2026-12-21",
      format: "Static",
      topic: "Google visibility is not AI visibility",
      hook: "Ranking on Google is not the same as being recommended by AI.",
      status: "Draft",
      claims: "posts/P03/claims.md",
      slides: ["posts/P03/exports/P03_v6_static.png"],
      caption: `Search and AI answers are different ways people discover a business.

Ranking in search does not, by itself, mean an assistant will recommend you. And an AI mention is not the same as a search ranking.

Check both. See how your business shows up in search, and what an assistant actually says.
→ https://qiko.ai
(CTA destination pending Ali confirmation)

#AIvisibility #Signal #Qiko`,
    },
    {
      id: "P04",
      date: "2026-12-23",
      format: "Carousel",
      topic: "Can AI recommend your hotel?",
      hook: "Would AI recommend your hotel?",
      status: "Draft",
      claims: "posts/P04/claims.md",
      slides: [
        "posts/P04/exports/P04_v1_slide-01.png",
        "posts/P04/exports/P04_v1_slide-02.png",
        "posts/P04/exports/P04_v1_slide-03.png",
        "posts/P04/exports/P04_v1_slide-04.png",
        "posts/P04/exports/P04_v1_slide-05.png",
        "posts/P04/exports/P04_v1_slide-06.png",
      ],
      caption: `Travellers can ask an assistant for a hotel before they ever scan a list of links.

Would AI recommend your hotel? It depends on whether an assistant can find the property, understand the amenities, and trust the details.

This carousel uses a hypothetical prompt and a fictional hotel, Aurelia Hotels. It is not a live AI answer, a ranking or a booking.

Explore Signal and see how visible your hotel is.
→ https://qiko.ai
(CTA destination pending Ali confirmation)

#AIvisibility #Hotels #Signal #Qiko`,
    },
    {
      id: "P05",
      date: "2026-12-25",
      format: "Static",
      topic: "Christmas greeting",
      hook: "Merry Christmas. Wishing you a joyful festive season.",
      status: "Draft",
      claims: "posts/P05/claims.md",
      slides: [
        "posts/P05/exports/P05_v1_option-a.png",
        "posts/P05/exports/P05_v1_option-b.png",
      ],
      caption: `Merry Christmas.

Wishing you a joyful festive season, however you are spending it.

From the Qiko team`,
    },
    {
      id: "P06",
      date: "2026-12-28",
      format: "Carousel",
      topic: "Are you making the most of your data?",
      hook: "Are you making the most of your data?",
      status: "Draft",
      claims: "posts/P06/claims.md",
      slides: [
        "posts/P06/exports/P06_v1_slide-01.png",
        "posts/P06/exports/P06_v1_slide-02.png",
        "posts/P06/exports/P06_v1_slide-03.png",
        "posts/P06/exports/P06_v1_slide-04.png",
        "posts/P06/exports/P06_v1_slide-05.png",
        "posts/P06/exports/P06_v1_slide-06.png",
      ],
      caption: `Collecting data and using it are different things.

A hotel might hear the same guest questions every week, spread across an inbox, a spreadsheet and the front desk. The useful part is the pattern, and what a person chooses to do with it.

The hotel and the enquiries in this carousel are fictional. Qiko is not claiming to connect those systems or to act on them automatically.

What repeating question is sitting in your own data?`,
    },
    {
      id: "P07",
      date: "2026-12-30",
      format: "Static",
      topic: "Data is not the same as insight",
      hook: "You have the data. Do you have the insight?",
      status: "Draft",
      claims: "posts/P07/claims.md",
      slides: ["posts/P07/exports/P07_v1_static.png"],
      caption: `You have the data. Do you have the insight?

A pile of separate notes is not the same as a pattern you can act on. Better questions lead to better decisions.

Which business question do you wish your data could answer?

The notes in the graphic are an illustration, not a client record.`,
    },
    {
      id: "P08",
      date: "2027-01-01",
      format: "Static",
      topic: "Make 2027 the year you become AI ready",
      hook: "New year. New ways to be discovered.",
      status: "Draft",
      claims: "posts/P08/claims.md",
      slides: ["posts/P08/exports/P08_v1_static.png"],
      caption: `Happy New Year.

New year. New ways to be discovered. Make AI readiness part of your 2027 marketing plan, alongside the channels you already use.

Explore Signal when you are ready to see how your business shows up in AI answers.
→ https://qiko.ai
(CTA destination pending Ali confirmation)`,
    },
    {
      id: "P09",
      date: "2027-01-04",
      format: "Carousel",
      topic: "Five checks for AI visibility",
      hook: "Five AI visibility checks for your business.",
      status: "Draft",
      claims: "posts/P09/claims.md",
      slides: [
        "posts/P09/exports/P09_v1_slide-01.png",
        "posts/P09/exports/P09_v1_slide-02.png",
        "posts/P09/exports/P09_v1_slide-03.png",
        "posts/P09/exports/P09_v1_slide-04.png",
        "posts/P09/exports/P09_v1_slide-05.png",
        "posts/P09/exports/P09_v1_slide-06.png",
        "posts/P09/exports/P09_v1_slide-07.png",
      ],
      caption: `Five checks worth saving before you assume an assistant can recommend you.

1. Can people reach your public website?
2. Are your services described in plain language?
3. Do your name, address and hours match across public pages?
4. Are your claims backed by something a reader can check?
5. What does an AI answer actually say about you?

These are diagnostic checks, not guaranteed ranking factors. The last one is a snapshot, not a verdict.

Save this, share it with your team, and explore Signal if you want a structured look at the same questions.
→ https://qiko.ai
(CTA destination pending Ali confirmation. Use it only if the approved assessment covers these checks.)`,
    },
    {
      id: "P10",
      date: "2027-01-07",
      format: "Carousel",
      topic: "AI visibility: claim vs evidence",
      hook: "Does a beautiful website make you AI ready?",
      status: "Draft",
      claims: "posts/P10/claims.md",
      slides: [
        "posts/P10/exports/P10_v1_slide-01.png",
        "posts/P10/exports/P10_v1_slide-02.png",
        "posts/P10/exports/P10_v1_slide-03.png",
        "posts/P10/exports/P10_v1_slide-04.png",
        "posts/P10/exports/P10_v1_slide-05.png",
        "posts/P10/exports/P10_v1_slide-06.png",
      ],
      caption: `Does a beautiful website make you AI ready?

Design helps people find their way. Assistants also need clear, specific information they can interpret.

Try a simple test:
1. Open your public pages.
2. Ask one real question about your business.
3. Compare the answer with what your site actually says.

The sites in this carousel are fictional and labelled illustrative. No score is shown, and a design tweak does not guarantee a recommendation.

Measure before you assume.
→ https://qiko.ai
(CTA destination pending Ali confirmation)

#AIvisibility #Signal #Qiko`,
    },
    {
      id: "P11",
      date: "2027-01-11",
      format: "Reel",
      topic: "Two hotels one AI question",
      hook: "Two hotels. One AI question. What will the answer tell us?",
      status: "Draft",
      claims: "sources/P11-experiment.md",
      video: "posts/P11/exports/P11_v5_reel.mp4",
      poster: "posts/P11/exports/P11_v6_cover.png",
      slides: ["posts/P11/exports/P11_v5_reel.mp4"],
      caption: `Two hotels. One AI question. What will the answer tell us?

We asked Google Gemini the same family beach brief twice on 17 Dec 2026, comparing two Dubai hotels (anonymised here as Hotel A and Hotel B). Both runs preferred Hotel A for kids-club variety, connecting-room options and on-site activities.

This is a snapshot, not a definitive ranking. Answers can change by model, date and settings. Always confirm connecting rooms with the hotel.

Clear public details help assistants compare. Vague pages leave them guessing.

Explore Signal when the CTA destination is confirmed.
→ https://qiko.ai
(pending Ali confirmation)

#AIvisibility #Signal #Qiko #FactCheck`,
    },
    {
      id: "P12",
      date: "2027-01-15",
      format: "Reel",
      topic: "Fact or Hype: Google vs AI",
      hook: "If you rank first on Google will AI recommend you too? Fact or hype?",
      status: "Draft",
      claims: "sources/P12-experiment.md",
      video: "posts/P12/exports/P12_v1_reel.mp4",
      poster: "posts/P12/exports/P12_v1_cover.png",
      slides: ["posts/P12/exports/P12_v1_reel.mp4"],
      caption: `If you rank first on Google, will AI recommend you too? Fact or hype?

We tested one query on 17 Dec 2026:
“family friendly hotel near the beach Dubai” (Google, hl=en, gl=ae)

Google surface:
• First organic result was a Condé Nast listicle, not a hotel
• First hotel-property organic result was Centara Mirage Beach Resort Dubai
• A Google AI Overview table led with Rove La Mer Beach among named hotels

Gemini Auto (two fresh chats, same family beach intent):
• Both runs recommended Atlantis, The Palm

Verdict for this snapshot: Hype — ranking first on Google did not automatically equal the AI recommendation.

Limits: one query, one date, one model, unsigned-in. SERPs and answers change. This is not a hotel ranking.

What claim should Qiko test next?
→ https://qiko.ai
(CTA destination pending Ali confirmation)

#AIvisibility #Signal #Qiko #FactOrHype`,
    },
    {
      id: "AIW01",
      date: "2027-01-17",
      format: "Carousel",
      topic: "Qiko AI Watch / 01 · GPT-6.3 Astra",
      hook: "GPT-6.3 Astra is here. Look what people are already building.",
      status: "Draft",
      claims: "posts/AIW01/claims.md",
      slides: [
        "posts/AIW01/exports/AIW01_v1_01-cover.png",
        "posts/AIW01/exports/AIW01_v3_02-document.png",
        "posts/AIW01/exports/AIW01_v3_03-cars.png",
        "posts/AIW01/exports/AIW01_v3_04-car-diagnosis.png",
        "posts/AIW01/exports/AIW01_v3_05-property-tour.png",
        "posts/AIW01/exports/AIW01_v3_06-football.png",
        "posts/AIW01/exports/AIW01_v3_07-tennis.png",
        "posts/AIW01/exports/AIW01_v3_08-environment.png",
        "posts/AIW01/exports/AIW01_v3_09-water-simulation.png",
        "posts/AIW01/exports/AIW01_v1_10-closing.png",
      ],
      caption: `AI is no longer just about understanding text.

With GPT-6.3 Astra, creators are exploring what happens when AI can interpret motion, sound, images and real-world environments together.

From reconstructing documents and identifying passing cars to building immersive 3D environments, these early experiments offer a glimpse into what's becoming possible.

But the bigger question for businesses is this:

As AI becomes better at understanding the world, how well does it understand your business?

Can it find you? Understand what you offer? Trust your information? Recommend you?

That's where AI readiness comes in.

Swipe through eight experiments worth seeing.

Discover Qiko Signal at qiko.ai.

Original demonstrations credited on each slide. These are individual experiments, not independently validated performance benchmarks.

#Qiko #AIVisibility #AIReadiness #ArtificialIntelligence #GPT63 #BusinessIntelligence #AgentEconomy`,
    },
  ];

  const track = document.getElementById("timeline-track");
  const stage = document.getElementById("timeline-stage");
  const navTrack = document.getElementById("timeline-nav");
  const navInner = document.getElementById("timeline-nav-inner");
  const viewer = document.getElementById("ig-viewer");
  const searchInput = document.getElementById("search");
  const mediaEl = document.getElementById("ig-media");
  const imgEl = document.getElementById("ig-img");
  const videoEl = document.getElementById("ig-video");
  const prevBtn = document.getElementById("ig-prev");
  const nextBtn = document.getElementById("ig-next");
  const dotsEl = document.getElementById("ig-dots");
  const counterEl = document.getElementById("ig-counter");

  const isVideoSrc = (src) => /\.mp4($|\?)/i.test(src || "");
  const postThumb = (post) => post.poster || post.slides.find((s) => !isVideoSrc(s)) || post.slides[0] || "";
  const postAsset = (post, index = 0) => {
    if (post.video && (post.format === "Reel" || isVideoSrc(post.video))) {
      return post.video;
    }
    return post.slides[index] || "";
  };

  const svgImageIcon = (size = 12) =>
    `<svg viewBox="0 0 16 16" width="${size}" height="${size}" fill="none" aria-hidden="true"><rect x="1.5" y="2.5" width="13" height="11" rx="1.5" stroke="currentColor" stroke-width="1.4"/><circle cx="5.2" cy="6" r="1.2" fill="currentColor"/><path d="M2.5 11.5l3.2-3.2a1 1 0 011.3 0L10 11l1.4-1.4a1 1 0 011.3 0l1.3 1.3" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const svgReelIcon = (size = 12) =>
    `<svg viewBox="0 0 16 16" width="${size}" height="${size}" fill="none" aria-hidden="true"><rect x="2" y="1.5" width="12" height="13" rx="2.5" stroke="currentColor" stroke-width="1.4"/><path d="M6.2 5.2v5.6L11 8 6.2 5.2z" fill="currentColor"/></svg>`;
  const formatIconHtml = (format, size = 12) =>
    format === "Reel"
      ? `<span class="fmt-icon is-reel" title="Reel">${svgReelIcon(size)}</span>`
      : `<span class="fmt-icon is-image" title="${esc(format || "Image")}">${svgImageIcon(size)}</span>`;

  function stopVideo() {
    if (!videoEl) return;
    videoEl.pause();
    videoEl.removeAttribute("src");
    videoEl.load();
    videoEl.hidden = true;
  }

  const state = {
    format: "all",
    month: "all",
    status: "all",
    query: "",
    activeId: null,
    activePost: null,
    slideIndex: 0,
    mainX: 0,
    navX: 0,
  };

  const esc = (value) =>
    String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const fmtDate = (iso) =>
    new Date(`${iso}T12:00:00`).toLocaleDateString("en-GB", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  const dayLabel = (iso) =>
    new Date(`${iso}T12:00:00`).toLocaleDateString("en-GB", {
      day: "numeric",
    });

  const weekdayLabel = (iso) =>
    new Date(`${iso}T12:00:00`).toLocaleDateString("en-GB", {
      weekday: "short",
    });

  const monthTitle = (ym) => {
    const [y, m] = ym.split("-").map(Number);
    return new Date(y, m - 1, 1).toLocaleDateString("en-GB", {
      month: "long",
      year: "numeric",
    });
  };

  const monthOf = (iso) => iso.slice(0, 7);

  const toIso = (date) => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  };

  function eachDay(startIso, endIso) {
    const days = [];
    const cursor = new Date(`${startIso}T12:00:00`);
    const end = new Date(`${endIso}T12:00:00`);
    while (cursor <= end) {
      days.push(toIso(cursor));
      cursor.setDate(cursor.getDate() + 1);
    }
    return days;
  }

  function filteredPosts() {
    const q = state.query.trim().toLowerCase();
    return POSTS.filter((post) => {
      if (state.format !== "all" && post.format !== state.format) return false;
      if (state.month !== "all" && monthOf(post.date) !== state.month) return false;
      if (state.status !== "all" && post.status !== state.status) return false;
      if (!q) return true;
      const hay = [post.id, post.topic, post.hook, post.format, post.status, post.caption]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function maxScroll(inner, viewport) {
    return Math.max(0, inner.scrollWidth - viewport.clientWidth);
  }

  function applyTransforms() {
    track.style.transform = `translate3d(${state.mainX}px, 0, 0)`;
    navInner.style.transform = `translate3d(${state.navX}px, 0, 0)`;
  }

  function setMainX(x, animate, opts = {}) {
    const max = maxScroll(track, stage);
    state.mainX = -clamp(-x, 0, max);
    if (animate) track.style.transition = "transform 0.28s ease";
    else track.style.transition = "none";
    applyTransforms();
    // Skip when selecting a card — sync would overwrite active before scroll settles.
    if (opts.sync !== false) syncActiveFromScroll();
  }

  function setNavX(x, animate) {
    const max = maxScroll(navInner, navTrack);
    state.navX = -clamp(-x, 0, max);
    if (animate) navInner.style.transition = "transform 0.28s ease";
    else navInner.style.transition = "none";
    applyTransforms();
  }

  function syncActiveFromScroll() {
    const cards = [...track.querySelectorAll(".tl-card")];
    if (!cards.length) return;
    const center = stage.clientWidth / 2;
    let best = cards[0];
    let bestDist = Infinity;
    cards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      const mid = rect.left + rect.width / 2;
      const dist = Math.abs(mid - center);
      if (dist < bestDist) {
        bestDist = dist;
        best = card;
      }
    });
    setActiveId(best.dataset.id, false);
  }

  function setActiveId(id, scrollTo) {
    state.activeId = id;
    const post = POSTS.find((p) => p.id === id);
    const activeDate = post ? post.date : null;

    track.querySelectorAll(".tl-card").forEach((card) => {
      card.classList.toggle("active", card.dataset.id === id);
    });
    navInner.querySelectorAll(".nav-marker").forEach((marker) => {
      marker.classList.toggle("active", marker.dataset.date === activeDate);
    });

    if (!scrollTo) return;
    const card = track.querySelector(`.tl-card[data-id="${id}"]`);
    const marker = activeDate
      ? navInner.querySelector(`.nav-marker[data-date="${activeDate}"]`)
      : null;
    if (card) {
      const target = -(card.offsetLeft - (stage.clientWidth - card.offsetWidth) / 2);
      setMainX(target, true, { sync: false });
    }
    if (marker) {
      const target = -(marker.offsetLeft - (navTrack.clientWidth - marker.offsetWidth) / 2);
      setNavX(target, true);
    }
  }

  function groupPostsByDate(posts) {
    const groups = [];
    const map = new Map();
    posts.forEach((post) => {
      if (!map.has(post.date)) {
        const group = { date: post.date, posts: [], count: 0, firstId: post.id };
        map.set(post.date, group);
        groups.push(group);
      }
      const group = map.get(post.date);
      group.posts.push(post);
      group.count = group.posts.length;
    });
    return groups;
  }

  function enableDrag(viewport, getX, setX) {
    let pointerActive = false;
    let dragging = false;
    let startX = 0;
    let origin = 0;
    let moved = 0;
    let pointerId = null;
    viewport._dragMoved = false;

    viewport.addEventListener("pointerdown", (event) => {
      if (event.button !== 0) return;
      pointerActive = true;
      dragging = false;
      moved = 0;
      viewport._dragMoved = false;
      startX = event.clientX;
      origin = getX();
      pointerId = event.pointerId;
    });

    viewport.addEventListener("pointermove", (event) => {
      if (!pointerActive || event.pointerId !== pointerId) return;
      const dx = event.clientX - startX;
      moved = Math.max(moved, Math.abs(dx));
      if (!dragging && moved < 8) return;
      if (!dragging) {
        dragging = true;
        viewport._dragMoved = true;
        viewport.classList.add("dragging");
        try {
          viewport.setPointerCapture(event.pointerId);
        } catch (_) {
          /* ignore */
        }
      }
      setX(origin + dx, false);
    });

    const endPointer = (event) => {
      if (!pointerActive || (event && pointerId != null && event.pointerId !== pointerId)) return;
      if (moved > 8) viewport._dragMoved = true;
      pointerActive = false;
      dragging = false;
      pointerId = null;
      viewport.classList.remove("dragging");
      // Keep _dragMoved true through the following click event, then clear.
      if (viewport._dragMoved) {
        window.setTimeout(() => {
          viewport._dragMoved = false;
        }, 0);
      }
    };

    viewport.addEventListener("pointerup", endPointer);
    viewport.addEventListener("pointercancel", endPointer);

    viewport.addEventListener(
      "wheel",
      (event) => {
        if (Math.abs(event.deltaX) < Math.abs(event.deltaY) && Math.abs(event.deltaY) < 2) return;
        event.preventDefault();
        const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
        setX(getX() - delta, false);
      },
      { passive: false }
    );
  }

  enableDrag(stage, () => state.mainX, (x, animate) => setMainX(x, animate));
  enableDrag(navTrack, () => state.navX, (x, animate) => setNavX(x, animate));

  function renderTimeline() {
    const posts = filteredPosts();
    document.getElementById("stat-visible").textContent = String(posts.length);

    if (!posts.length) {
      navInner.innerHTML = "";
      track.innerHTML = `<p class="empty">No posts match these filters.</p>`;
      state.mainX = 0;
      state.navX = 0;
      applyTransforms();
      return;
    }

    const dateGroups = groupPostsByDate(posts);
    const byDate = new Map(dateGroups.map((g) => [g.date, g]));
    const startIso = posts[0].date;
    const endIso = posts[posts.length - 1].date;
    const allDays = eachDay(startIso, endIso);

    const months = [];
    allDays.forEach((iso) => {
      const ym = monthOf(iso);
      if (!months.length || months[months.length - 1].ym !== ym) {
        months.push({ ym, days: [] });
      }
      months[months.length - 1].days.push(iso);
    });

    navInner.innerHTML = months
      .map((month) => {
        const cells = month.days
          .map((iso) => {
            const group = byDate.get(iso);
            if (!group) {
              return `
              <span class="nav-marker is-empty" aria-hidden="true">
                <span class="nm-wd">${esc(weekdayLabel(iso))}</span>
                <span class="nm-day">${esc(dayLabel(iso))}</span>
              </span>`;
            }
            const label = group.count === 1 ? "1 post" : `${group.count} posts`;
            const ids = group.posts.map((p) => p.id).join(", ");
            const hasReel = group.posts.some((p) => p.format === "Reel");
            const hasImage = group.posts.some((p) => p.format !== "Reel");
            const icons = [
              hasImage ? `<span class="nm-icon nm-image">${svgImageIcon(12)}</span>` : "",
              hasReel ? `<span class="nm-icon nm-reel">${svgReelIcon(12)}</span>` : "",
            ].join("");
            return `
            <button type="button" class="nav-marker has-post" data-date="${esc(iso)}" data-id="${esc(group.firstId)}" aria-label="${esc(fmtDate(iso))}: ${esc(label)} (${esc(ids)})">
              <span class="nm-wd">${esc(weekdayLabel(iso))}</span>
              <span class="nm-day">${esc(dayLabel(iso))}</span>
              <span class="nm-icons">${icons}</span>
            </button>`;
          })
          .join("");

        return `
        <section class="cal-month">
          <p class="cal-month-label">${esc(monthTitle(month.ym))}</p>
          <div class="cal-days">${cells}</div>
        </section>`;
      })
      .join("");

    track.innerHTML = posts
      .map((post) => {
        const reelClass = post.format === "Reel" ? " is-reel" : "";
        return `
        <button type="button" class="tl-card${reelClass}" data-id="${esc(post.id)}" aria-label="Open ${esc(post.id)} Instagram preview">
          <div class="tl-media">
            <img src="${esc(postThumb(post))}" alt="" loading="lazy" draggable="false" />
            <div class="tl-badges">
              <span class="badge">${esc(post.id)}</span>
            </div>
          </div>
          <div class="tl-body">
            <span class="tl-date">${esc(fmtDate(post.date))}</span>
            <div class="tl-title-row">
              <span class="tl-format-icon">${formatIconHtml(post.format, 12)}</span>
              <h2 class="tl-topic">${esc(post.topic)}</h2>
            </div>
            <p class="tl-hook">${esc(post.hook)}</p>
          </div>
        </button>`;
      })
      .join("");

    state.mainX = 0;
    state.navX = 0;
    applyTransforms();
    const firstId = posts[0].id;
    setActiveId(state.activeId && posts.some((p) => p.id === state.activeId) ? state.activeId : firstId, false);
  }

  function showSlide() {
    const post = state.activePost;
    if (!post) return;
    const asset = postAsset(post, state.slideIndex);
    const usingVideo = isVideoSrc(asset);
    const frame = imgEl.closest(".ig-frame");
    if (frame) frame.style.aspectRatio = "";

    const openLink = document.getElementById("ig-open");
    if (openLink) openLink.href = asset;

    if (usingVideo) {
      imgEl.hidden = true;
      imgEl.removeAttribute("src");
      stopVideo();
      videoEl.hidden = false;
      videoEl.poster = post.poster || "";
      videoEl.src = post.video || asset;
      videoEl.play().catch(() => {});
      prevBtn.hidden = true;
      nextBtn.hidden = true;
      dotsEl.hidden = true;
      counterEl.hidden = true;
      return;
    }

    stopVideo();
    imgEl.hidden = false;
    imgEl.src = asset;
    imgEl.alt = `${post.id} slide ${state.slideIndex + 1}`;

    const total = post.slides.length;
    const index = state.slideIndex;
    const multi = total > 1;
    prevBtn.hidden = !multi;
    nextBtn.hidden = !multi;
    dotsEl.hidden = !multi;
    counterEl.hidden = !multi;
    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === total - 1;
    counterEl.textContent = `${index + 1}/${total}`;
    dotsEl.innerHTML = post.slides
      .map((_, i) => `<span class="${i === index ? "on" : ""}"></span>`)
      .join("");
  }

  function openViewer(id) {
    const post = POSTS.find((p) => p.id === id);
    if (!post) return;

    state.activePost = post;
    state.slideIndex = 0;
    setActiveId(id, true);

    document.getElementById("ig-meta").textContent = `Hussain - ${post.status} · ${fmtDate(post.date)}`;
    document.getElementById("ig-format").textContent = post.format;
    document.getElementById("ig-caption-text").textContent = post.caption;
    document.getElementById("ig-date").textContent = fmtDate(post.date);
    document.getElementById("ig-id").textContent = `${post.id} · ${post.format}`;
    document.getElementById("ig-title").textContent = post.topic;
    document.getElementById("ig-hook").textContent = post.hook;
    document.getElementById("ig-claims").href = post.claims;
    document.getElementById("ig-open").href = postAsset(post, 0);

    const isReel = post.format === "Reel" || Boolean(post.video);
    const postEl = viewer.querySelector(".ig-post");
    mediaEl.classList.toggle("reel-frame", isReel);
    mediaEl.classList.toggle("feed-frame", !isReel);
    if (postEl) {
      postEl.classList.toggle("is-reel", isReel);
      postEl.classList.toggle("is-feed", !isReel);
    }
    showSlide();
    document.getElementById("ig-open").href = postAsset(post, state.slideIndex);

    viewer.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeViewer() {
    stopVideo();
    imgEl.hidden = false;
    viewer.hidden = true;
    document.body.style.overflow = "";
    state.activePost = null;
    const copyBtn = document.getElementById("ig-copy-caption");
    if (copyBtn) {
      copyBtn.textContent = "Copy";
      copyBtn.classList.remove("is-copied");
    }
  }

  async function copyCaption() {
    const text = document.getElementById("ig-caption-text")?.textContent || "";
    const btn = document.getElementById("ig-copy-caption");
    if (!text || !btn) return;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const range = document.createRange();
      const node = document.getElementById("ig-caption-text");
      range.selectNodeContents(node);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      document.execCommand("copy");
      sel.removeAllRanges();
    }
    btn.textContent = "Copied";
    btn.classList.add("is-copied");
    window.clearTimeout(copyCaption._t);
    copyCaption._t = window.setTimeout(() => {
      btn.textContent = "Copy";
      btn.classList.remove("is-copied");
    }, 1600);
  }

  function stepSlide(delta) {
    const post = state.activePost;
    if (!post) return;
    const next = state.slideIndex + delta;
    if (next < 0 || next >= post.slides.length) return;
    state.slideIndex = next;
    showSlide();
  }

  function bindChipGroup(rootId, key, attr) {
    const root = document.getElementById(rootId);
    root.addEventListener("click", (event) => {
      const chip = event.target.closest(".chip");
      if (!chip) return;
      state[key] = chip.dataset[attr] || "all";
      root.querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c === chip));
      renderTimeline();
    });
  }

  bindChipGroup("filter-format", "format", "format");
  bindChipGroup("filter-month", "month", "month");
  bindChipGroup("filter-status", "status", "status");

  searchInput.addEventListener("input", () => {
    state.query = searchInput.value;
    renderTimeline();
  });

  track.addEventListener("click", (event) => {
    if (stage._dragMoved) return;
    const card = event.target.closest(".tl-card");
    if (!card || !card.dataset.id) return;
    event.preventDefault();
    setActiveId(card.dataset.id, true);
    openViewer(card.dataset.id);
  });

  navInner.addEventListener("click", (event) => {
    if (navTrack._dragMoved) return;
    const marker = event.target.closest(".nav-marker");
    if (!marker || !marker.dataset.id) return;
    event.preventDefault();
    setActiveId(marker.dataset.id, true);
  });

  document.getElementById("nav-prev").addEventListener("click", () => {
    setMainX(state.mainX + Math.min(320, stage.clientWidth * 0.7), true);
    setNavX(state.navX + Math.min(220, navTrack.clientWidth * 0.55), true);
  });

  document.getElementById("nav-next").addEventListener("click", () => {
    setMainX(state.mainX - Math.min(320, stage.clientWidth * 0.7), true);
    setNavX(state.navX - Math.min(220, navTrack.clientWidth * 0.55), true);
  });

  viewer.addEventListener("click", (event) => {
    if (event.target.closest("[data-close]")) closeViewer();
  });

  document.getElementById("ig-copy-caption").addEventListener("click", () => {
    copyCaption();
  });

  prevBtn.addEventListener("click", () => stepSlide(-1));
  nextBtn.addEventListener("click", () => stepSlide(1));

  document.addEventListener("keydown", (event) => {
    if (!viewer.hidden) {
      if (event.key === "Escape") closeViewer();
      if (event.key === "ArrowLeft") stepSlide(-1);
      if (event.key === "ArrowRight") stepSlide(1);
      return;
    }
    if (event.key === "ArrowLeft") {
      setMainX(state.mainX + 280, true);
      setNavX(state.navX + 160, true);
    }
    if (event.key === "ArrowRight") {
      setMainX(state.mainX - 280, true);
      setNavX(state.navX - 160, true);
    }
  });

  let touchX = null;
  mediaEl.addEventListener(
    "touchstart",
    (event) => {
      touchX = event.changedTouches[0].clientX;
    },
    { passive: true }
  );
  mediaEl.addEventListener(
    "touchend",
    (event) => {
      if (touchX == null) return;
      const dx = event.changedTouches[0].clientX - touchX;
      touchX = null;
      if (Math.abs(dx) < 40) return;
      stepSlide(dx < 0 ? 1 : -1);
    },
    { passive: true }
  );

  window.addEventListener("resize", () => {
    setMainX(state.mainX, false);
    setNavX(state.navX, false);
  });

  renderTimeline();
})();

