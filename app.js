const $ = s => document.querySelector(s);
const app = $("#app"), topBar = $("#top");
const KEY = "frise-save";
const S = { done: [], xp: 0, streak: 0, last: "", emotions: [], frise: [], weak: [] };
let canSave = true;
function storageError(error) {
  canSave = false;
  console.warn("Ma frise : sauvegarde locale indisponible.", error);
}
try {
  Object.assign(S, JSON.parse(localStorage.getItem(KEY) || "{}"));
} catch (error) {
  storageError(error);
}
function save() {
  if (!canSave) return;
  try {
    localStorage.setItem(KEY, JSON.stringify(S));
  } catch (error) {
    storageError(error);
  }
}
const today = () => new Date().toISOString().slice(0, 10);
const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const allLessons = () => UNITS.flatMap(u => u.lessons.map(l => ({ ...l, unit: u })));

function relatedGallery(lesson) {
  const works = new Map(allLessons().map(l => [l.id, l.hook]));
  return `<details class="gallery">
    <summary>Œuvres à rapprocher <span class="muted">(${lesson.related.length})</span></summary>
    <ul class="gallery-list">${lesson.related.map(([id, connection]) => {
      const work = works.get(id);
      return `<li class="fb">
        ${work.image ? `<div class="art"><img src="${esc(work.image)}" width="${work.width}" height="${work.height}" alt="${esc(work.description)}" loading="lazy"></div>` : ""}
        <h3>${esc(work.work)}</h3>
        <div class="muted">${esc(work.artist)} · ${work.year}</div>
        <p>${esc(connection)}</p>
        <a href="${esc(work.source)}" target="_blank" rel="noopener noreferrer">${esc(work.credit || "Voir l’œuvre sur le site source")} <span aria-hidden="true">↗</span></a>
      </li>`;
    }).join("")}</ul>
  </details>`;
}

let timerId = null, startT = 0;
function header(extra = "") {
  topBar.innerHTML = `<span>🔥 ${S.streak}</span><span class="timer">${extra}</span><span>⭐ ${S.xp}</span>`;
}
function startTimer() {
  startT = Date.now();
  clearInterval(timerId);
  timerId = setInterval(() => {
    const s = Math.floor((Date.now() - startT) / 1000);
    header(`${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")} / 4:00`);
  }, 1000);
}
const stopTimer = () => { clearInterval(timerId); header(); };

function home() {
  stopTimer(); header();
  const ls = allLessons();
  const nextId = (ls.find(l => !S.done.includes(l.id)) || {}).id;
  app.innerHTML = `<h2>Ma frise</h2>
    ${nextId ? '<p class="muted">Termine le quiz pour débloquer la leçon suivante.</p>' : ""}
    ${canSave ? "" : '<p class="fb">Tu peux jouer, mais ta progression ne sera pas sauvegardée sur cet appareil.</p>'}
    <div class="frise">${S.frise.map(f => `<div style="background:${f.color}">${f.year}</div>`).join("") || '<span class="muted">Ta frise se remplit à chaque leçon.</span>'}</div>
    <div class="path">${UNITS.map(u => `
      <div class="unit ${u.lessons.length ? "" : "locked"}" style="background:${u.color}">
        <h3>${esc(u.title)}</h3><small>${esc(u.years)}${u.lessons.length ? "" : " · bientôt"}</small>
        ${u.lessons.map(l => `<button class="lesson" data-id="${l.id}" ${S.done.includes(l.id) || l.id === nextId ? "" : "disabled"}>
          <span class="dot">${S.done.includes(l.id) ? "✓" : "▶"}</span>${esc(l.title)}</button>`).join("")}
      </div>`).join("")}</div>
    <button class="btn ghost" id="diary">📓 Mon carnet d'émotions</button>`;
  app.querySelectorAll(".lesson").forEach(b => b.onclick = () => play(ls.find(l => l.id === b.dataset.id)));
  $("#diary").onclick = diary;
}

function diary() {
  app.innerHTML = `<h2>Carnet d'émotions</h2>` + (S.emotions.map(e =>
    `<div class="fb"><b>${esc(e.work)}</b> <span class="muted">${esc(e.artist)}</span><br>${esc(e.feel)}</div>`).join("") || '<p class="muted">Rien encore.</p>') +
    `<button class="btn primary" id="back">Retour</button>`;
  $("#back").onclick = home;
}

function play(lesson) {
  startTimer();
  const h = lesson.hook;
  const review = shuffle(S.weak.length ? S.weak : allLessons().filter(l => S.done.includes(l.id)).flatMap(l => l.cards))
    .slice(0, 2).map(c => ({ ...c, review: true }));
  const cards = [...lesson.cards, ...review];
  let i = 0, ok = 0, feel = "";
  let weak = [...S.weak];
  const total = cards.length + 2;
  const bar = n => `<div class="bar"><i style="width:${100 * n / total}%"></i></div>`;
  const step = (n, contents) => {
    app.innerHTML = `<button class="btn ghost lesson-back" id="leave">← Retour au parcours</button>${bar(n)}${contents}`;
    $("#leave").onclick = () => { home(); window.scrollTo(0, 0); };
    window.scrollTo(0, 0);
  };
  const sourceLink = text => `<a href="${esc(h.source)}" target="_blank" rel="noopener noreferrer">${esc(text)} <span aria-hidden="true">↗</span></a>`;

  const hook = () => {
    step(0, `${h.image ? `<div class="art"><img id="work-image" width="${h.width}" height="${h.height}" alt="${esc(h.description)}"></div>` : ""}
      <div class="fb art-description" id="work-description"${h.image ? " hidden" : ""}>
        <strong>${h.image ? "L’image n’a pas pu se charger." : "Image non intégrée à cette leçon."}</strong>
        <p>${esc(h.description)}</p>${sourceLink("Voir l’œuvre sur le site source")}
      </div>
      <h3>Qu'est-ce que tu ressens ?</h3>
      <div class="chips">${EMOTIONS.map(e => `<button class="btn${e === feel ? " sel" : ""}">${esc(e)}</button>`).join("")}</div>`);
    const image = $("#work-image");
    if (image) {
      const description = $("#work-description");
      image.onerror = () => {
        image.parentElement.hidden = true;
        description.hidden = false;
      };
      image.src = h.image;
    }
    app.querySelectorAll(".chips .btn").forEach(b => b.onclick = () => {
      feel = b.textContent;
      reveal();
    });
  };
  const reveal = () => {
    step(1, `<h3>${esc(h.work)}</h3><div class="muted">${esc(h.artist)} · ${h.year}</div>
      <div class="fb">Tu as ressenti : ${esc(feel)}</div><p>${esc(h.reveal)}</p>
      ${h.credit ? `<small class="art-description">${sourceLink(h.credit)}</small>` : ""}
      ${h.extra ? `<p class="art-description"><a href="${esc(h.extra.source)}" target="_blank" rel="noopener noreferrer">${esc(h.extra.title)} <span aria-hidden="true">↗</span></a></p>` : ""}
      <button class="btn primary" id="go">Continuer</button>
      <button class="btn ghost" id="revisit">${h.image ? "Revoir l’œuvre" : "Revoir la description"}</button>`);
    $("#go").onclick = next;
    $("#revisit").onclick = hook;
  };
  const next = () => i < cards.length ? card(cards[i]) : end();
  const verdict = (c, good, extraHtml = "") => {
    if (good) { ok++; weak = weak.filter(w => w.q !== c.q); }
    else if (!weak.some(w => w.q === c.q)) weak.push({ ...c, review: undefined });
    app.insertAdjacentHTML("beforeend", `<div class="fb">${good ? "✅ Bien vu !" : "❌ Pas tout à fait."} ${esc(c.e)}</div>${extraHtml}<button class="btn primary" id="nx">Continuer</button>`);
    $("#nx").onclick = () => { i++; next(); };
  };
  const card = c => {
    const head = `${c.review ? '<small class="muted">🔁 Révision</small>' : ""}<h3>${esc(c.q)}</h3>`;
    if (c.t === "qcm" || c.t === "tf") {
      const opts = c.t === "tf" ? ["Vrai", "Faux"] : c.options;
      const ans = c.t === "tf" ? (c.a ? 0 : 1) : c.a;
      step(2 + i, head + opts.map((o, k) => `<button class="btn opt" data-k="${k}">${esc(o)}</button>`).join(""));
      app.querySelectorAll(".opt").forEach(b => b.onclick = () => {
        app.querySelectorAll(".opt").forEach(x => { x.disabled = true; if (+x.dataset.k === ans) x.classList.add("ok"); });
        if (+b.dataset.k !== ans) b.classList.add("ko");
        verdict(c, +b.dataset.k === ans);
      });
    } else if (c.t === "order") {
      const items = shuffle(c.items), picked = [];
      step(2 + i, head + `<p class="muted">Touche dans l'ordre, du plus ancien au plus récent.</p>` +
        items.map((it, k) => `<button class="btn opt" data-k="${k}">${esc(it[0])}</button>`).join(""));
      app.querySelectorAll(".opt").forEach(b => b.onclick = () => {
        b.disabled = true; b.classList.add("sel"); picked.push(items[+b.dataset.k]);
        b.textContent = `${picked.length}. ${b.textContent}`;
        if (picked.length === items.length) {
          const good = picked.every((p, k) => p === c.items[k]);
          verdict(c, good, `<div class="fb">${c.items.map(x => `${esc(x[1])} · ${esc(x[0])}`).join("<br>")}</div>`);
        }
      });
    } else if (c.t === "match") {
      const rights = shuffle(c.pairs.map(p => p[1]));
      let left = null, right = null, done = 0, errors = 0;
      step(2 + i, head + `<div class="chips"><div>${c.pairs.map(p => `<button class="btn L" data-v="${esc(p[0])}">${esc(p[0])}</button>`).join('<div style="height:10px"></div>')}</div>
        <div>${rights.map(r => `<button class="btn R" data-v="${esc(r)}">${esc(r)}</button>`).join('<div style="height:10px"></div>')}</div></div>`);
      const pick = (b, side) => {
        app.querySelectorAll("." + side).forEach(x => x.classList.remove("sel"));
        b.classList.add("sel"); if (side === "L") left = b; else right = b;
        if (!left || !right) return;
        const good = c.pairs.some(p => esc(p[0]) === left.dataset.v && esc(p[1]) === right.dataset.v);
        if (good) { [left, right].forEach(x => { x.disabled = true; x.className = "btn ok"; }); done++; }
        else { errors++; [left, right].forEach(x => x.classList.remove("sel")); }
        left = right = null;
        if (done === c.pairs.length) verdict(c, errors === 0);
      };
      app.querySelectorAll(".L").forEach(b => b.onclick = () => pick(b, "L"));
      app.querySelectorAll(".R").forEach(b => b.onclick = () => pick(b, "R"));
    }
  };
  const end = () => {
    const first = !S.done.includes(lesson.id);
    const gain = 10 + ok * 5;
    S.emotions.push({ work: h.work, artist: h.artist, feel });
    S.weak = weak;
    if (first) { S.done.push(lesson.id); S.frise.push({ year: lesson.hook.year, color: lesson.unit.color }); S.frise.sort((a, b) => a.year - b.year); }
    S.xp += gain;
    if (S.last !== today()) {
      const y = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
      S.streak = S.last === y ? S.streak + 1 : 1; S.last = today();
    }
    save();
    const nextLesson = allLessons().find(l => !S.done.includes(l.id));
    const secs = Math.round((Date.now() - startT) / 1000);
    stopTimer();
    app.innerHTML = `<h2>Bravo ! 🎉</h2><div class="fb">${ok}/${cards.length} réussies · +${gain} XP · ${Math.floor(secs / 60)} min ${secs % 60} s</div>
      <p>Ta frise s'enrichit : <b>${lesson.hook.year}</b> — ${esc(lesson.hook.work)}.</p>
      <div class="frise">${S.frise.map(f => `<div style="background:${f.color}">${f.year}</div>`).join("")}</div>
      ${nextLesson ? `<button class="btn primary" id="next-lesson">Leçon suivante : ${esc(nextLesson.title)} →</button>` : ""}
      <button class="btn ${nextLesson ? "ghost" : "primary"}" id="home">Retour au parcours</button>
      ${relatedGallery(lesson)}`;
    window.scrollTo(0, 0);
    if (nextLesson) $("#next-lesson").onclick = () => play(nextLesson);
    $("#home").onclick = () => { home(); window.scrollTo(0, 0); };
  };
  hook();
}

home();
if ("serviceWorker" in navigator && location.protocol !== "file:") {
  navigator.serviceWorker.register("sw.js").catch(error =>
    console.warn("Ma frise : mode hors ligne indisponible.", error));
}
