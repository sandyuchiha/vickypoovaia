// Minimal Node static server (for local preview or any Node host). Vercel serves /public directly.
import http from "node:http"
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "public")
const PORT = process.env.PORT || 3000
const TYPES = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".txt": "text/plain; charset=utf-8", ".xml": "application/xml", ".svg": "image/svg+xml",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".gif": "image/gif",
  ".ico": "image/x-icon", ".woff2": "font/woff2", ".woff": "font/woff", ".mp4": "video/mp4", ".mov": "video/quicktime", ".webm": "video/webm",
}

function resolve(urlPath) {
  const clean = path.normalize(decodeURIComponent(urlPath)).replace(/^(\.\.[/\\])+/, "")
  let file = path.join(ROOT, clean)
  if (!file.startsWith(ROOT)) return null
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html")
  else if (!path.extname(file) && fs.existsSync(file + "/index.html")) file = path.join(file, "index.html")
  return fs.existsSync(file) ? file : null
}

http.createServer((req, res) => {
  const url = new URL(req.url, "http://x")
  const file = resolve(url.pathname)
  if (!file) {
    res.writeHead(404, { "Content-Type": "text/plain" })
    return res.end("Not found")
  }
  const ext = path.extname(file).toLowerCase()
  const size = fs.statSync(file).size
  const headers = {
    "Content-Type": TYPES[ext] || "application/octet-stream",
    "Accept-Ranges": "bytes",
    "Cache-Control": file.includes(`${path.sep}assets${path.sep}`) && !file.includes(`${path.sep}sites${path.sep}`) ? "public, max-age=31536000, immutable" : "no-cache",
  }
  const range = req.headers.range
  if (range) {
    const [s, e] = range.replace("bytes=", "").split("-")
    const start = parseInt(s, 10) || 0
    const end = e ? parseInt(e, 10) : size - 1
    res.writeHead(206, { ...headers, "Content-Range": `bytes ${start}-${end}/${size}`, "Content-Length": end - start + 1 })
    return fs.createReadStream(file, { start, end }).pipe(res)
  }
  res.writeHead(200, { ...headers, "Content-Length": size })
  fs.createReadStream(file).pipe(res)
}).listen(PORT, () => console.log(`http://localhost:${PORT}`))
