const fs = require("fs");
const path = require("path");

const PROGRESS_FILE = path.join("/tmp", "progress.json");

// ===== IN-MEMORY MULTIPLAYER ROOM MANAGER (Warm container state) =====
const rooms = global.__JOJO_ROOMS || new Map();
global.__JOJO_ROOMS = rooms;

function generateRoomCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  for (let attempt = 0; attempt < 40; attempt++) {
    let code = "";
    for (let i = 0; i < 4; i++) {
      code += chars[Math.floor(Math.random() * chars.length)];
    }
    if (!rooms.has(code)) return code;
  }
  return String(Date.now()).slice(-4);
}

function sendJson(res, status, data) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.end(JSON.stringify(data));
}

function readJson(req, maxBytes = 256 * 1024) {
  return new Promise((resolve, reject) => {
    if (req.body && typeof req.body === "object") {
      return resolve(req.body);
    }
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
        resolve({});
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

function queueMessage(room, targetRole, eventName, payload) {
  const key = targetRole === 1 ? "p1Queue" : "p2Queue";
  if (!room[key]) room[key] = [];
  room[key].push({ event: eventName, data: payload, id: Date.now() + Math.random() });
  if (room[key].length > 30) room[key].shift();

  // Also push via SSE if connected
  const res = targetRole === 1 ? room.p1Res : room.p2Res;
  pushSSE(res, eventName, payload);
}

module.exports = async function handler(req, res) {
  if (req.method === "OPTIONS") {
    res.statusCode = 200;
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    return res.end();
  }

  const parsedUrl = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  const pathname = parsedUrl.pathname;

  // 1. Progress saving/loading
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
      fs.writeFileSync(PROGRESS_FILE, JSON.stringify(body.progress), "utf8");
      return sendJson(res, 200, { ok: true, savedAt: Date.now() });
    } catch (err) {
      return sendJson(res, 400, { error: err.message });
    }
  }

  // 2. Open rooms list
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

  // 3. Create Room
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

  // 4. Join Room
  if (pathname === "/api/room/join" && req.method === "POST") {
    try {
      const body = await readJson(req);
      const code = String(body.code || "").trim().toUpperCase();
      const p2Char = String(body.charId || "dio");
      const room = rooms.get(code);
      if (!room) {
        return sendJson(res, 404, { error: `Room "${code}" not found. Check code.` });
      }

      room.p2Char = p2Char;
      room.started = true;
      room.lastActivity = Date.now();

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

  // 5. SSE Room Events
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
      "Access-Control-Allow-Origin": "*",
    });
    res.write("\n");

    room.lastActivity = Date.now();
    if (player === 1) room.p1Res = res;
    else room.p2Res = res;

    pushSSE(res, "connected", { code, player, started: room.started, p1Char: room.p1Char, p2Char: room.p2Char });

    if (room.started && room.p1Char && room.p2Char) {
      const payload = { code, p1Char: room.p1Char, p2Char: room.p2Char, stage: room.stage || "cairo", hazards: room.hazards !== false };
      pushSSE(res, "start", payload);
    }
    return;
  }

  // 6. Polling fallback for serverless function environments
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

  // 7. Inputs, state, taunts, rematch, leave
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
};
