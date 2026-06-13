import { CodeBlock } from "@/components/CodeBlock";

export const TypesOfAuthenticationContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Types of Authentication</h2>
        <p className="text-muted-foreground leading-relaxed">
          There are several authentication methods used in modern web applications. 
          Each has its own use cases, advantages, and security considerations.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">1. Session-Based Authentication</h3>
        <p className="text-muted-foreground">
          Server creates and stores a session after successful login. Session ID is stored in a cookie.
        </p>
        <CodeBlock
          code={`// Server-side session authentication
app.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  
  if (!user || !await bcrypt.compare(password, user.passwordHash)) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  
  // Create session (stored in database or memory)
  req.session.userId = user.id;
  req.session.role = user.role;
  
  res.json({ message: 'Logged in successfully' });
});

// Protected route - checks session
app.get('/profile', (req, res) => {
  if (!req.session.userId) {
    return res.status(401).json({ error: 'Not authenticated' });
  }
  
  res.json({ userId: req.session.userId });
});

// Logout - destroy session
app.post('/logout', (req, res) => {
  req.session.destroy();
  res.json({ message: 'Logged out' });
});`}
        />
        <div className="grid md:grid-cols-2 gap-4 mt-4">
          <div className="p-4 bg-green-500/10 rounded-lg">
            <h4 className="font-semibold mb-2 text-green-600">Pros</h4>
            <ul className="list-disc list-inside text-sm space-y-1 text-muted-foreground">
              <li>Server has full control</li>
              <li>Easy to invalidate sessions</li>
              <li>Simple to implement</li>
            </ul>
          </div>
          <div className="p-4 bg-red-500/10 rounded-lg">
            <h4 className="font-semibold mb-2 text-red-600">Cons</h4>
            <ul className="list-disc list-inside text-sm space-y-1 text-muted-foreground">
              <li>Requires server-side storage</li>
              <li>Doesn't scale well (sticky sessions)</li>
              <li>CSRF vulnerabilities</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">2. Token-Based Authentication (JWT)</h3>
        <p className="text-muted-foreground">
          Server creates a signed token containing user info. Client stores and sends token with each request.
        </p>
        <CodeBlock
          code={`// JWT authentication
const jwt = require('jsonwebtoken');

app.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  
  if (!user || !await bcrypt.compare(password, user.passwordHash)) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  
  // Create JWT token (no server storage needed)
  const token = jwt.sign(
    { userId: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '24h' }
  );
  
  res.json({ token });
});

// Protected route - verify JWT
const authenticateToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

app.get('/profile', authenticateToken, (req, res) => {
  res.json({ user: req.user });
});`}
        />
        <div className="grid md:grid-cols-2 gap-4 mt-4">
          <div className="p-4 bg-green-500/10 rounded-lg">
            <h4 className="font-semibold mb-2 text-green-600">Pros</h4>
            <ul className="list-disc list-inside text-sm space-y-1 text-muted-foreground">
              <li>Stateless - no server storage</li>
              <li>Scales horizontally easily</li>
              <li>Works across domains (CORS)</li>
              <li>Mobile-friendly</li>
            </ul>
          </div>
          <div className="p-4 bg-red-500/10 rounded-lg">
            <h4 className="font-semibold mb-2 text-red-600">Cons</h4>
            <ul className="list-disc list-inside text-sm space-y-1 text-muted-foreground">
              <li>Can't easily revoke tokens</li>
              <li>Larger payload than session ID</li>
              <li>Token theft risks</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">3. OAuth 2.0 (Third-Party Auth)</h3>
        <p className="text-muted-foreground">
          Delegate authentication to trusted providers like Google, GitHub, Facebook.
        </p>
        <CodeBlock
          code={`// OAuth with Google example (using Passport.js)
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;

passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: '/auth/google/callback'
  },
  async (accessToken, refreshToken, profile, done) => {
    // Find or create user in your database
    let user = await User.findOne({ googleId: profile.id });
    
    if (!user) {
      user = await User.create({
        googleId: profile.id,
        email: profile.emails[0].value,
        name: profile.displayName,
        avatar: profile.photos[0].value
      });
    }
    
    return done(null, user);
  }
));

// Routes
app.get('/auth/google',
  passport.authenticate('google', { scope: ['profile', 'email'] })
);

app.get('/auth/google/callback',
  passport.authenticate('google', { failureRedirect: '/login' }),
  (req, res) => {
    // Successful authentication
    res.redirect('/dashboard');
  }
);`}
        />
        <div className="grid md:grid-cols-2 gap-4 mt-4">
          <div className="p-4 bg-green-500/10 rounded-lg">
            <h4 className="font-semibold mb-2 text-green-600">Pros</h4>
            <ul className="list-disc list-inside text-sm space-y-1 text-muted-foreground">
              <li>No password management</li>
              <li>Trusted providers</li>
              <li>Better user experience</li>
              <li>Social features integration</li>
            </ul>
          </div>
          <div className="p-4 bg-red-500/10 rounded-lg">
            <h4 className="font-semibold mb-2 text-red-600">Cons</h4>
            <ul className="list-disc list-inside text-sm space-y-1 text-muted-foreground">
              <li>Dependency on third party</li>
              <li>Limited control</li>
              <li>Privacy concerns</li>
              <li>Complex setup</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">4. Multi-Factor Authentication (MFA)</h3>
        <p className="text-muted-foreground">
          Requires two or more verification methods for additional security.
        </p>
        <CodeBlock
          code={`// MFA with Time-based One-Time Password (TOTP)
const speakeasy = require('speakeasy');
const QRCode = require('qrcode');

// Enable MFA - generate secret
app.post('/mfa/setup', authenticate, async (req, res) => {
  const secret = speakeasy.generateSecret({
    name: \`MyApp (\${req.user.email})\`
  });
  
  // Save secret to user record
  await User.updateOne(
    { id: req.user.id },
    { mfaSecret: secret.base32 }
  );
  
  // Generate QR code for authenticator app
  const qrCode = await QRCode.toDataURL(secret.otpauth_url);
  
  res.json({ qrCode, secret: secret.base32 });
});

// Verify MFA code during login
app.post('/login/mfa', async (req, res) => {
  const { email, password, mfaCode } = req.body;
  
  const user = await User.findOne({ email });
  
  // First verify password
  if (!user || !await bcrypt.compare(password, user.passwordHash)) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  
  // Then verify MFA code
  const verified = speakeasy.totp.verify({
    secret: user.mfaSecret,
    encoding: 'base32',
    token: mfaCode,
    window: 2 // Allow 2 time steps before/after
  });
  
  if (!verified) {
    return res.status(401).json({ error: 'Invalid MFA code' });
  }
  
  // Both password and MFA verified
  const token = jwt.sign({ userId: user.id }, JWT_SECRET);
  res.json({ token });
});`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">5. Biometric Authentication</h3>
        <p className="text-muted-foreground">
          Uses fingerprint, face recognition, or other biometric data. Typically used with WebAuthn API.
        </p>
        <CodeBlock
          code={`// WebAuthn API for biometric auth
// Register biometric credential
app.post('/register-credential', authenticate, async (req, res) => {
  const { credential } = req.body;
  
  await User.updateOne(
    { id: req.user.id },
    { webauthnCredential: credential }
  );
  
  res.json({ message: 'Biometric credential registered' });
});

// Client-side: Request biometric authentication
async function authenticateWithBiometric() {
  // Browser prompts for fingerprint/face ID
  const credential = await navigator.credentials.get({
    publicKey: {
      challenge: new Uint8Array([/* challenge from server */]),
      rpId: 'example.com',
      userVerification: 'required'
    }
  });
  
  // Send credential to server for verification
  const response = await fetch('/login/biometric', {
    method: 'POST',
    body: JSON.stringify({ credential })
  });
}`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Comparison Table</h3>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left p-3">Method</th>
                <th className="text-left p-3">Scalability</th>
                <th className="text-left p-3">Security</th>
                <th className="text-left p-3">Complexity</th>
                <th className="text-left p-3">Best For</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              <tr className="border-b border-border/50">
                <td className="p-3">Session</td>
                <td className="p-3">Medium</td>
                <td className="p-3">Good</td>
                <td className="p-3">Low</td>
                <td className="p-3">Traditional web apps</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="p-3">JWT</td>
                <td className="p-3">High</td>
                <td className="p-3">Good</td>
                <td className="p-3">Medium</td>
                <td className="p-3">APIs, SPAs, mobile</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="p-3">OAuth</td>
                <td className="p-3">High</td>
                <td className="p-3">Very Good</td>
                <td className="p-3">High</td>
                <td className="p-3">Social login</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="p-3">MFA</td>
                <td className="p-3">Varies</td>
                <td className="p-3">Excellent</td>
                <td className="p-3">Medium</td>
                <td className="p-3">High-security needs</td>
              </tr>
              <tr>
                <td className="p-3">Biometric</td>
                <td className="p-3">High</td>
                <td className="p-3">Very Good</td>
                <td className="p-3">High</td>
                <td className="p-3">Mobile apps, modern web</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Key Takeaways</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Session-based: Simple but requires server storage</li>
          <li>JWT: Stateless and scalable, perfect for APIs</li>
          <li>OAuth: Best for social login and delegated auth</li>
          <li>MFA: Adds extra security layer for sensitive operations</li>
          <li>Biometric: Modern, user-friendly but complex to implement</li>
          <li>Choose based on your app's needs and architecture</li>
        </ul>
      </section>
    </div>
  );
};
