(() => {
  // Coloque aqui os caminhos das fotos que estão na pasta "fotos/"
  const FOTOS = [
    "fotos/web/0DDA4B25-6AFF-416D-ACA7-CD9C191B6B28.jpg",
    "fotos/web/660062db-14dc-478c-aef1-0831e6820c5a(1).jpg",
    "fotos/web/660062db-14dc-478c-aef1-0831e6820c5a.jpg",
    "fotos/web/6a98ce18-d3fe-444c-914e-0bf4341629d8.jpg",
    "fotos/web/c7ef923a-b5a7-42c0-b2d5-2a547d9941cc(1).jpg",
    "fotos/web/c7ef923a-b5a7-42c0-b2d5-2a547d9941cc.jpg",
    "fotos/web/cb2de3fe-e50c-4900-8066-98770ad22253.jpg",
    "fotos/web/D55A73F7-AED3-46D0-A53F-517F94AB03FA(1).jpg",
    "fotos/web/D55A73F7-AED3-46D0-A53F-517F94AB03FA.jpg",
    "fotos/web/IMG_0005.jpg",
    "fotos/web/IMG_0353(1).jpg",
    "fotos/web/IMG_0353.jpg",
    "fotos/web/IMG_0378.jpg",
    "fotos/web/IMG_0475.jpg",
    "fotos/web/IMG_0480(1).jpg",
    "fotos/web/IMG_0480.jpg",
    "fotos/web/IMG_0537.jpg",
    "fotos/web/IMG_0557.jpg",
    "fotos/web/IMG_0803.jpg",
    "fotos/web/IMG_0857.jpg",
    "fotos/web/IMG_0860.jpg",
    "fotos/web/IMG_0900.jpg",
    "fotos/web/IMG_1141.jpg",
    "fotos/web/IMG_1145(1).jpg",
    "fotos/web/IMG_1145.jpg",
    "fotos/web/IMG_1147(1).jpg",
    "fotos/web/IMG_1147.jpg",
    "fotos/web/IMG_1150.jpg",
    "fotos/web/IMG_1195(1).jpg",
    "fotos/web/IMG_1195.jpg",
    "fotos/web/IMG_1201(1).jpg",
    "fotos/web/IMG_1201.jpg",
    "fotos/web/IMG_1218.jpg",
    "fotos/web/IMG_1254.jpg",
    "fotos/web/IMG_1262(1).jpg",
    "fotos/web/IMG_1262.jpg",
    "fotos/web/IMG_1341(1).jpg",
    "fotos/web/IMG_1341.jpg",
    "fotos/web/IMG_1346(1).jpg",
    "fotos/web/IMG_1346.jpg",
    "fotos/web/IMG_1447(1).jpg",
    "fotos/web/IMG_1447.jpg",
    "fotos/web/IMG_1456(1).jpg",
    "fotos/web/IMG_1456.jpg",
    "fotos/web/IMG_1467(1).jpg",
    "fotos/web/IMG_1467.jpg",
    "fotos/web/IMG_1496.jpg",
    "fotos/web/IMG_1604.jpg",
    "fotos/web/IMG_1605.jpg",
    "fotos/web/IMG_1651(1).jpg",
    "fotos/web/IMG_1651.jpg",
    "fotos/web/IMG_1677(1).jpg",
    "fotos/web/IMG_1677.jpg",
    "fotos/web/IMG_1760(1).jpg",
    "fotos/web/IMG_1760.jpg",
    "fotos/web/IMG_1773(1).jpg",
    "fotos/web/IMG_1773.jpg",
    "fotos/web/IMG_1947.jpg",
    "fotos/web/IMG_2065.jpg",
    "fotos/web/IMG_2070(1).jpg",
    "fotos/web/IMG_2070.jpg",
    "fotos/web/IMG_2148(1).jpg",
    "fotos/web/IMG_2148.jpg",
    "fotos/web/IMG_2184(1).jpg",
    "fotos/web/IMG_2184.jpg",
    "fotos/web/IMG_2238(1).jpg",
    "fotos/web/IMG_2238.jpg",
    "fotos/web/IMG_2250(1).jpg",
    "fotos/web/IMG_2250.jpg",
    "fotos/web/IMG_2253.jpg",
    "fotos/web/IMG_2318(1).jpg",
    "fotos/web/IMG_2318.jpg",
    "fotos/web/IMG_2323(1).jpg",
    "fotos/web/IMG_2323.jpg",
    "fotos/web/IMG_2328(1).jpg",
    "fotos/web/IMG_2328.jpg",
    "fotos/web/IMG_2344(1).jpg",
    "fotos/web/IMG_2344.jpg",
    "fotos/web/IMG_2387.jpg",
    "fotos/web/IMG_2396(1).jpg",
    "fotos/web/IMG_2396.jpg",
    "fotos/web/IMG_2400(1).jpg",
    "fotos/web/IMG_2400.jpg",
    "fotos/web/IMG_2431(1).jpg",
    "fotos/web/IMG_2431.jpg",
    "fotos/web/IMG_2444.jpg",
    "fotos/web/IMG_2489(1).jpg",
    "fotos/web/IMG_2489.jpg",
    "fotos/web/IMG_2490(1).jpg",
    "fotos/web/IMG_2490.jpg",
    "fotos/web/IMG_2495.jpg",
    "fotos/web/IMG_2640(1).jpg",
    "fotos/web/IMG_2640.jpg",
    "fotos/web/IMG_2644.jpg",
    "fotos/web/IMG_2647.jpg",
    "fotos/web/IMG_2658(1).jpg",
    "fotos/web/IMG_2658.jpg",
    "fotos/web/IMG_2662(1).jpg",
    "fotos/web/IMG_2662.jpg",
    "fotos/web/IMG_2671(1).jpg",
    "fotos/web/IMG_2671.jpg",
    "fotos/web/IMG_2756(1).jpg",
    "fotos/web/IMG_2756.jpg",
    "fotos/web/IMG_2854(1).jpg",
    "fotos/web/IMG_2854.jpg",
    "fotos/web/IMG_2856(1).jpg",
    "fotos/web/IMG_2856.jpg",
    "fotos/web/IMG_2872(1).jpg",
    "fotos/web/IMG_2872.jpg",
    "fotos/web/IMG_2874(1).jpg",
    "fotos/web/IMG_2874.jpg",
    "fotos/web/IMG_2893(1).jpg",
    "fotos/web/IMG_2893.jpg",
    "fotos/web/IMG_3069(1).jpg",
    "fotos/web/IMG_3069.jpg",
    "fotos/web/IMG_3241(1).jpg",
    "fotos/web/IMG_3241.jpg",
    "fotos/web/IMG_3242.jpg",
    "fotos/web/IMG_3244(1).jpg",
    "fotos/web/IMG_3244.jpg",
    "fotos/web/IMG_3289.jpg",
    "fotos/web/IMG_3500.jpg",
    "fotos/web/IMG_3510(1).jpg",
    "fotos/web/IMG_3510.jpg",
    "fotos/web/IMG_3513(1).jpg",
    "fotos/web/IMG_3513.jpg",
    "fotos/web/IMG_3523(1).jpg",
    "fotos/web/IMG_3523.jpg",
    "fotos/web/IMG_3575(1).jpg",
    "fotos/web/IMG_3575.jpg",
    "fotos/web/IMG_3587(1).jpg",
    "fotos/web/IMG_3587.jpg",
    "fotos/web/IMG_3621.jpg",
    "fotos/web/IMG_3637(1).jpg",
    "fotos/web/IMG_3637.jpg",
    "fotos/web/IMG_3646(1).jpg",
    "fotos/web/IMG_3646.jpg",
    "fotos/web/IMG_3647.jpg",
    "fotos/web/IMG_3659(1).jpg",
    "fotos/web/IMG_3659.jpg",
    "fotos/web/IMG_3678(1).jpg",
    "fotos/web/IMG_3678.jpg",
    "fotos/web/IMG_3681(1).jpg",
    "fotos/web/IMG_3681.jpg",
    "fotos/web/IMG_3698(1).jpg",
    "fotos/web/IMG_3698.jpg",
    "fotos/web/IMG_3743.jpg",
    "fotos/web/IMG_3750.jpg",
    "fotos/web/IMG_3763.jpg",
    "fotos/web/IMG_3830.jpg",
    "fotos/web/IMG_3832.jpg",
    "fotos/web/IMG_3837.jpg",
    "fotos/web/IMG_3842.jpg",
    "fotos/web/IMG_3887.jpg",
    "fotos/web/IMG_3891.jpg",
    "fotos/web/IMG_3900.png",
    "fotos/web/IMG_3903.jpg",
    "fotos/web/IMG_3906.png",
  ];

  const IS_MOBILE =
    window.matchMedia("(pointer: coarse)").matches || window.innerWidth <= 768;

  const SPAWN_DISTANCE = IS_MOBILE ? 72 : 95;
  const VISIBLE_MS = 1150;
  const FADE_MS = 650;
  const MAX_VISIBLE = IS_MOBILE ? 16 : 28;
  const MAX_STACKED = IS_MOBILE ? 120 : 300;
  const MAX_ROTATION_DEG = 9;
  const MAX_DRIFT_PX = IS_MOBILE ? 24 : 34;

  const stage = document.getElementById("stage");

  let shuffleBag = [];
  let lastPicked = null;
  let zIndex = 2;
  let lastX = null;
  let lastY = null;
  let keepPhotos = false;
  const activePhotos = [];
  const preloadedCache = new Map();

  function shuffle(array) {
    const copy = array.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function pickRandomPhoto() {
    if (FOTOS.length === 0) return null;
    if (FOTOS.length === 1) return FOTOS[0];

    if (shuffleBag.length === 0) {
      shuffleBag = shuffle(FOTOS);
      if (shuffleBag[shuffleBag.length - 1] === lastPicked) {
        const swapIndex = Math.floor(Math.random() * (shuffleBag.length - 1));
        const lastIndex = shuffleBag.length - 1;
        [shuffleBag[lastIndex], shuffleBag[swapIndex]] = [
          shuffleBag[swapIndex],
          shuffleBag[lastIndex],
        ];
      }
    }

    const next = shuffleBag.pop();
    lastPicked = next;
    return next;
  }

  function preloadPhotos(urls) {
    const queue = shuffle(urls);
    const workers = Math.min(IS_MOBILE ? 2 : 4, queue.length);

    function next() {
      const url = queue.shift();
      if (!url || preloadedCache.has(url)) return;
      const img = new Image();
      img.decoding = "async";
      img.src = url;
      preloadedCache.set(url, img);
      img.onload = next;
      img.onerror = next;
    }

    for (let i = 0; i < workers; i += 1) {
      next();
    }
  }

  function removePhoto(entry) {
    if (entry.removed) return;
    entry.removed = true;
    clearTimeout(entry.hideTimer);
    clearTimeout(entry.settleTimer);
    clearTimeout(entry.removeTimer);
    const index = activePhotos.indexOf(entry);
    if (index !== -1) activePhotos.splice(index, 1);
    entry.el.remove();
  }

  function fadeOutPhoto(entry) {
    if (entry.leaving || entry.removed) return;
    entry.leaving = true;
    clearTimeout(entry.hideTimer);
    clearTimeout(entry.settleTimer);
    entry.el.classList.remove("is-visible", "is-settled");
    entry.el.classList.add("is-leaving");
    entry.removeTimer = setTimeout(() => removePhoto(entry), FADE_MS + 40);
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function spawnPhoto(x, y, moveX, moveY) {
    const src = pickRandomPhoto();
    if (!src) return;

    if (keepPhotos) {
      while (activePhotos.length >= MAX_STACKED) {
        removePhoto(activePhotos[0]);
      }
    } else {
      while (activePhotos.length >= MAX_VISIBLE) {
        const oldest = activePhotos.find((item) => !item.leaving) || activePhotos[0];
        if (!oldest) break;
        if (oldest.leaving) {
          removePhoto(oldest);
        } else {
          fadeOutPhoto(oldest);
          break;
        }
      }
    }

    const img = document.createElement("img");
    img.src = src;
    img.alt = "";
    img.draggable = false;
    img.decoding = "async";
    img.className = "trail-photo";

    const rotation = (Math.random() * 2 - 1) * MAX_ROTATION_DEG;
    const dx = clamp(moveX * 0.28, -MAX_DRIFT_PX, MAX_DRIFT_PX);
    const dy = clamp(moveY * 0.28, -MAX_DRIFT_PX, MAX_DRIFT_PX);

    img.style.setProperty("--x", `${x}px`);
    img.style.setProperty("--y", `${y}px`);
    img.style.setProperty("--dx", `${dx.toFixed(1)}px`);
    img.style.setProperty("--dy", `${dy.toFixed(1)}px`);
    img.style.setProperty("--rot", `${rotation.toFixed(2)}deg`);
    img.style.zIndex = String(zIndex++);

    const entry = {
      el: img,
      leaving: false,
      removed: false,
      hideTimer: null,
      settleTimer: null,
      removeTimer: null,
    };

    activePhotos.push(entry);
    stage.appendChild(img);

    const reveal = () => {
      if (entry.removed || entry.leaving) return;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (!entry.removed && !entry.leaving) {
            img.classList.add("is-visible");
            entry.settleTimer = setTimeout(() => {
              if (!entry.removed && !entry.leaving) {
                img.classList.add("is-settled");
              }
            }, 540);
          }
        });
      });
      if (!keepPhotos) {
        entry.hideTimer = setTimeout(() => fadeOutPhoto(entry), VISIBLE_MS);
      }
    };

    const decodeAndReveal = () => {
      if (typeof img.decode === "function") {
        img.decode().catch(() => {}).then(reveal);
      } else {
        reveal();
      }
    };

    if (img.complete && img.naturalWidth > 0) {
      decodeAndReveal();
    } else {
      img.addEventListener("load", decodeAndReveal, { once: true });
      img.addEventListener("error", () => removePhoto(entry), { once: true });
    }
  }

  function handlePointerMove(event) {
    if (FOTOS.length === 0) return;

    const x = event.clientX;
    const y = event.clientY;

    if (lastX === null || lastY === null) {
      lastX = x;
      lastY = y;
      spawnPhoto(x, y, 0, 0);
      return;
    }

    const dx = x - lastX;
    const dy = y - lastY;
    const distance = Math.hypot(dx, dy);

    if (distance >= SPAWN_DISTANCE) {
      lastX = x;
      lastY = y;
      spawnPhoto(x, y, dx, dy);
    }
  }

  function toggleKeepMode() {
    keepPhotos = !keepPhotos;

    if (keepPhotos) {
      for (const entry of activePhotos) {
        if (!entry.leaving && !entry.removed && entry.hideTimer) {
          clearTimeout(entry.hideTimer);
          entry.hideTimer = null;
        }
      }
    } else {
      for (const entry of activePhotos) {
        if (!entry.leaving && !entry.removed && !entry.hideTimer) {
          entry.hideTimer = setTimeout(() => fadeOutPhoto(entry), VISIBLE_MS);
        }
      }
    }
  }

  function setupBackgroundMusic() {
    const SONG_PATH = encodeURI(
      "song/Justin Bieber - Mistletoe (Official Music Video).mp3"
    );
    const audio = new Audio(SONG_PATH);
    audio.loop = true;
    audio.preload = "auto";

    const unlockEvents = ["pointerdown", "keydown", "touchstart"];

    const removeUnlockListeners = () => {
      for (const evt of unlockEvents) {
        window.removeEventListener(evt, tryPlay);
      }
    };

    const tryPlay = () => {
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(removeUnlockListeners)
          .catch(() => {
            // Browser blocked autoplay; will retry on the next user gesture.
          });
      }
    };

    for (const evt of unlockEvents) {
      window.addEventListener(evt, tryPlay, { passive: true });
    }

    tryPlay();
  }

  function setupSnow() {
    const canvas = document.getElementById("snow");
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const FLAKE_COUNT = IS_MOBILE ? 32 : 65;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function createFlake(randomY = false) {
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -10 - Math.random() * 40,
        r: 1.4 + Math.random() * 2.4,
        vy: 28 + Math.random() * 46,
        swayAmp: 10 + Math.random() * 18,
        swaySpeed: 0.6 + Math.random() * 1.1,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.32 + Math.random() * 0.42,
      };
    }

    resize();
    const flakes = Array.from({ length: FLAKE_COUNT }, () => createFlake(true));

    let lastTime = performance.now();

    function tick(now) {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const t = now / 1000;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i += 1) {
        const flake = flakes[i];
        flake.y += flake.vy * dt;
        const drawX =
          flake.x + Math.sin(t * flake.swaySpeed + flake.phase) * flake.swayAmp;

        if (flake.y - flake.r > height) {
          flakes[i] = createFlake(false);
          continue;
        }

        ctx.beginPath();
        ctx.arc(drawX, flake.y, flake.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(165, 198, 228, ${flake.alpha})`;
        ctx.fill();
      }

      requestAnimationFrame(tick);
    }

    window.addEventListener("resize", resize);
    requestAnimationFrame(tick);
  }

  function resetPointerPosition() {
    lastX = null;
    lastY = null;
  }

  if (FOTOS.length > 0) {
    preloadPhotos(FOTOS);
  }

  setupBackgroundMusic();
  setupSnow();

  let lastToggleAt = 0;
  function handleToggleKeepMode() {
    const now = performance.now();
    if (now - lastToggleAt < 350) return;
    lastToggleAt = now;
    toggleKeepMode();
  }

  let lastTapTime = 0;
  let lastTapX = 0;
  let lastTapY = 0;

  function handleTouchEnd(event) {
    if (event.changedTouches.length !== 1) return;
    const touch = event.changedTouches[0];
    const now = performance.now();
    const dist = Math.hypot(touch.clientX - lastTapX, touch.clientY - lastTapY);

    if (now - lastTapTime < 300 && dist < 30) {
      lastTapTime = 0;
      handleToggleKeepMode();
    } else {
      lastTapTime = now;
      lastTapX = touch.clientX;
      lastTapY = touch.clientY;
    }
  }

  window.addEventListener("dblclick", handleToggleKeepMode);
  window.addEventListener("touchend", handleTouchEnd, { passive: true });
  window.addEventListener("pointermove", handlePointerMove, { passive: true });
  window.addEventListener("pointerup", resetPointerPosition);
  window.addEventListener("pointercancel", resetPointerPosition);
  window.addEventListener("pointerleave", resetPointerPosition);
  window.addEventListener("blur", resetPointerPosition);
})();
