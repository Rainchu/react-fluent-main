import { CodeBlock } from "@/components/CodeBlock";

export const PasswordHashingContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Password Hashing</h2>
        <p className="text-muted-foreground leading-relaxed">
          Password hashing is a one-way cryptographic function that transforms passwords into 
          fixed-length strings. Unlike encryption, hashing cannot be reversed, making it the 
          secure way to store passwords.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Why Never Store Plain Text Passwords</h3>
        <CodeBlock
          code={`// ❌ NEVER DO THIS - Plain text storage
const user = {
  email: 'user@example.com',
  password: 'myPassword123'  // Extremely dangerous!
};

// If database is breached:
// 1. Attacker can see all passwords
// 2. Users who reuse passwords are compromised everywhere
// 3. Legal liability and reputation damage`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">How Password Hashing Works</h3>
        <CodeBlock
          code={`// Password hashing is one-way
const password = 'myPassword123';

// Hash the password
const hash = hash(password);
// Output: '$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy'

// ✅ You can verify a password matches the hash
const isValid = verify(password, hash);  // true

// ❌ You CANNOT get the original password from the hash
const original = unhash(hash);  // Impossible!

// Different inputs = different hashes
hash('password1');  // '$2b$10$abc...'
hash('password2');  // '$2b$10$xyz...'

// Same input = same hash (without salt)
hash('password');   // '$2b$10$def...'
hash('password');   // '$2b$10$def...'  // Same! Need salt!`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Password Hashing with bcrypt</h3>
        <CodeBlock
          code={`const bcrypt = require('bcrypt');

// Registration - Hash password
app.post('/register', async (req, res) => {
  const { email, password } = req.body;
  
  try {
    // Generate salt and hash password
    const saltRounds = 10;  // Cost factor (2^10 iterations)
    const passwordHash = await bcrypt.hash(password, saltRounds);
    
    // Store hash, NOT plain password
    const user = await User.create({
      email,
      passwordHash  // Store this in database
    });
    
    res.json({ message: 'User created', userId: user.id });
  } catch (error) {
    res.status(500).json({ error: 'Registration failed' });
  }
});

// Login - Verify password
app.post('/login', async (req, res) => {
  const { email, password } = req.body;
  
  const user = await User.findOne({ email });
  
  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  
  // Compare plain password with stored hash
  const isValid = await bcrypt.compare(password, user.passwordHash);
  
  if (!isValid) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  
  // Password correct - create session/token
  const token = createToken(user);
  res.json({ token });
});`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Salting - Protection Against Rainbow Tables</h3>
        <CodeBlock
          code={`// Without salt - VULNERABLE to rainbow table attacks
const hash1 = simpleHash('password123');  // '5f4dcc3b5aa765d61d8327deb882cf99'
const hash2 = simpleHash('password123');  // '5f4dcc3b5aa765d61d8327deb882cf99' (same!)

// Attacker can use precomputed hashes (rainbow tables)
// to crack common passwords instantly

// With salt - SECURE
const salt = generateRandomSalt();  // Random string
const hash1 = hash('password123' + salt);  
// '$2b$10$N9qo8uLOickgx2ZMRZoMye...'

const hash2 = hash('password123' + differentSalt);  
// '$2b$10$aB3Cd4Ef5gH6iJ7kL8mN9o...' (different!)

// Even same passwords have different hashes
// Rainbow tables are useless!

// bcrypt automatically includes salt in the hash
const hash = await bcrypt.hash('password123', 10);
// Salt is embedded: '$2b$10$SALTHEREHASHHERE'
//                        ^^^^^^^^^^^^
//                        Salt included`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Cost Factor (Work Factor)</h3>
        <CodeBlock
          code={`// Cost factor determines how slow hashing should be
// Higher = more secure but slower

// Cost factor 10 (2^10 = 1,024 iterations)
const hash10 = await bcrypt.hash('password', 10);  // ~100ms

// Cost factor 12 (2^12 = 4,096 iterations) 
const hash12 = await bcrypt.hash('password', 12);  // ~400ms

// Cost factor 14 (2^14 = 16,384 iterations)
const hash14 = await bcrypt.hash('password', 14);  // ~1.6s

// Recommended: 10-12 for most applications
// Higher for very sensitive data (but impacts UX)

// Why slow is good:
// - Makes brute force attacks expensive
// - Each attempt takes longer
// - Attacker needs more time/resources

// Example: Cracking 8-char password
// Fast hash (MD5): 1 billion attempts/sec = cracked in seconds
// bcrypt (cost 12): ~2,500 attempts/sec = takes years!`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Common Hashing Algorithms</h3>
        <div className="space-y-3">
          <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
            <h4 className="font-semibold text-green-600 mb-2">✅ GOOD - Use These</h4>
            <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
              <li><strong>bcrypt:</strong> Industry standard, slow, includes salt</li>
              <li><strong>Argon2:</strong> Winner of password hashing competition, most secure</li>
              <li><strong>scrypt:</strong> Memory-hard function, resistant to hardware attacks</li>
            </ul>
          </div>
          
          <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
            <h4 className="font-semibold text-red-600 mb-2">❌ BAD - Never Use for Passwords</h4>
            <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
              <li><strong>MD5:</strong> Broken, too fast, vulnerable</li>
              <li><strong>SHA-1:</strong> Deprecated, collisions found</li>
              <li><strong>SHA-256/512:</strong> Too fast for passwords (good for file hashing)</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Password Security Best Practices</h3>
        <CodeBlock
          code={`// 1. Validate password strength
function validatePassword(password) {
  const minLength = 8;
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumbers = /\d/.test(password);
  const hasSpecialChar = /[!@#$%^&*]/.test(password);
  
  if (password.length < minLength) {
    return { valid: false, error: 'Password too short' };
  }
  
  if (!hasUpperCase || !hasLowerCase || !hasNumbers) {
    return { valid: false, error: 'Password too weak' };
  }
  
  return { valid: true };
}

// 2. Hash BEFORE storing
app.post('/register', async (req, res) => {
  const { password } = req.body;
  
  // Validate
  const validation = validatePassword(password);
  if (!validation.valid) {
    return res.status(400).json({ error: validation.error });
  }
  
  // Hash (never store plain password)
  const passwordHash = await bcrypt.hash(password, 10);
  
  // Store only hash
  await User.create({ email, passwordHash });
});

// 3. Use timing-safe comparison
// ❌ BAD: Vulnerable to timing attacks
if (inputPassword === storedPassword) { ... }

// ✅ GOOD: Constant-time comparison
const isValid = await bcrypt.compare(inputPassword, storedHash);

// 4. Rate limit login attempts
const loginAttempts = new Map();

app.post('/login', async (req, res) => {
  const { email } = req.body;
  
  // Check attempts
  const attempts = loginAttempts.get(email) || 0;
  if (attempts >= 5) {
    return res.status(429).json({ 
      error: 'Too many attempts. Try again later.' 
    });
  }
  
  // Verify password...
  
  // Increment on failure
  loginAttempts.set(email, attempts + 1);
});`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Password Reset Flow</h3>
        <CodeBlock
          code={`// Secure password reset
app.post('/forgot-password', async (req, res) => {
  const { email } = req.body;
  const user = await User.findOne({ email });
  
  if (!user) {
    // Don't reveal if email exists
    return res.json({ message: 'If email exists, reset link sent' });
  }
  
  // Create secure reset token
  const resetToken = crypto.randomBytes(32).toString('hex');
  const resetTokenHash = await bcrypt.hash(resetToken, 10);
  
  // Store hash with expiration
  user.resetTokenHash = resetTokenHash;
  user.resetTokenExpires = Date.now() + 3600000; // 1 hour
  await user.save();
  
  // Send email with reset link
  const resetLink = \`https://myapp.com/reset-password?token=\${resetToken}\`;
  await sendEmail(email, resetLink);
  
  res.json({ message: 'If email exists, reset link sent' });
});

// Reset password with token
app.post('/reset-password', async (req, res) => {
  const { token, newPassword } = req.body;
  
  const user = await User.findOne({
    resetTokenExpires: { $gt: Date.now() }
  });
  
  if (!user) {
    return res.status(400).json({ error: 'Invalid or expired token' });
  }
  
  // Verify token
  const isValid = await bcrypt.compare(token, user.resetTokenHash);
  if (!isValid) {
    return res.status(400).json({ error: 'Invalid token' });
  }
  
  // Hash new password
  user.passwordHash = await bcrypt.hash(newPassword, 10);
  user.resetTokenHash = null;
  user.resetTokenExpires = null;
  await user.save();
  
  res.json({ message: 'Password reset successful' });
});`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Key Takeaways</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Never store passwords in plain text - always hash</li>
          <li>Use bcrypt, Argon2, or scrypt - never MD5 or plain SHA</li>
          <li>Salt is automatically included in bcrypt</li>
          <li>Cost factor of 10-12 is recommended</li>
          <li>Hashing is one-way - can verify but not reverse</li>
          <li>Implement password strength requirements</li>
          <li>Rate limit login attempts</li>
          <li>Use secure tokens for password reset</li>
        </ul>
      </section>
    </div>
  );
};
