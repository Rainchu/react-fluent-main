import { CodeBlock } from "@/components/CodeBlock";

export const StatusCodesContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">HTTP Status Codes</h2>
        <p className="text-muted-foreground leading-relaxed">
          HTTP status codes are three-digit numbers returned by servers to indicate the result 
          of an HTTP request. They help clients understand whether a request succeeded, failed, 
          or requires additional action. Status codes are grouped into five categories.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Status Code Categories</h3>
        <div className="space-y-4">
          <div className="p-4 bg-muted/50 rounded-lg">
            <h4 className="font-semibold mb-2">1xx - Informational</h4>
            <p className="text-muted-foreground">
              Request received, continuing process (rarely used)
            </p>
          </div>

          <div className="p-4 bg-muted/50 rounded-lg">
            <h4 className="font-semibold mb-2">2xx - Success</h4>
            <p className="text-muted-foreground">
              Request successfully received, understood, and accepted
            </p>
          </div>

          <div className="p-4 bg-muted/50 rounded-lg">
            <h4 className="font-semibold mb-2">3xx - Redirection</h4>
            <p className="text-muted-foreground">
              Further action needed to complete the request
            </p>
          </div>

          <div className="p-4 bg-muted/50 rounded-lg">
            <h4 className="font-semibold mb-2">4xx - Client Error</h4>
            <p className="text-muted-foreground">
              Request contains bad syntax or cannot be fulfilled (client's fault)
            </p>
          </div>

          <div className="p-4 bg-muted/50 rounded-lg">
            <h4 className="font-semibold mb-2">5xx - Server Error</h4>
            <p className="text-muted-foreground">
              Server failed to fulfill a valid request (server's fault)
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">2xx Success Codes</h3>
        <CodeBlock
          code={`// 200 OK - Request succeeded
GET /api/users/123
Response: 200 OK
{
  "id": 123,
  "name": "Alice"
}

app.get('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  res.status(200).json(user);
  // or simply: res.json(user); // 200 is default
});

// 201 Created - Resource successfully created
POST /api/users
Response: 201 Created
{
  "id": 456,
  "name": "Bob",
  "message": "User created successfully"
}

app.post('/api/users', (req, res) => {
  const newUser = createUser(req.body);
  res.status(201).json(newUser);
});

// 204 No Content - Success but no response body
DELETE /api/users/123
Response: 204 No Content
(empty body)

app.delete('/api/users/:id', (req, res) => {
  deleteUser(req.params.id);
  res.status(204).send();
});

// 206 Partial Content - Range request (file download)
GET /api/videos/123
Range: bytes=0-1024
Response: 206 Partial Content`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">3xx Redirection Codes</h3>
        <CodeBlock
          code={`// 301 Moved Permanently - Resource permanently moved
GET /api/old-endpoint
Response: 301 Moved Permanently
Location: /api/new-endpoint

app.get('/api/old-endpoint', (req, res) => {
  res.redirect(301, '/api/new-endpoint');
});

// 302 Found - Temporary redirect
GET /api/users/me
Response: 302 Found
Location: /api/users/123

app.get('/api/users/me', (req, res) => {
  res.redirect(302, \`/api/users/\${req.user.id}\`);
});

// 304 Not Modified - Cached version is still valid
GET /api/users/123
If-None-Match: "abc123"
Response: 304 Not Modified
(Use cached version)

app.get('/api/users/:id', (req, res) => {
  const user = getUser(req.params.id);
  const etag = generateETag(user);
  
  if (req.headers['if-none-match'] === etag) {
    return res.status(304).end();
  }
  
  res.setHeader('ETag', etag);
  res.json(user);
});`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">4xx Client Error Codes</h3>
        <CodeBlock
          code={`// 400 Bad Request - Invalid request syntax/data
POST /api/users
{
  "email": "invalid-email"  // Missing @ symbol
}
Response: 400 Bad Request
{
  "error": "Invalid email format"
}

app.post('/api/users', (req, res) => {
  if (!isValidEmail(req.body.email)) {
    return res.status(400).json({ 
      error: 'Invalid email format' 
    });
  }
});

// 401 Unauthorized - Authentication required or failed
GET /api/profile
Response: 401 Unauthorized
{
  "error": "Authentication required"
}

app.get('/api/profile', (req, res) => {
  if (!req.headers.authorization) {
    return res.status(401).json({ 
      error: 'Authentication required' 
    });
  }
});

// 403 Forbidden - Authenticated but not allowed
DELETE /api/users/456
Response: 403 Forbidden
{
  "error": "You don't have permission to delete this user"
}

app.delete('/api/users/:id', (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ 
      error: "You don't have permission to delete users" 
    });
  }
});

// 404 Not Found - Resource doesn't exist
GET /api/users/999
Response: 404 Not Found
{
  "error": "User not found"
}

app.get('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  
  if (!user) {
    return res.status(404).json({ 
      error: 'User not found' 
    });
  }
  
  res.json(user);
});

// 409 Conflict - Request conflicts with current state
POST /api/users
{
  "email": "existing@example.com"  // Email already exists
}
Response: 409 Conflict
{
  "error": "Email already registered"
}

app.post('/api/users', (req, res) => {
  if (emailExists(req.body.email)) {
    return res.status(409).json({ 
      error: 'Email already registered' 
    });
  }
});

// 422 Unprocessable Entity - Valid syntax but semantic errors
POST /api/users
{
  "name": "",  // Empty name
  "age": -5    // Negative age
}
Response: 422 Unprocessable Entity
{
  "errors": {
    "name": "Name cannot be empty",
    "age": "Age must be positive"
  }
}

app.post('/api/users', (req, res) => {
  const errors = validateUser(req.body);
  
  if (Object.keys(errors).length > 0) {
    return res.status(422).json({ errors });
  }
});

// 429 Too Many Requests - Rate limit exceeded
GET /api/users
Response: 429 Too Many Requests
{
  "error": "Rate limit exceeded. Try again in 60 seconds"
}

app.use(rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests, please try again later'
}));`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">5xx Server Error Codes</h3>
        <CodeBlock
          code={`// 500 Internal Server Error - Generic server error
GET /api/users/123
Response: 500 Internal Server Error
{
  "error": "An unexpected error occurred"
}

app.get('/api/users/:id', (req, res) => {
  try {
    const user = getUser(req.params.id);
    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ 
      error: 'An unexpected error occurred' 
    });
  }
});

// 502 Bad Gateway - Invalid response from upstream server
GET /api/external-data
Response: 502 Bad Gateway
{
  "error": "Failed to fetch data from external service"
}

app.get('/api/external-data', async (req, res) => {
  try {
    const response = await fetch('https://external-api.com/data');
    
    if (!response.ok) {
      return res.status(502).json({ 
        error: 'Failed to fetch data from external service' 
      });
    }
    
    const data = await response.json();
    res.json(data);
  } catch (error) {
    res.status(502).json({ 
      error: 'External service unavailable' 
    });
  }
});

// 503 Service Unavailable - Server temporarily unavailable
GET /api/users
Response: 503 Service Unavailable
{
  "error": "Service temporarily unavailable. Try again later"
}

app.get('/api/users', (req, res) => {
  if (isMaintenanceMode) {
    return res.status(503).json({ 
      error: 'Service temporarily unavailable',
      retry_after: 3600 // seconds
    });
  }
});

// 504 Gateway Timeout - Upstream server didn't respond in time
GET /api/slow-operation
Response: 504 Gateway Timeout
{
  "error": "Request timeout"
}

app.get('/api/slow-operation', async (req, res) => {
  try {
    const result = await Promise.race([
      slowOperation(),
      timeout(5000) // 5 second timeout
    ]);
    res.json(result);
  } catch (error) {
    res.status(504).json({ 
      error: 'Request timeout' 
    });
  }
});`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Choosing the Right Status Code</h3>
        <CodeBlock
          code={`// Decision tree for common scenarios

// Request succeeded? → 2xx
// - Created new resource? → 201
// - No response body? → 204
// - Everything else → 200

// Client made a mistake? → 4xx
// - Bad data format? → 400
// - Not logged in? → 401
// - Logged in but not allowed? → 403
// - Resource not found? → 404
// - Duplicate data? → 409
// - Valid format but business rule violation? → 422

// Server error? → 5xx
// - Our code crashed? → 500
// - External API failed? → 502
// - Under maintenance? → 503
// - External API timeout? → 504

// Examples in context
app.post('/api/orders', async (req, res) => {
  // Validate request
  if (!req.body.items || req.body.items.length === 0) {
    return res.status(400).json({ 
      error: 'Order must contain at least one item' 
    });
  }
  
  // Check authentication
  if (!req.user) {
    return res.status(401).json({ 
      error: 'Please login to place an order' 
    });
  }
  
  // Check business rules
  const total = calculateTotal(req.body.items);
  if (total < 10) {
    return res.status(422).json({ 
      error: 'Minimum order value is $10' 
    });
  }
  
  try {
    // Check stock availability
    const outOfStock = await checkStock(req.body.items);
    if (outOfStock.length > 0) {
      return res.status(409).json({ 
        error: 'Some items are out of stock',
        items: outOfStock 
      });
    }
    
    // Create order
    const order = await createOrder(req.body);
    
    // Return success with created resource
    return res.status(201).json(order);
    
  } catch (error) {
    console.error('Order creation failed:', error);
    return res.status(500).json({ 
      error: 'Failed to create order' 
    });
  }
});`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Client-Side Status Code Handling</h3>
        <CodeBlock
          code={`// Handling different status codes on client
async function fetchUser(userId) {
  try {
    const response = await fetch(\`/api/users/\${userId}\`);
    
    if (response.ok) {
      // 2xx success
      return await response.json();
    }
    
    // Handle specific error codes
    switch (response.status) {
      case 401:
        // Redirect to login
        window.location.href = '/login';
        break;
        
      case 403:
        // Show permission error
        showError('You don\'t have permission to view this user');
        break;
        
      case 404:
        // Show not found message
        showError('User not found');
        break;
        
      case 422:
        // Show validation errors
        const errors = await response.json();
        showValidationErrors(errors);
        break;
        
      case 429:
        // Rate limit exceeded
        showError('Too many requests. Please wait.');
        break;
        
      case 500:
      case 502:
      case 503:
        // Server error
        showError('Server error. Please try again later.');
        break;
        
      default:
        showError('An error occurred');
    }
  } catch (error) {
    // Network error
    showError('Network error. Please check your connection.');
  }
}`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Most Common Status Codes</h3>
        <CodeBlock
          code={`Status Code | Meaning                    | When to Use
------------|----------------------------|---------------------------------
200         | OK                         | Successful GET, PUT, PATCH
201         | Created                    | Successful POST (new resource)
204         | No Content                 | Successful DELETE
400         | Bad Request                | Invalid request format/data
401         | Unauthorized               | Authentication required/failed
403         | Forbidden                  | Authenticated but not allowed
404         | Not Found                  | Resource doesn't exist
409         | Conflict                   | Duplicate or conflicting data
422         | Unprocessable Entity       | Validation errors
429         | Too Many Requests          | Rate limit exceeded
500         | Internal Server Error      | Server code error
502         | Bad Gateway                | External API error
503         | Service Unavailable        | Maintenance or overload`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Best Practices</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>Use appropriate codes:</strong> Don't return 200 for everything</li>
          <li><strong>Be specific:</strong> Use 404 for not found, not 400</li>
          <li><strong>Include error messages:</strong> Help clients understand what went wrong</li>
          <li><strong>Distinguish client vs server errors:</strong> 4xx vs 5xx</li>
          <li><strong>201 for creation:</strong> Always use 201 when creating resources</li>
          <li><strong>401 vs 403:</strong> 401 = not authenticated, 403 = not authorized</li>
          <li><strong>Log 5xx errors:</strong> Server errors should be investigated</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Key Takeaways</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>2xx = Success, 4xx = Client error, 5xx = Server error</li>
          <li>200 (OK), 201 (Created), 204 (No Content) for success</li>
          <li>400 (Bad Request), 401 (Unauthorized), 404 (Not Found) most common errors</li>
          <li>500 (Server Error) for unexpected server problems</li>
          <li>Use specific status codes to help clients handle errors properly</li>
          <li>Always include error messages in response body</li>
        </ul>
      </section>
    </div>
  );
};