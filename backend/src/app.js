const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const env = require('./config/env');
const { notFound, errorHandler } = require('./middleware/errorHandler');
const { requireDatabase } = require('./middleware/requireDb');

const publicRoutes = require('./routes/publicRoutes');
const authRoutes = require('./routes/authRoutes');
const citizenRoutes = require('./routes/citizenRoutes');
const aiRoutes = require('./routes/aiRoutes');
const pickupRoutes = require('./routes/pickupRoutes');
const agentRoutes = require('./routes/agentRoutes');
const rewardRoutes = require('./routes/rewardRoutes');
const adminRoutes = require('./routes/adminRoutes');
const notificationRoutes = require('./routes/notificationRoutes');

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: env.corsOrigin.split(',').map((s) => s.trim()),
    credentials: true,
  })
);
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true, limit: '2mb' }));

app.use('/api', publicRoutes);
app.use('/api/auth', requireDatabase, authRoutes);
app.use('/api/citizens', requireDatabase, citizenRoutes);
app.use('/api/ai', requireDatabase, aiRoutes);
app.use('/api/pickups', requireDatabase, pickupRoutes);
app.use('/api/agents', requireDatabase, agentRoutes);
app.use('/api/rewards', requireDatabase, rewardRoutes);
app.use('/api/admin', requireDatabase, adminRoutes);
app.use('/api/notifications', requireDatabase, notificationRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
