import { CodeBlock } from "@/components/CodeBlock";

export const WhatIsAuthenticationContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">What is Authentication?</h2>
        <p className="text-muted-foreground leading-relaxed">
          Authentication is the process of verifying the identity of a user or system. 
          It answers the question: "Who are you?" When you log in to a website with your 
          username and password, you're authenticating yourself.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Why Authentication Matters</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>Security:</strong> Protect user data and resources from unauthorized access</li>
          <li><strong>Personalization:</strong> Provide customized experiences for each user</li>
          <li><strong>Accountability:</strong> Track who performed which actions</li>
          <li><strong>Access Control:</strong> Determine what users can see and do</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Common Authentication Methods</h3>
        <CodeBlock
          code={`// 1. Password-based Authentication (most common)
{
  username: "john@example.com",
  password: "securePassword123"
}

// 2. Token-based Authentication (JWT)
{
  token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}

// 3. OAuth (Third-party, e.g., "Login with Google")
{
  provider: "google",
  accessToken: "ya29.a0AfH6SMB..."
}

// 4. Biometric Authentication
{
  type: "fingerprint",
  data: "..."
}

// 5. Multi-Factor Authentication (MFA)
{
  password: "securePassword123",
  mfaCode: "123456"
}`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">How Authentication Works</h3>
        <div className="space-y-4">
          <div className="p-4 bg-muted/50 rounded-lg">
            <h4 className="font-semibold mb-2">Step 1: User Provides Credentials</h4>
            <p className="text-muted-foreground">
              User enters username/email and password (or uses other auth method)
            </p>
          </div>

          <div className="p-4 bg-muted/50 rounded-lg">
            <h4 className="font-semibold mb-2">Step 2: Server Validates</h4>
            <p className="text-muted-foreground">
              Server checks if credentials match stored records (usually hashed passwords)
            </p>
          </div>

          <div className="p-4 bg-muted/50 rounded-lg">
            <h4 className="font-semibold mb-2">Step 3: Session/Token Created</h4>
            <p className="text-muted-foreground">
              If valid, server creates a session or token to identify the user
            </p>
          </div>

          <div className="p-4 bg-muted/50 rounded-lg">
            <h4 className="font-semibold mb-2">Step 4: Subsequent Requests</h4>
            <p className="text-muted-foreground">
              User sends token/session with each request to prove identity
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Basic Authentication Example</h3>
        <CodeBlock
          code={`// Simple login API endpoint
app.post('/login', async (req, res) => {
  const { email, password } = req.body;

  // 1. Find user in database
  const user = await User.findOne({ email });
  
  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  // 2. Compare password with hashed password
  const isValid = await bcrypt.compare(password, user.passwordHash);
  
  if (!isValid) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  // 3. Create authentication token
  const token = jwt.sign(
    { userId: user.id, email: user.email },
    SECRET_KEY,
    { expiresIn: '24h' }
  );

  // 4. Send token to client
  res.json({ 
    token,
    user: { 
      id: user.id, 
      email: user.email, 
      name: user.name 
    }
  });
});

// Protected route - requires authentication
app.get('/profile', authenticateToken, (req, res) => {
  // req.user is set by authenticateToken middleware
  res.json({ user: req.user });
});`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Authentication Factors</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>Something you know:</strong> Password, PIN, security question</li>
          <li><strong>Something you have:</strong> Phone, security token, email access</li>
          <li><strong>Something you are:</strong> Fingerprint, face ID, voice recognition</li>
          <li><strong>Multi-Factor Authentication (MFA):</strong> Combines 2+ factors for security</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Best Practices</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Never store passwords in plain text - always hash them</li>
          <li>Use HTTPS to encrypt data in transit</li>
          <li>Implement rate limiting to prevent brute force attacks</li>
          <li>Use secure, random tokens with expiration</li>
          <li>Implement password requirements (length, complexity)</li>
          <li>Consider multi-factor authentication for sensitive operations</li>
          <li>Log authentication attempts for security monitoring</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Key Takeaways</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Authentication verifies "who you are"</li>
          <li>Most common method: username/email + password</li>
          <li>Always hash passwords, never store plain text</li>
          <li>Use tokens or sessions to maintain authenticated state</li>
          <li>Different from authorization (what you can access)</li>
        </ul>
      </section>
    </div>
  );
};
