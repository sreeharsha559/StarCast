// Local dev proxy for STARCAST web.
// Adds COEP/COOP headers (required by expo-sqlite's wa-sqlite / SharedArrayBuffer)
// to every response, including the HTML document which Expo's own middleware
// serves before Metro's enhanceMiddleware can touch it.
//
// Usage:
//   1. npx expo start --port 8081
//   2. node scripts/dev-web-server.js
//   3. Open http://localhost:8082
const http = require('http');
const net = require('net');

const TARGET_HOST = '127.0.0.1';
const TARGET_PORT = Number(process.env.EXPO_PORT || 8081);
const PORT = Number(process.env.WEB_PORT || 8082);

const SECURITY_HEADERS = {
  'cross-origin-embedder-policy': 'credentialless',
  'cross-origin-opener-policy': 'same-origin',
};

const server = http.createServer((req, res) => {
  const proxyReq = http.request(
    {
      host: TARGET_HOST,
      port: TARGET_PORT,
      path: req.url,
      method: req.method,
      headers: { ...req.headers, host: `localhost:${TARGET_PORT}` },
    },
    (proxyRes) => {
      res.writeHead(proxyRes.statusCode, { ...proxyRes.headers, ...SECURITY_HEADERS });
      proxyRes.pipe(res);
    }
  );
  proxyReq.on('error', () => {
    res.writeHead(502);
    res.end('Expo dev server unreachable on port ' + TARGET_PORT);
  });
  req.pipe(proxyReq);
});

// Tunnel WebSocket upgrades (Expo HMR / devtools) to the Expo server.
server.on('upgrade', (req, socket, head) => {
  const upstream = net.connect(TARGET_PORT, TARGET_HOST, () => {
    const headerLines = Object.entries(req.headers)
      .map(([key, value]) => `${key}: ${Array.isArray(value) ? value.join(', ') : value}`)
      .join('\r\n');
    upstream.write(`${req.method} ${req.url} HTTP/${req.httpVersion}\r\n${headerLines}\r\n\r\n`);
    if (head && head.length) upstream.write(head);
    upstream.pipe(socket);
    socket.pipe(upstream);
  });
  upstream.on('error', () => socket.destroy());
  socket.on('error', () => upstream.destroy());
});

server.listen(PORT, () => {
  console.log(`STARCAST web proxy: http://localhost:${PORT} -> http://localhost:${TARGET_PORT}`);
});
