import { CodeBlock } from "@/components/CodeBlock";

export const HashingVsEncryptionContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Hashing vs Encryption</h2>
        <p className="text-muted-foreground leading-relaxed">
          Hashing and encryption are both cryptographic techniques, but they serve different purposes. 
          Understanding the difference is crucial for proper security implementation.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Key Differences</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-6 bg-blue-500/10 border border-blue-500/20 rounded-lg">
            <h4 className="font-bold text-lg mb-3">Hashing</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><strong>Purpose:</strong> Data integrity verification</li>
              <li><strong>Reversible:</strong> ❌ One-way only</li>
              <li><strong>Output:</strong> Fixed-length hash</li>
              <li><strong>Key needed:</strong> ❌ No</li>
              <li><strong>Use for:</strong> Passwords, data verification</li>
              <li><strong>Example:</strong> SHA-256, bcrypt</li>
            </ul>
          </div>

          <div className="p-6 bg-green-500/10 border border-green-500/20 rounded-lg">
            <h4 className="font-bold text-lg mb-3">Encryption</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><strong>Purpose:</strong> Data confidentiality</li>
              <li><strong>Reversible:</strong> ✅ Two-way (decrypt)</li>
              <li><strong>Output:</strong> Variable-length ciphertext</li>
              <li><strong>Key needed:</strong> ✅ Yes</li>
              <li><strong>Use for:</strong> Sensitive data storage/transmission</li>
              <li><strong>Example:</strong> AES, RSA</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Hashing: One-Way Transformation</h3>
        <CodeBlock
          code={`const crypto = require('crypto');

// HASHING - Cannot be reversed
function hashData(data) {
  return crypto.createHash('sha256').update(data).digest('hex');
}

const password = 'myPassword123';
const hash = hashData(password);

console.log('Original:', password);
// Output: 'myPassword123'

console.log('Hash:', hash);
// Output: '0b14d501a594442a01c6859541bcb3e8164d183d32937b851835442f69d5c94e'

// ✅ Can verify if password matches hash
const inputPassword = 'myPassword123';
const inputHash = hashData(inputPassword);
console.log(hash === inputHash);  // true

// ❌ Cannot get original password from hash
// There's no unhash() function!
const original = unhash(hash);  // Impossible!

// Same input = same output (without salt)
console.log(hashData('test'));  // Always same hash
console.log(hashData('test'));  // Always same hash

// Different input = different output
console.log(hashData('test1'));  // Different hash
console.log(hashData('test2'));  // Different hash`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Encryption: Two-Way Transformation</h3>
        <CodeBlock
          code={`const crypto = require('crypto');

// ENCRYPTION - Can be reversed with key
const algorithm = 'aes-256-cbc';
const key = crypto.randomBytes(32);
const iv = crypto.randomBytes(16);

function encrypt(text) {
  const cipher = crypto.createCipheriv(algorithm, key, iv);
  let encrypted = cipher.update(text, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  return encrypted;
}

function decrypt(encrypted) {
  const decipher = crypto.createDecipheriv(algorithm, key, iv);
  let decrypted = decipher.update(encrypted, 'hex', 'utf8');
  decrypted += decipher.final('utf8');
  return decrypted;
}

// Encrypt data
const sensitive = 'Credit Card: 1234-5678-9012-3456';
const encrypted = encrypt(sensitive);

console.log('Original:', sensitive);
// Output: 'Credit Card: 1234-5678-9012-3456'

console.log('Encrypted:', encrypted);
// Output: 'a7e4c92b8f3d1e6a...' (unreadable)

// ✅ Can decrypt back to original
const decrypted = decrypt(encrypted);
console.log('Decrypted:', decrypted);
// Output: 'Credit Card: 1234-5678-9012-3456'

// ❌ Without key, cannot decrypt
const wrongKey = crypto.randomBytes(32);
// decrypt(encrypted, wrongKey) => Error!`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">When to Use Hashing</h3>
        <CodeBlock
          code={`// 1. Password Storage
const bcrypt = require('bcrypt');

app.post('/register', async (req, res) => {
  const { password } = req.body;
  
  // Hash password (one-way)
  const passwordHash = await bcrypt.hash(password, 10);
  
  // Store hash, not password
  await User.create({ email, passwordHash });
});

// 2. Data Integrity Verification
const hash1 = crypto.createHash('sha256').update(file1).digest('hex');
const hash2 = crypto.createHash('sha256').update(file2).digest('hex');

if (hash1 === hash2) {
  console.log('Files are identical');
}

// 3. Unique Identifiers
const userId = crypto.createHash('md5')
  .update(email + timestamp)
  .digest('hex');

// 4. Digital Signatures
const signature = crypto.createHash('sha256')
  .update(message)
  .digest('hex');`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">When to Use Encryption</h3>
        <CodeBlock
          code={`// 1. Sensitive Data Storage
const encryptedSSN = encrypt(user.ssn);
await User.create({ 
  email, 
  ssn: encryptedSSN  // Can decrypt later if needed
});

// Later, retrieve and decrypt
const user = await User.findOne({ email });
const actualSSN = decrypt(user.ssn);

// 2. Secure Communication (HTTPS)
// Data encrypted in transit
fetch('https://api.example.com/data', {
  method: 'POST',
  body: JSON.stringify({ creditCard: '1234-5678' })
});

// 3. Encrypted Database Fields
const encryptedData = {
  creditCard: encrypt(creditCard),
  ssn: encrypt(ssn),
  bankAccount: encrypt(bankAccount)
};

// 4. File Encryption
const encryptedFile = encrypt(fileContents);
fs.writeFileSync('secret.enc', encryptedFile);

// Later, decrypt file
const encryptedFile = fs.readFileSync('secret.enc');
const decryptedFile = decrypt(encryptedFile);`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Common Mistakes</h3>
        <CodeBlock
          code={`// ❌ MISTAKE 1: Encrypting passwords
const encryptedPassword = encrypt(password);
await User.create({ email, password: encryptedPassword });
// Problem: Can be decrypted if key is compromised

// ✅ FIX: Hash passwords
const passwordHash = await bcrypt.hash(password, 10);
await User.create({ email, passwordHash });

// ❌ MISTAKE 2: Hashing data you need to retrieve
const hashedSSN = crypto.createHash('sha256').update(ssn).digest('hex');
await User.create({ email, ssn: hashedSSN });
// Problem: Cannot get original SSN back!

// ✅ FIX: Encrypt data you need to retrieve
const encryptedSSN = encrypt(ssn);
await User.create({ email, ssn: encryptedSSN });

// ❌ MISTAKE 3: Using weak encryption
const encrypted = Buffer.from(password).toString('base64');
// Problem: Base64 is encoding, NOT encryption!

// ✅ FIX: Use proper encryption algorithm
const encrypted = encrypt(password);

// ❌ MISTAKE 4: Hardcoding encryption keys
const KEY = 'my-secret-key-123';
// Problem: Key in source code can be leaked

// ✅ FIX: Store keys securely
const KEY = process.env.ENCRYPTION_KEY;`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Comparison Example</h3>
        <CodeBlock
          code={`// Same input, same output (hashing)
const hash1 = crypto.createHash('sha256').update('password').digest('hex');
const hash2 = crypto.createHash('sha256').update('password').digest('hex');
console.log(hash1 === hash2);  // true

// Same input, different output (encryption with random IV)
const encrypted1 = encrypt('password');
const encrypted2 = encrypt('password');
console.log(encrypted1 === encrypted2);  // false (different IVs)

// But both decrypt to same value
console.log(decrypt(encrypted1));  // 'password'
console.log(decrypt(encrypted2));  // 'password'

// Cannot reverse hash
const hash = crypto.createHash('sha256').update('password').digest('hex');
// No way to get 'password' from hash

// Can reverse encryption
const encrypted = encrypt('password');
const original = decrypt(encrypted);  // 'password'`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Decision Guide</h3>
        <div className="space-y-3">
          <div className="p-4 bg-muted/50 rounded-lg">
            <h4 className="font-semibold mb-2">Use Hashing When:</h4>
            <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
              <li>You need to verify data integrity</li>
              <li>You don't need to retrieve original value (passwords)</li>
              <li>You want to create unique identifiers</li>
              <li>You need digital signatures</li>
            </ul>
          </div>

          <div className="p-4 bg-muted/50 rounded-lg">
            <h4 className="font-semibold mb-2">Use Encryption When:</h4>
            <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
              <li>You need to retrieve original data later</li>
              <li>Data must be transmitted securely</li>
              <li>Storing sensitive information (credit cards, SSN)</li>
              <li>User needs access to their encrypted data</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Key Takeaways</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Hashing is one-way, encryption is two-way</li>
          <li>Use hashing for passwords, never encryption</li>
          <li>Use encryption for data you need to retrieve</li>
          <li>Hashing verifies integrity, encryption ensures confidentiality</li>
          <li>Hashing doesn't need a key, encryption does</li>
          <li>Both are essential for security, but serve different purposes</li>
        </ul>
      </section>
    </div>
  );
};
