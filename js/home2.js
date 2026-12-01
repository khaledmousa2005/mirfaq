/* الرئيسية 3.2: شريحة الموقع (المصدر والعمر) */
document.addEventListener("DOMContentLoaded", () => {
  const n = document.getElementById("loc-chip-note");
  if (!n || typeof getLocation !== "function") return;
  const L = getLocation();
  if (L.gps) {
    const m = L.at ? Math.round((Date.now() - L.at) / 60000) : null;
    n.textContent = "GPS" + (m != null ? " · " + (m < 60 ? "قبل " + Math.max(m, 1) + " د" : m < 1440 ? "قبل " + Math.round(m / 60) + " س" : "قبل " + Math.round(m / 1440) + " يوم") : "");
  } else n.textContent = "تغيير";
});
