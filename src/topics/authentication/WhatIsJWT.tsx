import { CodeBlock } from "@/components/CodeBlock";

export const WhatIsJWTContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">What is JWT?</h2>
        <p className="text-muted-foreground leading-relaxed">
          JWT (JSON Web Token) is a compact, URL-safe token format used for securely transmitting 
          information between parties as a JSON object. It's commonly used for authentication and 
          authorization in modern web applications.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">JWT Structure</h3>
        <p className="text-muted-foreground">
          A JWT consists of three parts separated by dots (.):
        </p>
        <CodeBlock
          code={`// JWT Structure: Header.Payload.Signature
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9
.
eyJ1c2VySWQiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwicm9sZSI6ImFkbWluIiwiaWF0IjoxNTE2MjM5MDIyfQ
.
SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c

// Decoded Header (Base64)
{
  "alg": "HS256",      // Algorithm used
  "typ": "JWT"         // Token type
}

// Decoded Payload (Base64) - Your data
{
  "userId": "1234567890",
  "name": "John Doe",
  "role": "admin",
  "iat": 1516239022,   // Issued at
  "exp": 1516242622    // Expiration time
}

// Signature - Verifies integrity
HMACSHA256(
  base64UrlEncode(header) + "." +
  base64UrlEncode(payload),
  secret
)`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Creating a JWT</h3>
        <CodeBlock
          code={`const jwt = require('jsonwebtoken');

// Create JWT during login
app.post('/login', async (req, res) => {
  const { email, password } = req.body;
  
  // Verify credentials (omitted for brevity)
  const user = await User.findOne({ email });
  
  // Create JWT with user data
  const token = jwt.sign(
    {
      userId: user.id,
      email: user.email,
      role: user.role
    },
    process.env.JWT_SECRET,           // Secret key
    {
      expiresIn: '24h',                // Token expires in 24 hours
      issuer: 'myapp.com'              // Who issued the token
    }
  );
  
  res.json({ 
    token,
    expiresIn: 86400  // 24 hours in seconds
  });
});`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Verifying a JWT</h3>
        <CodeBlock
          code={`// Middleware to verify JWT
const authenticateToken = (req, res, next) => {
  // Get token from Authorization header
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // "Bearer TOKEN"
  
  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }
  
  try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Token is valid, attach user info to request
    req.user = decoded;
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ error: 'Token expired' });
    }
    return res.status(403).json({ error: 'Invalid token' });
  }
};

// Protected route
app.get('/profile', authenticateToken, (req, res) => {
  // req.user contains decoded token data
  res.json({
    userId: req.user.userId,
    email: req.user.email,
    role: req.user.role
  });
});`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">How JWT Authentication Works</h3>
        <div className="space-y-4">
          <div className="p-4 bg-muted/50 rounded-lg">
            <h4 className="font-semibold mb-2">1. User Logs In</h4>
            <p className="text-muted-foreground">
              Client sends credentials (username/password) to server
            </p>
          </div>

          <div className="p-4 bg-muted/50 rounded-lg">
            <h4 className="font-semibold mb-2">2. Server Creates JWT</h4>
            <p className="text-muted-foreground">
              Server verifies credentials and creates a signed JWT containing user information
            </p>
          </div>

          <div className="p-4 bg-muted/50 rounded-lg">
            <h4 className="font-semibold mb-2">3. Client Stores Token</h4>
            <p className="text-muted-foreground">
              Client stores JWT (usually in localStorage or memory)
            </p>
          </div>

          <div className="p-4 bg-muted/50 rounded-lg">
            <h4 className="font-semibold mb-2">4. Client Sends Token</h4>
            <p className="text-muted-foreground">
              For subsequent requests, client includes JWT in Authorization header
            </p>
          </div>

          <div className="p-4 bg-muted/50 rounded-lg">
            <h4 className="font-semibold mb-2">5. Server Verifies Token</h4>
            <p className="text-muted-foreground">
              Server verifies JWT signature and grants access if valid
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Client-Side Usage</h3>
        <CodeBlock
          code={`// Login and store token
async function login(email, password) {
  const response = await fetch('/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  
  const data = await response.json();
  
  // Store token (localStorage, sessionStorage, or memory)
  localStorage.setItem('token', data.token);
}

// Make authenticated request
async function fetchProfile() {
  const token = localStorage.getItem('token');
  
  const response = await fetch('/api/profile', {
    headers: {
      'Authorization': \`Bearer \${token}\`
    }
  });
  
  return response.json();
}

// Logout - just remove token
function logout() {
  localStorage.removeItem('token');
}

// Axios interceptor (automatically add token)
axios.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = \`Bearer \${token}\`;
  }
  return config;
});`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">JWT Claims (Payload Data)</h3>
        <CodeBlock
          code={`// Standard claims (registered)
{
  "iss": "myapp.com",           // Issuer
  "sub": "user123",             // Subject (user ID)
  "aud": "myapp.com/api",       // Audience
  "exp": 1735689600,            // Expiration time (Unix timestamp)
  "iat": 1735603200,            // Issued at
  "nbf": 1735603200,            // Not before
  "jti": "unique-token-id"      // JWT ID (unique identifier)
}

// Custom claims (your app data)
{
  "userId": "12345",
  "email": "user@example.com",
  "role": "admin",
  "permissions": ["read", "write", "delete"]
}

// Creating JWT with all claims
const token = jwt.sign(
  {
    // Standard claims
    sub: user.id,
    iss: 'myapp.com',
    aud: 'myapp.com/api',
    
    // Custom claims
    email: user.email,
    role: user.role,
    permissions: user.permissions
  },
  SECRET_KEY,
  { expiresIn: '1h' }
);`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Advantages of JWT</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>Stateless:</strong> No server-side session storage needed</li>
          <li><strong>Scalable:</strong> Works across multiple servers easily</li>
          <li><strong>Cross-domain:</strong> Can be used across different domains</li>
          <li><strong>Mobile-friendly:</strong> Perfect for mobile apps and SPAs</li>
          <li><strong>Self-contained:</strong> Token contains all necessary information</li>
          <li><strong>Performance:</strong> No database lookup for every request</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Security Considerations</h3>
        <CodeBlock
          code={`// ❌ BAD: Storing sensitive data
const token = jwt.sign({
  password: user.password,      // NEVER include passwords!
  creditCard: user.creditCard,  // Don't include sensitive data
  ssn: user.ssn
}, SECRET_KEY);

// ✅ GOOD: Only store necessary, non-sensitive data
const token = jwt.sign({
  userId: user.id,
  email: user.email,
  role: user.role
}, SECRET_KEY, {
  expiresIn: '1h'  // Always set expiration
});

// Store JWT securely
// ❌ BAD: localStorage (vulnerable to XSS)
localStorage.setItem('token', token);

// ✅ BETTER: httpOnly cookie (immune to XSS)
res.cookie('token', token, {
  httpOnly: true,      // Can't be accessed by JavaScript
  secure: true,        // Only sent over HTTPS
  sameSite: 'strict',  // CSRF protection
  maxAge: 3600000      // 1 hour
});`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Common Pitfalls</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>No expiration:</strong> Always set expiration time</li>
          <li><strong>Weak secret:</strong> Use strong, random secrets (32+ characters)</li>
          <li><strong>Storing sensitive data:</strong> JWT payload is readable by anyone</li>
          <li><strong>No token revocation:</strong> Consider refresh tokens for logout</li>
          <li><strong>XSS vulnerabilities:</strong> Sanitize user input, use httpOnly cookies</li>
          <li><strong>Large payload:</strong> Keep token size small to reduce bandwidth</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Key Takeaways</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>JWT = JSON Web Token (3 parts: header, payload, signature)</li>
          <li>Stateless authentication - no server-side storage</li>
          <li>Perfect for APIs, SPAs, and microservices</li>
          <li>Always set expiration time and use strong secrets</li>
          <li>Don't store sensitive data in JWT payload</li>
          <li>Use httpOnly cookies for better security</li>
        </ul>
      </section>
    </div>
  );
};
