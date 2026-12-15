(function () {
  const skills = window.SKILLS || [];
  const config = window.SITE_CONFIG || {};
  const $ = (s) => document.querySelector(s);

  if (config.siteName) {
    $("#site-name").textContent = config.siteName;
    document.title = config.siteName + ": free Claude skills to download";
  }

  // ---------- Skill library ----------
  const grid = $("#grid"), search = $("#search"), filters = $("#filters");
  let category = "All";

  const categories = ["All", ...new Set(skills.map((s) => s.category))];
  categories.forEach((c) => {
    const b = document.createElement("button");
    b.className = "chip";
    b.textContent = c;
    b.setAttribute("aria-pressed", c === category);
    b.onclick = () => {
      category = c;
      filters.querySelectorAll(".chip").forEach((x) => x.setAttribute("aria-pressed", x === b));
      render();
    };
    filters.appendChild(b);
  });

  function card(s) {
    const el = document.createElement("article");
    el.className = "card";
    el.innerHTML = `
      <span class="tag"></span>
      <h3></h3>
      <p></p>
      <div class="card-actions">
        <a class="btn" download>Download</a>
        <button class="btn btn-ghost" type="button">Preview</button>
      </div>`;
    el.querySelector(".tag").textContent = s.category;
    el.querySelector("h3").textContent = s.title;
    el.querySelector("p").textContent = s.description;
    el.querySelector("a").href = s.download;
    el.querySelector("button").onclick = () => preview(s);
    return el;
  }

  function render() {
    const q = search.value.trim().toLowerCase();
    const list = skills.filter((s) =>
      (category === "All" || s.category === category) &&
      (!q || (s.title + " " + s.description + " " + s.name).toLowerCase().includes(q))
    );
    grid.replaceChildren(...list.map(card));
    $("#count").textContent = `${list.length} skill${list.length === 1 ? "" : "s"}`;
    $("#empty").hidden = list.length > 0;
  }
  search.addEventListener("input", render);
  render();

  // ---------- Preview ----------
  const dialog = $("#preview");
  async function preview(s) {
    $("#preview-title").textContent = s.title;
    $("#preview-body").textContent = "Loading…";
    dialog.showModal();
    try {
      const r = await fetch(s.source);
      $("#preview-body").textContent = r.ok ? await r.text() : "Couldn't load the preview.";
    } catch {
      $("#preview-body").textContent = "Preview works once the site is hosted (or served locally). The download still works.";
    }
  }
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });

  // ---------- Request form → email ----------
  const form = $("#request-form"), status = $("#form-status");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    status.className = "status";
    const data = Object.fromEntries(new FormData(form));
    if (data._honey) return; // bot
    if (!data.skill.trim() || !data.details.trim()) {
      status.textContent = "Please fill in the skill idea and what it should do.";
      status.classList.add("err");
      return;
    }
    if (!config.requestEmail || config.requestEmail.includes("YOUR_EMAIL")) {
      status.textContent = "The site owner hasn't set up their email yet (config.js).";
      status.classList.add("err");
      return;
    }
    const btn = form.querySelector("button[type=submit]");
    btn.disabled = true;
    status.textContent = "Sending…";
    try {
      const res = await fetch("https://formsubmit.co/ajax/" + encodeURIComponent(config.requestEmail), {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: "New skill request: " + data.skill,
          _template: "table",
          _replyto: data.email || undefined,
          "Skill idea": data.skill,
          "What it should do": data.details,
          Category: data.category,
          Name: data.name || "(not given)",
          Email: data.email || "(not given)",
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.success === "false" || json.success === false) throw new Error(json.message || res.status);
      form.reset();
      status.textContent = "Thanks! Your request was sent.";
      status.classList.add("ok");
    } catch (err) {
      const msg = String((err && err.message) || "");
      status.textContent = /activat/i.test(msg)
        ? "Almost ready! This form is waiting for the site owner to activate it. Please try again later."
        : "Sorry, that didn't send" + (msg && !/^\d+$/.test(msg) ? ": " + msg : ".") + " Please try again in a minute.";
      status.classList.add("err");
      console.error(err);
    } finally {
      btn.disabled = false;
    }
  });
})();
