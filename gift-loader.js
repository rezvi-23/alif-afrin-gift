// gift-loader.js
(function () {
  const GIFT_SEQUENCE = [
    { key: "neon-lily", label: "Neon Lily", url: "neon-lily-canvas.html", durationMs: 8000 },
    { key: "lily", label: "Lily", url: "lily.html", durationMs: 8000 },
    { key: "languages", label: "117 Language Love", url: "rose/index.html", durationMs: 8000 },
    { key: "bucket", label: "Bucket", url: "next-page.html", durationMs: null }
  ];

  const STORAGE_KEY = "alif_afrin_gift_step";

  function stopBackgroundAudio() {
    const bgAudio = document.getElementById("bg-loop-audio");
    const surpriseAudio = document.getElementById("surprise-audio");
    const musicIcon = document.getElementById("music-icon");

    if (bgAudio && !bgAudio.paused) {
      bgAudio.pause();
    }
    if (surpriseAudio && !surpriseAudio.paused) {
      surpriseAudio.pause();
    }
    if (musicIcon) {
      musicIcon.textContent = "▶";
    }
  }

  function showFullScreenLoader(stepIndex, onDone) {
    const step = GIFT_SEQUENCE[stepIndex];
    if (!step) return;

    const existing = document.getElementById("gift-transition-layer");
    if (existing) existing.remove();

    const layer = document.createElement("div");
    layer.id = "gift-transition-layer";
    layer.style.cssText = [
      "position:fixed",
      "inset:0",
      "z-index:9999",
      "display:grid",
      "place-items:center",
      "background:radial-gradient(circle at center, #26073f 0%, #090114 75%)",
      "color:#fff",
      "font-family:'Hind Siliguri',system-ui,sans-serif",
      "opacity:0",
      "transition:opacity 0.35s ease"
    ].join(";");

    layer.innerHTML = `
      <div style="text-align:center;padding:24px;">
        <div style="font-size:0.85rem;letter-spacing:0.14em;opacity:0.75;margin-bottom:8px;">
          ধাপ ${stepIndex + 1} / ${GIFT_SEQUENCE.length}
        </div>
        <div style="font-size:clamp(1.5rem,4vw,2.4rem);font-weight:700;text-shadow:0 0 24px rgba(255,95,215,0.75);">
          ${step.label}
        </div>
      </div>
    `;

    document.body.appendChild(layer);
    requestAnimationFrame(() => {
      layer.style.opacity = "1";
    });

    setTimeout(() => {
      if (typeof onDone === "function") onDone(step);
    }, 550);
  }

  function startGiftSequence(startIndex = 0) {
    const safeIndex = Math.max(0, Math.min(startIndex, GIFT_SEQUENCE.length - 1));
    sessionStorage.setItem(STORAGE_KEY, String(safeIndex));
    stopBackgroundAudio();

    showFullScreenLoader(safeIndex, (step) => {
      window.location.href = step.url;
    });
  }

  function getCurrentStepIndex() {
    const path = window.location.pathname.replace(/\\/g, "/");
    return GIFT_SEQUENCE.findIndex((item) => path.endsWith("/" + item.url) || path === item.url);
  }

  function initAutoAdvanceOnSubPages() {
    const currentIndex = getCurrentStepIndex();
    if (currentIndex === -1) return;

    const currentStep = GIFT_SEQUENCE[currentIndex];
    if (!currentStep || !currentStep.durationMs) return;

    const nextIndex = currentIndex + 1;
    if (nextIndex >= GIFT_SEQUENCE.length) return;

    const timer = setTimeout(() => {
      startGiftSequence(nextIndex);
    }, currentStep.durationMs);

    window.addEventListener("pagehide", () => clearTimeout(timer), { once: true });
  }

  document.addEventListener("DOMContentLoaded", () => {
    const giftLink = document.getElementById("gift-link");
    if (giftLink) {
      giftLink.addEventListener("click", (e) => {
        e.preventDefault();
        startGiftSequence(0);
      });
    }

    initAutoAdvanceOnSubPages();
  });

  window.GiftLoader = {
    sequence: GIFT_SEQUENCE,
    start: startGiftSequence,
    next: () => {
      const cur = getCurrentStepIndex();
      startGiftSequence(cur >= 0 ? cur + 1 : 0);
    }
  };
})();