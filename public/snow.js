(() => {
  const KEY = "roka-year-end-start";
  const DURATION = 4 * 24 * 60 * 60 * 1000;

  function getStart() {
    try {
      let start = Number(localStorage.getItem(KEY));
      if (!start || !Number.isFinite(start)) {
        start = Date.now();
        localStorage.setItem(KEY, String(start));
      }
      return start;
    } catch (error) {
      return Date.now();
    }
  }

  const start = getStart();
  if (Date.now() - start >= DURATION) return;

  const layer = document.createElement("div");
  layer.className = "roka-snow-layer";
  layer.setAttribute("aria-hidden", "true");

  for (let i = 0; i < 45; i++) {
    const flake = document.createElement("span");
    flake.className = "roka-snowflake";
    flake.textContent = "❄";
    flake.style.left = Math.random() * 100 + "%";
    flake.style.fontSize = (8 + Math.random() * 13) + "px";
    flake.style.animationDuration = (7 + Math.random() * 11) + "s";
    flake.style.animationDelay = (-Math.random() * 15) + "s";
    flake.style.opacity = (0.3 + Math.random() * 0.6).toFixed(2);
    layer.appendChild(flake);
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.body.appendChild(layer);
    const checker = setInterval(() => {
      if (Date.now() - start >= DURATION) {
        layer.remove();
        clearInterval(checker);
      }
    }, 60000);
  });
})();
