document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("names-grid"), q = document.getElementById("names-q");
  const strip = (s) => s.replace(/[\u064B-\u065F\u0670]/g, "");
  function draw() {
    const t = strip(q.value.trim());
    grid.innerHTML = "";
    MF_NAMES.forEach((n, i) => {
      if (t && !strip(n[0] + " " + n[1]).includes(t)) return;
      const d = document.createElement("div");
      d.className = "name-card";
      const num = document.createElement("span"); num.className = "name-n"; num.textContent = i === 0 ? "★" : String(i);
      const a = document.createElement("strong"); a.textContent = n[0];
      const m = document.createElement("small"); m.textContent = n[1];
      d.append(num, a, m); grid.appendChild(d);
    });
  }
  q.addEventListener("input", draw); draw();
});
