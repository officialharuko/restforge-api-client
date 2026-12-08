import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.resolve(__dirname, "../public");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8"
};

const sampleDevices = [
  { id: "esp32-solar-01", role: "SolarFlow Node", online: true, voltage: 19.4 },
  { id: "esp32-rover-02", role: "Cockpit Rover", online: true, voltage: 12.6 }
];

function sendJson(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(data, null, 2));
}

async function readBody(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  return Buffer.concat(chunks).toString("utf8");
}

/**
 * Create the RestForge HTTP server serving static assets and mock REST endpoints.
 */
export function createAppServer() {
  return http.createServer(async (req, res) => {
    const url = new URL(req.url || "/", "http://localhost");

    if (url.pathname === "/api/mock/health" && req.method === "GET") {
      return sendJson(res, 200, {
        status: "ok",
        service: "restforge-api-client",
        timestamp: new Date().toISOString()
      });
    }

    if (url.pathname === "/api/mock/devices" && req.method === "GET") {
      return sendJson(res, 200, { count: sampleDevices.length, devices: sampleDevices });
    }

    if (url.pathname === "/api/mock/devices" && req.method === "POST") {
      const raw = await readBody(req);
      try {
        const payload = JSON.parse(raw || "{}");
        const created = {
          id: payload.id || `esp32-node-${sampleDevices.length + 1}`,
          role: payload.role || "Generic Node",
          online: payload.online ?? true,
          voltage: Number(payload.voltage ?? 12.0)
        };
        sampleDevices.push(created);
        return sendJson(res, 201, created);
      } catch {
        return sendJson(res, 400, { error: "Invalid JSON body" });
      }
    }

    if (url.pathname === "/api/mock/echo") {
      const raw = await readBody(req);
      let parsedBody = raw;
      try {
        parsedBody = raw ? JSON.parse(raw) : null;
      } catch {
        // Keep raw text when not JSON
      }
      return sendJson(res, 200, {
        method: req.method,
        path: url.pathname,
        query: Object.fromEntries(url.searchParams.entries()),
        headers: req.headers,
        body: parsedBody
      });
    }

    // Serve static frontend files safely from PUBLIC_DIR
    const safeRel = path.normalize(url.pathname === "/" ? "/index.html" : url.pathname);
    const filePath = path.join(PUBLIC_DIR, safeRel);
    if (!filePath.startsWith(PUBLIC_DIR)) {
      return sendJson(res, 403, { error: "Forbidden" });
    }

    try {
      const content = await fs.readFile(filePath);
      const ext = path.extname(filePath);
      res.writeHead(200, { "Content-Type": MIME_TYPES[ext] || "application/octet-stream" });
      return res.end(content);
    } catch {
      return sendJson(res, 404, { error: "Not found" });
    }
  });
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const port = Number(process.env.PORT || 4175);
  const server = createAppServer();
  server.listen(port, "127.0.0.1", () => {
    console.log(`RestForge API Client running at http://127.0.0.1:${port}`);
  });
}
