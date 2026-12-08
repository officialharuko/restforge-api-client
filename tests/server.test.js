import test from "node:test";
import assert from "node:assert/strict";
import { createAppServer } from "../src/server.js";

test("GET /api/mock/health returns ok", async () => {
  const server = createAppServer();
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();

  try {
    const res = await fetch(`http://127.0.0.1:${port}/api/mock/health`);
    assert.equal(res.status, 200);
    const json = await res.json();
    assert.equal(json.status, "ok");
    assert.equal(json.service, "restforge-api-client");
  } finally {
    server.close();
  }
});

test("POST /api/mock/echo mirrors JSON payload and query params", async () => {
  const server = createAppServer();
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();

  try {
    const res = await fetch(`http://127.0.0.1:${port}/api/mock/echo?mode=test`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ rover: "MERCABOT", speed: 80 })
    });
    assert.equal(res.status, 200);
    const json = await res.json();
    assert.equal(json.method, "POST");
    assert.equal(json.query.mode, "test");
    assert.deepEqual(json.body, { rover: "MERCABOT", speed: 80 });
  } finally {
    server.close();
  }
});
