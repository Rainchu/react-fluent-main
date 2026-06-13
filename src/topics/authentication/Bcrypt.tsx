import { CodeBlock } from "@/components/CodeBlock";

export const BcryptContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">bcrypt</h2>
        <p className="text-muted-foreground leading-relaxed">
          bcrypt is a password hashing function designed to be slow and computationally expensive, 
          making it resistant to brute-force attacks. It's the industry standard for secure password storage.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Installing bcrypt</h3>
        <CodeBlock
          code={`# NPM
npm install bcrypt

# Yarn
yarn add bcrypt

# Import in your code
const bcrypt = require('bcrypt');

# Or ES6
import bcrypt from 'bcrypt';`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Basic Usage</h3>
        <CodeBlock
          code={`const bcrypt = require('bcrypt');

// Hash a password
async function hashPassword(plainPassword) {
  const saltRounds = 10;
  const hash = await bcrypt.hash(plainPassword, saltRounds);
  return hash;
}

// Example
const password = 'mySecurePassword123';
const hashed = await hashPassword(password);
console.log(hashed);
// Output: '$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy'

// Verify a password
async function verifyPassword(plainPassword, hash) {
  const isMatch = await bcrypt.compare(plainPassword, hash);
  return isMatch;
}

// Example
const isValid = await verifyPassword('mySecurePassword123', hashed);
console.log(isValid);  // true

const isInvalid = await verifyPassword('wrongPassword', hashed);
console.log(isInvalid);  // false`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Salt Rounds Explained</h3>
        <CodeBlock
          code={`// Salt rounds = cost factor = work factor
// Determines how many iterations bcrypt performs

// The formula: iterations = 2^saltRounds

const saltRounds = 10;  // 2^10 = 1,024 iterations (~100ms)
const saltRounds = 12;  // 2^12 = 4,096 iterations (~400ms)  
const saltRounds = 14;  // 2^14 = 16,384 iterations (~1.6s)

// Example: Testing different salt rounds
async function testSaltRounds() {
  const password = 'testPassword123';
  
  console.time('saltRounds: 10');
  await bcrypt.hash(password, 10);
  console.timeEnd('saltRounds: 10');  // ~100ms
  
  console.time('saltRounds: 12');
  await bcrypt.hash(password, 12);
  console.timeEnd('saltRounds: 12');  // ~400ms
  
  console.time('saltRounds: 14');
  await bcrypt.hash(password, 14);
  console.timeEnd('saltRounds: 14');  // ~1600ms
}

// Recommendation:
// - 10: Good for most applications
// - 12: Better security, still acceptable UX
// - 14+: High security needs (banking), impacts UX`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Complete Registration Flow</h3>
        <CodeBlock
          code={`const bcrypt = require('bcrypt');
const express = require('express');
const app = express();

app.use(express.json());

// User registration
app.post('/register', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // 1. Validate input
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' });
    }
    
    if (password.length < 8) {
      return res.status(400).json({ error: 'Password must be 8+ characters' });
    }
    
    // 2. Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ error: 'Email already registered' });
    }
    
    // 3. Hash password with bcrypt
    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(password, saltRounds);
    
    // 4. Create user (store HASH, not plain password)
    const user = await User.create({
      email,
      passwordHash  // Only store the hash
    });
    
    // 5. Create session/token
    const token = jwt.sign({ userId: user.id }, JWT_SECRET);
    
    res.status(201).json({
      message: 'User created successfully',
      token,
      user: {
        id: user.id,
        email: user.email
      }
    });
    
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Registration failed' });
  }
});`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Complete Login Flow</h3>
        <CodeBlock
          code={`// User login
app.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // 1. Validate input
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' });
    }
    
    // 2. Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      // Don't reveal if user exists
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    // 3. Compare password with bcrypt
    const isValidPassword = await bcrypt.compare(password, user.passwordHash);
    
    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    // 4. Password is correct - create token
    const token = jwt.sign(
      { userId: user.id, email: user.email },
      JWT_SECRET,
      { expiresIn: '24h' }
    );
    
    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        email: user.email
      }
    });
    
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
});`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Synchronous vs Asynchronous</h3>
        <CodeBlock
          code={`// Asynchronous (recommended) - doesn't block event loop
async function asyncHash() {
  const hash = await bcrypt.hash('password', 10);
  return hash;
}

// Synchronous - blocks event loop (not recommended)
function syncHash() {
  const hash = bcrypt.hashSync('password', 10);
  return hash;
}

// Why async is better:
// - Doesn't block other requests
// - Better for high-traffic applications
// - Node.js best practice

// Example: Multiple requests
// Sync version
app.post('/login-sync', (req, res) => {
  const hash = bcrypt.hashSync(password, 10);  // Blocks for 100ms
  // Other requests must wait!
});

// Async version
app.post('/login-async', async (req, res) => {
  const hash = await bcrypt.hash(password, 10);  // Doesn't block
  // Other requests can be processed!
});`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Manual Salt Generation</h3>
        <CodeBlock
          code={`// Usually you don't need to generate salt manually
// bcrypt.hash() does it automatically

// But if you need to:
const saltRounds = 10;

// Generate salt
const salt = await bcrypt.genSalt(saltRounds);
console.log(salt);  // '$2b$10$N9qo8uLOickgx2ZMRZoMye'

// Hash with generated salt
const hash = await bcrypt.hash('password', salt);
console.log(hash);  // '$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy'

// This is equivalent to:
const hash = await bcrypt.hash('password', saltRounds);

// Use case: Generating same hash for testing
// (Don't do this in production!)
const testSalt = await bcrypt.genSalt(10);
const hash1 = await bcrypt.hash('password', testSalt);
const hash2 = await bcrypt.hash('password', testSalt);
// hash1 === hash2 (because same salt)`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Understanding the Hash Format</h3>
        <CodeBlock
          code={`// bcrypt hash structure
'$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy'
  │  │  │                      │
  │  │  │                      └─ Hash (31 chars)
  │  │  └─ Salt (22 chars)
  │  └─ Cost factor (10 = 2^10 iterations)
  └─ Algorithm version (2b = bcrypt)

// Breaking it down:
const hash = '$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy';

const algorithm = hash.substring(0, 3);      // '$2b'
const cost = hash.substring(4, 6);           // '10'
const salt = hash.substring(7, 29);          // 'N9qo8uLOickgx2ZMRZoMye'
const hashValue = hash.substring(29);        // 'IjZAgcfl7p92ldGxad68LJZdL17lhWy'

// Salt is stored WITH the hash - that's why you can verify!`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Common Mistakes to Avoid</h3>
        <CodeBlock
          code={`// ❌ MISTAKE 1: Using sync in async context
app.post('/register', async (req, res) => {
  const hash = bcrypt.hashSync(password, 10);  // Blocks!
});
// ✅ FIX: Use async version
app.post('/register', async (req, res) => {
  const hash = await bcrypt.hash(password, 10);
});

// ❌ MISTAKE 2: Comparing hashes directly
if (hash1 === hash2) {  // Always false! Each hash is unique
  // Never works
}
// ✅ FIX: Use bcrypt.compare
const isMatch = await bcrypt.compare(password, hash);

// ❌ MISTAKE 3: Too few salt rounds
const hash = await bcrypt.hash(password, 4);  // Too fast!
// ✅ FIX: Use 10-12
const hash = await bcrypt.hash(password, 10);

// ❌ MISTAKE 4: Storing plain password
await User.create({ email, password });
// ✅ FIX: Hash first
const passwordHash = await bcrypt.hash(password, 10);
await User.create({ email, passwordHash });

// ❌ MISTAKE 5: Not handling errors
const hash = await bcrypt.hash(password, 10);
// ✅ FIX: Use try-catch
try {
  const hash = await bcrypt.hash(password, 10);
} catch (error) {
  console.error('Hashing failed:', error);
}`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Why bcrypt?</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>Adaptive:</strong> Can increase cost factor as computers get faster</li>
          <li><strong>Salted:</strong> Unique salt for each password automatically</li>
          <li><strong>Slow by design:</strong> Makes brute force attacks impractical</li>
          <li><strong>Battle-tested:</strong> Used by major companies for 20+ years</li>
          <li><strong>Cross-platform:</strong> Available for all major languages</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Key Takeaways</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>bcrypt is the industry standard for password hashing</li>
          <li>Use salt rounds of 10-12 for most applications</li>
          <li>Always use async methods (hash, compare) not sync</li>
          <li>Salt is automatically generated and included in hash</li>
          <li>Use bcrypt.compare() to verify passwords</li>
          <li>Never store plain passwords - always hash</li>
          <li>Handle errors properly with try-catch</li>
        </ul>
      </section>
    </div>
  );
};
