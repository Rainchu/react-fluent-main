import { CodeBlock } from "@/components/CodeBlock";

export const RefreshTokensContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Refresh Tokens</h2>
        <p className="text-muted-foreground leading-relaxed">
          Refresh tokens are long-lived tokens used to obtain new access tokens without requiring 
          the user to log in again. They improve security while maintaining good user experience.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Access Token vs Refresh Token</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
            <h4 className="font-semibold mb-2">Access Token</h4>
            <ul className="list-disc list-inside text-sm space-y-1 text-muted-foreground">
              <li>Short-lived (15 min - 1 hour)</li>
              <li>Used for API requests</li>
              <li>Stored in memory/localStorage</li>
              <li>If stolen, limited damage</li>
            </ul>
          </div>
          <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
            <h4 className="font-semibold mb-2">Refresh Token</h4>
            <ul className="list-disc list-inside text-sm space-y-1 text-muted-foreground">
              <li>Long-lived (days/weeks)</li>
              <li>Used to get new access tokens</li>
              <li>Stored in httpOnly cookie</li>
              <li>Can be revoked</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Implementation</h3>
        <CodeBlock
          code={`// Login - Return both tokens
app.post('/login', async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  
  // Create access token (short-lived)
  const accessToken = jwt.sign(
    { userId: user.id },
    process.env.ACCESS_TOKEN_SECRET,
    { expiresIn: '15m' }
  );
  
  // Create refresh token (long-lived)
  const refreshToken = jwt.sign(
    { userId: user.id },
    process.env.REFRESH_TOKEN_SECRET,
    { expiresIn: '7d' }
  );
  
  // Store refresh token in database
  await RefreshToken.create({ token: refreshToken, userId: user.id });
  
  res.json({ accessToken, refreshToken });
});

// Refresh endpoint - Get new access token
app.post('/refresh', async (req, res) => {
  const { refreshToken } = req.body;
  
  if (!refreshToken) {
    return res.status(401).json({ error: 'Refresh token required' });
  }
  
  // Check if refresh token exists in database
  const storedToken = await RefreshToken.findOne({ token: refreshToken });
  if (!storedToken) {
    return res.status(403).json({ error: 'Invalid refresh token' });
  }
  
  try {
    // Verify refresh token
    const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);
    
    // Create new access token
    const accessToken = jwt.sign(
      { userId: decoded.userId },
      process.env.ACCESS_TOKEN_SECRET,
      { expiresIn: '15m' }
    );
    
    res.json({ accessToken });
  } catch (error) {
    res.status(403).json({ error: 'Invalid refresh token' });
  }
});`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Key Takeaways</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Access tokens are short-lived, refresh tokens are long-lived</li>
          <li>Improves security by limiting token lifetime</li>
          <li>Store refresh tokens securely (httpOnly cookies)</li>
          <li>Can revoke refresh tokens for logout</li>
        </ul>
      </section>
    </div>
  );
};
