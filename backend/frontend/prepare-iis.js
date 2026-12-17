// Next.js standalone output -> Windows IIS + iisnode deployment package.
//
// IIS and some FTP clients treat dot-prefixed folders (".next") as hidden and
// can silently skip them during transfer. This script copies the standalone
// build into ./publish, renames ".next" to "_next_server", updates the
// embedded Next.js config (distDir) and server.js accordingly, patches the
// iisnode named-pipe PORT quirk, and writes a ready-to-use web.config.
const fs = require("fs");
const path = require("path");

const root = __dirname;
const standaloneDir = path.join(root, ".next", "standalone");
const staticDir = path.join(root, ".next", "static");
const publicDir = path.join(root, "public");
const publishDir = path.join(root, "publish");

if (!fs.existsSync(standaloneDir)) {
  console.error("./.next/standalone not found. Run 'next build' first (output: \"standalone\" must be set in next.config).");
  process.exit(1);
}

// 1. Clean previous publish folder
fs.rmSync(publishDir, { recursive: true, force: true });
fs.mkdirSync(publishDir, { recursive: true });

// 2. Copy standalone output into publish/
fs.cpSync(standaloneDir, publishDir, { recursive: true });

// 3. Copy public/ into publish/public
if (fs.existsSync(publicDir)) {
  fs.cpSync(publicDir, path.join(publishDir, "public"), { recursive: true });
}

// 4. Rename .next -> _next_server, then copy in the static assets
//    (standalone's own .next does not include /static, only /server)
const oldNextDir = path.join(publishDir, ".next");
const newNextDir = path.join(publishDir, "_next_server");
fs.renameSync(oldNextDir, newNextDir);
fs.cpSync(staticDir, path.join(newNextDir, "static"), { recursive: true });

// 5. Patch server.js: distDir -> _next_server, and iisnode named-pipe PORT handling
const serverJsPath = path.join(publishDir, "server.js");
let serverJs = fs.readFileSync(serverJsPath, "utf8");

if (!serverJs.includes('"distDir":"./.next"')) {
  console.warn("Warning: expected distDir string not found in server.js — Next.js version may have changed its output format. Check server.js manually.");
} else {
  serverJs = serverJs.replace('"distDir":"./.next"', '"distDir":"./_next_server"');
}

// iisnode proxies over a named pipe, so there's no meaningful "self" host/port
// for Next.js to construct self-referential URLs from. trustHostHeader makes it
// trust the incoming Host header instead. Next's config schema silently strips
// this key from next.config.ts (it's an unrecognized "experimental" option in
// this version), so it has to be patched directly into the built output.
if (!serverJs.includes('"trustHostHeader":false')) {
  console.warn("Warning: expected trustHostHeader string not found in server.js — Next.js version may have changed its output format. Check server.js manually.");
} else {
  serverJs = serverJs.replace('"trustHostHeader":false', '"trustHostHeader":true');
}

const originalPortBlock = `const currentPort = parseInt(process.env.PORT, 10) || 3000\nconst hostname = process.env.HOSTNAME || '0.0.0.0'`;
const patchedPortBlock = [
  "// iisnode passes PORT as a named pipe path (e.g. \\\\\\\\.\\\\pipe\\\\...) rather than",
  "// a TCP port number. parseInt() on that string yields NaN, so detect the",
  "// pipe form and pass it through as-is; net.Server.listen() accepts a pipe path.",
  "const rawPort = process.env.PORT",
  "const isNamedPipe = typeof rawPort === 'string' && rawPort.startsWith('\\\\\\\\.\\\\pipe\\\\')",
  "const currentPort = isNamedPipe ? rawPort : (parseInt(rawPort, 10) || 3000)",
  "const hostname = isNamedPipe ? undefined : (process.env.HOSTNAME || '0.0.0.0')",
].join("\n");

if (!serverJs.includes(originalPortBlock)) {
  console.warn("Warning: expected PORT/hostname block not found in server.js — Next.js version may have changed its output format. Check server.js manually for iisnode named-pipe compatibility.");
} else {
  serverJs = serverJs.replace(originalPortBlock, patchedPortBlock);
}

fs.writeFileSync(serverJsPath, serverJs, "utf8");

// 6. Generate web.config for IIS + iisnode
const webConfig = `<?xml version="1.0" encoding="utf-8"?>
<configuration>
  <system.webServer>
    <handlers>
      <add name="iisnode" path="server.js" verb="*" modules="iisnode" />
    </handlers>
    <rewrite>
      <rules>
        <rule name="DynamicContent">
          <match url="/*" />
          <action type="Rewrite" url="server.js" />
        </rule>
      </rules>
    </rewrite>
    <iisnode watchedFiles="web.config;*.js" loggingEnabled="true" devErrorsEnabled="false" />
  </system.webServer>
</configuration>
`;
fs.writeFileSync(path.join(publishDir, "web.config"), webConfig, "utf8");

console.log(`IIS publish package ready at ${publishDir}`);
