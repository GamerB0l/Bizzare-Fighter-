const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3001;
const HOST = "0.0.0.0";
const ROOT = __dirname;
const PROGRESS_FILE = path.join(ROOT, "progress.json");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
};

// ===== IN-MEMORY MULTIPLAYER ROOM MANAGER =====
const rooms = new Map(); // code -> { code, p1Char, p2Char, p1Res, p2Res, started, createdAt, lastActivity }

function generateRoomCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // Avoid confusing 0/O/1/I
  for (let attempt = 0; attempt < 40; attempt++) {
    let code = "";
    for (let i = 0; i < 4; i++) {
      code += chars[Math.floor(Math.random() * chars.length)];
    }
    if (!rooms.has(code)) return code;
  }
  return String(Date.now()).slice(-4);
}

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Allow-Private-Network": "true",
};

function sendJson(res, status, data) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    ...CORS_HEADERS,
  });
  res.end(JSON.stringify(data));
}

function readJson(req, maxBytes = 256 * 1024) {
  return new Promise((resolve, reject) => {
    let total = 0;
    const chunks = [];
    req.on("data", (c) => {
      total += c.length;
      if (total > maxBytes) {
        reject(new Error("Payload too large"));
        req.destroy();
        return;
      }
      chunks.push(c);
    });
    req.on("end", () => {
      try {
        const str = Buffer.concat(chunks).toString("utf8");
        resolve(str ? JSON.parse(str) : {});
      } catch {
        reject(new Error("Invalid JSON"));
      }
    });
    req.on("error", reject);
  });
}

function pushSSE(res, eventName, payload) {
  if (!res || res.writableEnded) return;
  try {
    res.write(`event: ${eventName}\ndata: ${JSON.stringify(payload)}\n\n`);
  } catch {
    // Ignore broken pipe
  }
}

// Periodic cleanup of stale rooms (>30 min inactive) + SSE heartbeat
setInterval(() => {
  const now = Date.now();
  for (const [code, room] of rooms.entries()) {
    if (now - room.lastActivity > 30 * 60 * 1000) {
      if (room.p1Res && !room.p1Res.writableEnded) room.p1Res.end();
      if (room.p2Res && !room.p2Res.writableEnded) room.p2Res.end();
      rooms.delete(code);
    } else {
      if (room.p1Res && !room.p1Res.writableEnded) {
        try { room.p1Res.write(": ping\n\n"); } catch {}
      }
      if (room.p2Res && !room.p2Res.writableEnded) {
        try { room.p2Res.write(": ping\n\n"); } catch {}
      }
    }
  }
}, 20000);

async function handleApi(req, res, parsedUrl) {
  if (req.method === "OPTIONS") {
    res.writeHead(204, { ...CORS_HEADERS, "Cache-Control": "no-store" });
    return res.end();
  }
  const pathname = parsedUrl.pathname;

  // Persistent Server-Side Story & Profile Progress (survives iframe localStorage clears!)
  if (pathname === "/api/progress" && req.method === "GET") {
    try {
      if (fs.existsSync(PROGRESS_FILE)) {
        const raw = fs.readFileSync(PROGRESS_FILE, "utf8");
        return sendJson(res, 200, { progress: JSON.parse(raw) });
      }
      return sendJson(res, 200, { progress: null });
    } catch {
      return sendJson(res, 200, { progress: null });
    }
  }

  if (pathname === "/api/progress" && req.method === "POST") {
    try {
      const body = await readJson(req);
      if (!body || !body.progress) return sendJson(res, 400, { error: "Missing progress payload" });
      const tmp = PROGRESS_FILE + ".tmp";
      fs.writeFileSync(tmp, JSON.stringify(body.progress), "utf8");
      fs.renameSync(tmp, PROGRESS_FILE);
      return sendJson(res, 200, { ok: true, savedAt: Date.now() });
    } catch (err) {
      return sendJson(res, 400, { error: err.message });
    }
  }

  if (pathname === "/api/rooms" && req.method === "GET") {
    const now = Date.now();
    const list = [];
    for (const [code, r] of rooms.entries()) {
      if (!r.started && (!r.p2Char || !r.p2Res)) {
        list.push({
          code,
          p1Char: r.p1Char,
          stage: r.stage || "cairo",
          hazards: r.hazards !== false,
          ageSec: Math.max(0, Math.floor((now - r.createdAt) / 1000)),
        });
      }
    }
    return sendJson(res, 200, { rooms: list });
  }

  if (pathname === "/api/room/create" && req.method === "POST") {
    try {
      const body = await readJson(req);
      const code = generateRoomCode();
      const p1Char = String(body.charId || "jotaro");
      const stage = String(body.stage || "cairo");
      const hazards = body.hazards !== false;
      rooms.set(code, {
        code,
        p1Char,
        p2Char: null,
        stage,
        hazards,
        p1Res: null,
        p2Res: null,
        started: false,
        createdAt: Date.now(),
        lastActivity: Date.now(),
      });
      return sendJson(res, 200, { code, player: 1, p1Char, stage, hazards });
    } catch (err) {
      return sendJson(res, 400, { error: err.message });
    }
  }

  if (pathname === "/api/room/join" && req.method === "POST") {
    try {
      const body = await readJson(req);
      const code = String(body.code || "").trim().toUpperCase();
      const p2Char = String(body.charId || "dio");
      const room = rooms.get(code);
      if (!room) {
        return sendJson(res, 404, { error: `Room "${code}" not found. Check the 4-letter code.` });
      }
      if (room.p2Char && room.p2Res && !room.p2Res.writableEnded) {
        return sendJson(res, 409, { error: "Room is already full (2/2 players)." });
      }

      room.p2Char = p2Char;
      room.started = true;
      room.lastActivity = Date.now();

      // Notify Host (Player 1) that Player 2 joined!
      pushSSE(room.p1Res, "start", {
        code,
        p1Char: room.p1Char,
        p2Char: room.p2Char,
        stage: room.stage || "cairo",
        hazards: room.hazards !== false,
      });

      return sendJson(res, 200, {
        code,
        player: 2,
        p1Char: room.p1Char,
        p2Char: room.p2Char,
        stage: room.stage || "cairo",
        hazards: room.hazards !== false,
      });
    } catch (err) {
      return sendJson(res, 400, { error: err.message });
    }
  }

  if (pathname === "/api/room/events" && req.method === "GET") {
    const code = String(parsedUrl.searchParams.get("code") || "").trim().toUpperCase();
    const player = Number(parsedUrl.searchParams.get("player") || 0);
    const room = rooms.get(code);
    if (!room || (player !== 1 && player !== 2)) {
      return sendJson(res, 404, { error: "Invalid room or player." });
    }

    res.writeHead(200, {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
      "X-Accel-Buffering": "no",
      ...CORS_HEADERS,
    });
    res.write("\n");

    room.lastActivity = Date.now();
    if (player === 1) {
      if (room.p1Res && !room.p1Res.writableEnded) room.p1Res.end();
      room.p1Res = res;
    } else {
      if (room.p2Res && !room.p2Res.writableEnded) room.p2Res.end();
      room.p2Res = res;
    }

    pushSSE(res, "connected", { code, player, started: room.started, p1Char: room.p1Char, p2Char: room.p2Char });

    if (room.started && room.p1Char && room.p2Char) {
      const payload = { code, p1Char: room.p1Char, p2Char: room.p2Char, stage: room.stage || "cairo", hazards: room.hazards !== false };
      pushSSE(room.p1Res, "start", payload);
      pushSSE(room.p2Res, "start", payload);
    }

    req.on("close", () => {
      if (player === 1 && room.p1Res === res) {
        room.p1Res = null;
        pushSSE(room.p2Res, "peer_left", { player: 1 });
      } else if (player === 2 && room.p2Res === res) {
        room.p2Res = null;
        pushSSE(room.p1Res, "peer_left", { player: 2 });
      }
    });
    return;
  }

  if (pathname === "/api/room/input" && req.method === "POST") {
    try {
      const body = await readJson(req);
      const code = String(body.code || "").trim().toUpperCase();
      const room = rooms.get(code);
      if (!room) return sendJson(res, 404, { error: "Room not found" });
      room.lastActivity = Date.now();
      pushSSE(room.p1Res, "p2_input", {
        inputs: body.inputs || {},
        pressed: body.pressed || {},
      });
      return sendJson(res, 200, { ok: true });
    } catch (err) {
      return sendJson(res, 400, { error: err.message });
    }
  }

  if (pathname === "/api/room/state" && req.method === "POST") {
    try {
      const body = await readJson(req);
      const code = String(body.code || "").trim().toUpperCase();
      const room = rooms.get(code);
      if (!room) return sendJson(res, 404, { error: "Room not found" });
      room.lastActivity = Date.now();
      pushSSE(room.p2Res, "state", body.state);
      return sendJson(res, 200, { ok: true });
    } catch (err) {
      return sendJson(res, 400, { error: err.message });
    }
  }

  if (pathname === "/api/room/rematch" && req.method === "POST") {
    try {
      const body = await readJson(req);
      const code = String(body.code || "").trim().toUpperCase();
      const room = rooms.get(code);
      if (!room) return sendJson(res, 404, { error: "Room not found" });
      room.lastActivity = Date.now();
      pushSSE(room.p1Res, "rematch", { by: body.player });
      pushSSE(room.p2Res, "rematch", { by: body.player });
      return sendJson(res, 200, { ok: true });
    } catch (err) {
      return sendJson(res, 400, { error: err.message });
    }
  }

  if (pathname === "/api/room/taunt" && req.method === "POST") {
    try {
      const body = await readJson(req);
      const code = String(body.code || "").trim().toUpperCase();
      const room = rooms.get(code);
      if (!room) return sendJson(res, 404, { error: "Room not found" });
      room.lastActivity = Date.now();
      const payload = { player: Number(body.player || 1), text: String(body.text || "ゴゴゴ").slice(0, 32) };
      pushSSE(room.p1Res, "taunt", payload);
      pushSSE(room.p2Res, "taunt", payload);
      return sendJson(res, 200, { ok: true });
    } catch (err) {
      return sendJson(res, 400, { error: err.message });
    }
  }

  if (pathname === "/api/room/leave" && req.method === "POST") {
    try {
      const body = await readJson(req);
      const code = String(body.code || "").trim().toUpperCase();
      const player = Number(body.player || 0);
      const room = rooms.get(code);
      if (room) {
        if (player === 1) {
          pushSSE(room.p2Res, "peer_left", { player: 1 });
          rooms.delete(code);
        } else if (player === 2) {
          room.p2Char = null;
          room.started = false;
          pushSSE(room.p1Res, "peer_left", { player: 2 });
        }
      }
      return sendJson(res, 200, { ok: true });
    } catch (err) {
      return sendJson(res, 400, { error: err.message });
    }
  }

  return sendJson(res, 404, { error: "Unknown API endpoint" });
}

const server = http.createServer((req, res) => {
  const parsedUrl = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  const urlPath = parsedUrl.pathname;

  if (urlPath.startsWith("/api/")) {
    return handleApi(req, res, parsedUrl);
  }

  const clean = urlPath === "/" ? "/index.html" : urlPath;
  const filePath = path.resolve(ROOT, "." + clean);

  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403);
    return res.end("Forbidden");
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      return res.end("Not Found");
    }
    const ext = path.extname(filePath).toLowerCase();
    const isAsset = urlPath.startsWith("/assets/");
    res.writeHead(200, {
      "Content-Type": MIME[ext] || "application/octet-stream",
      "Cache-Control": isAsset ? "public, max-age=86400" : "no-store, no-cache, must-revalidate",
      "Access-Control-Allow-Origin": "*",
    });
    res.end(data);
  });
});

server.listen(PORT, HOST, () => {
  console.log(`JoJo Stand Arena (with Room Code Multiplayer) running at http://${HOST}:${PORT}`);
});
