import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;
const JWT_SECRET = process.env.JWT_SECRET || 'change-me';

// In-memory data stores (demo only)
const users = new Map(); // key: email, value: { email, passwordHash(plain for demo), name, aadhaar }
const otps = new Map();  // key: mobile, value: { code, expiresAt }

function makeToken(payload){
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '2h' });
}

// ===== Auth: Register =====
app.post('/api/auth/register', (req, res) => {
  const { name, email, password, aadhaar, mobile } = req.body || {};
  if (!name || !email || !password || !aadhaar || !mobile) return res.status(400).json({ error: 'Missing fields' });
  if (users.has(email)) return res.status(409).json({ error: 'User already exists' });
  // DEMO: do not store plain text in production.
  users.set(email, { name, email, passwordHash: password, aadhaar, mobile });
  return res.json({ ok: true });
});

// ===== Auth: Login =====
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body || {};
  const u = users.get(email);
  if (!u || u.passwordHash !== password) return res.status(401).json({ error: 'Invalid credentials' });
  const token = makeToken({ sub: email, name: u.name });
  res.json({ token, profile: { name: u.name, email: u.email, aadhaar: u.aadhaar, mobile: u.mobile } });
});

// ===== OTP: Send (MOCK) =====
app.post('/api/otp/send', (req, res) => {
  const { aadhaar, mobile } = req.body || {};
  // In real life: validate aadhaar format, verify that mobile is the UIDAI-registered number via licensed provider.
  if (!aadhaar || !mobile) return res.status(400).json({ error: 'Missing aadhaar or mobile' });
  // MOCK OTP generator
  const code = ('' + Math.floor(100000 + Math.random() * 900000));
  const ttlMs = 2 * 60 * 1000; // 2 minutes
  otps.set(mobile, { code, expiresAt: Date.now() + ttlMs });
  console.log(`[MOCK OTP] Mobile: ${mobile}, Code: ${code}`);
  res.json({ ok: true, message: 'OTP sent (mock). Check server logs.' });
});

// ===== OTP: Verify (MOCK) =====
app.post('/api/otp/verify', (req, res) => {
  const { mobile, code } = req.body || {};
  const item = otps.get(mobile);
  if (!item) return res.status(400).json({ error: 'No OTP issued' });
  if (Date.now() > item.expiresAt) return res.status(400).json({ error: 'OTP expired' });
  if (item.code !== code) return res.status(400).json({ error: 'Incorrect OTP' });
  otps.delete(mobile);
  res.json({ ok: true });
});

// ===== Protected check (example) =====
app.get('/api/me', (req, res) => {
  const auth = req.headers.authorization || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : null;
  try {
    const data = jwt.verify(token, JWT_SECRET);
    const u = users.get(data.sub);
    if (!u) return res.status(404).json({ error: 'User not found' });
    res.json({ profile: { name: u.name, email: u.email, aadhaar: u.aadhaar, mobile: u.mobile } });
  } catch (e) {
    res.status(401).json({ error: 'Unauthorized' });
  }
});

app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));