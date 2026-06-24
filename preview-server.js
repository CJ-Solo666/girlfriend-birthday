const http = require("http");
const fs = require("fs");
const path = require("path");

const root = __dirname;
const rootResolved = path.resolve(root);
const preferredPort = Number(process.env.PORT || 5173);

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml; charset=utf-8",
  ".mp3": "audio/mpeg",
  ".wav": "audio/wav"
};

const server = http.createServer((req, res) => {
    const urlPath = decodeURIComponent(req.url.split("?")[0]);
    const filePath = path.resolve(root, urlPath === "/" ? "index.html" : urlPath.replace(/^\/+/, ""));
    if (!filePath.startsWith(rootResolved)) {
      res.writeHead(403);
      res.end("Forbidden");
      return;
    }
    fs.readFile(filePath, (error, data) => {
      if (error) {
        res.writeHead(404);
        res.end("Not found");
        return;
      }
      const contentType = types[path.extname(filePath).toLowerCase()] || "application/octet-stream";
      const range = req.headers.range;
      if (range) {
        const match = /^bytes=(\d*)-(\d*)$/.exec(range);
        if (!match) {
          res.writeHead(416, { "Content-Range": `bytes */${data.length}` });
          res.end();
          return;
        }
        const start = match[1] ? Number(match[1]) : Math.max(0, data.length - Number(match[2] || 0));
        const end = match[2] ? Math.min(data.length - 1, Number(match[2])) : data.length - 1;
        if (start > end || start >= data.length) {
          res.writeHead(416, { "Content-Range": `bytes */${data.length}` });
          res.end();
          return;
        }
        const chunk = data.subarray(start, end + 1);
        res.writeHead(206, {
          "Accept-Ranges": "bytes",
          "Content-Range": `bytes ${start}-${end}/${data.length}`,
          "Content-Length": chunk.length,
          "Content-Type": contentType
        });
        if (req.method === "HEAD") res.end();
        else res.end(chunk);
        return;
      }
      res.writeHead(200, {
        "Accept-Ranges": "bytes",
        "Content-Length": data.length,
        "Content-Type": contentType
      });
      if (req.method === "HEAD") res.end();
      else res.end(data);
    });
  });

function listen(port, attempts = 0) {
  server.once("error", (error) => {
    if (error.code === "EADDRINUSE" && attempts < 10) {
      const nextPort = port + 1;
      console.log(`Port ${port} is busy, trying ${nextPort}...`);
      listen(nextPort, attempts + 1);
      return;
    }
    console.error(error.message);
    process.exit(1);
  });

  server.listen(port, "0.0.0.0", () => {
    console.log(`Preview: http://localhost:${port}`);
  });
}

listen(preferredPort);
