import { CodeBlock } from "@/components/CodeBlock";

export const AuthMiddlewareContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Auth Middleware</h2>
        <p className="text-muted-foreground leading-relaxed">
          Authentication middleware is code that runs before your route handlers to verify if a user 
          is authenticated and authorized to access protected resources. It's the gatekeeper of your API.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Basic Auth Middleware</h3>
        <CodeBlock
          code={`const jwt = require('jsonwebtoken');

// Simple authentication middleware
function authenticate(req, res, next) {
  // Get token from Authorization header
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // "Bearer TOKEN"
  
  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }
  
  try {
    // Verify JWT token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Attach user info to request
    req.user = decoded;
    
    // Continue to route handler
    next();
  } catch (error) {
    return res.status(403).json({ error: 'Invalid or expired token' });
  }
}

// Usage: Protect routes
app.get('/profile', authenticate, (req, res) => {
  // req.user is now available
  res.json({ user: req.user });
});

app.post('/posts', authenticate, (req, res) => {
  const post = { ...req.body, authorId: req.user.userId };
  // Create post
});`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Authorization Middleware</h3>
        <CodeBlock
          code={`// Role-based authorization
function authorize(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Authentication required' });
    }
    
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Insufficient permissions' });
    }
    
    next();
  };
}

// Usage: Protect routes by role
app.delete('/users/:id', 
  authenticate, 
  authorize('admin'), 
  (req, res) => {
    // Only admins can delete users
  }
);

app.post('/posts', 
  authenticate, 
  authorize('admin', 'editor'), 
  (req, res) => {
    // Admins and editors can create posts
  }
);`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Key Takeaways</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Middleware runs before route handlers</li>
          <li>Verify tokens and attach user info to request</li>
          <li>Use next() to continue or send error response</li>
          <li>Combine authentication and authorization middleware</li>
        </ul>
      </section>
    </div>
  );
};
