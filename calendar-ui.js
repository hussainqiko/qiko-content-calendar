(() => {
  "use strict";

  const POSTS = [
    {
      id: "P01",
      date: "2026-12-17",
      format: "Static",
      topic: "Is your company AI ready?",
      hook: "Is your company AI ready?",
      owner: "Developer",
      status: "Draft",
      thumb: "posts/P01/exports/P01_v1_option-a.png",
      caption: "posts/P01/caption.txt",
      claims: "posts/P01/claims.md",
      cta: "https://qiko.ai (pending Ali confirmation)",
      assets: "posts/P01/exports/P01_v1_option-a.png (+ option-c)",
      notes: "Kept v1 option-a (from former v3) + option-c; other P01 exports removed",
    },
    {
      id: "P02",
      date: "2026-12-19",
      format: "Carousel",
      topic: "The four layers of AI readiness",
      hook: "AI can find you. But can it recommend you?",
      owner: "Developer",
      status: "Draft",
      thumb: "posts/P02/exports/P02_v1_slide-01.png",
      caption: "posts/P02/caption.txt",
      claims: "posts/P02/claims.md",
      cta: "https://qiko.ai (pending Ali confirmation)",
      assets: "posts/P02/exports/P02_v1_slide-01 to slide-06.png",
      notes: "Viral carousel refresh: watermark numbers, 3D icons, progress rail, swipe cue",
    },
    {
      id: "P03",
      date: "2026-12-21",
      format: "Static",
      topic: "Google visibility is not AI visibility",
      hook: "Ranking on Google is not the same as being recommended by AI.",
      owner: "Developer",
      status: "Draft",
      thumb: "posts/P03/exports/P03_v1_static.png",
      caption: "posts/P03/caption.txt",
      claims: "posts/P03/claims.md",
      cta: "https://qiko.ai (pending Ali confirmation)",
      assets: "posts/P03/exports/P03_v1_static.png",
      notes: "Dark comparison with 3D icons, path diagram, Signal screenshot; illustrative only",
    },
    {
      id: "P04",
      date: "2026-12-23",
      format: "Carousel",
      topic: "Can AI recommend your hotel?",
      hook: "Would AI recommend your hotel?",
      owner: "Developer",
      status: "Draft",
      thumb: "posts/P04/exports/P04_v2_slide-01.png",
      caption: "posts/P04/caption.txt",
      claims: "posts/P04/claims.md",
      cta: "https://qiko.ai (pending Ali confirmation)",
      assets: "posts/P04/exports/P04_v2_slide-01 to slide-06.png",
      notes: "Illustrative hotel story; Find→Understand→Verify; Signal screenshot; 3D emojis",
    },
    {
      id: "P05",
      date: "2026-12-25",
      format: "Static",
      topic: "Christmas greeting",
      hook: "Merry Christmas. Wishing you a joyful festive season.",
      owner: "Developer",
      status: "Draft",
      thumb: "posts/P05/exports/P05_v3_option-a.png",
      caption: "posts/P05/caption.txt",
      claims: "posts/P05/claims.md",
      cta: "No sales CTA",
      assets: "posts/P05/exports/P05_v3_option-a.png | P05_v3_option-b.png",
      notes: "Two layouts; 3D festive emojis; Joy→Rest→Warmth; approve one before 24 Dec",
    },
    {
      id: "P06",
      date: "2026-12-28",
      format: "Carousel",
      topic: "Are you making the most of your data?",
      hook: "Are you making the most of your data?",
      owner: "Developer",
      status: "Draft",
      thumb: "posts/P06/exports/P06_v1_slide-01.png",
      caption: "posts/P06/caption.txt",
      claims: "posts/P06/claims.md",
      cta: "No product link until intelligence messaging is confirmed",
      assets: "posts/P06/exports/P06_v1_slide-01 to slide-06.png",
      notes: "Fictional enquiry board; Collect→Scattered→Change→Action; no integration claim",
    },
    {
      id: "P07",
      date: "2026-12-30",
      format: "Static",
      topic: "Data is not the same as insight",
      hook: "You have the data. Do you have the insight?",
      owner: "Developer",
      status: "Draft",
      thumb: "posts/P07/exports/P07_v1_static.png",
      caption: "posts/P07/caption.txt",
      claims: "posts/P07/claims.md",
      cta: "Engagement question in caption",
      assets: "posts/P07/exports/P07_v1_static.png",
      notes: "Notes→Pattern→Decision diagram; framed board; 3D icons; illustrative split",
    },
    {
      id: "P08",
      date: "2027-01-01",
      format: "Static",
      topic: "Make 2027 the year you become AI ready",
      hook: "New year. New ways to be discovered.",
      owner: "Developer",
      status: "Draft",
      thumb: "posts/P08/exports/P08_v1_static.png",
      caption: "posts/P08/caption.txt",
      claims: "posts/P08/claims.md",
      cta: "https://qiko.ai (caption only; pending Ali confirmation)",
      assets: "posts/P08/exports/P08_v1_static.png",
      notes: "Be found→Be clear→Be ready; Signal screenshot; 3D New Year icons",
    },
    {
      id: "P09",
      date: "2027-01-04",
      format: "Carousel",
      topic: "Five checks for AI visibility",
      hook: "Five AI visibility checks for your business.",
      owner: "Developer",
      status: "Draft",
      thumb: "posts/P09/exports/P09_v1_slide-01.png",
      caption: "posts/P09/caption.txt",
      claims: "posts/P09/claims.md",
      cta: "https://qiko.ai (if Signal covers these checks; pending Ali)",
      assets: "posts/P09/exports/P09_v1_slide-01 to slide-07.png",
      notes: "Five-check diagram with 3D icons; Signal screenshot on hook/close",
    },
    {
      id: "P10",
      date: "2027-01-07",
      format: "Carousel",
      topic: "AI visibility: claim vs evidence",
      hook: "Does a beautiful website make you AI ready?",
      owner: "Developer",
      status: "Draft",
      thumb: "posts/P10/exports/P10_v1_slide-01.png",
      caption: "posts/P10/caption.txt",
      claims: "posts/P10/claims.md",
      cta: "Invite readers to test site vs AI answers (qiko.ai pending Ali)",
      assets: "posts/P10/exports/P10_v1_slide-01 to slide-06.png",
      notes: "Looks→Detail→Evidence; vague vs specific mockups; no score",
    },
    {
      id: "P11",
      date: "2027-01-11",
      format: "Reel",
      topic: "Two hotels one AI question",
      hook: "Two hotels. One AI question. What will the answer tell us?",
      owner: "Developer",
      status: "Draft",
      thumb: "posts/P11/exports/P11_v2_cover.png",
      caption: "posts/P11/caption.txt",
      claims: "sources/P11-experiment.md",
      cta: "https://qiko.ai (pending Ali confirmation)",
      assets: "posts/P11/exports/P11_v2 frames + P11_v3_result (MP4 pending)",
      notes: "Ask→Answer→Limits; redacted Gemini shot; anonymised on-art; video later",
    },
    {
      id: "P12",
      date: "2027-01-15",
      format: "Reel",
      topic: "Fact or Hype: Google vs AI",
      hook: "If you rank first on Google will AI recommend you too? Fact or hype?",
      owner: "Developer",
      status: "Draft",
      thumb: "posts/P12/exports/P12_v2_cover.png",
      caption: "posts/P12/caption.txt",
      claims: "sources/P12-experiment.md",
      cta: "Share test conditions; ask next claim to test",
      assets: "posts/P12/exports/P12_v2_cover + frames (MP4 pending)",
      notes: "Google→AI→Verdict; logged SERP+Gemini shots; Hype; video later",
    },
  ];

  const grid = document.getElementById("grid");
  const drawer = document.getElementById("drawer");
  const searchInput = document.getElementById("search");
  const chips = [...document.querySelectorAll(".chip[data-filter]")];

  let activeFilter = "all";
  let query = "";

  const fmtDate = (iso) => {
    const d = new Date(`${iso}T12:00:00`);
    return d.toLocaleDateString("en-GB", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const esc = (value) =>
    String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  function updateStats() {
    const count = (format) => POSTS.filter((p) => p.format === format).length;
    document.getElementById("stat-total").textContent = String(POSTS.length);
    document.getElementById("stat-static").textContent = String(count("Static"));
    document.getElementById("stat-carousel").textContent = String(count("Carousel"));
    document.getElementById("stat-reel").textContent = String(count("Reel"));
    document.getElementById("stat-draft").textContent = String(
      POSTS.filter((p) => p.status === "Draft").length
    );
  }

  function filteredPosts() {
    const q = query.trim().toLowerCase();
    return POSTS.filter((post) => {
      if (activeFilter !== "all" && post.format !== activeFilter) return false;
      if (!q) return true;
      const hay = [post.id, post.topic, post.hook, post.format, post.status, post.notes]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }

  function renderGrid() {
    const posts = filteredPosts();
    if (!posts.length) {
      grid.innerHTML = `<p class="empty">No posts match that filter.</p>`;
      return;
    }

    grid.innerHTML = posts
      .map((post) => {
        const reelClass = post.format === "Reel" ? " reel" : "";
        return `
        <button type="button" class="card" data-id="${esc(post.id)}" aria-label="Open ${esc(post.id)}">
          <div class="card-media${reelClass}">
            <img src="${esc(post.thumb)}" alt="" loading="lazy" />
            <div class="badges">
              <span class="badge">${esc(post.id)}</span>
              <span class="badge format">${esc(post.format)}</span>
              <span class="badge status-draft">${esc(post.status)}</span>
            </div>
          </div>
          <div class="card-body">
            <span class="card-id">${esc(post.id)} · ${esc(fmtDate(post.date))}</span>
            <h2 class="card-topic">${esc(post.topic)}</h2>
            <p class="card-hook">${esc(post.hook)}</p>
            <span class="card-date">${esc(post.owner)}</span>
          </div>
        </button>`;
      })
      .join("");
  }

  function openDrawer(id) {
    const post = POSTS.find((p) => p.id === id);
    if (!post) return;

    document.getElementById("drawer-img").src = post.thumb;
    document.getElementById("drawer-img").alt = `${post.id} preview`;
    document.getElementById("drawer-kicker").textContent = `${post.id} · ${post.format} · ${post.status}`;
    document.getElementById("drawer-title").textContent = post.topic;
    document.getElementById("drawer-hook").textContent = post.hook;
    document.getElementById("drawer-date").textContent = fmtDate(post.date);
    document.getElementById("drawer-format").textContent = post.format;
    document.getElementById("drawer-status").textContent = post.status;
    document.getElementById("drawer-owner").textContent = post.owner;
    document.getElementById("drawer-cta").textContent = post.cta;
    document.getElementById("drawer-asset").textContent = post.assets;
    document.getElementById("drawer-notes").textContent = post.notes;

    const caption = document.getElementById("drawer-caption");
    const claims = document.getElementById("drawer-claims");
    const open = document.getElementById("drawer-open");
    caption.href = post.caption;
    claims.href = post.claims;
    open.href = post.thumb;

    drawer.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    drawer.hidden = true;
    document.body.style.overflow = "";
  }

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      activeFilter = chip.dataset.filter || "all";
      chips.forEach((c) => {
        const on = c === chip;
        c.classList.toggle("active", on);
        c.setAttribute("aria-selected", on ? "true" : "false");
      });
      renderGrid();
    });
  });

  searchInput.addEventListener("input", () => {
    query = searchInput.value;
    renderGrid();
  });

  grid.addEventListener("click", (event) => {
    const card = event.target.closest(".card");
    if (!card) return;
    openDrawer(card.dataset.id);
  });

  drawer.addEventListener("click", (event) => {
    if (event.target.closest("[data-close]")) closeDrawer();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !drawer.hidden) closeDrawer();
  });

  updateStats();
  renderGrid();
})();
