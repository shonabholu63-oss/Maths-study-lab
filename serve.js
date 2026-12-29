// Tiny local static server so the module scripts load.
// Run: bun serve.js
import { join, normalize } from "node:path";

const root = import.meta.dir;
const port = Number(process.env.PORT) || 5173;

Bun.serve({
  port,
  hostname: "127.0.0.1",
  async fetch(req) {
    const url = new URL(req.url);
    let file = decodeURIComponent(url.pathname);
    if (file === "/") file = "/index.html";
    const path = normalize(join(root, file));
    if (!path.startsWith(root)) return new Response("Not found", { status: 404 });
    const f = Bun.file(path);
    if (await f.exists()) return new Response(f);
    return new Response("Not found", { status: 404 });
  },
});

console.log(`Summit Maths: http://127.0.0.1:${port}/`);
