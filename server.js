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

// Queue + SSE push (mirrors api/index.js): the queue serves the client's
// /api/room/poll fallback when SSE is down, e.g. a phone network switch.
function queueMessage(room, targetRole, eventName, payload) {
  const key = targetRole === 1 ? "p1Queue" : "p2Queue";
  if (!room[key]) room[key] = [];
  room[key].push({ event: eventName, data: payload, id: Date.now() + Math.random() });
  if (room[key].length > 30) room[key].shift();
  const res = targetRole === 1 ? room.p1Res : room.p2Res;
  pushSSE(res, eventName, payload);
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
        p1Queue: [],
        p2Queue: [],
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

      // Notify both players that Player 2 joined! (queued for poll
      // fallback + pushed over SSE to whoever is already connected)
      const startPayload = {
        code,
        p1Char: room.p1Char,
        p2Char: room.p2Char,
        stage: room.stage || "cairo",
        hazards: room.hazards !== false,
      };
      queueMessage(room, 1, "start", startPayload);
      queueMessage(room, 2, "start", startPayload);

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
      // Only the newly (re)connected player gets the start push. Pushing
      // to both made the host restart the match whenever the guest's SSE
      // connected or reconnected.
      const payload = { code, p1Char: room.p1Char, p2Char: room.p2Char, stage: room.stage || "cairo", hazards: room.hazards !== false };
      pushSSE(res, "start", payload);
      // Tell the peer this player is (back) online. Without this, a phone
      // whose SSE auto-reconnects after a screen lock stays silent until
      // it happens to send input/state, and the other phone's peer_left
      // grace timer would still expire and abandon the match.
      const peerRole = player === 1 ? 2 : 1;
      const peerRes = peerRole === 1 ? room.p1Res : room.p2Res;
      if (peerRes && !peerRes.writableEnded) {
        queueMessage(room, peerRole, "peer_back", { player });
      }
    }

    req.on("close", () => {
      if (player === 1 && room.p1Res === res) {
        room.p1Res = null;
        queueMessage(room, 2, "peer_left", { player: 1 });
      } else if (player === 2 && room.p2Res === res) {
        room.p2Res = null;
        queueMessage(room, 1, "peer_left", { player: 2 });
      }
    });
    return;
  }

  if (pathname === "/api/room/poll" && req.method === "GET") {
    const code = String(parsedUrl.searchParams.get("code") || "").trim().toUpperCase();
    const player = Number(parsedUrl.searchParams.get("player") || 0);
    const room = rooms.get(code);
    if (!room || (player !== 1 && player !== 2)) {
      return sendJson(res, 404, { error: "Room not found" });
    }
    room.lastActivity = Date.now();
    const key = player === 1 ? "p1Queue" : "p2Queue";
    const messages = (room[key] || []).splice(0, 30);
    return sendJson(res, 200, { messages, started: room.started });
  }

  if (pathname === "/api/room/input" && req.method === "POST") {
    try {
      const body = await readJson(req);
      const code = String(body.code || "").trim().toUpperCase();
      const room = rooms.get(code);
      if (!room) return sendJson(res, 404, { error: "Room not found" });
      room.lastActivity = Date.now();
      queueMessage(room, 1, "p2_input", {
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
      queueMessage(room, 2, "state", body.state);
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
      queueMessage(room, 1, "rematch", { by: body.player });
      queueMessage(room, 2, "rematch", { by: body.player });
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
      queueMessage(room, 1, "taunt", payload);
      queueMessage(room, 2, "taunt", payload);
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
          queueMessage(room, 2, "peer_left", { player: 1 });
          rooms.delete(code);
        } else if (player === 2) {
          room.p2Char = null;
          room.started = false;
          queueMessage(room, 1, "peer_left", { player: 2 });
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
