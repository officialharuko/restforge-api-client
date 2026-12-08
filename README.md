# RestForge API Client

A local-first **REST API workbench and mock device server** built with **Node.js**, **HTML5**, **CSS3**, and **Vanilla ES6 JavaScript**.


## Screenshot

![RestForge API Client Screenshot](./docs/screenshot.png)

## Tech Stack

| Layer | Technology |
| --- | --- |
| Backend & Mock API | Node.js Built-in `http` & `fs/promises` (Zero external dependencies) |
| Frontend | HTML5, CSS3 Grid, Vanilla JavaScript (`fetch` API, `localStorage`) |
| Testing | Node.js Built-in Test Runner (`node --test`) |

## Features

- **HTTP Method Runner** (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`) with JSON header & body editors
- **Built-In Mock Endpoints** (`/api/mock/health`, `/api/mock/devices`, `/api/mock/echo`) for instant offline testing
- **Latency & Status Inspector** showing exact response time (`ms`) and pretty-printed JSON
- **Persistent Request History** stored in `localStorage`

## Project Structure

```text
restforge-api-client/
├── docs/
│   └── ARCHITECTURE.md
├── public/
│   ├── app.js
│   ├── index.html
│   └── styles.css
├── src/
│   └── server.js
├── tests/
│   └── server.test.js
├── package.json
└── README.md
```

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
