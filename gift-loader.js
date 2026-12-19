// gift-loader.js
(function () {
  const GIFT_SEQUENCE = [
    { key: "neon-lily", url: "neon-lily-canvas.html", durationMs: 8000 },
    { key: "lily", url: "lily.html", durationMs: 8000 },
    { key: "languages", url: "rose/index.html", durationMs: 8000 },
    { key: "bucket", url: "next-page.html", durationMs: null }
  ];

  const STORAGE_KEY = "alif_afrin_gift_step";

  function stopBackgroundAudio() {
    const bgAudio = document.getElementById("bg-loop-audio");
    const surpriseAudio = document.getElementById("surprise-audio");
    const musicIcon = document.getElementById("music-icon");

    if (bgAudio && !bgAudio.paused) bgAudio.pause();
    if (surpriseAudio && !surpriseAudio.paused) surpriseAudio.pause();
    if (musicIcon) musicIcon.textContent = "▶";
  }

  function startGiftSequence(startIndex = 0) {
    const safeIndex = Math.max(0, Math.min(startIndex, GIFT_SEQUENCE.length - 1));
    const step = GIFT_SEQUENCE[safeIndex];
    if (!step) return;

    sessionStorage.setItem(STORAGE_KEY, String(safeIndex));
    stopBackgroundAudio();

    // কোনো লোডার স্ক্রিন ছাড়াই সরাসরি পরের পেজে যাবে
    window.location.href = step.url;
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