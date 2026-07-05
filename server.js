require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

const server = http.createServer(app);
const io = new Server(server);

const PORT = process.env.PORT || 3000;

// simple in-memory store for connected accounts (placeholder)
const connectedAccounts = [];

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Generic webhook GET for verification (Facebook/Instagram style)
app.get('/webhook/:platform', (req, res) => {
  const platform = req.params.platform;
  // Facebook/IG uses hub.mode/hub.challenge/hub.verify_token
  if (req.query['hub.mode'] && req.query['hub.challenge']) {
    console.log(`[webhook][${platform}] verification`, req.query);
    // In production, verify hub.verify_token matches saved token
    return res.status(200).send(req.query['hub.challenge']);
  }
  res.sendStatus(200);
});

// Receive webhooks from platforms
app.post('/webhook/:platform', (req, res) => {
  const platform = req.params.platform;
  const payload = req.body;
  console.log(`[webhook][${platform}] payload:`, JSON.stringify(payload).slice(0,200));

  // Emit to connected clients in real-time
  io.emit('social_post', { platform, payload, receivedAt: new Date().toISOString() });

  res.json({ ok: true });
});

// Simple API to simulate posting (write) to connected platforms
app.post('/api/post', (req, res) => {
  const { platform, content } = req.body;
  if (!platform || !content) return res.status(400).json({ error: 'platform and content required' });

  // Placeholder: here you'd call platform SDK/API with stored tokens
  console.log(`[post] to ${platform}:`, content);

  const post = {
    platform,
    content,
    createdAt: new Date().toISOString(),
    author: 'PT Trust Holding (demo)'
  };

  // emit to clients as if the platform returned the new post
  io.emit('social_post', { platform, post });

  res.json({ ok: true, post });
});

app.get('/api/connected', (req, res) => {
  res.json({ connected: connectedAccounts });
});

// Serve admin simple page
app.get('/admin', (req, res) => {
  res.sendFile(__dirname + '/public/admin.html');
});

io.on('connection', (socket) => {
  console.log('socket connected', socket.id);
  socket.on('disconnect', () => console.log('socket disconnected', socket.id));
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
