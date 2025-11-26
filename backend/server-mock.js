const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const app = express();

// Mock data storage (in-memory)
let users = [];
let tasks = [];
let userIdCounter = 1;
let taskIdCounter = 1;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Mock auth middleware
const mockAuth = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Not authorized to access this route'
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your_super_secret_jwt_key_change_this_in_production');
    req.user = { id: decoded.id };
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Not authorized to access this route'
    });
  }
};

// Generate token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'your_super_secret_jwt_key_change_this_in_production', {
    expiresIn: process.env.JWT_EXPIRE || '7d'
  });
};

// Auth Routes
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields'
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters'
      });
    }

    // Check if user exists
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'User already exists with this email'
      });
    }

    // Create user
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = {
      id: userIdCounter++,
      name,
      email,
      password: hashedPassword,
      createdAt: new Date()
    };
    users.push(user);

    const token = generateToken(user.id);

    res.status(201).json({
      success: true,
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error during registration'
    });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password'
      });
    }

    const user = users.find(u => u.email === email);
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    const token = generateToken(user.id);

    res.json({
      success: true,
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error during login'
    });
  }
});

app.get('/api/auth/me', mockAuth, (req, res) => {
  const user = users.find(u => u.id == req.user.id);
  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'User not found'
    });
  }

  res.json({
    success: true,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt
    }
  });
});

// Profile Routes
app.get('/api/profile', mockAuth, (req, res) => {
  const user = users.find(u => u.id == req.user.id);
  res.json({
    success: true,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt
    }
  });
});

app.put('/api/profile', mockAuth, (req, res) => {
  const { name, email } = req.body;
  const user = users.find(u => u.id == req.user.id);

  if (name) user.name = name;
  if (email) {
    const emailExists = users.find(u => u.email === email && u.id != req.user.id);
    if (emailExists) {
      return res.status(400).json({
        success: false,
        message: 'Email already in use'
      });
    }
    user.email = email;
  }

  res.json({
    success: true,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt
    }
  });
});

// Tasks Routes
app.get('/api/tasks', mockAuth, (req, res) => {
  const { status, priority, search } = req.query;
  let userTasks = tasks.filter(t => t.user == req.user.id);

  if (status) {
    userTasks = userTasks.filter(t => t.status === status);
  }
  if (priority) {
    userTasks = userTasks.filter(t => t.priority === priority);
  }
  if (search) {
    const searchLower = search.toLowerCase();
    userTasks = userTasks.filter(t => 
      t.title.toLowerCase().includes(searchLower) || 
      (t.description && t.description.toLowerCase().includes(searchLower))
    );
  }

  res.json({
    success: true,
    count: userTasks.length,
    tasks: userTasks.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  });
});

app.get('/api/tasks/:id', mockAuth, (req, res) => {
  const task = tasks.find(t => t._id == req.params.id && t.user == req.user.id);
  if (!task) {
    return res.status(404).json({
      success: false,
      message: 'Task not found'
    });
  }
  res.json({ success: true, task });
});

app.post('/api/tasks', mockAuth, (req, res) => {
  const { title, description, status, priority } = req.body;

  if (!title) {
    return res.status(400).json({
      success: false,
      message: 'Title is required'
    });
  }

  const task = {
    _id: taskIdCounter++,
    title,
    description: description || '',
    status: status || 'pending',
    priority: priority || 'medium',
    user: req.user.id,
    createdAt: new Date(),
    updatedAt: new Date()
  };
  tasks.push(task);

  res.status(201).json({ success: true, task });
});

app.put('/api/tasks/:id', mockAuth, (req, res) => {
  const task = tasks.find(t => t._id == req.params.id && t.user == req.user.id);
  if (!task) {
    return res.status(404).json({
      success: false,
      message: 'Task not found'
    });
  }

  const { title, description, status, priority } = req.body;
  if (title !== undefined) task.title = title;
  if (description !== undefined) task.description = description;
  if (status !== undefined) task.status = status;
  if (priority !== undefined) task.priority = priority;
  task.updatedAt = new Date();

  res.json({ success: true, task });
});

app.delete('/api/tasks/:id', mockAuth, (req, res) => {
  const index = tasks.findIndex(t => t._id == req.params.id && t.user == req.user.id);
  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: 'Task not found'
    });
  }

  tasks.splice(index, 1);
  res.json({ success: true, message: 'Task deleted successfully' });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running (Mock Mode - No MongoDB)' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`🚀 Mock Server running on port ${PORT} (No MongoDB required)`);
  console.log(`📝 All data is stored in memory - will reset on server restart`);
});

