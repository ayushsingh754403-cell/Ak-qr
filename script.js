(function () {
  "use strict";

  const state = {
    mode: "text",
    template: "none",
    frame: "none",
    logo: "none",
    shape: "classic",
    scale: 6,
    uploadedUrl: "",
    uploadedType: "",
    lastPayload: null,
    lastEncodedUrl: "",
    lastRenderKey: ""
  };

  const LOGO_DRAWERS = {
    none: null,
    youtube(ctx, x, y, size) {
      drawRoundedRect(ctx, x, y + size * 0.14, size, size * 0.72, size * 0.22);
      ctx.fillStyle = "#FF0000";
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(x + size * 0.4, y + size * 0.31);
      ctx.lineTo(x + size * 0.68, y + size * 0.5);
      ctx.lineTo(x + size * 0.4, y + size * 0.69);
      ctx.closePath();
      ctx.fillStyle = "#FFFFFF";
      ctx.fill();
    },
    whatsapp(ctx, x, y, size) {
      drawCircle(ctx, x + size * 0.5, y + size * 0.5, size * 0.46, "#25D366");
      ctx.beginPath();
      ctx.moveTo(x + size * 0.29, y + size * 0.71);
      ctx.lineTo(x + size * 0.36, y + size * 0.52);
      ctx.arc(x + size * 0.52, y + size * 0.48, size * 0.21, Math.PI * 0.85, Math.PI * 2.25);
      ctx.closePath();
      ctx.fillStyle = "#FFFFFF";
      ctx.fill();
    },
    instagram(ctx, x, y, size) {
      drawRoundedRect(ctx, x + size * 0.06, y + size * 0.06, size * 0.88, size * 0.88, size * 0.24);
      ctx.fillStyle = "#E1306C";
      ctx.fill();
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = Math.max(2, size * 0.08);
      ctx.beginPath();
      ctx.arc(x + size * 0.5, y + size * 0.5, size * 0.22, 0, Math.PI * 2);
      ctx.stroke();
      drawCircle(ctx, x + size * 0.75, y + size * 0.25, size * 0.065, "#FFFFFF");
    },
    facebook(ctx, x, y, size) {
      drawCircle(ctx, x + size * 0.5, y + size * 0.5, size * 0.46, "#1877F2");
      ctx.fillStyle = "#FFFFFF";
      ctx.font = `700 ${Math.round(size * 0.62)}px system-ui, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("f", x + size * 0.52, y + size * 0.56);
    },
    x(ctx, x, y, size) {
      drawRoundedRect(ctx, x + size * 0.06, y + size * 0.06, size * 0.88, size * 0.88, size * 0.2);
      ctx.fillStyle = "#111827";
      ctx.fill();
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = Math.max(2, size * 0.1);
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(x + size * 0.26, y + size * 0.26);
      ctx.lineTo(x + size * 0.74, y + size * 0.74);
      ctx.moveTo(x + size * 0.74, y + size * 0.26);
      ctx.lineTo(x + size * 0.26, y + size * 0.74);
      ctx.stroke();
    },
    telegram(ctx, x, y, size) {
      drawCircle(ctx, x + size * 0.5, y + size * 0.5, size * 0.46, "#229ED9");
      ctx.beginPath();
      ctx.moveTo(x + size * 0.2, y + size * 0.5);
      ctx.lineTo(x + size * 0.78, y + size * 0.24);
      ctx.lineTo(x + size * 0.65, y + size * 0.76);
      ctx.lineTo(x + size * 0.48, y + size * 0.6);
      ctx.lineTo(x + size * 0.36, y + size * 0.68);
      ctx.closePath();
      ctx.fillStyle = "#FFFFFF";
      ctx.fill();
    },
    pdf(ctx, x, y, size) {
      drawRoundedRect(ctx, x + size * 0.14, y + size * 0.06, size * 0.72, size * 0.88, size * 0.14);
      ctx.fillStyle = "#DC2626";
      ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.font = `700 ${Math.round(size * 0.26)}px system-ui, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("PDF", x + size * 0.5, y + size * 0.54);
    },
    linkedin(ctx, x, y, size) {
      drawRoundedRect(ctx, x + size * 0.06, y + size * 0.06, size * 0.88, size * 0.88, size * 0.18);
      ctx.fillStyle = "#0A66C2";
      ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.font = `700 ${Math.round(size * 0.48)}px system-ui, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("in", x + size * 0.5, y + size * 0.54);
    },
    github(ctx, x, y, size) {
      drawCircle(ctx, x + size * 0.5, y + size * 0.5, size * 0.46, "#181717");
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = Math.max(2, size * 0.07);
      ctx.beginPath();
      ctx.arc(x + size * 0.5, y + size * 0.49, size * 0.23, 0, Math.PI * 2);
      ctx.stroke();
    },
    google(ctx, x, y, size) {
      drawCircle(ctx, x + size * 0.5, y + size * 0.5, size * 0.46, "#FFFFFF");
      ctx.strokeStyle = "#E5E7EB";
      ctx.lineWidth = Math.max(1.5, size * 0.04);
      ctx.stroke();
      ctx.fillStyle = "#4285F4";
      ctx.font = `700 ${Math.round(size * 0.56)}px system-ui, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("G", x + size * 0.5, y + size * 0.54);
    },
    spotify(ctx, x, y, size) {
      drawCircle(ctx, x + size * 0.5, y + size * 0.5, size * 0.46, "#1DB954");
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = Math.max(2, size * 0.075);
      ctx.lineCap = "round";
      [0.36, 0.52, 0.68].forEach((ratio) => {
        ctx.beginPath();
        ctx.arc(x + size * 0.5, y + size * 0.72, size * 0.44, -Math.PI * (0.25 + ratio * 0.25), -Math.PI * (0.75 - ratio * 0.25));
        ctx.stroke();
      });
    },
    tiktok(ctx, x, y, size) {
      drawRoundedRect(ctx, x + size * 0.06, y + size * 0.06, size * 0.88, size * 0.88, size * 0.22);
      ctx.fillStyle = "#0F172A";
      ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.font = `700 ${Math.round(size * 0.44)}px system-ui, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("TT", x + size * 0.5, y + size * 0.54);
    },
    snapchat(ctx, x, y, size) {
      drawRoundedRect(ctx, x + size * 0.06, y + size * 0.06, size * 0.88, size * 0.88, size * 0.22);
      ctx.fillStyle = "#FFFC00";
      ctx.fill();
      ctx.fillStyle = "#111827";
      ctx.font = `700 ${Math.round(size * 0.44)}px system-ui, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("SC", x + size * 0.5, y + size * 0.54);
    },
    reddit(ctx, x, y, size) {
      drawCircle(ctx, x + size * 0.5, y + size * 0.5, size * 0.46, "#FF4500");
      drawCircle(ctx, x + size * 0.5, y + size * 0.56, size * 0.25, "#FFFFFF");
    },
    apple(ctx, x, y, size) {
      drawCircle(ctx, x + size * 0.5, y + size * 0.5, size * 0.46, "#111827");
      ctx.fillStyle = "#FFFFFF";
      ctx.font = `700 ${Math.round(size * 0.46)}px system-ui, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("A", x + size * 0.5, y + size * 0.54);
    }
  };

  const els = {};

  document.addEventListener("DOMContentLoaded", () => {
    cacheElements();
    bindModeTabs();
    bindOptionPickers();
    bindFileInputs();
    bindActions();
    syncViewerPreview();
    renderPlaceholderQR();
  });

  function cacheElements() {
    els.modeTabs = Array.from(document.querySelectorAll(".mode-tab"));
    els.modePanels = Array.from(document.querySelectorAll(".mode-panel"));
    els.textInput = document.getElementById("textInput");
    els.urlInput = document.getElementById("urlInput");
    els.imageFileInput = document.getElementById("imageFileInput");
    els.imageFileStatus = document.getElementById("imageFileStatus");
    els.imageUrlInput = document.getElementById("imageUrlInput");
    els.videoFileInput = document.getElementById("videoFileInput");
    els.videoFileStatus = document.getElementById("videoFileStatus");
    els.videoUrlInput = document.getElementById("videoUrlInput");
    els.pdfFileInput = document.getElementById("pdfFileInput");
    els.pdfFileStatus = document.getElementById("pdfFileStatus");
    els.pdfUrlInput = document.getElementById("pdfUrlInput");
    els.waPhoneInput = document.getElementById("waPhoneInput");
    els.waMessageInput = document.getElementById("waMessageInput");
    els.viewerBaseUrl = document.getElementById("viewerBaseUrl");
    els.templateTiles = Array.from(document.querySelectorAll("#templateGrid .icon-tile"));
    els.frameTiles = Array.from(document.querySelectorAll("#frameGrid .icon-tile"));
    els.logoTiles = Array.from(document.querySelectorAll("#logoGrid .icon-tile"));
    els.shapePills = Array.from(document.querySelectorAll("#shapeOptions .option-pill"));
    els.scalePills = Array.from(document.querySelectorAll("#scaleOptions .option-pill"));
    els.generateBtn = document.getElementById("generateBtn");
    els.previewSection = document.getElementById("previewSection");
    els.quietZoneStage = document.getElementById("quietZoneStage");
    els.qrRenderFrame = document.getElementById("qrRenderFrame");
    els.qrCanvas = document.getElementById("qrCanvas");
    els.encodedUrlText = document.getElementById("encodedUrlText");
    els.downloadBtn = document.getElementById("downloadBtn");
    els.shareBtn = document.getElementById("shareBtn");
  }

  function bindModeTabs() {
    els.modeTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const mode = tab.dataset.mode;
        if (!mode) return;
        state.mode = mode;
        state.uploadedUrl = "";
        state.uploadedType = "";

        els.modeTabs.forEach((btn) => {
          const active = btn === tab;
          btn.classList.toggle("active", active);
          btn.setAttribute("aria-selected", String(active));
        });

        els.modePanels.forEach((panel) => {
          panel.classList.toggle("active", panel.dataset.panel === mode);
        });
      });
    });
  }

  function bindOptionPickers() {
    bindTileGroup(els.templateTiles, "template", (value) => {
      state.template = value;
      els.quietZoneStage.dataset.template = value;
    });

    bindTileGroup(els.frameTiles, "frame", (value) => {
      state.frame = value;
      els.qrRenderFrame.dataset.frame = value;
    });

    bindTileGroup(els.logoTiles, "logo", (value) => {
      state.logo = value;
    });

    els.shapePills.forEach((pill) => {
      pill.addEventListener("click", () => {
        const shape = pill.dataset.shape;
        if (!shape) return;
        state.shape = shape;
        setActivePill(els.shapePills, pill);
      });
    });

    els.scalePills.forEach((pill) => {
      pill.addEventListener("click", () => {
        const scale = Number(pill.dataset.scale);
        if (!scale) return;
        state.scale = scale;
        setActivePill(els.scalePills, pill);
      });
    });
  }

  function bindTileGroup(tiles, attr, onSelect) {
    tiles.forEach((tile) => {
      tile.addEventListener("click", () => {
        const value = tile.dataset[attr];
        if (!value) return;
        tiles.forEach((item) => {
          const active = item === tile;
          item.classList.toggle("active", active);
          item.setAttribute("aria-pressed", String(active));
        });
        onSelect(value);
      });
    });
  }

  function setActivePill(pills, activePill) {
    pills.forEach((pill) => {
      const active = pill === activePill;
      pill.classList.toggle("active", active);
      pill.setAttribute("aria-checked", String(active));
    });
  }

  function bindFileInputs() {
    els.imageFileInput?.addEventListener("change", async (e) => {
      const files = Array.from(e.target.files || []);
      if (files.length !== 1) {
        els.imageFileStatus.textContent = "Single image only";
        return;
      }
      const file = files[0];
      if (!file.type.startsWith("image/")) {
        els.imageFileStatus.textContent = "Invalid image file";
        e.target.value = "";
        return;
      }
      await handleUpload(file, "image", els.imageFileStatus, els.imageUrlInput);
    });

    els.videoFileInput?.addEventListener("change", async (e) => {
      const files = Array.from(e.target.files || []);
      if (files.length !== 1) {
        els.videoFileStatus.textContent = "Limit 20 seconds only";
        return;
      }
      const file = files[0];
      if (!file.type.startsWith("video/")) {
        els.videoFileStatus.textContent = "Invalid video file";
        e.target.value = "";
        return;
      }

      const duration = await getVideoDuration(file);
      if (!Number.isFinite(duration) || duration > 20) {
        els.videoFileStatus.textContent = "Limit 20 seconds only";
        e.target.value = "";
        return;
      }

      await handleUpload(file, "video", els.videoFileStatus, els.videoUrlInput);
    });

    els.pdfFileInput?.addEventListener("change", async (e) => {
      const files = Array.from(e.target.files || []);
      if (files.length !== 1) {
        els.pdfFileStatus.textContent = "Single PDF document";
        return;
      }
      const file = files[0];
      if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
        els.pdfFileStatus.textContent = "Invalid PDF file";
        e.target.value = "";
        return;
      }
      await handleUpload(file, "pdf", els.pdfFileStatus, els.pdfUrlInput);
    });
  }

  async function handleUpload(file, kind, statusEl, targetInput) {
    statusEl.textContent = "Uploading...";
    try {
      if (typeof window.uploadMediaToCloudinary !== "function") {
        throw new Error("Upload handler missing");
      }
      const result = await window.uploadMediaToCloudinary(file, kind);
      state.uploadedUrl = result.url;
      state.uploadedType = kind;
      if (targetInput) {
        targetInput.value = result.url;
      }
      statusEl.textContent = `Uploaded: ${file.name}`;
    } catch (err) {
      statusEl.textContent = "Upload unavailable; paste URL or use viewer";
    }
  }

  function getVideoDuration(file) {
    return new Promise((resolve) => {
      const url = URL.createObjectURL(file);
      const video = document.createElement("video");
      video.preload = "metadata";
      video.onloadedmetadata = () => {
        const dur = video.duration;
        URL.revokeObjectURL(url);
        resolve(dur);
      };
      video.onerror = () => {
        URL.revokeObjectURL(url);
        resolve(NaN);
      };
      video.src = url;
    });
  }

  function bindActions() {
    els.generateBtn?.addEventListener("click", () => {
      const payload = collectPayload();
      if (!payload) {
        alert("Please enter content or a valid link first.");
        return;
      }

      const encodedUrl = buildViewerLink(payload);
      const renderKey = JSON.stringify({
        encodedUrl,
        template: state.template,
        frame: state.frame,
        logo: state.logo,
        shape: state.shape,
        scale: state.scale
      });

      state.lastPayload = payload;
      state.lastEncodedUrl = encodedUrl;

      if (renderKey !== state.lastRenderKey) {
        drawQRCodeToCanvas(encodedUrl, state);
        state.lastRenderKey = renderKey;
      }

      els.encodedUrlText.textContent = encodedUrl;
      els.previewSection?.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    els.downloadBtn?.addEventListener("click", () => {
      if (!state.lastEncodedUrl) {
        alert("Generate a QR code first.");
        return;
      }
      const link = document.createElement("a");
      link.download = `qr-${state.mode}-${state.scale}x.png`;
      link.href = els.qrCanvas.toDataURL("image/png");
      link.click();
    });

    els.shareBtn?.addEventListener("click", async () => {
      if (!state.lastEncodedUrl) {
        alert("Generate a QR code first.");
        return;
      }
      try {
        const blob = await canvasToBlob(els.qrCanvas);
        const file = new File([blob], "qr-code.png", { type: "image/png" });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({
            title: "QR Code",
            text: state.lastEncodedUrl,
            files: [file]
          });
          return;
        }
        if (navigator.share) {
          await navigator.share({
            title: "QR Code",
            url: state.lastEncodedUrl
          });
          return;
        }
        await navigator.clipboard.writeText(state.lastEncodedUrl);
        alert("Link copied to clipboard.");
      } catch (_) {
        alert("Share cancelled or unsupported on this device.");
      }
    });
  }

  function collectPayload() {
    switch (state.mode) {
      case "text": {
        const text = (els.textInput?.value || "").trim();
        return text ? { type: "text", value: text } : null;
      }
      case "url": {
        const raw = (els.urlInput?.value || "").trim();
        const url = normalizeUrl(raw);
        return url ? { type: "url", value: url } : null;
      }
      case "image": {
        const val = (state.uploadedUrl || els.imageUrlInput?.value || "").trim();
        const url = normalizeUrl(val);
        return url ? { type: "image", value: url } : null;
      }
      case "video": {
        const val = (state.uploadedUrl || els.videoUrlInput?.value || "").trim();
        const url = normalizeUrl(val);
        return url ? { type: "video", value: url } : null;
      }
      case "pdf": {
        const val = (state.uploadedUrl || els.pdfUrlInput?.value || "").trim();
        const url = normalizeUrl(val);
        return url ? { type: "pdf", value: url } : null;
      }
      case "whatsapp": {
        const phone = (els.waPhoneInput?.value || "").replace(/[^\d]/g, "");
        const msg = (els.waMessageInput?.value || "").trim();
        if (!phone && !msg) return null;
        return { type: "whatsapp", phone, message: msg };
      }
      default:
        return null;
    }
  }

  function buildViewerLink(payload) {
    const baseRaw = (els.viewerBaseUrl?.value || "view.html").trim() || "view.html";
    const baseUrl = new URL(baseRaw, window.location.href);
    const id = generateRecordId(payload);

    try {
      const storageKey = `qr_view_${id}`;
      localStorage.setItem(storageKey, JSON.stringify({ ...payload, createdAt: Date.now() }));
    } catch (_) {
      // Ignore storage quota errors
    }

    baseUrl.searchParams.set("id", id);
    baseUrl.searchParams.set("t", payload.type);
    if (payload.type === "url") {
      baseUrl.searchParams.set("u", payload.value);
    } else if (payload.type === "whatsapp") {
      if (payload.phone) baseUrl.searchParams.set("p", payload.phone);
      if (payload.message) baseUrl.searchParams.set("m", payload.message);
    } else {
      const encoded = toBase64Url(JSON.stringify(payload));
      if (encoded.length <= 1400) {
        baseUrl.searchParams.set("d", encoded);
      }
    }

    return baseUrl.toString();
  }

  function drawQRCodeToCanvas(text, cfg) {
    const canvas = els.qrCanvas;
    const ctx = canvas.getContext("2d");
    if (!ctx || typeof window.qrcode !== "function") return;

    const qr = window.qrcode(0, "H");
    qr.addData(text);
    qr.make();

    const count = qr.getModuleCount();
    const modulePx = Math.max(4, cfg.scale * 2);
    const quietModules = 4;
    const totalModules = count + quietModules * 2;
    const size = totalModules * modulePx;

    canvas.width = size;
    canvas.height = size;

    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, size, size);

    drawTemplateBackdrop(ctx, size, cfg.template);

    const offset = quietModules * modulePx;
    ctx.fillStyle = "#111111";

    for (let r = 0; r < count; r++) {
      for (let c = 0; c < count; c++) {
        if (!qr.isDark(r, c)) continue;
        const x = offset + c * modulePx;
        const y = offset + r * modulePx;

        if (cfg.shape === "dots") {
          ctx.beginPath();
          ctx.arc(x + modulePx / 2, y + modulePx / 2, modulePx * 0.43, 0, Math.PI * 2);
          ctx.fill();
        } else if (cfg.shape === "blocks") {
          ctx.fillRect(x + modulePx * 0.06, y + modulePx * 0.06, modulePx * 0.88, modulePx * 0.72);
        } else {
          ctx.fillRect(x, y, modulePx + 0.35, modulePx + 0.35);
        }
      }
    }

    if (cfg.logo && cfg.logo !== "none" && LOGO_DRAWERS[cfg.logo]) {
      const logoSize = Math.round(size * 0.18);
      const pad = Math.round(modulePx * 1.1);
      const lx = Math.round((size - logoSize) / 2);
      const ly = Mat
