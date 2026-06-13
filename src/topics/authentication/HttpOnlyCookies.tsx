import { CodeBlock } from "@/components/CodeBlock";

export const HttpOnlyCookiesContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">httpOnly Cookies</h2>
        <p className="text-muted-foreground leading-relaxed">
          httpOnly cookies are cookies that cannot be accessed by JavaScript. They're the most 
          secure way to store authentication tokens, protecting against XSS attacks.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Why httpOnly?</h3>
        <CodeBlock
          code={`// ❌ localStorage - Vulnerable to XSS
localStorage.setItem('token', token);
// If attacker injects JS: document.cookie or localStorage.getItem('token')
// They can steal the token!

// ✅ httpOnly cookie - Protected from XSS
res.cookie('token', token, {
  httpOnly: true,     // Cannot be accessed by JavaScript
  secure: true,       // Only sent over HTTPS
  sameSite: 'strict', // CSRF protection
  maxAge: 86400000    // 1 day
});
// Even if attacker injects JS, they cannot read this cookie!`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Implementation</h3>
        <CodeBlock
          code={`// Login - Set httpOnly cookie
app.post('/login', async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  
  const token = jwt.sign({ userId: user.id }, JWT_SECRET);
  
  // Set cookie with security options
  res.cookie('token', token, {
    httpOnly: true,      // Cannot access via JavaScript
    secure: true,        // Only sent over HTTPS
    sameSite: 'strict',  // CSRF protection
    maxAge: 86400000     // 1 day in milliseconds
  });
  
  res.json({ message: 'Logged in successfully' });
});

// Middleware - Read from cookie
function authenticate(req, res, next) {
  const token = req.cookies.token;  // Read from cookie
  
  if (!token) {
    return res.status(401).json({ error: 'Not authenticated' });
  }
  
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(403).json({ error: 'Invalid token' });
  }
}

// Logout - Clear cookie
app.post('/logout', (req, res) => {
  res.clearCookie('token');
  res.json({ message: 'Logged out' });
});`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Key Takeaways</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>httpOnly cookies cannot be accessed by JavaScript</li>
          <li>Best protection against XSS attacks</li>
          <li>Always use secure: true in production (HTTPS)</li>
          <li>sameSite: 'strict' protects against CSRF</li>
        </ul>
      </section>
    </div>
  );
};
