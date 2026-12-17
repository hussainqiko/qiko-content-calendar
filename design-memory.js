(() => {
  "use strict";

  const KEY = "qiko_design_memory";
  const root = document.getElementById("design-memory");
  const list = document.getElementById("memory-list");
  const form = document.getElementById("memory-form");
  const addModal = document.getElementById("memory-add-modal");
  const addOpen = document.getElementById("memory-add-open");
  const addClose = document.getElementById("memory-add-close");
  if (!root || !list || !form || !addModal || !addOpen || !addClose) return;

  const openAddModal = () => {
    addModal.hidden = false;
    const first = form.querySelector("input[name='name']");
    if (first) first.focus();
  };

  const closeAddModal = () => {
    addModal.hidden = true;
  };

  const readLocal = () => {
    try {
      return JSON.parse(localStorage.getItem(KEY) || "{}");
    } catch {
      return {};
    }
  };

  const writeLocal = (data) => {
    localStorage.setItem(KEY, JSON.stringify(data));
  };

  let items = [];

  const esc = (value) =>
    String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const slug = (value) =>
    value
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 40);

  let activeId = null;

  const tagLabel = (tag) => {
    const value = String(tag || "style").trim() || "style";
    return value.charAt(0).toUpperCase() + value.slice(1);
  };

  const render = () => {
    list.innerHTML = items
      .map(
        (item) => `
        <article class="memory-card" data-id="${esc(item.id)}">
          <button type="button" class="memory-shot" data-view="${esc(item.id)}">
            <img src="${esc(item.image)}" alt="" />
          </button>
          <p class="memory-tag" data-tag="${esc(item.tag || "style")}">${esc(tagLabel(item.tag))}</p>
          <h3><button type="button" class="memory-link" data-view="${esc(item.id)}">${esc(item.name)}</button></h3>
          <button type="button" class="memory-view" data-view="${esc(item.id)}">View</button>
        </article>`
      )
      .join("");
  };

  const persist = () => {
    const local = readLocal();
    const prompts = { ...(local.prompts || {}) };
    items.forEach((item) => {
      if (item.prompt) prompts[item.id] = item.prompt;
    });
    writeLocal({ prompts, added: local.added || [] });
  };

  const preview = document.createElement("div");
  preview.className = "memory-preview";
  preview.hidden = true;
  preview.innerHTML = `
    <div class="memory-preview-panel" role="dialog" aria-modal="true" aria-labelledby="memory-preview-title">
      <button type="button" class="memory-preview-close" data-preview-close aria-label="Close view">×</button>
      <figure class="memory-preview-shot">
        <img alt="" />
      </figure>
      <div class="memory-preview-meta">
        <p class="memory-id" data-preview-id></p>
        <p class="memory-tag" data-preview-tag></p>
        <h3 id="memory-preview-title" data-preview-name></h3>
        <p class="memory-posts" data-preview-posts></p>
        <label>Prompt
          <textarea data-preview-prompt required rows="8"></textarea>
        </label>
      </div>
    </div>`;
  root.appendChild(preview);

  const closePreview = () => {
    const area = preview.querySelector("[data-preview-prompt]");
    if (activeId && area) {
      const item = items.find((entry) => entry.id === activeId);
      if (item) {
        item.prompt = area.value.trim() || item.prompt;
        persist();
      }
    }
    activeId = null;
    preview.hidden = true;
  };

  const showPreview = (id) => {
    const item = items.find((entry) => entry.id === id);
    if (!item) return;
    activeId = id;
    const img = preview.querySelector("img");
    img.src = item.image;
    img.alt = item.name;
    preview.querySelector("[data-preview-id]").textContent = item.id;
    const tagEl = preview.querySelector("[data-preview-tag]");
    tagEl.textContent = tagLabel(item.tag);
    tagEl.dataset.tag = item.tag || "style";
    preview.querySelector("[data-preview-name]").textContent = item.name;
    preview.querySelector("[data-preview-posts]").textContent =
      (item.posts || []).join(" · ") || "Any post";
    preview.querySelector("[data-preview-prompt]").value = item.prompt || "";
    preview.hidden = false;
  };

  list.addEventListener("click", (event) => {
    const button = event.target.closest("[data-view]");
    if (!button) return;
    showPreview(button.dataset.view);
  });

  preview.addEventListener("click", (event) => {
    if (event.target.closest("[data-preview-close]") || event.target === preview) {
      closePreview();
    }
  });

  preview.addEventListener("input", (event) => {
    if (!event.target.matches("[data-preview-prompt]") || !activeId) return;
    const item = items.find((entry) => entry.id === activeId);
    if (!item) return;
    item.prompt = event.target.value.trim();
    persist();
  });

  const tabs = document.querySelectorAll("[data-tab]");
  const panels = document.querySelectorAll("[data-panel]");

  const showTab = (name) => {
    if (name !== "memory" && !root.hidden) persist();
    tabs.forEach((tab) => {
      const on = tab.dataset.tab === name;
      tab.classList.toggle("active", on);
      tab.setAttribute("aria-selected", String(on));
    });
    panels.forEach((panel) => {
      panel.hidden = panel.dataset.panel !== name;
    });
    closePreview();
    closeAddModal();
    history.replaceState(null, "", name === "memory" ? "#memory" : location.pathname + location.search);
  };

  tabs.forEach((tab) => tab.addEventListener("click", () => showTab(tab.dataset.tab)));
  if (location.hash === "#memory") showTab("memory");

  addOpen.addEventListener("click", openAddModal);
  addClose.addEventListener("click", closeAddModal);
  addModal.addEventListener("click", (event) => {
    if (event.target === addModal) closeAddModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (!addModal.hidden) {
      closeAddModal();
      return;
    }
    if (!preview.hidden) closePreview();
  });
  window.addEventListener("beforeunload", persist);

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const tag = String(data.get("tag") || "style").trim() || "style";
    const prompt = String(data.get("prompt") || "").trim();
    const file = data.get("image");
    if (!name || !prompt || !file || !file.size) return;
    const idBase = slug(name) || "inspiration";
    let id = idBase;
    let n = 2;
    while (items.some((item) => item.id === id)) {
      id = `${idBase}-${n}`;
      n += 1;
    }
    const image = await new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.readAsDataURL(file);
    });
    const item = { id, name, tag, image, posts: [], prompt };
    items.push(item);
    const local = readLocal();
    const added = [...(local.added || []), item];
    const prompts = { ...(local.prompts || {}), [id]: prompt };
    writeLocal({ prompts, added });
    form.reset();
    closeAddModal();
    render();
  });

  const applyMemory = (memory) => {
    const local = readLocal();
    const seeded = (memory.items || []).map((item) => ({
      ...item,
      prompt: (local.prompts && local.prompts[item.id]) || item.prompt,
    }));
    items = seeded.concat(local.added || []);
    render();
  };

  // file:// blocks fetch of JSON. Prefer embedded seed, then network, then local-only.
  if (window.QIKO_DESIGN_MEMORY && Array.isArray(window.QIKO_DESIGN_MEMORY.items)) {
    applyMemory(window.QIKO_DESIGN_MEMORY);
  }

  fetch("references/design-memory/memory.json")
    .then((response) => {
      if (!response.ok) throw new Error(String(response.status));
      return response.json();
    })
    .then((memory) => applyMemory(memory))
    .catch(() => {
      if (!items.length) {
        applyMemory(window.QIKO_DESIGN_MEMORY || { items: [] });
      }
    });
})();
