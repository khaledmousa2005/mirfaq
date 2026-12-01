function mfGetText(u){return new Promise(function(res,rej){var x=new XMLHttpRequest();x.open("GET",u);x.onload=function(){(x.status===200||x.status===0)&&x.responseText?res(x.responseText):rej(new Error("load "+u))};x.onerror=rej;x.send()})}
document.addEventListener("DOMContentLoaded", () => {
  const sel = document.getElementById("filter-select");
  document.querySelectorAll(".az-cat").forEach((b) => b.addEventListener("click", () => {
    if (!sel) return; sel.value = b.dataset.t; sel.dispatchEvent(new Event("change"));
    document.querySelectorAll(".az-cat").forEach((x) => x.classList.toggle("on", x === b));
    const first = document.querySelector("section[data-azkar-type]:not([style*='none'])"); if (first) first.scrollIntoView({ behavior: "smooth", block: "start" });
  }));
  // آيات النوم تُقرأ حرفياً من نص تنزيل المضمَّن (دون أي تعديل)
  const qv = document.querySelectorAll(".qv"); if (!qv.length) return;
  mfGetText("data/quran-uthmani.txt").then((t) => {
    const m = {}; t.split("\n").forEach((l) => { const x = l.match(/^(\d+)\|(\d+)\|(.*)$/); if (x) m[x[1] + ":" + x[2]] = x[3]; });
    const BAS = m["1:1"];
    qv.forEach((el) => {
      const [s, r] = el.dataset.q.split(":"); const [a, b] = r.split("-").map(Number); const out = [];
      for (let i = a; i <= (b || a); i++) { let v = m[s + ":" + i]; if (!v) return; if (i === 1 && v.startsWith(BAS) && s !== "1") v = v.slice(BAS.length).trim(); out.push(v + " \uFD3F" + String(i).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]) + "\uFD3E"); }
      el.textContent = out.join(" "); el.classList.add("quran-inline");
    });
  }).catch(() => {});
});
