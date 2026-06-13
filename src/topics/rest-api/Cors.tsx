import { CodeBlock } from "@/components/CodeBlock";

export const CorsContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">CORS (Cross-Origin Resource Sharing)</h2>
        <p className="text-muted-foreground leading-relaxed">
          CORS is a security feature implemented by browsers that restricts web pages from making 
          requests to a different domain than the one serving the web page. It's a mechanism that 
          allows servers to specify who can access their resources.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">What is the Same-Origin Policy?</h3>
        <CodeBlock
          code={`// Same origin means same protocol + domain + port

// Your app: https://example.com
// ✅ Same origin
https://example.com/api/users
https://example.com/data

// ❌ Different origin (CORS needed)
http://example.com         // Different protocol (http vs https)
https://api.example.com    // Different subdomain
https://example.com:8080   // Different port
https://other-site.com     // Different domain`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">CORS Error Example</h3>
        <CodeBlock
          code={`// Frontend at https://myapp.com
fetch('https://api.example.com/users')
  .then(res => res.json())
  .then(data => console.log(data));

// Browser console error:
// ❌ Access to fetch at 'https://api.example.com/users' 
//    from origin 'https://myapp.com' has been blocked by CORS policy

// Why? Browser blocks cross-origin requests by default for security`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Enabling CORS on Server</h3>
        <CodeBlock
          code={`// Method 1: Using cors package (recommended)
const cors = require('cors');
const express = require('express');
const app = express();

// Allow all origins (development only)
app.use(cors());

// Now frontend can access your API!
app.get('/api/users', (req, res) => {
  res.json({ users: [] });
});

// Method 2: Manual CORS headers
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  next();
});`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Configuring CORS</h3>
        <CodeBlock
          code={`const cors = require('cors');

// Option 1: Allow specific origin
app.use(cors({
  origin: 'https://myapp.com'
}));

// Option 2: Allow multiple origins
app.use(cors({
  origin: ['https://myapp.com', 'https://app.example.com']
}));

// Option 3: Dynamic origin check
app.use(cors({
  origin: function(origin, callback) {
    const allowedOrigins = [
      'https://myapp.com',
      'https://app.example.com'
    ];
    
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  }
}));

// Full configuration
app.use(cors({
  origin: 'https://myapp.com',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
  maxAge: 86400
}));`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">CORS with Credentials</h3>
        <CodeBlock
          code={`// Server configuration
app.use(cors({
  origin: 'https://myapp.com',
  credentials: true  // Allow cookies
}));

// Client-side fetch with credentials
fetch('https://api.example.com/users', {
  credentials: 'include'  // Send cookies
})
  .then(res => res.json());

// Axios with credentials
axios.get('https://api.example.com/users', {
  withCredentials: true
});`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Preflight Requests</h3>
        <CodeBlock
          code={`// For complex requests, browser sends OPTIONS request first

// Client: POST with custom headers
fetch('https://api.example.com/users', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer token123'
  },
  body: JSON.stringify({ name: 'Alice' })
});

// Browser automatically sends preflight:
OPTIONS /api/users
Origin: https://myapp.com
Access-Control-Request-Method: POST
Access-Control-Request-Headers: Authorization, Content-Type

// Server must respond to OPTIONS:
app.options('*', cors());

// Or handle manually:
app.options('/api/users', (req, res) => {
  res.header('Access-Control-Allow-Origin', 'https://myapp.com');
  res.header('Access-Control-Allow-Methods', 'POST');
  res.header('Access-Control-Allow-Headers', 'Authorization, Content-Type');
  res.sendStatus(200);
});`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Key Takeaways</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>CORS prevents unauthorized cross-origin requests</li>
          <li>Use cors package to enable CORS on server</li>
          <li>Specify allowed origins instead of using '*' in production</li>
          <li>Enable credentials: true for cookie-based auth</li>
          <li>Preflight requests (OPTIONS) sent for complex requests</li>
        </ul>
      </section>
    </div>
  );
};