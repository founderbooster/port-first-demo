const http = require("http");

const port = parseInt(process.env.PORT, 10) || 3000;

const server = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/") {
    const body = "<!doctype html><html><head><meta charset=\"utf-8\"><title>FounderBooster Port-First Demo</title></head><body><h1>FounderBooster Port-First Demo</h1></body></html>";
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(body);
    return;
  }

  if (req.method === "GET" && req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify({ status: "ok" }));
    return;
  }

  if (req.method === "GET" && req.url === "/api/hello") {
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify({ message: "hello from port-first demo" }));
    return;
  }

  res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("Not Found");
});

server.listen(port, () => {
  console.log(`Port-first demo running on http://localhost:${port}`);
});
