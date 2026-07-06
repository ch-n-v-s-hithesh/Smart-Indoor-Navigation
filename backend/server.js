const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json({ limit: '50mb' }));

const DATA_FILE = path.join(__dirname, 'db.json');

function loadData() {
  const raw = fs.readFileSync(DATA_FILE, 'utf8');
  return JSON.parse(raw);
}

function saveData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
}

const CONFIG_FILE = path.join(__dirname, 'config.json');

function loadConfig() {
  if (!fs.existsSync(CONFIG_FILE)) return {};
  return JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8'));
}

function saveConfig(data) {
  fs.writeFileSync(CONFIG_FILE, JSON.stringify(data, null, 2), 'utf8');
}


app.get('/search', (req, res) => {
  try {
    const q = (req.query.q || '').trim().toLowerCase();
    const data = loadData();

    if (!q) {
      return res.status(400).json({ error: 'query parameter q is required' });
    }

    let results = data.filter((item) => {
      const text = [item.name, item.department, item.block, item.type, item.crowd]
        .filter(Boolean)// Make sure you have it
        .join(' ')
        .toLowerCase();
      return text.includes(q);
    });

    if (results.length > 1) {
      const blocks = [...new Set(results.map((x) => x.block).filter(Boolean))];
      if (blocks.length > 1) {
        const suggestion = `Found in blocks: ${blocks.join(', ')}.`;
        results = results.map((item) => ({ ...item, multi: suggestion }));
      }
    }

    return res.json(results);
  } catch (err) {
    return res.status(500).json({ error: 'Server error.' });
  }
});

app.get('/location/:id', (req, res) => {
  try {
    const id = Number(req.params.id);
    const data = loadData();
    const item = data.find((loc) => loc.id === id);
    if (!item) return res.status(404).json({ error: 'Location not found.' });
    return res.json(item);
  } catch (err) {
    return res.status(500).json({ error: 'Server error.' });
  }
});

app.get('/quick', (req, res) => {
  try {
    const data = loadData();
    const popularIds = [2, 3, 1];
    const quick = data.filter((item) => popularIds.includes(item.id));
    return res.json(quick);
  } catch (err) {
    return res.status(500).json({ error: 'Server error.' });
  }
});

// --- Admin Endpoints ---

app.post('/login', (req, res) => {
  const { username, password } = req.body;
  const config = loadConfig();
  const validUser = String((config.credentials && config.credentials.adminUser) ? config.credentials.adminUser : 'admin');
  const validPass = String((config.credentials && config.credentials.adminPass) ? config.credentials.adminPass : 'password');

  if (String(username) === validUser && String(password) === validPass) {
    return res.json({ token: 'dummy-token', message: 'Logged in successfully' });
  }
  return res.status(401).json({ error: 'Invalid credentials' });
});

app.post('/credentials', (req, res) => {
  try {
    const { newUsername, newPassword } = req.body;
    if (!newUsername || !newPassword) return res.status(400).json({ error: 'Username and password required' });
    
    let config = loadConfig();
    if (!config.credentials) config.credentials = {};
    config.credentials.adminUser = newUsername.trim();
    config.credentials.adminPass = newPassword.trim();
    
    saveConfig(config);
    return res.json({ message: 'Credentials updated successfully' });
  } catch(err) {
    return res.status(500).json({ error: 'Server error saving credentials' });
  }
});

app.get('/locations', (req, res) => {
  try {
    const data = loadData();
    return res.json(data);
  } catch(err) {
    return res.status(500).json({ error: 'Server error' });
  }
});

app.put('/location/:id', (req, res) => {
  try {
    const id = req.params.id;
    let data = loadData();
    const index = data.findIndex(loc => String(loc.id) === String(id));
    if (index === -1) return res.status(404).json({ error: 'Location not found' });
    
    const { name, department, steps } = req.body;
    if (name) data[index].name = name;
    if (department !== undefined) data[index].department = department; // allow empty strings
    
    if (steps) {
      if (Array.isArray(steps)) {
        data[index].steps = steps;
      } else if (typeof steps === 'string') {
        data[index].steps = steps.split('\n').map(s => s.trim()).filter(Boolean);
      }
    }
    
    saveData(data);
    return res.json({ message: 'Location updated successfully', location: data[index] });
  } catch(err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
});

app.get('/config', (req, res) => {
  try {
    const config = loadConfig();
    // Securely remove credentials before sending config to the public frontend
    if (config.credentials) {
      delete config.credentials;
    }
    return res.json(config);
  } catch (err) {
    return res.status(500).json({ error: 'Server error loading config' });
  }
});

app.post('/config', (req, res) => {
  try {
    const newConfig = req.body;
    const currentConfig = loadConfig();
    
    // Preserve existing credentials so they aren't overwritten when saving navigation settings
    if (currentConfig.credentials) {
      newConfig.credentials = currentConfig.credentials;
    }
    
    saveConfig(newConfig);
    return res.json({ message: 'Configuration successfully updated.', config: newConfig });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Failed to save configuration data.' });
  }
});

app.listen(5000, '0.0.0.0', () => {
  console.log('Backend running securely on http://127.0.0.1:5000');
});
