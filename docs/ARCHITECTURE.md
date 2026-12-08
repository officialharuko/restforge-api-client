# RestForge Architecture

## Server Design (`src/server.js`)

`createAppServer()` exports a pure `http.Server` factory so integration tests can bind to ephemeral ports (`listen(0)`) cleanly.

### Built-In Endpoints

- `GET /api/mock/health` — Returns service health and ISO timestamp.
- `GET /api/mock/devices` — Lists sample IoT nodes.
- `POST /api/mock/devices` — Appends a new device JSON record.
- `ANY /api/mock/echo` — Mirrors HTTP method, query parameters, headers, and parsed body.

### Static Assets

Requests outside `/api/mock/*` resolve strictly inside `public/` with path-traversal protection (`filePath.startsWith(PUBLIC_DIR)`).
