(function () {
  "use strict";

  /**
   * Configuration
   */
  const ROTATION_SECONDS = 180; // 3 minutes
  const QR_MARGIN_PX = 0;

  /**
   * State
   */
  let qrCodeInstance = null;
  let rotationStartMs = 0;
  let rotationEndMs = 0;
  let countdownTimerId = 0;

  /**
   * Utilities
   */
  function formatTwoDigits(value) {
    return String(value).padStart(2, "0");
  }

  function formatMmSs(totalSeconds) {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = Math.floor(totalSeconds % 60);
    return `${formatTwoDigits(minutes)}:${formatTwoDigits(seconds)}`;
  }

  function generateRandomId() {
    const partA = Math.random().toString(36).slice(2, 8);
    const partB = Math.random().toString(36).slice(2, 8);
    return `${partA}${partB}`.toUpperCase();
  }

  function generatePayload() {
    const issuedAtMs = Date.now();
    const expiresAtMs = issuedAtMs + ROTATION_SECONDS * 1000;
    const tokenId = generateRandomId();
    const payload = {
      type: "kiosk-qr",
      jti: tokenId,
      iat: issuedAtMs,
      exp: expiresAtMs
    };
    return { tokenId, text: JSON.stringify(payload) };
  }

  /**
   * QR code handling
   */
  function clearQrStage(stageElement) {
    while (stageElement.firstChild) {
      stageElement.removeChild(stageElement.firstChild);
    }
  }

  function createOrUpdateQr(stageElement, text) {
    clearQrStage(stageElement);

    if (!window.QRCode) {
      const fallback = document.createElement("div");
      fallback.style.color = "#ffb4b4";
      fallback.style.textAlign = "center";
      fallback.style.padding = "24px";
      fallback.style.fontSize = "16px";
      fallback.textContent = "QR library failed to load. Check network or vendor locally (see README).";
      stageElement.appendChild(fallback);
      return;
    }

    const { width, height } = stageElement.getBoundingClientRect();
    const size = Math.floor(Math.min(width, height));

    qrCodeInstance = new QRCode(stageElement, {
      text,
      width: size,
      height: size,
      colorDark: "#000000",
      colorLight: "#ffffff",
      correctLevel: QRCode.CorrectLevel.M
    });
  }

  /**
   * Countdown ring + labels
   */
  const RING_CIRCUMFERENCE = 2 * Math.PI * 54;

  function updateRingProgress(progressCircle, remainingSeconds) {
    const fractionRemaining = Math.max(0, Math.min(1, remainingSeconds / ROTATION_SECONDS));
    const dashOffset = RING_CIRCUMFERENCE * (1 - fractionRemaining);
    progressCircle.style.strokeDashoffset = String(dashOffset);
  }

  function setExpiresLabel(expiresLabelEl, expiresAtMs) {
    const d = new Date(expiresAtMs);
    const hours = formatTwoDigits(d.getHours());
    const minutes = formatTwoDigits(d.getMinutes());
    expiresLabelEl.textContent = `Expires at ${hours}:${minutes}`;
  }

  function setCodeId(codeIdEl, codeId) {
    const readable = `${codeId.slice(0, 4)}-${codeId.slice(4, 8)}-${codeId.slice(8, 12)}`;
    codeIdEl.textContent = readable;
  }

  function startCountdown(timeEl, ringEl) {
    stopCountdown();

    function tick() {
      const nowMs = Date.now();
      const remainingSeconds = Math.max(0, Math.ceil((rotationEndMs - nowMs) / 1000));
      timeEl.textContent = formatMmSs(remainingSeconds);
      updateRingProgress(ringEl, remainingSeconds);

      if (remainingSeconds <= 0) {
        rotateQr();
      }
    }

    tick();
    countdownTimerId = window.setInterval(tick, 1000);
  }

  function stopCountdown() {
    if (countdownTimerId) {
      window.clearInterval(countdownTimerId);
      countdownTimerId = 0;
    }
  }

  /**
   * Rotation
   */
  function rotateQr() {
    const stageElement = document.getElementById("qr-stage");
    const timeEl = document.getElementById("time-remaining");
    const ringEl = document.getElementById("ring-progress");
    const codeIdEl = document.getElementById("code-id");
    const expiresLabelEl = document.getElementById("expires-label");

    const { tokenId, text } = generatePayload();

    rotationStartMs = Date.now();
    rotationEndMs = rotationStartMs + ROTATION_SECONDS * 1000;

    createOrUpdateQr(stageElement, text);
    setCodeId(codeIdEl, tokenId);
    setExpiresLabel(expiresLabelEl, rotationEndMs);

    startCountdown(timeEl, ringEl);
  }

  /**
   * Resize handling for crisp QR
   */
  let debounceTimeout = 0;
  function onResize() {
    window.clearTimeout(debounceTimeout);
    debounceTimeout = window.setTimeout(() => {
      // Re-render QR at the new size without rotating token
      const stageElement = document.getElementById("qr-stage");
      if (!stageElement) return;

      // If we have a current image, extract current text
      const currentImg = stageElement.querySelector("img");
      const currentCanvas = stageElement.querySelector("canvas");
      let text = null;
      try {
        // qrcode.js does not expose the text, so we store it on the element
        text = stageElement.getAttribute("data-current-text");
      } catch (e) {
        // ignore
      }

      if (text) {
        createOrUpdateQr(stageElement, text);
      } else if (currentImg || currentCanvas) {
        // If we can't read the text, rotate to ensure a correct re-render
        rotateQr();
      }
    }, 150);
  }

  /**
   * Enhance: keep current QR text on stage element for resize
   */
  const _createOrUpdateQr = createOrUpdateQr;
  createOrUpdateQr = function (stageElement, text) {
    stageElement.setAttribute("data-current-text", text);
    _createOrUpdateQr(stageElement, text);
  };

  /**
   * Init
   */
  function init() {
    rotateQr();
    window.addEventListener("resize", onResize);

    // Shortcut: press "r" to rotate immediately
    window.addEventListener("keydown", (e) => {
      if (e.key.toLowerCase() === "r") rotateQr();
    });

    // Wake-up animation hint
    const card = document.getElementById("qr-card");
    card.style.willChange = "transform";
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();