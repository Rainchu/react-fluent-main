import { CodeBlock } from "@/components/CodeBlock";

export const ApiMiddlewareContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">API Middleware</h2>
        <p className="text-muted-foreground leading-relaxed">
          Middleware functions are functions that have access to the request and response objects, 
          and the next middleware function in the application's request-response cycle. They can 
          execute code, modify request/response objects, end the request-response cycle, or call 
          the next middleware.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">What is Middleware?</h3>
        <CodeBlock
          code={`// Middleware structure
function middlewareName(req, res, next) {
  // 1. Execute code
  console.log('Request received');
  
  // 2. Modify request/response
  req.customProperty = 'value';
  
  // 3. End request-response cycle (optional)
  // res.json({ message: 'Done' });
  
  // 4. Call next middleware
  next();
}

// Request flow with middleware
Client Request
    ↓
Middleware 1 (logging)
    ↓
Middleware 2 (authentication)
    ↓
Middleware 3 (validation)
    ↓
Route Handler
    ↓
Response to Client`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Basic Middleware Example</h3>
        <CodeBlock
          code={`const express = require('express');
const app = express();

// Simple logging middleware
function logger(req, res, next) {
  console.log(\`[\${new Date().toISOString()}] \${req.method} \${req.url}\`);
  next(); // Pass control to next middleware
}

// Apply middleware to all routes
app.use(logger);

// Routes
app.get('/api/users', (req, res) => {
  res.json({ users: [] });
});

// Output when GET /api/users:
// [2024-01-15T10:30:00.000Z] GET /api/users`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Authentication Middleware</h3>
        <CodeBlock
          code={`const jwt = require('jsonwebtoken');

// Authentication middleware
function authenticateToken(req, res, next) {
  // Get token from header
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN
  
  if (!token) {
    return res.status(401).json({ 
      error: 'Access token required' 
    });
  }
  
  try {
    // Verify token
    const user = jwt.verify(token, process.env.JWT_SECRET);
    
    // Attach user to request
    req.user = user;
    
    // Continue to next middleware/route
    next();
  } catch (error) {
    return res.status(403).json({ 
      error: 'Invalid or expired token' 
    });
  }
}

// Public route (no middleware)
app.get('/api/public', (req, res) => {
  res.json({ message: 'Public data' });
});

// Protected route (with middleware)
app.get('/api/profile', authenticateToken, (req, res) => {
  // req.user is available because middleware set it
  res.json({ 
    user: req.user,
    message: 'Protected data' 
  });
});

// Multiple middleware functions
app.post('/api/admin', 
  authenticateToken,    // First: check authentication
  checkAdmin,           // Second: check if user is admin
  (req, res) => {       // Finally: route handler
    res.json({ message: 'Admin only data' });
  }
);`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Authorization Middleware</h3>
        <CodeBlock
          code={`// Role-based authorization middleware
function requireRole(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ 
        error: 'Authentication required' 
      });
    }
    
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ 
        error: 'Insufficient permissions' 
      });
    }
    
    next();
  };
}

// Usage
app.delete('/api/users/:id',
  authenticateToken,
  requireRole('admin'),  // Only admins can delete
  (req, res) => {
    // Delete user logic
    res.json({ message: 'User deleted' });
  }
);

app.post('/api/posts',
  authenticateToken,
  requireRole('admin', 'editor'),  // Admins and editors can post
  (req, res) => {
    // Create post logic
    res.status(201).json({ message: 'Post created' });
  }
);`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Validation Middleware</h3>
        <CodeBlock
          code={`// Request validation middleware
function validateUser(req, res, next) {
  const { name, email, age } = req.body;
  const errors = [];
  
  if (!name || name.trim().length < 2) {
    errors.push('Name must be at least 2 characters');
  }
  
  if (!email || !email.includes('@')) {
    errors.push('Valid email is required');
  }
  
  if (age !== undefined && (age < 0 || age > 150)) {
    errors.push('Age must be between 0 and 150');
  }
  
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }
  
  next();
}

// Apply validation middleware
app.post('/api/users', validateUser, (req, res) => {
  // If we reach here, validation passed
  const newUser = createUser(req.body);
  res.status(201).json(newUser);
});

// Generic validation middleware factory
function validate(schema) {
  return (req, res, next) => {
    const { error } = schema.validate(req.body);
    
    if (error) {
      return res.status(400).json({ 
        error: error.details[0].message 
      });
    }
    
    next();
  };
}

// Using Joi for validation
const Joi = require('joi');

const userSchema = Joi.object({
  name: Joi.string().min(2).required(),
  email: Joi.string().email().required(),
  age: Joi.number().min(0).max(150)
});

app.post('/api/users', 
  validate(userSchema), 
  (req, res) => {
    res.status(201).json(req.body);
  }
);`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Error Handling Middleware</h3>
        <CodeBlock
          code={`// Error handling middleware (must be last)
function errorHandler(err, req, res, next) {
  console.error('Error:', err);
  
  // Default error
  let status = err.status || 500;
  let message = err.message || 'Internal server error';
  
  // Handle specific error types
  if (err.name === 'ValidationError') {
    status = 400;
    message = err.message;
  }
  
  if (err.name === 'UnauthorizedError') {
    status = 401;
    message = 'Invalid token';
  }
  
  if (err.code === '23505') {  // PostgreSQL unique violation
    status = 409;
    message = 'Duplicate entry';
  }
  
  res.status(status).json({ 
    error: message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
}

// Use error middleware (must be after all routes)
app.use(errorHandler);

// Async error handling wrapper
function asyncHandler(fn) {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

// Usage with async routes
app.get('/api/users/:id', asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  
  if (!user) {
    const error = new Error('User not found');
    error.status = 404;
    throw error;  // Will be caught by errorHandler
  }
  
  res.json(user);
}));`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Rate Limiting Middleware</h3>
        <CodeBlock
          code={`const rateLimit = require('express-rate-limit');

// Basic rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later',
  standardHeaders: true, // Return rate limit info in headers
  legacyHeaders: false,
});

// Apply to all routes
app.use('/api/', limiter);

// Custom rate limit for specific routes
const createAccountLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 5, // 5 requests per hour
  message: 'Too many accounts created from this IP',
  skipSuccessfulRequests: true,
});

app.post('/api/register', createAccountLimiter, (req, res) => {
  // Registration logic
});

// Custom rate limiter
const requestCounts = new Map();

function customRateLimiter(max, windowMs) {
  return (req, res, next) => {
    const ip = req.ip;
    const now = Date.now();
    
    if (!requestCounts.has(ip)) {
      requestCounts.set(ip, { count: 1, resetTime: now + windowMs });
      return next();
    }
    
    const data = requestCounts.get(ip);
    
    if (now > data.resetTime) {
      data.count = 1;
      data.resetTime = now + windowMs;
      return next();
    }
    
    if (data.count >= max) {
      return res.status(429).json({ 
        error: 'Rate limit exceeded' 
      });
    }
    
    data.count++;
    next();
  };
}`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Request Logging Middleware</h3>
        <CodeBlock
          code={`// Advanced logging middleware
function requestLogger(req, res, next) {
  const start = Date.now();
  
  // Log request
  console.log(\`→ \${req.method} \${req.url}\`);
  
  // Capture original end function
  const originalEnd = res.end;
  
  // Override end function to log response
  res.end = function(...args) {
    const duration = Date.now() - start;
    console.log(\`← \${req.method} \${req.url} \${res.statusCode} \${duration}ms\`);
    
    // Call original end function
    originalEnd.apply(res, args);
  };
  
  next();
}

app.use(requestLogger);

// Using Morgan (popular logging middleware)
const morgan = require('morgan');

// Predefined formats
app.use(morgan('combined')); // Apache combined format
app.use(morgan('dev'));      // Colored dev format

// Custom format
app.use(morgan(':method :url :status :response-time ms - :res[content-length]'));

// Log to file
const fs = require('fs');
const path = require('path');

const accessLogStream = fs.createWriteStream(
  path.join(__dirname, 'access.log'),
  { flags: 'a' }
);

app.use(morgan('combined', { stream: accessLogStream }));`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">CORS Middleware</h3>
        <CodeBlock
          code={`// Manual CORS middleware
function cors(req, res, next) {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  
  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  
  next();
}

app.use(cors);

// Using cors package
const cors = require('cors');

// Simple usage (allows all origins)
app.use(cors());

// Configured CORS
app.use(cors({
  origin: ['https://example.com', 'https://app.example.com'],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true,
  maxAge: 86400 // 24 hours
}));

// Dynamic origin
app.use(cors({
  origin: function(origin, callback) {
    const allowedOrigins = ['https://example.com', 'https://app.example.com'];
    
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  }
}));`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Middleware Order Matters</h3>
        <CodeBlock
          code={`const express = require('express');
const app = express();

// 1. CORS (should be early)
app.use(cors());

// 2. Body parsing (before routes need req.body)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 3. Logging (to log all requests)
app.use(logger);

// 4. Rate limiting (protect all routes)
app.use(rateLimiter);

// 5. Authentication (before protected routes)
app.use('/api/protected', authenticateToken);

// 6. Routes
app.use('/api/users', userRoutes);
app.use('/api/posts', postRoutes);

// 7. 404 handler (after all routes)
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// 8. Error handler (must be last)
app.use(errorHandler);`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Conditional Middleware</h3>
        <CodeBlock
          code={`// Apply middleware conditionally
function conditionalMiddleware(condition, middleware) {
  return (req, res, next) => {
    if (condition(req)) {
      middleware(req, res, next);
    } else {
      next();
    }
  };
}

// Usage
app.use(
  conditionalMiddleware(
    (req) => req.path.startsWith('/api/admin'),
    requireAdmin
  )
);

// Skip middleware for certain routes
function unless(path, middleware) {
  return (req, res, next) => {
    if (req.path === path) {
      next();
    } else {
      middleware(req, res, next);
    }
  };
}

// Apply auth to all routes except login
app.use(unless('/api/login', authenticateToken));`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Best Practices</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>Always call next():</strong> Unless you're ending the request</li>
          <li><strong>Order matters:</strong> Place middleware in correct sequence</li>
          <li><strong>Error handling last:</strong> Error middleware must be after routes</li>
          <li><strong>Keep middleware focused:</strong> Each middleware does one thing</li>
          <li><strong>Use async handlers:</strong> Wrap async functions to catch errors</li>
          <li><strong>Validate early:</strong> Validate before expensive operations</li>
          <li><strong>Document middleware:</strong> Explain what each middleware does</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Key Takeaways</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Middleware functions process requests before route handlers</li>
          <li>Can modify request/response, end cycle, or call next()</li>
          <li>Common uses: authentication, validation, logging, error handling</li>
          <li>Middleware order is important - place them strategically</li>
          <li>Error handling middleware must be last and have 4 parameters</li>
          <li>Always call next() to pass control to next middleware</li>
        </ul>
      </section>
    </div>
  );
};