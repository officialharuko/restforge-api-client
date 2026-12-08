# RestForge API Client

A local-first **REST API workbench and mock device server** built with **Node.js**, **HTML5**, **CSS3**, and **Vanilla ES6 JavaScript**.

## Screenshot & UI Walkthrough

![RestForge API Client Screenshot](./docs/screenshot.png)

- **Preset Bar & Request Builder**: Quickly load `/api/mock/health`, `/api/mock/devices`, or `/api/mock/echo`, choose an HTTP method (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`), and send requests.
- **Headers & JSON Body Editors**: Edit JSON request headers and payloads side by side before dispatching with the browser `fetch` API.
- **Response Inspector & History Sidebar**: Displays HTTP status (`200 OK`), round-trip latency (`ms`), formatted JSON output, and clickable `localStorage` request history on the left.

## Tech Stack

| Layer | Technology |
| --- | --- |
| Backend & Mock API | Node.js Built-in `http` & `fs/promises` (Zero external dependencies) |
| Frontend | HTML5, CSS3 Grid, Vanilla JavaScript (`fetch` API, `localStorage`) |
| Testing | Node.js Built-in Test Runner (`node --test`) |

## Getting Started

```bash
npm start
```

Then open `http://127.0.0.1:4175` in your browser.

Run automated API tests:

```bash
npm test
```

## Documentation

See [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) for endpoint contracts and static file serving behavior.
