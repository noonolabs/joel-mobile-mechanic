// Production server for the built site. `vite build` (via the official TanStack Start
// Nitro path) emits a Vercel Build Output API bundle in .vercel/output: static client
// assets (.vercel/output/static) plus the SSR server function
// (.vercel/output/functions/__server.func/index.mjs). This wrapper serves that bundle
// with srvx — the same h3/srvx runtime Nitro builds the function on and the exact
// preview server Nitro itself recommends (see .vercel/output/nitro.json "preview").
// Run `bun run build` before starting. Restart it with `bun run publish`.
//
// Starting a new instance supersedes the old one: it frees the port no matter which
// user owns the current server (provisioning starts it as `engine`; a team member's
// `bun run publish` runs as their own user), so publish never collides with an
// already-running server. Every sandbox user has passwordless sudo, so the takeover
// works across user boundaries.
import { spawn } from "node:child_process";

// Pinned, NOT read from the environment. The published preview URL
// (<label>.<PUBLIC_SITE_DOMAIN>) is reverse-proxied to 0.0.0.0:3000 inside the
// sandbox, so the default site MUST bind there. Bun auto-loads .env files, so
// honouring process.env.PORT/HOST would let a stray env var or a .env in the site
// dir silently move the site off :3000 (or onto loopback) and break the public URL.
const PORT = 3000;
const HOST = "0.0.0.0";
const OUTPUT = `${import.meta.dir}/.vercel/output`;
const ENTRY = `${OUTPUT}/functions/__server.func/index.mjs`;
const STATIC = `${OUTPUT}/static`;
const SRVX_BIN = `${import.meta.dir}/node_modules/.bin/srvx`;

// Free PORT regardless of which user owns the current listener. lsof runs under
// sudo so it can see (and the kill can signal) a process owned by another user;
// the loop waits for the socket to actually release before we bind.
const freePort =
  `for _ in $(seq 1 25); do ` +
  `pids=$(lsof -t -iTCP:${String(PORT)} -sTCP:LISTEN 2>/dev/null || true); ` +
  `if [ -z "$pids" ]; then exit 0; fi; ` +
  `kill $pids 2>/dev/null || true; sleep 0.2; ` +
  `done`;
await Bun.$`sudo sh -c ${freePort}`.quiet().nothrow();

// srvx serve: static files first, SSR function for the rest (mirrors how Vercel
// serves the Build Output: /assets/* + filesystem, then everything else to the
// SSR function). Keep the process attached to this process so the shell can
// supervise it; publish.sh waits for the port to answer before reporting success.
const child = spawn(
  SRVX_BIN,
  ["serve", "--entry", ENTRY, "--static", STATIC, "--port", String(PORT), "--host", HOST],
  { stdio: "inherit" },
);
child.on("exit", (code) => {
  console.log(`team-site server exited with code ${code ?? "unknown"}`);
  process.exit(code ?? 1);
});
