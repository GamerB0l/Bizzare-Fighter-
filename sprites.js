(() => {
  "use strict";

  const cache = new Map(); // key -> { key, url, canvas, width, height, ready, version }

  const STAND_SET = new Set([
    "jotaro", "dio", "josuke", "giorno", "kira", "polnareff", "diavolo", "avdol", "kakyoin",
    "pucci", "jolyne", "petshop", "mariah", "anubis", "steelydan", "arabiafats", "iggy",
    "holhorse", "grayfly", "rohan", "okuyasu", "keicho", "trish", "bucciarati", "mista",
    "narancia", "koichi", "weather", "vanillaice", "ermes",
    "abbacchio", "fugo", "risotto", "prosciutto", "ghiaccio", "cioccolata", "ff", "anasui", "langrangler", "rikiel",
  ]);

  function fighterUrl(id, ultForm = false) {
    if (id === "kars" && ultForm) return "assets/fighters_opt/kars_ultimate.webp";
    return `assets/fighters_opt/${id}.webp`;
  }

  function thumbUrl(id) {
    return `assets/thumbs/${id}.webp`;
  }

  function standUrl(id, form = false) {
    if (id === "polnareff" && (form === true || form === "requiem" || form === "chariot_requiem")) {
      return "assets/stands_opt/chariot_requiem.webp";
    }
    if (id === "giorno" && (form === true || form === "ger" || form === "requiem")) {
      return "assets/stands_opt/ger.webp";
    }
    if (id === "pucci") {
      if (form === "mih") return "assets/stands_opt/pucci.webp";
      if (form === "cmoon") return "assets/stands_opt/cmoon.webp";
      return "assets/stands_opt/whitesnake.webp";
    }
    if (!STAND_SET.has(id)) return null;
    return `assets/stands_opt/${id}.webp`;
  }

  function loadWebp(key, url) {
    if (!url) return null;
    if (cache.has(key)) return cache.get(key);
    const entry = {
      key,
      url,
      canvas: null, // HTMLImageElement works directly in drawImage() & THREE.Texture!
      dataUrl: url,
      width: 240,
      height: 400,
      ready: false,
      version: 0,
    };
    cache.set(key, entry);

    let retries = 0;
    const fetchImg = (u) => {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => {
        entry.canvas = img;
        entry.width = img.naturalWidth || 240;
        entry.height = img.naturalHeight || 400;
        entry.ready = true;
        entry.version += 1;
      };
      img.onerror = () => {
        if (retries < 2) {
          retries += 1;
          setTimeout(() => fetchImg(`${url}?r=${retries}`), 300 * retries);
        }
      };
      img.src = u;
    };
    fetchImg(url);
    return entry;
  }

  function resolveFighterEntry(id, ultForm = false) {
    const key = id === "kars" && ultForm ? "kars_ultimate" : id;
    return loadWebp(key, fighterUrl(id, ultForm));
  }

  function resolveStandEntry(id, form = false) {
    const url = standUrl(id, form);
    if (!url) return null;
    const key = `stand_${url}`;
    return loadWebp(key, url);
  }

  window.JoJoSprites = {
    fighterUrl,
    thumbUrl,
    standUrl,
    get: resolveFighterEntry,
    getStand: resolveStandEntry,
    hasStandArt(id) {
      return STAND_SET.has(id);
    },
    bindImg(imgEl, entryOrUrl) {
      if (!imgEl || !entryOrUrl) return;
      const url = typeof entryOrUrl === "string" ? entryOrUrl : entryOrUrl.url;
      if (url && imgEl.getAttribute("src") !== url) {
        imgEl.style.visibility = "visible";
        imgEl.src = url;
      }
    },
  };
})();
