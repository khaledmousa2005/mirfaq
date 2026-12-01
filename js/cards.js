(function () {
  const PRE = ["رمضان كريم", "عيد مبارك، تقبّل الله منا ومنكم", "جمعة مباركة", "تقبّل الله طاعاتكم", "اللهم بلّغنا رمضان", "بارك الله لكما وبارك عليكما وجمع بينكما في خير"];
  const STY = [["#0f6b57", "#06261f", "#e6c878", "#f6efd9"], ["#fbf6e8", "#efe4c4", "#8a6a1c", "#0a3d33"], ["#101a2b", "#070d18", "#e6c878", "#f6efd9"]];
  const $ = (i) => document.getElementById(i);
  let img = new Image(); img.src = "icons/logo.svg";
  function wrap(c, t, x, y, w, lh) { const ws = t.split(/\s+/); let l = ""; const ls = []; for (const q of ws) { const n = l ? l + " " + q : q; if (c.measureText(n).width > w && l) { ls.push(l); l = q; } else l = n; } ls.push(l); y -= (ls.length - 1) * lh / 2; ls.forEach((s, i) => c.fillText(s, x, y + i * lh)); }
  function draw() {
    const cv = $("c-card"), c = cv.getContext("2d"), s = STY[+$("c-sty").value];
    const g = c.createLinearGradient(0, 0, 1080, 1080); g.addColorStop(0, s[0]); g.addColorStop(1, s[1]); c.fillStyle = g; c.fillRect(0, 0, 1080, 1080);
    c.strokeStyle = s[2]; c.lineWidth = 4; c.strokeRect(50, 50, 980, 980); c.globalAlpha = .5; c.strokeRect(70, 70, 940, 940); c.globalAlpha = 1;
    c.textAlign = "center"; c.direction = "rtl"; c.fillStyle = s[2];
    c.font = "bold 76px 'Amiri', 'Noto Naskh Arabic', serif";
    const t = $("c-txt").value.trim() || $("c-pre").value;
    c.fillStyle = s[3]; c.font = "bold 92px 'Amiri', serif"; wrap(c, t, 540, 540, 800, 150);
    if (img.complete && img.naturalWidth) c.drawImage(img, 480, 820, 120, 120);
    c.fillStyle = s[2]; c.font = "36px sans-serif"; c.fillText("Mirfaq", 540, 985);
  }
  function blob(cb) { $("c-card").toBlob(cb, "image/png"); }
  document.addEventListener("DOMContentLoaded", () => {
    $("c-pre").innerHTML = PRE.map((p) => "<option>" + p + "</option>").join("");
    ["c-pre", "c-txt", "c-sty"].forEach((i) => $(i).addEventListener("input", draw));
    img.onload = draw; draw(); if (document.fonts) document.fonts.ready.then(draw);
    $("c-save").onclick = () => blob((b) => { const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "mirfaq-card.png"; a.click(); });
    $("c-share").onclick = () => blob((b) => { const f = new File([b], "mirfaq-card.png", { type: "image/png" }); if (navigator.canShare && navigator.canShare({ files: [f] })) navigator.share({ files: [f] }).catch(() => {}); else $("c-save").onclick(); });
  });
})();
