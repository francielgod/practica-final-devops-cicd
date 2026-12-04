const express = require("express");

const app = express();
const port = process.env.PORT || 3000;
const appVersion = process.env.APP_VERSION || "1.0.0";

app.get("/", (req, res) => {
  res.status(200).type("html").send(`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Práctica Final DevOps</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background-color: #eef2f6;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      color: #1f2937;
    }
    .card {
      background: #ffffff;
      padding: 3rem 3.5rem;
      border-radius: 14px;
      box-shadow: 0 10px 25px rgba(15, 23, 42, 0.08);
      text-align: center;
      max-width: 480px;
      width: 90%;
    }
    h1 { color: #1d4ed8; font-size: 2.2rem; margin-bottom: 1rem; }
    p { color: #374151; font-size: 1.05rem; line-height: 1.6; margin-bottom: 0.5rem; }
    .badge {
      display: inline-block;
      margin-top: 1rem;
      padding: 0.35rem 0.75rem;
      background: #eff6ff;
      color: #1d4ed8;
      border-radius: 999px;
      font-size: 0.85rem;
      font-weight: 600;
    }
  </style>
</head>
<body>
  <main class="card">
    <h1>¡Hola Mundo!</h1>
    <p>Práctica Final de DevOps — CI/CD con GitHub Actions.</p>
    <p>Contenerizada con Docker y desplegada en producción.</p>
    <span class="badge">Versión ${appVersion} · Node.js + Express</span>
  </main>
</body>
</html>`);
});

app.get("/api", (req, res) => {
  res.status(200).json({
    message: "Hola Mundo desde la Práctica Final DevOps",
    version: appVersion,
    timestamp: new Date().toISOString()
  });
});

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

if (require.main === module) {
  app.listen(port, () => {
    console.log(`Servidor activo en el puerto ${port}`);
  });
}

module.exports = app;