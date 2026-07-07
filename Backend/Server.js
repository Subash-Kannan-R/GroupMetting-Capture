require('dotenv').config();

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const federationRoutes = require('./routes/federations');
const authRoutes = require('./routes/auth');
const clusterRoutes = require('./routes/clusters');
const groupRoutes = require('./routes/groups');
const captureRoutes = require('./routes/captures');

const app = express();
const PORT = process.env.PORT || 8080;

connectDB();

app.use(cors());
app.use(express.json({ limit: '15mb' }));

app.get('/', (req, res) => {
  res.json({ message: 'Backend is running!', status: 'ok' });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/api/federations', federationRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/clusters', clusterRoutes);
app.use('/api/groups', groupRoutes);
app.use('/api/captures', captureRoutes);

app.use((req, res) => {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Internal server error', error: err.message });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
