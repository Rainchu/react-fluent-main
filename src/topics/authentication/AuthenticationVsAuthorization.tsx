import { CodeBlock } from "@/components/CodeBlock";

export const AuthenticationVsAuthorizationContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Authentication vs Authorization</h2>
        <p className="text-muted-foreground leading-relaxed">
          Authentication and Authorization are two distinct security concepts that work together. 
          Authentication verifies WHO you are, while Authorization determines WHAT you can access.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">The Key Difference</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-6 bg-blue-500/10 border border-blue-500/20 rounded-lg">
            <h4 className="font-bold text-lg mb-2">Authentication</h4>
            <p className="text-muted-foreground mb-4">"Who are you?"</p>
            <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
              <li>Verifies identity</li>
              <li>Login with credentials</li>
              <li>Happens first</li>
              <li>Example: Username + Password</li>
            </ul>
          </div>

          <div className="p-6 bg-green-500/10 border border-green-500/20 rounded-lg">
            <h4 className="font-bold text-lg mb-2">Authorization</h4>
            <p className="text-muted-foreground mb-4">"What can you do?"</p>
            <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
              <li>Verifies permissions</li>
              <li>Access control</li>
              <li>Happens after authentication</li>
              <li>Example: Admin vs User role</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Real-World Analogy</h3>
        <div className="p-6 bg-muted/50 rounded-lg">
          <h4 className="font-semibold mb-3">Airport Security</h4>
          <div className="space-y-3">
            <div>
              <strong className="text-primary">Authentication:</strong>
              <p className="text-muted-foreground">
                Showing your ID and boarding pass proves you are who you say you are.
              </p>
            </div>
            <div>
              <strong className="text-primary">Authorization:</strong>
              <p className="text-muted-foreground">
                Your ticket determines which flight and seat you can access. 
                First-class passengers can access the first-class lounge, economy passengers cannot.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Code Example: Authentication</h3>
        <CodeBlock
          code={`// AUTHENTICATION: Verify who the user is
app.post('/login', async (req, res) => {
  const { email, password } = req.body;
  
  // Find user
  const user = await User.findOne({ email });
  if (!user) {
    return res.status(401).json({ error: 'User not found' });
  }
  
  // Verify password
  const isValid = await bcrypt.compare(password, user.passwordHash);
  if (!isValid) {
    return res.status(401).json({ error: 'Invalid password' });
  }
  
  // Create token with user identity
  const token = jwt.sign({ 
    userId: user.id, 
    role: user.role  // Role will be used for authorization
  }, SECRET_KEY);
  
  res.json({ token });
});

// Middleware to authenticate requests
function authenticate(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }
  
  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    req.user = decoded; // Attach user info to request
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
}`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Code Example: Authorization</h3>
        <CodeBlock
          code={`// AUTHORIZATION: Verify what the user can access
function authorize(...allowedRoles) {
  return (req, res, next) => {
    // User must be authenticated first
    if (!req.user) {
      return res.status(401).json({ error: 'Not authenticated' });
    }
    
    // Check if user's role is allowed
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ 
        error: 'Not authorized to access this resource' 
      });
    }
    
    next();
  };
}

// Public route - no authentication needed
app.get('/products', (req, res) => {
  res.json({ products: [...] });
});

// Protected route - requires authentication
app.get('/profile', authenticate, (req, res) => {
  res.json({ user: req.user });
});

// Admin-only route - requires authentication + authorization
app.delete('/users/:id', 
  authenticate,           // First: verify identity
  authorize('admin'),     // Then: verify permission
  (req, res) => {
    // Only admins can reach this code
    User.deleteOne({ id: req.params.id });
    res.json({ message: 'User deleted' });
  }
);

// Multiple roles allowed
app.post('/posts', 
  authenticate, 
  authorize('admin', 'editor'), 
  (req, res) => {
    // Admins and editors can create posts
    Post.create(req.body);
    res.json({ message: 'Post created' });
  }
);`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">HTTP Status Codes</h3>
        <div className="space-y-3">
          <div className="p-4 bg-muted/50 rounded-lg">
            <strong className="text-primary">401 Unauthorized</strong>
            <p className="text-muted-foreground">
              Actually means "unauthenticated" - user identity is unknown or invalid. 
              Need to login first.
            </p>
          </div>
          <div className="p-4 bg-muted/50 rounded-lg">
            <strong className="text-primary">403 Forbidden</strong>
            <p className="text-muted-foreground">
              User is authenticated but doesn't have permission to access this resource. 
              Authorization failed.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Common Authorization Models</h3>
        <CodeBlock
          code={`// 1. Role-Based Access Control (RBAC)
const roles = {
  user: ['read:own_profile', 'update:own_profile'],
  editor: ['read:all_posts', 'create:post', 'update:post'],
  admin: ['*'] // All permissions
};

// 2. Resource-Based Authorization
app.delete('/posts/:id', authenticate, async (req, res) => {
  const post = await Post.findById(req.params.id);
  
  // Users can only delete their own posts
  if (post.authorId !== req.user.id && req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Not authorized' });
  }
  
  await post.delete();
  res.json({ message: 'Deleted' });
});

// 3. Permission-Based
const permissions = {
  canEditPost: (user, post) => {
    return user.id === post.authorId || user.role === 'admin';
  },
  canDeleteUser: (user) => {
    return user.role === 'admin';
  }
};`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Key Takeaways</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Authentication = Identity verification (who are you?)</li>
          <li>Authorization = Permission checking (what can you do?)</li>
          <li>Authentication always comes before authorization</li>
          <li>401 = authentication failed, 403 = authorization failed</li>
          <li>Both are necessary for secure applications</li>
          <li>Common authorization models: RBAC, resource-based, permission-based</li>
        </ul>
      </section>
    </div>
  );
};
