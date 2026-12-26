const $ = s => document.querySelector(s);
const app = $("#app"), topBar = $("#top");
const KEY = "frise-save";
const S = { done: [], xp: 0, streak: 0, last: "", emotions: [], frise: [], weak: [], stars: {} };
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
const lessons = UNITS.flatMap(u => u.lessons.map(l => ({ ...l, unit: u })));
const done = l => S.done.includes(l.id);
const upcoming = () => lessons.find(l => !done(l));
const collection = () => lessons.filter(done).sort((a, b) => a.hook.year - b.hook.year);
const number = n => String(n).padStart(2, "0");
const icon = name => `<svg class="icon ${name}" aria-hidden="true"><use href="#i-${name}"/></svg>`;
const stars = n => `<span class="stars" aria-label="${n} sur 3 étoiles">${[1,2,3].map(k => `<span class="${k <= n ? "earned" : ""}">${icon("star")}</span>`).join("")}</span>`;
const warning = () => canSave ? "" : '<p class="fb ko">Tu peux jouer, mais ta progression ne sera pas sauvegardée sur cet appareil.</p>';

function relatedGallery(lesson) {
  const works = new Map(lessons.map(l => [l.id, l.hook]));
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

let timerId;
function header(active = "path", wide = false) {
  clearInterval(timerId);
  const tabs = [["path", "Parcours", home], ["grid", "Collection", showCollection], ["book", "Carnet", diary]];
  topBar.innerHTML = `<div class="shell">
    <button class="brand">${icon("burst")}Ma frise</button>
    ${active ? `<nav>${tabs.map(([id, label]) => `<button id="${id}" ${active === id ? 'aria-current="page"' : ""}>${icon(id)}${label}</button>`).join("")}</nav>` : '<span class="timer">0:00</span>'}
    <div class="stats"><span title="Jours de suite" aria-label="${S.streak} jours de suite">${icon("fire")}${S.streak}</span>
      <span>${icon("bolt")}${S.xp} XP</span></div></div>`;
  $(".brand").onclick = home;
  if (active) tabs.forEach(([id, , action]) => $("#" + id).onclick = action);
  app.className = wide ? "wide" : "";
  window.scrollTo(0, 0);
}

function challengeButton() {
  return `<button class="btn challenge" id="challenge">${icon("bolt")}Défi chronologique ${icon("arrow")}</button>`;
}

function home() {
  header("path", true);
  const next = upcoming(), count = collection().length;
  const u = next ? next.unit : UNITS[0];
  app.innerHTML = `${warning()}
    <section class="hero ${u.id === "u1" ? "dada" : ""}">
      <div class="hero-copy">
        <div class="eyebrow"><span>${next ? `Chapitre ${number(UNITS.indexOf(u) + 1)}` : "Parcours terminé"}</span>${next ? esc(u.years) : `${count} œuvres`}</div>
        <h1 class="${u.title.length > 12 ? "long" : ""}">${next ? esc(u.title) : "Bravo !"}</h1>
        <p>${next ? `<b>Niveau ${lessons.indexOf(next) + 1}</b> · ${esc(next.title)}` : "Ta frise est complète. À toi de replacer les œuvres !"}</p>
        ${next ? `<button class="btn primary" id="start">${count ? "Continuer" : "Commencer"} ${icon("arrow")}</button>` : challengeButton()}
      </div>
      <img src="images/${u.id === "u1" ? "dada" : u.id}.webp" alt="">
    </section>
    <div class="section-title"><h2>Les chapitres</h2>
      <div class="progress">${count} / ${lessons.length} niveaux <div class="bar"><i style="width:${100 * count / lessons.length}%"></i></div></div>
    </div>
    <div class="path">${UNITS.map((unit, i) => {
      const completed = unit.lessons.filter(done).length;
      const locked = !completed && unit !== next?.unit;
      const status = locked ? "lock" : completed === unit.lessons.length ? "check" : "arrow";
      return `<button class="unit ${status}" ${locked ? "disabled" : ""}>
        <img src="images/${unit.id}.webp" alt="">
        <span class="index">${number(i + 1)}</span><span class="status">${icon(status)}</span>
        <strong>${esc(unit.title)}</strong>
        <span class="meta">${esc(unit.years)}<span>${completed} / ${unit.lessons.length} niveaux</span></span>
      </button>`;
    }).join("")}</div>
    <small class="muted">Termine chaque niveau pour débloquer le suivant.</small>`;
  if (next) $("#start").onclick = () => play(next);
  else $("#challenge").onclick = challenge;
  app.querySelectorAll(".unit").forEach((b, i) => b.onclick = () => chapter(UNITS[i]));
}

function chapter(unit) {
  header();
  app.innerHTML = `<button class="back" id="back">← Parcours</button>
    <img class="cover" src="images/${unit.id}.webp" alt="">
    <div class="muted">Chapitre ${number(UNITS.indexOf(unit) + 1)} · ${esc(unit.years)}</div>
    <h1>${esc(unit.title)}</h1>${lessons.filter(l => l.unit === unit).map(l => `
      <button class="btn lesson" data-id="${l.id}" ${done(l) || l === upcoming() ? "" : "disabled"}>
        <span class="index">${number(lessons.indexOf(l) + 1)}</span>${esc(l.title)}
        ${S.stars[l.id] ? stars(S.stars[l.id]) : icon(done(l) ? "check" : l === upcoming() ? "arrow" : "lock")}
      </button>`).join("")}`;
  $("#back").onclick = home;
  bindLessons();
}

function bindLessons() {
  app.querySelectorAll(".lesson").forEach(b => b.onclick = () => play(lessons.find(l => l.id === b.dataset.id)));
}

function showCollection() {
  header("grid");
  const works = collection();
  app.innerHTML = `<h1>Ma collection</h1>
    ${works.length < 3 ? `<p>Termine trois niveaux pour débloquer le défi chronologique (${works.length}/3).</p>` : challengeButton()}
    <div class="timeline">${works.map(l => `<button class="lesson" data-id="${l.id}">
      <b>${l.hook.year}</b><span>${esc(l.hook.work)}<small>${esc(l.hook.artist)}</small></span>
      ${S.stars[l.id] ? stars(S.stars[l.id]) : icon("check")}</button>`).join("")}</div>
    <button class="btn ghost" id="back">Retour au parcours</button>`;
  if (works.length >= 3) $("#challenge").onclick = challenge;
  $("#back").onclick = home;
  bindLessons();
}

function diary() {
  header("book");
  app.innerHTML = `<h1>Carnet d’émotions</h1>` + (S.emotions.slice().reverse().map(e =>
    `<div class="fb"><b>${esc(e.work)}</b> <span class="muted">${esc(e.artist)}</span><br>${esc(e.feel)}</div>`).join("") || '<p>Choisis une émotion devant une œuvre et termine le niveau pour la retrouver ici.</p>') +
    `<button class="btn ghost" id="back">Retour au parcours</button>`;
  $("#back").onclick = home;
}

function placement(target, pool) {
  const [a, b] = shuffle(pool.filter(l => l !== target)).slice(0, 2)
    .map(l => l.hook).sort((x, y) => x.year - y.year);
  const h = target.hook;
  return { t: "place", q: h.quizTitle || h.work, artist: h.artist, anchors: [a, b],
    a: h.year < a.year ? 0 : h.year < b.year ? 1 : 2,
    e: `${h.work} date de ${h.year}.` };
}

function challenge() {
  const pool = collection();
  runQuiz(null, shuffle(pool).slice(0, 5).map(l => placement(l, pool)));
}

const sameCard = (a, b) => a.q === b.q && JSON.stringify(a.items) === JSON.stringify(b.items);
function play(lesson) {
  const previous = collection().filter(l => l !== lesson);
  const candidates = previous.flatMap(l => l.cards);
  const missed = candidates.filter(c => S.weak.some(w => sameCard(w, c)));
  const review = shuffle(missed.length ? missed : candidates)
    .slice(0, previous.length >= 2 ? 1 : 2).map(c => ({ ...c, review: true }));
  const cards = [...lesson.cards, ...review];
  if (previous.length >= 2) cards.push(placement(lesson, previous));
  runQuiz(lesson, cards);
}

function runQuiz(lesson, cards) {
  header(null);
  const startT = Date.now();
  timerId = setInterval(() => {
    const s = Math.floor((Date.now() - startT) / 1000);
    $(".timer").textContent = `${Math.floor(s / 60)}:${number(s % 60)}`;
  }, 1000);
  const h = lesson?.hook;
  let i = 0, ok = 0, feel = "", combo = 0, bonus = 0;
  let weak = [...S.weak];
  const intro = lesson ? 2 : 0;
  const total = cards.length + intro;
  const bar = n => `<div class="bar"><i style="width:${100 * n / total}%"></i></div>`;
  const step = (n, contents) => {
    app.innerHTML = `<div class="round"><button class="back" id="leave">← Quitter</button>
      <b>${lesson ? `Niveau ${lessons.indexOf(lesson) + 1}` : "Défi chrono"}</b>
      <span>${n + 1} / ${total}</span></div>${bar(n + 1)}${contents}`;
    $("#leave").onclick = lesson ? home : showCollection;
    window.scrollTo(0, 0);
  };
  const sourceLink = text => `<a href="${esc(h.source)}" target="_blank" rel="noopener noreferrer">${esc(text)} <span aria-hidden="true">↗</span></a>`;

  const hook = () => {
    step(0, `${h.image ? `<div class="art"><img id="work-image" width="${h.width}" height="${h.height}" alt="${esc(h.description)}"></div>` : ""}
      <div class="fb art-description" id="work-description"${h.image ? " hidden" : ""}>
        ${h.image ? "<strong>L’image n’a pas pu se charger.</strong>" : `
          <img class="illustration" src="images/${h.illustration || lesson.id}.webp" alt="">
          <small>Illustration du niveau · Imagine la scène…</small>`}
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
    combo = good ? combo + 1 : 0;
    if (combo >= 2) bonus += 2;
    if (good) { ok++; weak = weak.filter(w => !sameCard(w, c)); }
    else if (c.t !== "place" && !weak.some(w => sameCard(w, c))) weak.push({ ...c, review: undefined });
    app.insertAdjacentHTML("beforeend", `<div role="status" class="fb feedback ${good ? "ok" : "ko"}">
      <b>${good ? "Bien vu ! +5 XP" : "Pas tout à fait."}${combo >= 2 ? ` · Série de ${combo} ! +2 XP` : ""}</b>
      ${esc(c.e)}</div>${extraHtml}<button class="btn primary" id="nx">${i + 1 === cards.length ? "Voir mon score" : "Continuer"} ${icon("arrow")}</button>`);
    $("#nx").onclick = () => { i++; next(); };
    $("#nx").focus({ preventScroll: true });
    $("#nx").scrollIntoView({ block: "nearest" });
  };
  const card = c => {
    const head = `${c.review ? '<small class="muted">Révision</small>' : ""}<h2>${esc(c.q)}</h2>`;
    if (["qcm", "tf", "place"].includes(c.t)) {
      const opts = c.t === "tf" ? ["Vrai", "Faux"] : c.options;
      const ans = c.t === "tf" ? (c.a ? 0 : 1) : c.a;
      const option = (text, k) => `<button class="btn opt" data-k="${k}">${esc(text)}</button>`;
      if (c.t === "place") {
        const [a, b] = c.anchors;
        const anchor = work => `<div class="anchor"><b>${work.year}</b>${esc(work.work)}</div>`;
        step(intro + i, `<h2>Où placer cette œuvre ?</h2><div class="target"><strong>${esc(c.q)}</strong>${esc(c.artist)}</div>
          <div class="slots">${option("Avant", 0)}${anchor(a)}${option("Entre les deux", 1)}${anchor(b)}${option("Après", 2)}</div>`);
      } else {
        const choices = opts.map(option);
        step(intro + i, head + (c.t === "tf" ? choices : shuffle(choices)).join(""));
      }
      app.querySelectorAll(".opt").forEach(b => b.onclick = () => {
        app.querySelectorAll(".opt").forEach(x => { x.disabled = true; if (+x.dataset.k === ans) x.classList.add("ok"); });
        if (+b.dataset.k !== ans) b.classList.add("ko");
        verdict(c, +b.dataset.k === ans);
      });
    } else if (c.t === "order") {
      const items = shuffle(c.items), picked = [];
      step(intro + i, head + `<p class="muted">Touche dans l'ordre, du plus ancien au plus récent.</p>` +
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
      const column = (values, side) => `<div>${values.map(v => `<button class="btn ${side}" data-v="${esc(v)}">${esc(v)}</button>`).join("")}</div>`;
      step(intro + i, head + `<div class="chips pairs">${column(c.pairs.map(p => p[0]), "L")}${column(rights, "R")}</div>
        <span class="muted" id="pair-status" role="status">Choisis un élément dans chaque colonne.</span>`);
      const pick = (b, side) => {
        app.querySelectorAll("." + side).forEach(x => x.classList.remove("sel"));
        b.classList.add("sel"); if (side === "L") left = b; else right = b;
        if (!left || !right) return;
        const good = c.pairs.some(p => p[0] === left.dataset.v && p[1] === right.dataset.v);
        if (good) {
          [left, right].forEach(x => { x.disabled = true; x.className = "btn ok"; });
          $("#pair-status").textContent = `${++done} / ${c.pairs.length} paires trouvées`;
        } else {
          errors++;
          $("#pair-status").textContent = `${left.dataset.v} et ${right.dataset.v} ne vont pas ensemble. Réessaie !`;
          [left, right].forEach(x => x.classList.remove("sel"));
        }
        left = right = null;
        if (done === c.pairs.length) verdict(c, errors === 0);
      };
      app.querySelectorAll(".L").forEach(b => b.onclick = () => pick(b, "L"));
      app.querySelectorAll(".R").forEach(b => b.onclick = () => pick(b, "R"));
    }
  };
  const end = () => {
    const first = lesson && !done(lesson);
    const gain = (lesson ? 10 : 0) + ok * 5 + bonus;
    const rating = ok === cards.length ? 3 : ok * 3 >= cards.length * 2 ? 2 : ok ? 1 : 0;
    if (lesson) {
      S.stars[lesson.id] = Math.max(rating, S.stars[lesson.id] || 0);
      S.emotions.push({ work: h.work, artist: h.artist, feel });
      S.weak = weak;
      if (first) {
        S.done.push(lesson.id);
        S.frise.push({ year: h.year, color: lesson.unit.color });
        S.frise.sort((a, b) => a.year - b.year);
      }
    }
    S.xp += gain;
    if (S.last !== today()) {
      const y = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
      S.streak = S.last === y ? S.streak + 1 : 1; S.last = today();
    }
    save();
    const nextLesson = lesson && upcoming();
    const secs = Math.round((Date.now() - startT) / 1000);
    header(lesson ? "path" : "grid");
    app.innerHTML = `${warning()}<section class="result">
      ${stars(rating)}<h1>${first && !nextLesson ? "Frise complète !" : rating === 3 ? "Sans faute !" : lesson ? "Niveau terminé" : "Défi terminé"}</h1>
      <b>${ok} / ${cards.length} réussies · +${gain} XP · ${Math.floor(secs / 60)} min ${secs % 60} s</b>
      ${bonus ? `<small>dont ${bonus} XP de bonus de série</small>` : ""}</section>
      ${lesson ? `<p>${first ? "Dans ta collection :" : "Œuvre revue :"} <b>${h.year}</b> — ${esc(h.work)}</p>` : ""}
      ${first && collection().length === 3 ? "<b>Défi chronologique débloqué dans ta collection !</b>" : ""}
      ${nextLesson ? `<button class="btn primary" id="next-lesson">Niveau suivant : ${esc(nextLesson.title)} ${icon("arrow")}</button>` : challengeButton()}
      ${lesson ? '<button class="btn ghost" id="again">Rejouer ce niveau</button>' : ""}
      <button class="btn ghost" id="home">Retour au parcours</button>
      ${lesson ? relatedGallery(lesson) : ""}`;
    if (nextLesson) $("#next-lesson").onclick = () => play(nextLesson);
    else $("#challenge").onclick = challenge;
    if (lesson) $("#again").onclick = () => play(lesson);
    $("#home").onclick = home;
  };
  if (lesson) hook();
  else next();
}

home();
if ("serviceWorker" in navigator && location.protocol !== "file:") {
  navigator.serviceWorker.register("sw.js").catch(error =>
    console.warn("Ma frise : mode hors ligne indisponible.", error));
}
