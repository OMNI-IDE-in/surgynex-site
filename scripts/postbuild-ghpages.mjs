/**
 * Generates a clean, noindex branded 404.html inside dist/client/ for GitHub Pages.
 * Prevents soft-404 indexing while maintaining Surgynex's luxury editorial identity.
 */
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";

const DIST = resolve(process.cwd(), "dist", "client");

const html404 = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>404 — Page Not Found | Surgynex</title>
  <meta name="robots" content="noindex, nofollow" />
  <meta name="theme-color" content="#184A38" />
  <link rel="icon" href="/icon-512.png?v=6" type="image/png" />
  <link rel="alternate icon" href="/favicon.ico?v=6" type="image/x-icon" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500&family=Manrope:wght@400;500;600&display=swap" rel="stylesheet" />
  <style>
    :root { color-scheme: light; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      min-height: 100vh;
      display: grid;
      place-items: center;
      background: #FAF7F2;
      color: #12231C;
      font-family: "Manrope", system-ui, -apple-system, sans-serif;
      padding: 2rem;
    }
    main {
      max-width: 28rem;
      text-align: center;
      border: 1px solid rgba(198, 164, 100, 0.35);
      background: #FFFFFF;
      padding: 3rem 2.25rem;
    }
    .eyebrow {
      font-size: 0.72rem;
      font-weight: 600;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: #184A38;
    }
    h1 {
      margin-top: 0.75rem;
      font-family: "Cormorant Garamond", Georgia, serif;
      font-size: 4.5rem;
      font-weight: 500;
      line-height: 1;
      color: #12231C;
    }
    h2 {
      margin-top: 0.75rem;
      font-family: "Cormorant Garamond", Georgia, serif;
      font-size: 1.75rem;
      font-weight: 500;
    }
    p {
      margin-top: 0.75rem;
      font-size: 0.9rem;
      line-height: 1.6;
      color: #4E5C56;
    }
    .actions {
      margin-top: 1.75rem;
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 0.75rem;
    }
    a {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0.65rem 1.25rem;
      font-size: 0.875rem;
      font-weight: 500;
      text-decoration: none;
      border-radius: 2px;
      transition: opacity 0.2s ease;
    }
    a.primary { background: #184A38; color: #FAF7F2; }
    a.secondary { border: 1px solid #D9D3C7; color: #12231C; }
    a:hover { opacity: 0.9; }
  </style>
</head>
<body>
  <main>
    <p class="eyebrow">Surgynex · Spine Surgical Navigation</p>
    <h1>404</h1>
    <h2>Page not found</h2>
    <p>The page you requested does not exist on surgynex.com or has moved to a new path.</p>
    <div class="actions">
      <a class="primary" href="/">Return to Surgynex</a>
      <a class="secondary" href="/products/spine-robotics/">Spine Robotics</a>
    </div>
  </main>
</body>
</html>
`;

writeFileSync(resolve(DIST, "404.html"), html404, "utf8");
console.log("[postbuild] Generated branded noindex dist/client/404.html for GitHub Pages.");
