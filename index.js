// index.js
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({ optionsSuccessStatus: 200 }));
app.use(express.static('public'));

// Root route (optional simple UI)
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

// Helper to get IP (works behind proxies like Glitch/Heroku)
function getClientIp(req) {
  // X-Forwarded-For may be a comma-separated list. Use first.
  const xForwardedFor = req.headers['x-forwarded-for'];
  if (xForwardedFor) {
    // first item is the client's IP
    const ips = xForwardedFor.split(',').map(s => s.trim());
    return ips[0];
  }
  // req.ip can be in form "::ffff:127.0.0.1" — strip IPv6 prefix if present
  const ip = req.ip || req.connection?.remoteAddress || req.socket?.remoteAddress;
  if (!ip) return null;
  return ip.replace(/^::ffff:/, '');
}

// API: request header parser
app.get('/api/whoami', (req, res) => {
  const ipaddress = getClientIp(req);
  const language = req.headers['accept-language'] ? req.headers['accept-language'].split(',')[0] : '';
  const software = req.headers['user-agent'] || '';

  res.json({
    ipaddress,
    language,
    software
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
