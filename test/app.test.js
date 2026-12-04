const test = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");
const app = require("../server");

function request(server, path) {
  return new Promise((resolve, reject) => {
    const address = server.address();
    const url = `http://127.0.0.1:${address.port}${path}`;
    http.get(url, (res) => {
      let body = "";
      res.on("data", (chunk) => {
        body += chunk;
      });
      res.on("end", () => {
        resolve({ statusCode: res.statusCode, body });
      });
    }).on("error", reject);
  });
}

test("GET / devuelve HTML con Hola Mundo", async (t) => {
  const server = app.listen(0);
  t.after(() => server.close());

  const res = await request(server, "/");
  assert.equal(res.statusCode, 200);
  assert.match(res.body, /¡Hola Mundo!/);
});

test("GET /api devuelve JSON con message y version", async (t) => {
  const server = app.listen(0);
  t.after(() => server.close());

  const res = await request(server, "/api");
  assert.equal(res.statusCode, 200);
  const data = JSON.parse(res.body);
  assert.equal(data.message, "Hola Mundo desde la Práctica Final DevOps");
  assert.ok(data.version);
});

test("GET /health devuelve status ok", async (t) => {
  const server = app.listen(0);
  t.after(() => server.close());

  const res = await request(server, "/health");
  assert.equal(res.statusCode, 200);
  assert.deepEqual(JSON.parse(res.body), { status: "ok" });
});