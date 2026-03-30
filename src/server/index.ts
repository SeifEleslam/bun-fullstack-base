import { Elysia } from "elysia";
import { apiControllers } from "./modules";
import { existsSync, mkdirSync, readdirSync, unlinkSync } from "node:fs";

const PORT = process.env.PORT || 3000;
const isProd = process.env.NODE_ENV === "production";

// Ensure public directory exists
const PUBLIC_DIR = "./public";
if (!existsSync(PUBLIC_DIR)) {
  mkdirSync(PUBLIC_DIR);
}

/**
 * Clean up old build artifacts from the public directory.
 * Excludes source index.html and generated dist.css.
 */
function cleanPublicDir() {
  console.log("🧹 Cleaning up old build artifacts...");
  if (!existsSync(PUBLIC_DIR)) return;

  const files = readdirSync(PUBLIC_DIR);
  for (const file of files) {
    // Skip protected files
    if (file === "index.html" || file === "index.css") continue;

    // Delete generated .js, .css, and .map files
    if (
      file.endsWith(".js") ||
      file.endsWith(".css") ||
      file.endsWith(".js.map")
    ) {
      unlinkSync(`${PUBLIC_DIR}/${file}`);
    }
  }
}

/**
 * Frontend Build Function
 */
async function buildFrontend() {
  cleanPublicDir();

  console.log("🚀 Building frontend assets...");
  const build = await Bun.build({
    entrypoints: ["./src/client/main.tsx"],
    outdir: PUBLIC_DIR,
    splitting: true,
    minify: isProd,
    target: "browser",
    naming: "[name]-[hash].[ext]",
  });

  if (!build.success) {
    console.error("❌ Build failed:", build.logs);
    if (isProd) process.exit(1);
    return;
  }

  const mainFile = build.outputs.find(
    (o) => o.path.includes("main-") && o.path.endsWith(".js"),
  );
  const mainFileName = mainFile ? mainFile.path.split("/").pop() : "main.js";

  const sourcePath = `${PUBLIC_DIR}/index.html`;
  const targetPath = `${PUBLIC_DIR}/index.generated.html`;

  if (existsSync(sourcePath)) {
    let html = await Bun.file(sourcePath).text();
    const scriptTag = `<script type="module" src="/${mainFileName}"></script>`;
    if (html.includes('<script type="module" src="/main.js"></script>')) {
      html = html.replace(
        '<script type="module" src="/main.js"></script>',
        scriptTag,
      );
    } else if (html.includes("</body>")) {
      html = html.replace("</body>", `${scriptTag}\n</body>`);
    }

    await Bun.write(targetPath, html);
    console.log(`✅ Build complete. HTML generated: ${targetPath}`);
  }
}

// Initial Build
await buildFrontend();

// Development Mode Watchers
// 1. Tailwind CSS Watcher: Compiles Tailwind into index.css
console.log("🎨 Watching for Tailwind changes...");
Bun.spawn([
  "bun",
  "tailwindcss",
  "-i",
  "./src/client/index.css",
  "-o",
  "./public/index.css",
  !isProd ? "--watch" : "",
]);

// 2. Frontend Watcher: Rebuilds bundle when client files change
if (!isProd) {
  const { watch } = await import("node:fs");
  console.log("👀 Watching for frontend changes...");
  watch("./src/client", { recursive: true }, async () => {
    // Avoid infinite loop if index.css is updated by Tailwind
    await buildFrontend();
  });
}

const app = new Elysia()
  .group(
    "/api",
    (app) =>
      apiControllers.reduce(
        (acc, controller) => (acc as any).use(controller),
        app as any,
      ) as any,
  )
  .get("*", async ({ path }) => {
    if (path.startsWith("/api/")) {
      return new Response("API Endpoint Not Found", { status: 404 });
    }

    const fileName = path.slice(1);
    if (fileName) {
      const file = Bun.file(`${PUBLIC_DIR}/${fileName}`);
      if (await file.exists()) {
        return new Response(file);
      }
    }

    const indexGenerated = Bun.file(`${PUBLIC_DIR}/index.generated.html`);
    if (await indexGenerated.exists()) {
      return new Response(indexGenerated);
    }

    return new Response("Index.generated.html not found", { status: 404 });
  })
  .listen(PORT);

export type App = typeof app;

console.log(`🦊 Elysia is running at http://localhost:${app.server?.port}`);
