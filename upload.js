(function () {
  "use strict";

  const CLOUDINARY_CLOUD_NAME = "jtrqwwtt";
  const CLOUDINARY_URL_CONFIG = "CLOUDINARY_URL=cloudinary://<your_api_key>:<your_api_secret>@jtrqwwtt";

  const DEFAULT_CONFIG = {
    cloudName: CLOUDINARY_CLOUD_NAME,
    uploadPreset: "",
    endpoint: "",
    maxVideoSeconds: 20,
    maxFileBytes: 100 * 1024 * 1024
  };

  function getRuntimeConfig() {
    const globalCfg = window.QR_UPLOAD_CONFIG || {};
    const metaEndpoint = document.querySelector('meta[name="qr-upload-endpoint"]')?.content || "";
    const metaPreset = document.querySelector('meta[name="qr-cloudinary-preset"]')?.content || "";

    return {
      cloudName: (globalCfg.cloudName || DEFAULT_CONFIG.cloudName).trim(),
      uploadPreset: (globalCfg.uploadPreset || metaPreset || DEFAULT_CONFIG.uploadPreset).trim(),
      endpoint: (globalCfg.endpoint || metaEndpoint || DEFAULT_CONFIG.endpoint).trim(),
      maxVideoSeconds: Number(globalCfg.maxVideoSeconds) || DEFAULT_CONFIG.maxVideoSeconds,
      maxFileBytes: Number(globalCfg.maxFileBytes) || DEFAULT_CONFIG.maxFileBytes
    };
  }

  function resolveResourceType(kind, file) {
    if (kind === "video" || (file && file.type && file.type.startsWith("video/"))) {
      return "video";
    }
    if (kind === "pdf" || (file && (file.type === "application/pdf" || /\.pdf$/i.test(file.name || "")))) {
      return "raw";
    }
    return "image";
  }

  function validateMediaFile(file, kind, cfg) {
    if (!file) {
      throw new Error("No file selected.");
    }
    if (file.size > cfg.maxFileBytes) {
      throw new Error("File exceeds maximum allowed size.");
    }
    if (kind === "image" && !file.type.startsWith("image/")) {
      throw new Error("Single image only.");
    }
    if (kind === "video" && !file.type.startsWith("video/")) {
      throw new Error("Limit 20 seconds only.");
    }
    if (kind === "pdf" && file.type !== "application/pdf" && !/\.pdf$/i.test(file.name || "")) {
      throw new Error("Single PDF document only.");
    }
  }

  function inspectVideoDuration(file) {
    return new Promise((resolve, reject) => {
      const objectUrl = URL.createObjectURL(file);
      const video = document.createElement("video");
      video.preload = "metadata";

      const cleanup = () => {
        URL.revokeObjectURL(objectUrl);
      };

      video.onloadedmetadata = () => {
        const duration = video.duration;
        cleanup();
        if (!Number.isFinite(duration) || duration <= 0) {
          reject(new Error("Could not verify video duration."));
          return;
        }
        resolve(duration);
      };

      video.onerror = () => {
        cleanup();
        reject(new Error("Limit 20 seconds only."));
      };

      video.src = objectUrl;
    });
  }

  async function uploadViaBackend(file, kind, cfg) {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("kind", kind);
    formData.append("cloudName", cfg.cloudName);

    const response = await fetch(cfg.endpoint, {
      method: "POST",
      body: formData
    });

    if (!response.ok) {
      throw new Error(`Upload endpoint failed (${response.status})`);
    }

    const data = await response.json();
    const url = data.url || data.secure_url || "";
    if (!url) {
      throw new Error("Upload endpoint returned no URL.");
    }

    return {
      url,
      publicId: data.public_id || data.publicId || "",
      resourceType: data.resource_type || resolveResourceType(kind, file),
      provider: "backend-cloudinary"
    };
  }

  async function uploadViaUnsignedPreset(file, kind, cfg) {
    const resourceType = resolveResourceType(kind, file);
    const uploadUrl = `https://api.cloudinary.com/v1_1/${encodeURIComponent(cfg.cloudName)}/${resourceType}/upload`;

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", cfg.uploadPreset);
    formData.append("folder", `qr-generator/${kind}`);

    const response = await fetch(uploadUrl, {
      method: "POST",
      body: formData
    });

    if (!response.ok) {
      throw new Error(`Cloudinary upload failed (${response.status})`);
    }

    const data = await response.json();
    const url = data.secure_url || data.url || "";
    if (!url) {
      throw new Error("Cloudinary returned no URL.");
    }

    return {
      url,
      publicId: data.public_id || "",
      resourceType,
      provider: "cloudinary-preset"
    };
  }

  window.uploadMediaToCloudinary = async function uploadMediaToCloudinary(file, kind) {
    const cfg = getRuntimeConfig();
    validateMediaFile(file, kind, cfg);

    if (kind === "video") {
      const duration = await inspectVideoDuration(file);
      if (duration > cfg.maxVideoSeconds) {
        throw new Error("Limit 20 seconds only.");
      }
    }

    if (cfg.endpoint) {
      return uploadViaBackend(file, kind, cfg);
    }

    if (cfg.uploadPreset) {
      return uploadViaUnsignedPreset(file, kind, cfg);
    }

    throw new Error(
      `Configure server upload endpoint or unsigned preset for ${CLOUDINARY_URL_CONFIG}`
    );
  };
})();
