import { CodeBlock } from "@/components/CodeBlock";

export const HttpMethodsContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">HTTP Methods</h2>
        <p className="text-muted-foreground leading-relaxed">
          HTTP methods (also called HTTP verbs) define the action to be performed on a resource. 
          They tell the server what operation the client wants to perform. The most common methods 
          are GET, POST, PUT, PATCH, and DELETE.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Main HTTP Methods</h3>
        <div className="space-y-4">
          <div className="p-4 bg-muted/50 rounded-lg">
            <h4 className="font-semibold mb-2">GET - Retrieve Data</h4>
            <p className="text-muted-foreground">
              Retrieves data from the server. Should not modify any data. Safe and idempotent.
            </p>
          </div>

          <div className="p-4 bg-muted/50 rounded-lg">
            <h4 className="font-semibold mb-2">POST - Create Data</h4>
            <p className="text-muted-foreground">
              Creates new resources. Not idempotent (multiple requests create multiple resources).
            </p>
          </div>

          <div className="p-4 bg-muted/50 rounded-lg">
            <h4 className="font-semibold mb-2">PUT - Update/Replace</h4>
            <p className="text-muted-foreground">
              Replaces entire resource. Idempotent (same request multiple times = same result).
            </p>
          </div>

          <div className="p-4 bg-muted/50 rounded-lg">
            <h4 className="font-semibold mb-2">PATCH - Partial Update</h4>
            <p className="text-muted-foreground">
              Updates specific fields of a resource. More efficient than PUT for small changes.
            </p>
          </div>

          <div className="p-4 bg-muted/50 rounded-lg">
            <h4 className="font-semibold mb-2">DELETE - Remove Data</h4>
            <p className="text-muted-foreground">
              Deletes a resource. Idempotent (deleting same resource twice = same result).
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">GET Method</h3>
        <CodeBlock
          code={`// GET - Retrieve resources
// ✓ Safe (doesn't modify data)
// ✓ Idempotent (same result every time)
// ✓ Can be cached

// Get all users
GET /api/users

// Get specific user
GET /api/users/123

// Get with query parameters
GET /api/users?role=admin&status=active

// Server implementation
app.get('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  res.json(user);
});

// Client implementation
const response = await fetch('https://api.example.com/users/123');
const user = await response.json();
console.log(user);`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">POST Method</h3>
        <CodeBlock
          code={`// POST - Create new resources
// ✗ Not safe (modifies data)
// ✗ Not idempotent (creates new resource each time)

// Create new user
POST /api/users
{
  "name": "Alice",
  "email": "alice@example.com"
}

// Server implementation
app.post('/api/users', (req, res) => {
  const newUser = {
    id: generateId(),
    name: req.body.name,
    email: req.body.email,
    createdAt: new Date()
  };
  
  users.push(newUser);
  
  // Return 201 Created with the new resource
  res.status(201).json(newUser);
});

// Client implementation
const response = await fetch('https://api.example.com/users', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    name: 'Alice',
    email: 'alice@example.com'
  })
});

const newUser = await response.json();
console.log(newUser); // { id: 123, name: 'Alice', ... }`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">PUT Method</h3>
        <CodeBlock
          code={`// PUT - Replace entire resource
// ✗ Not safe (modifies data)
// ✓ Idempotent (same request = same result)

// Replace entire user resource
PUT /api/users/123
{
  "name": "Alice Updated",
  "email": "alice.new@example.com",
  "role": "admin"
}

// Server implementation
app.put('/api/users/:id', (req, res) => {
  const index = users.findIndex(u => u.id === parseInt(req.params.id));
  
  if (index === -1) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  // Replace entire resource (except ID)
  users[index] = {
    id: users[index].id, // Keep original ID
    name: req.body.name,
    email: req.body.email,
    role: req.body.role,
    updatedAt: new Date()
  };
  
  res.json(users[index]);
});

// Client implementation
const response = await fetch('https://api.example.com/users/123', {
  method: 'PUT',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    name: 'Alice Updated',
    email: 'alice.new@example.com',
    role: 'admin'
  })
});

const updatedUser = await response.json();`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">PATCH Method</h3>
        <CodeBlock
          code={`// PATCH - Partial update (only specified fields)
// ✗ Not safe (modifies data)
// ✓ More efficient than PUT for small changes

// Update only email field
PATCH /api/users/123
{
  "email": "newemail@example.com"
}

// Server implementation
app.patch('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  // Update only provided fields
  if (req.body.name !== undefined) user.name = req.body.name;
  if (req.body.email !== undefined) user.email = req.body.email;
  if (req.body.role !== undefined) user.role = req.body.role;
  
  user.updatedAt = new Date();
  
  res.json(user);
});

// Client implementation
const response = await fetch('https://api.example.com/users/123', {
  method: 'PATCH',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    email: 'newemail@example.com'
  })
});

const updatedUser = await response.json();`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">DELETE Method</h3>
        <CodeBlock
          code={`// DELETE - Remove resource
// ✗ Not safe (modifies data)
// ✓ Idempotent (deleting twice = same result)

// Delete user
DELETE /api/users/123

// Server implementation
app.delete('/api/users/:id', (req, res) => {
  const index = users.findIndex(u => u.id === parseInt(req.params.id));
  
  if (index === -1) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  users.splice(index, 1);
  
  // Return 204 No Content (successful deletion)
  res.status(204).send();
  
  // Or return 200 with confirmation message
  // res.json({ message: 'User deleted successfully' });
});

// Client implementation
const response = await fetch('https://api.example.com/users/123', {
  method: 'DELETE'
});

if (response.status === 204) {
  console.log('User deleted successfully');
}`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Method Comparison</h3>
        <CodeBlock
          code={`// Comparison table

Method  | Purpose           | Safe | Idempotent | Has Body
--------|-------------------|------|------------|---------
GET     | Retrieve data     | Yes  | Yes        | No
POST    | Create resource   | No   | No         | Yes
PUT     | Replace resource  | No   | Yes        | Yes
PATCH   | Update partially  | No   | No*        | Yes
DELETE  | Remove resource   | No   | Yes        | No
HEAD    | Get headers only  | Yes  | Yes        | No
OPTIONS | Get allowed methods| Yes | Yes        | No

*PATCH can be designed to be idempotent but isn't required to be`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Other HTTP Methods</h3>
        <CodeBlock
          code={`// HEAD - Same as GET but without response body
HEAD /api/users/123
// Returns headers only (useful for checking if resource exists)

app.head('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  
  if (!user) {
    return res.status(404).end();
  }
  
  res.status(200).end();
});

// OPTIONS - Get allowed HTTP methods
OPTIONS /api/users
// Returns: Allow: GET, POST, PUT, DELETE

app.options('/api/users', (req, res) => {
  res.set('Allow', 'GET, POST, PUT, DELETE');
  res.status(200).end();
});`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Choosing the Right Method</h3>
        <CodeBlock
          code={`// ✅ CORRECT Usage

// Retrieve data - use GET
GET /api/users

// Create new resource - use POST
POST /api/users

// Replace entire resource - use PUT
PUT /api/users/123

// Update specific fields - use PATCH
PATCH /api/users/123

// Delete resource - use DELETE
DELETE /api/users/123


// ❌ WRONG Usage

// Don't use GET to modify data
GET /api/users/delete/123  // ❌ Wrong!

// Don't use POST for everything
POST /api/users/get  // ❌ Wrong! Use GET
POST /api/users/update  // ❌ Wrong! Use PUT/PATCH
POST /api/users/delete  // ❌ Wrong! Use DELETE`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Key Takeaways</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>GET retrieves data, POST creates, PUT/PATCH updates, DELETE removes</li>
          <li>GET and DELETE have no request body</li>
          <li>Use PUT for full replacement, PATCH for partial updates</li>
          <li>GET, PUT, DELETE are idempotent (repeatable with same result)</li>
          <li>Choose the right method - don't use POST for everything</li>
          <li>Return appropriate status codes (200, 201, 204, 404)</li>
        </ul>
      </section>
    </div>
  );
};