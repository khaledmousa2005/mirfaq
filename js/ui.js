/* =========================================
   مِرفاق UI: نوافذ واختيارات بتصميم التطبيق بدل نوافذ المتصفح والنظام
   - select  -> ورقة اختيار سفلية
   - input date/time/datetime-local -> منتقي بعجلات
   - alert/confirm/prompt -> نوافذ التطبيق
========================================= */
(function () {
  if (window.mfUI) return;
  const css = `
.mfui-back{position:fixed;inset:0;background:rgba(3,20,16,.55);z-index:9998;opacity:0;transition:opacity .18s;display:flex;align-items:flex-end;justify-content:center}
.mfui-back.open{opacity:1}
.mfui-sheet{width:100%;max-width:560px;max-height:78vh;background:var(--card-solid,#fffdf8);color:var(--text,#12332b);border-radius:22px 22px 0 0;box-shadow:0 -10px 40px rgba(0,0,0,.3);display:flex;flex-direction:column;transform:translateY(40px);transition:transform .2s;padding-bottom:env(safe-area-inset-bottom,0)}
.mfui-back.open .mfui-sheet{transform:none}
body.dark .mfui-sheet{background:#0c2a25;color:#f3ecd8}
.mfui-grip{width:44px;height:5px;border-radius:3px;background:rgba(128,128,128,.4);margin:10px auto 4px}
.mfui-title{font-weight:800;text-align:center;padding:6px 16px 10px;font-size:1.05rem;color:#0b6b4f}
body.dark .mfui-title{color:#e6c878}
.mfui-list{overflow:auto;padding:0 10px 14px;-webkit-overflow-scrolling:touch}
.mfui-gh{font-size:.8rem;opacity:.7;padding:10px 12px 4px;font-weight:700}
.mfui-opt{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;text-align:start;background:none;border:0;border-radius:14px;padding:13px 14px;font:inherit;color:inherit;cursor:pointer}
.mfui-opt:active{background:rgba(201,162,74,.2)}
.mfui-opt.sel{background:rgba(11,107,79,.12);font-weight:800}
body.dark .mfui-opt.sel{background:rgba(230,200,120,.15)}
.mfui-opt .ck{width:20px;height:20px;border-radius:50%;border:2px solid rgba(128,128,128,.5);flex:none}
.mfui-opt.sel .ck{border-color:#c9a24a;background:radial-gradient(#c9a24a 45%,transparent 50%)}
.mfui-opt[disabled]{opacity:.4}
.mfui-btn{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;box-sizing:border-box;margin:4px 0 12px;padding:12px 14px;border-radius:12px;border:1.5px solid rgba(128,128,128,.4);background:var(--card-solid,#fff);color:inherit;font:inherit;cursor:pointer;text-align:start}
body.dark .mfui-btn{background:rgba(255,255,255,.06)}
.mfui-btn:after{content:"";width:8px;height:8px;border-inline-end:2px solid #0b6b4f;border-bottom:2px solid #0b6b4f;transform:rotate(45deg);flex:none;margin-top:-4px}
.mfui-btn:disabled{opacity:.5}
.mfui-dlg{align-items:center;padding:20px}
.mfui-dlg .mfui-sheet{border-radius:22px;max-width:380px;transform:scale(.94);padding:20px 18px 16px}
.mfui-dlg.open .mfui-sheet{transform:none}
.mfui-msg{line-height:1.9;text-align:center;margin:6px 0 16px;white-space:pre-line}
.mfui-acts{display:flex;gap:10px}
.mfui-acts button{flex:1;padding:12px;border-radius:12px;border:0;font:inherit;font-weight:800;cursor:pointer}
.mfui-ok{background:#0b6b4f;color:#fff}
.mfui-ok.danger{background:#b3261e}
.mfui-no{background:rgba(128,128,128,.2);color:inherit}
.mfui-inp{width:100%;box-sizing:border-box;padding:12px;border-radius:12px;border:1.5px solid rgba(128,128,128,.4);font:inherit;margin-bottom:14px;background:transparent;color:inherit;text-align:center}
.mfui-wheels{display:flex;gap:6px;padding:0 10px;direction:ltr}
.mfui-col{flex:1;height:200px;overflow:auto;scroll-snap-type:y mandatory;text-align:center;border-radius:12px;background:rgba(128,128,128,.08);-webkit-overflow-scrolling:touch;padding:80px 0}
.mfui-col div{height:40px;line-height:40px;scroll-snap-align:center;font-size:1.15rem;opacity:.5}
.mfui-col div.on{opacity:1;font-weight:800;color:#0b6b4f}
body.dark .mfui-col div.on{color:#e6c878}
.mfui-acts.pad{padding:12px 14px 14px}
`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  const T = (s) => (typeof window.T === "function" ? window.T(s) : s);
  const digits = (x) => (typeof arDigits === "function" ? arDigits(x) : String(x));
  let openCount = 0;
  function backdrop(cls) {
    const b = document.createElement("div"); b.className = "mfui-back " + (cls || "");
    document.body.appendChild(b); requestAnimationFrame(() => b.classList.add("open")); openCount++;
    return b;
  }
  function close(b, done) { b.classList.remove("open"); openCount--; setTimeout(() => { b.remove(); if (done) done(); }, 190); }

  // ---------- حوارات ----------
  function dialog(msg, o) {
    o = o || {};
    return new Promise((res) => {
      const b = backdrop("mfui-dlg");
      const p = document.createElement("div"); p.className = "mfui-sheet"; p.setAttribute("role", "dialog");
      p.innerHTML = (o.title ? '<div class="mfui-title">' + o.title + "</div>" : "") + '<div class="mfui-msg"></div>' + (o.prompt ? '<input class="mfui-inp" type="text">' : "") + '<div class="mfui-acts"></div>';
      p.querySelector(".mfui-msg").textContent = msg;
      const inp = p.querySelector(".mfui-inp"); if (inp) inp.value = o.value || "";
      const acts = p.querySelector(".mfui-acts");
      const done = (v) => close(b, () => res(v));
      if (o.cancel !== false && o.confirm) { const n = document.createElement("button"); n.className = "mfui-no"; n.textContent = o.cancelText || "إلغاء"; n.onclick = () => done(o.prompt ? null : false); acts.appendChild(n); }
      const k = document.createElement("button"); k.className = "mfui-ok" + (o.danger ? " danger" : ""); k.textContent = o.okText || (o.confirm ? "متابعة" : "حسناً");
      k.onclick = () => done(o.prompt ? inp.value : true); acts.appendChild(k);
      b.addEventListener("click", (e) => { if (e.target === b && o.confirm) done(o.prompt ? null : false); });
      b.appendChild(p); if (inp) setTimeout(() => inp.focus(), 250);
    });
  }
  const mfUI = {
    alert: (m, o) => dialog(m, Object.assign({}, o)),
    confirm: (m, o) => dialog(m, Object.assign({ confirm: true }, o)),
    prompt: (m, v, o) => dialog(m, Object.assign({ confirm: true, prompt: true, value: v }, o)),
  };
  window.mfUI = mfUI;
  window.alert = (m) => { mfUI.alert(String(m)); };

  // ---------- ورقة الاختيار لـ <select> ----------
  function labelOf(sel) {
    if (sel.id) { const l = document.querySelector('label[for="' + sel.id + '"]'); if (l) return l.textContent.replace(/[:：]\s*$/, "").trim(); }
    return sel.getAttribute("aria-label") || sel.title || "اختر";
  }
  function selText(sel) { const o = sel.options[sel.selectedIndex]; return o ? o.textContent : ""; }
  function refresh(sel) { if (sel.__mfBtn) { sel.__mfBtn.firstChild.textContent = selText(sel); sel.__mfBtn.disabled = sel.disabled; } }
  function openSheet(sel) {
    const b = backdrop();
    const p = document.createElement("div"); p.className = "mfui-sheet";
    p.innerHTML = '<div class="mfui-grip"></div><div class="mfui-title"></div><div class="mfui-list"></div>';
    p.querySelector(".mfui-title").textContent = labelOf(sel);
    const list = p.querySelector(".mfui-list");
    const add = (o, i) => {
      const r = document.createElement("button"); r.type = "button"; r.className = "mfui-opt" + (i === sel.selectedIndex ? " sel" : "");
      r.innerHTML = "<span></span><i class='ck'></i>"; r.firstChild.textContent = o.textContent; r.disabled = o.disabled;
      r.onclick = () => { setVal(sel, i); close(b); };
      list.appendChild(r); if (i === sel.selectedIndex) setTimeout(() => r.scrollIntoView({ block: "center" }), 60);
    };
    let idx = 0;
    Array.from(sel.children).forEach((c) => {
      if (c.tagName === "OPTGROUP") { const g = document.createElement("div"); g.className = "mfui-gh"; g.textContent = c.label; list.appendChild(g); Array.from(c.children).forEach((o) => add(o, idx++)); }
      else if (c.tagName === "OPTION") add(c, idx++);
    });
    b.addEventListener("click", (e) => { if (e.target === b) close(b); });
    b.appendChild(p);
  }
  const selIdx = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "selectedIndex");
  const selVal = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "value");
  function setVal(sel, i) { selIdx.set.call(sel, i); refresh(sel); sel.dispatchEvent(new Event("input", { bubbles: true })); sel.dispatchEvent(new Event("change", { bubbles: true })); }
  Object.defineProperty(HTMLSelectElement.prototype, "value", { get() { return selVal.get.call(this); }, set(v) { selVal.set.call(this, v); refresh(this); }, configurable: true });
  Object.defineProperty(HTMLSelectElement.prototype, "selectedIndex", { get() { return selIdx.get.call(this); }, set(v) { selIdx.set.call(this, v); refresh(this); }, configurable: true });
  function enhanceSelect(sel) {
    if (sel.__mfBtn || sel.multiple) return;
    const btn = document.createElement("button"); btn.type = "button"; btn.className = "mfui-btn"; btn.appendChild(document.createElement("span"));
    btn.addEventListener("click", () => openSheet(sel));
    sel.style.display = "none"; sel.insertAdjacentElement("afterend", btn); sel.__mfBtn = btn;
    new MutationObserver(() => refresh(sel)).observe(sel, { childList: true, subtree: true, attributes: true, attributeFilter: ["disabled"] });
    refresh(sel);
  }

  // ---------- منتقي التاريخ والوقت بعجلات ----------
  function col(vals, cur, fmt) {
    const c = document.createElement("div"); c.className = "mfui-col";
    vals.forEach((v) => { const d = document.createElement("div"); d.dataset.v = v; d.textContent = fmt ? fmt(v) : v; if (v === cur) d.classList.add("on"); c.appendChild(d); });
    setTimeout(() => { const i = Math.max(0, vals.indexOf(cur)); c.scrollTop = i * 40; }, 40);
    let tm; c.addEventListener("scroll", () => { clearTimeout(tm); tm = setTimeout(() => { const i = Math.max(0, Math.min(vals.length - 1, Math.round(c.scrollTop / 40))); c.scrollTo({ top: i * 40, behavior: "smooth" }); Array.from(c.children).forEach((x, k) => x.classList.toggle("on", k === i)); }, 90); });
    c.get = () => { const i = Math.max(0, Math.min(vals.length - 1, Math.round(c.scrollTop / 40))); return vals[i]; };
    return c;
  }
  const p2 = (n) => String(n).padStart(2, "0");
  function openDT(inp) {
    const type = inp.type === "text" ? inp.dataset.mfType : inp.dataset.mfType;
    const now = new Date(); let y = now.getFullYear(), mo = now.getMonth() + 1, d = now.getDate(), h = now.getHours(), mi = now.getMinutes();
    const v = inp.value;
    let m;
    if (v && (m = v.match(/^(\d{4})-(\d\d)-(\d\d)/))) { y = +m[1]; mo = +m[2]; d = +m[3]; }
    if (v && (m = v.match(/(\d\d):(\d\d)$/))) { h = +m[1]; mi = +m[2]; }
    const b = backdrop(); const p = document.createElement("div"); p.className = "mfui-sheet";
    p.innerHTML = '<div class="mfui-grip"></div><div class="mfui-title"></div><div class="mfui-wheels"></div><div class="mfui-acts pad"></div>';
    p.querySelector(".mfui-title").textContent = inp.dataset.mfLabel || (type === "time" ? "اختر الوقت" : type === "date" ? "اختر التاريخ" : "اختر التاريخ والوقت");
    const w = p.querySelector(".mfui-wheels"); const cols = {};
    const rng = (a, z) => Array.from({ length: z - a + 1 }, (_, i) => a + i);
    if (type !== "time") { cols.y = col(rng(y - 3, y + 8), y, digits); cols.m = col(rng(1, 12), mo, digits); cols.d = col(rng(1, 31), d, digits); w.append(cols.d, cols.m, cols.y); }
    if (type !== "date") { cols.h = col(rng(0, 23), h, (x) => digits(p2(x))); cols.i = col(rng(0, 59), mi, (x) => digits(p2(x))); w.append(cols.h, cols.i); }
    const acts = p.querySelector(".mfui-acts");
    const no = document.createElement("button"); no.className = "mfui-no"; no.textContent = "إلغاء"; no.onclick = () => close(b);
    const clr = document.createElement("button"); clr.className = "mfui-no"; clr.textContent = "مسح"; clr.onclick = () => { inp.value = ""; refreshDT(inp); inp.dispatchEvent(new Event("change", { bubbles: true })); close(b); };
    const ok = document.createElement("button"); ok.className = "mfui-ok"; ok.textContent = "تم";
    ok.onclick = () => {
      let out = "";
      if (type !== "time") { const dd = Math.min(cols.d.get(), new Date(cols.y.get(), cols.m.get(), 0).getDate()); out = cols.y.get() + "-" + p2(cols.m.get()) + "-" + p2(dd); }
      if (type === "datetime-local") out += "T";
      if (type !== "date") out += p2(cols.h.get()) + ":" + p2(cols.i.get());
      inp.value = out; refreshDT(inp); inp.dispatchEvent(new Event("input", { bubbles: true })); inp.dispatchEvent(new Event("change", { bubbles: true })); close(b);
    };
    acts.append(no, clr, ok);
    b.addEventListener("click", (e) => { if (e.target === b) close(b); });
    b.appendChild(p);
  }
  function refreshDT(inp) { if (inp.__mfBtn) inp.__mfBtn.firstChild.textContent = inp.value ? inp.value.replace("T", "  ") : (inp.placeholder || "اختر"); }
  function enhanceDT(inp) {
    if (inp.__mfBtn) return;
    inp.dataset.mfType = inp.type; inp.type = "text"; inp.readOnly = true; inp.style.display = "none";
    const btn = document.createElement("button"); btn.type = "button"; btn.className = "mfui-btn"; btn.appendChild(document.createElement("span"));
    btn.addEventListener("click", () => openDT(inp));
    inp.insertAdjacentElement("afterend", btn); inp.__mfBtn = btn;
    const l = inp.id && document.querySelector('label[for="' + inp.id + '"]'); if (l) inp.dataset.mfLabel = l.textContent.replace(/[:：]\s*$/, "");
    refreshDT(inp);
    const vd = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value");
    Object.defineProperty(inp, "value", { get() { return vd.get.call(this); }, set(v) { vd.set.call(this, v); refreshDT(this); }, configurable: true });
  }
  function scan(root) {
    (root || document).querySelectorAll("select").forEach(enhanceSelect);
    (root || document).querySelectorAll('input[type="date"],input[type="time"],input[type="datetime-local"]').forEach(enhanceDT);
  }
  function init() {
    scan();
    new MutationObserver((ms) => { ms.forEach((m) => m.addedNodes.forEach((n) => { if (n.nodeType === 1) { if (n.tagName === "SELECT") enhanceSelect(n); else if (n.querySelectorAll) scan(n); } })); }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
  window.mfUIScan = scan;
})();
