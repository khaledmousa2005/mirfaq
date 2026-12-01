(function () {
function mfGetText(u){return new Promise(function(res,rej){var x=new XMLHttpRequest();x.open("GET",u);x.onload=function(){(x.status===200||x.status===0)&&x.responseText?res(x.responseText):rej(new Error("load "+u))};x.onerror=rej;x.send()})}
  let BAS = "";
  const KEY = "mirfaq.quranMark", SZ = "mirfaq.quranSize";
  let AY = null; // AY[s] = [ayah texts]
  const $ = (i) => document.getElementById(i);
  const strip = (s) => s.replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, "").replace(/[ٱأإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه");
  const ar = (n) => String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]);
  function load() {
    if (AY) return Promise.resolve();
    return mfGetText("data/quran-uthmani.txt").then((t) => {
      AY = [];
      t.split("\n").forEach((l) => { const m = l.match(/^(\d+)\|(\d+)\|(.*)$/); if (m) { (AY[+m[1]] = AY[+m[1]] || [])[+m[2]] = m[3]; } });
      BAS = AY[1][1];
    });
  }
  function mark() { try { return JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { return null; } }
  function drawList(filter) {
    const box = $("q-surahs"); box.innerHTML = "";
    const f = strip(filter || "");
    MF_SURAHS.forEach((n, i) => {
      if (f && !strip(n).includes(f) && String(i + 1) !== f) return;
      const a = document.createElement("a"); a.className = "q-s"; a.href = "#s=" + (i + 1);
      const num = document.createElement("span"); num.className = "name-n"; num.textContent = i + 1;
      const t = document.createElement("strong"); t.textContent = "سورة " + n;
      a.append(num, t); box.appendChild(a);
    });
  }
  function resume() {
    const m = mark(), el = $("q-resume");
    if (!m) { el.style.display = "none"; return; }
    el.style.display = ""; el.innerHTML = ""; const a = document.createElement("a"); a.href = "#s=" + m.s + "&a=" + m.a;
    a.textContent = "متابعة القراءة: سورة " + MF_SURAHS[m.s - 1] + " — آية " + ar(m.a); el.appendChild(a);
  }
  function search(q) {
    const out = $("q-results"); out.innerHTML = ""; const f = strip(q.trim());
    if (f.length < 3 || !AY) return;
    let n = 0;
    for (let s = 1; s <= 114 && n < 40; s++) for (let a = 1; a < AY[s].length && n < 40; a++) {
      if (strip(AY[s][a]).includes(f)) {
        n++; const d = document.createElement("a"); d.className = "q-hit"; d.href = "#s=" + s + "&a=" + a;
        const b = document.createElement("small"); b.textContent = "سورة " + MF_SURAHS[s - 1] + " : " + ar(a);
        const t = document.createElement("div"); t.className = "q-hit-t"; t.textContent = AY[s][a];
        d.append(b, t); out.appendChild(d);
      }
    }
    if (!n) { const p = document.createElement("p"); p.className = "cal-note"; p.textContent = "لا نتائج في الآيات"; out.appendChild(p); }
  }
  function read(s, a) {
    $("q-list-view").style.display = "none"; $("q-read-view").style.display = "";
    $("q-title").textContent = "سورة " + MF_SURAHS[s - 1];
    const ays = AY[s]; let first = ays[1], bas = "";
    if (s !== 1 && s !== 9 && first.startsWith(BAS)) { bas = BAS; }
    $("q-basmala").textContent = bas;
    const box = $("q-text"); box.innerHTML = ""; box.setAttribute("data-noi18n", "1"); box.setAttribute("dir", "rtl");
    const frag = document.createDocumentFragment();
    for (let i = 1; i < ays.length; i++) {
      let t = ays[i]; if (i === 1 && bas) t = t.slice(BAS.length).trim();
      const sp = document.createElement("span"); sp.className = "q-ay"; sp.id = "a" + i;
      sp.appendChild(document.createTextNode(t + " "));
      const e = document.createElement("span"); e.className = "q-end"; e.textContent = "\uFD3F" + ar(i) + "\uFD3E"; sp.appendChild(e);
      sp.appendChild(document.createTextNode(" "));
      sp.dataset.a = i;
      frag.appendChild(sp);
    }
    box.appendChild(frag);
    box.onclick = (ev) => { const sp = ev.target.closest && ev.target.closest(".q-ay"); if (!sp) return; const i = +sp.dataset.a; localStorage.setItem(KEY, JSON.stringify({ s, a: i })); const old = box.querySelector(".q-ay.marked"); if (old) old.classList.remove("marked"); sp.classList.add("marked"); };
    const m = mark(); if (m && m.s === s) { const el = $("a" + m.a); if (el) el.classList.add("marked"); }
    $("q-prev").style.visibility = s > 1 ? "" : "hidden"; $("q-next").style.visibility = s < 114 ? "" : "hidden";
    $("q-prev").onclick = () => { location.hash = "s=" + (s - 1); }; $("q-next").onclick = () => { location.hash = "s=" + (s + 1); };
    window.scrollTo(0, 0);
    if (a) { const el = $("a" + a); if (el) { el.scrollIntoView({ block: "center" }); el.classList.add("flash"); } }
  }
  function route() {
    const h = new URLSearchParams(location.hash.slice(1)); const s = +h.get("s");
    if (s >= 1 && s <= 114) load().then(() => read(s, +h.get("a") || 0));
    else { $("q-read-view").style.display = "none"; $("q-list-view").style.display = ""; resume(); }
  }
  document.addEventListener("DOMContentLoaded", () => {
    const size = +(localStorage.getItem(SZ) || 30);
    const setSize = (v) => { v = Math.max(20, Math.min(54, v)); localStorage.setItem(SZ, v); $("q-text").style.fontSize = v + "px"; };
    setSize(size);
    $("q-plus").onclick = () => setSize(+(localStorage.getItem(SZ)) + 3); $("q-minus").onclick = () => setSize(+(localStorage.getItem(SZ)) - 3);
    $("q-back").onclick = () => { history.pushState("", "", location.pathname); route(); };
    drawList(); load();
    $("q-search").addEventListener("input", (e) => { drawList(e.target.value); load().then(() => search(e.target.value)); });
    window.addEventListener("hashchange", route); route();
  });
})();
