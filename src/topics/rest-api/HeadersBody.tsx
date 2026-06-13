import { CodeBlock } from "@/components/CodeBlock";

export const HeadersBodyContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">HTTP Headers & Body</h2>
        <p className="text-muted-foreground leading-relaxed">
          HTTP requests and responses consist of headers (metadata) and an optional body (data). 
          Headers provide information about the request/response, while the body contains the 
          actual data being sent.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Common Request Headers</h3>
        <CodeBlock
          code={`// Content-Type: Format of request body
'Content-Type': 'application/json'
'Content-Type': 'application/x-www-form-urlencoded'
'Content-Type': 'multipart/form-data'

// Authorization: Authentication credentials
'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'
'Authorization': 'Basic dXNlcjpwYXNzd29yZA=='

// Accept: Expected response format
'Accept': 'application/json'
'Accept': 'text/html'

// User-Agent: Client information
'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)...'

// Custom headers
'X-API-Key': 'your-api-key'
'X-Request-ID': 'unique-request-id'`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Request Examples</h3>
        <CodeBlock
          code={`// GET with headers (no body)
fetch('https://api.example.com/users', {
  method: 'GET',
  headers: {
    'Authorization': 'Bearer token123',
    'Accept': 'application/json'
  }
});

// POST with JSON body
fetch('https://api.example.com/users', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer token123'
  },
  body: JSON.stringify({
    name: 'Alice',
    email: 'alice@example.com'
  })
});

// Server-side: Reading headers and body
app.post('/api/users', (req, res) => {
  // Read headers
  const auth = req.headers['authorization'];
  const contentType = req.headers['content-type'];
  
  // Read body (needs express.json() middleware)
  const { name, email } = req.body;
  
  res.json({ name, email });
});`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Response Headers</h3>
        <CodeBlock
          code={`// Server setting response headers
app.get('/api/users', (req, res) => {
  // Set single header
  res.header('Content-Type', 'application/json');
  res.header('X-Total-Count', '100');
  
  // Set multiple headers
  res.set({
    'Cache-Control': 'no-cache',
    'ETag': '"abc123"',
    'X-Custom-Header': 'value'
  });
  
  res.json({ users: [] });
});

// Common response headers
'Content-Type': 'application/json'
'Cache-Control': 'no-cache'
'ETag': '"abc123"'
'Location': '/api/users/123'  // For redirects
'Set-Cookie': 'token=abc; HttpOnly'`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Key Takeaways</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Headers contain metadata (Content-Type, Authorization, etc.)</li>
          <li>Body contains actual data (JSON, form data, etc.)</li>
          <li>GET and DELETE typically don't have request bodies</li>
          <li>POST, PUT, PATCH usually have request bodies</li>
          <li>Set Content-Type header to match body format</li>
        </ul>
      </section>
    </div>
  );
};