const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection String
const MONGODB_URI = 'mongodb+srv://Ayush:pOdyNhiXmYDssNpm@techfiesta.veaxdtt.mongodb.net/smartIrrigation?retryWrites=true&w=majority&appName=TechFiesta';

// Connect to MongoDB
mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB Atlas');
  })
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err);
  });

// ============ Mongoose Schemas ============

// Zone Data Schema
const zoneDataSchema = new mongoose.Schema({
  zoneId: { type: Number, required: true },
  zoneName: { type: String, required: true },
  moisture: { type: Number, required: true },
  temperature: { type: Number, required: true },
  humidity: { type: Number, required: true },
  valveStatus: { type: Boolean, default: false },
  timestamp: { type: Date, default: Date.now }
});

// Irrigation Log Schema
const irrigationLogSchema = new mongoose.Schema({
  zoneId: { type: Number, required: true },
  action: { type: String, required: true }, // 'started', 'stopped', 'skipped'
  reason: { type: String },
  waterUsed: { type: Number, default: 0 }, // in liters
  duration: { type: Number }, // in minutes
  timestamp: { type: Date, default: Date.now }
});

// Savings Schema
const savingsSchema = new mongoose.Schema({
  date: { type: Date, default: Date.now },
  waterSaved: { type: Number, default: 0 }, // liters
  energySaved: { type: Number, default: 0 }, // kWh
  costSaved: { type: Number, default: 0 }, // rupees
});

// Settings Schema
const settingsSchema = new mongoose.Schema({
  cropType: { type: String, default: 'Sugarcane' },
  moistureThreshold: { type: Number, default: 40 },
  manualOverrideDuration: { type: Number, default: 15 }, // minutes
  updatedAt: { type: Date, default: Date.now }
});

// Models
const ZoneData = mongoose.model('ZoneData', zoneDataSchema);
const IrrigationLog = mongoose.model('IrrigationLog', irrigationLogSchema);
const Savings = mongoose.model('Savings', savingsSchema);
const Settings = mongoose.model('Settings', settingsSchema);

// ============ API Routes ============

// Health Check
app.get('/', (req, res) => {
  res.json({ 
    message: '🌾 Smart Irrigation API is running',
    status: 'active',
    mongoStatus: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected'
  });
});

// Get all zones current data
app.get('/api/zones', async (req, res) => {
  try {
    const zones = await ZoneData.find().sort({ timestamp: -1 }).limit(4);
    res.json({ success: true, data: zones });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get specific zone data
app.get('/api/zones/:zoneId', async (req, res) => {
  try {
    const zone = await ZoneData.findOne({ zoneId: req.params.zoneId }).sort({ timestamp: -1 });
    if (!zone) {
      return res.status(404).json({ success: false, message: 'Zone not found' });
    }
    res.json({ success: true, data: zone });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Post new zone data (from Raspberry Pi)
app.post('/api/zones', async (req, res) => {
  try {
    const newZoneData = new ZoneData(req.body);
    await newZoneData.save();
    res.status(201).json({ success: true, data: newZoneData });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
});

// Get irrigation logs
app.get('/api/logs', async (req, res) => {
  try {
    const logs = await IrrigationLog.find().sort({ timestamp: -1 }).limit(50);
    res.json({ success: true, data: logs });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Post irrigation log
app.post('/api/logs', async (req, res) => {
  try {
    const newLog = new IrrigationLog(req.body);
    await newLog.save();
    res.status(201).json({ success: true, data: newLog });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
});

// Get today's savings
app.get('/api/savings/today', async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const savings = await Savings.findOne({ 
      date: { $gte: today } 
    });
    
    res.json({ 
      success: true, 
      data: savings || { waterSaved: 0, energySaved: 0, costSaved: 0 } 
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Update savings
app.post('/api/savings', async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const savings = await Savings.findOneAndUpdate(
      { date: { $gte: today } },
      { $inc: req.body },
      { new: true, upsert: true }
    );
    
    res.json({ success: true, data: savings });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
});

// Get settings
app.get('/api/settings', async (req, res) => {
  try {
    let settings = await Settings.findOne();
    if (!settings) {
      settings = await Settings.create({});
    }
    res.json({ success: true, data: settings });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Update settings
app.put('/api/settings', async (req, res) => {
  try {
    const settings = await Settings.findOneAndUpdate(
      {},
      { ...req.body, updatedAt: Date.now() },
      { new: true, upsert: true }
    );
    res.json({ success: true, data: settings });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
});

// Manual valve control
app.post('/api/control/valve', async (req, res) => {
  try {
    const { zoneId, action } = req.body; // action: 'on' or 'off'
    
    // Log the manual control action
    const log = new IrrigationLog({
      zoneId,
      action: action === 'on' ? 'started' : 'stopped',
      reason: 'Manual Override'
    });
    await log.save();
    
    res.json({ 
      success: true, 
      message: `Zone ${zoneId} valve turned ${action}`,
      log 
    });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📡 API available at http://localhost:${PORT}`);
});