import { CodeBlock } from "@/components/CodeBlock";

export const PutVsPatchContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">PUT vs PATCH</h2>
        <p className="text-muted-foreground leading-relaxed">
          Both PUT and PATCH are HTTP methods used to update resources, but they work differently. 
          PUT replaces the entire resource, while PATCH updates only specific fields. Understanding 
          when to use each is crucial for building efficient REST APIs.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Key Differences</h3>
        <div className="space-y-4">
          <div className="p-4 bg-muted/50 rounded-lg">
            <h4 className="font-semibold mb-2">PUT - Complete Replacement</h4>
            <p className="text-muted-foreground">
              Replaces the entire resource with new data. You must send all fields, even those 
              you're not changing. Missing fields may be set to null or default values.
            </p>
          </div>

          <div className="p-4 bg-muted/50 rounded-lg">
            <h4 className="font-semibold mb-2">PATCH - Partial Update</h4>
            <p className="text-muted-foreground">
              Updates only the fields you specify. Other fields remain unchanged. More efficient 
              when updating just a few properties.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">PUT Example</h3>
        <CodeBlock
          code={`// Original resource
{
  "id": 123,
  "name": "Alice",
  "email": "alice@example.com",
  "role": "user",
  "age": 25,
  "department": "Engineering"
}

// PUT request - Must send ALL fields
PUT /api/users/123
{
  "name": "Alice Smith",      // Changed
  "email": "alice@example.com", // Same
  "role": "user",               // Same
  "age": 25,                    // Same
  "department": "Engineering"   // Same
}

// If you forget a field with PUT:
PUT /api/users/123
{
  "name": "Alice Smith",
  "email": "alice@example.com"
}

// Result: Missing fields may become null!
{
  "id": 123,
  "name": "Alice Smith",
  "email": "alice@example.com",
  "role": null,           // ❌ Lost!
  "age": null,            // ❌ Lost!
  "department": null      // ❌ Lost!
}`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">PATCH Example</h3>
        <CodeBlock
          code={`// Original resource
{
  "id": 123,
  "name": "Alice",
  "email": "alice@example.com",
  "role": "user",
  "age": 25,
  "department": "Engineering"
}

// PATCH request - Send only what changes
PATCH /api/users/123
{
  "name": "Alice Smith"  // Only updating name
}

// Result: Other fields remain unchanged ✅
{
  "id": 123,
  "name": "Alice Smith",        // Changed
  "email": "alice@example.com", // Unchanged
  "role": "user",               // Unchanged
  "age": 25,                    // Unchanged
  "department": "Engineering"   // Unchanged
}

// Multiple field update
PATCH /api/users/123
{
  "role": "admin",
  "department": "Management"
}

// Result: Only specified fields updated
{
  "id": 123,
  "name": "Alice Smith",        // Unchanged
  "email": "alice@example.com", // Unchanged
  "role": "admin",              // Changed
  "age": 25,                    // Unchanged
  "department": "Management"    // Changed
}`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Server Implementation - PUT</h3>
        <CodeBlock
          code={`// PUT - Replace entire resource
app.put('/api/users/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  const index = users.findIndex(u => u.id === userId);
  
  if (index === -1) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  // Validate that all required fields are present
  const requiredFields = ['name', 'email', 'role', 'age', 'department'];
  const missingFields = requiredFields.filter(field => !req.body[field]);
  
  if (missingFields.length > 0) {
    return res.status(400).json({ 
      error: 'Missing required fields',
      missing: missingFields 
    });
  }
  
  // Replace entire resource (keep ID and timestamps)
  users[index] = {
    id: users[index].id,
    name: req.body.name,
    email: req.body.email,
    role: req.body.role,
    age: req.body.age,
    department: req.body.department,
    createdAt: users[index].createdAt,
    updatedAt: new Date()
  };
  
  res.json(users[index]);
});`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Server Implementation - PATCH</h3>
        <CodeBlock
          code={`// PATCH - Update only specified fields
app.patch('/api/users/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  const user = users.find(u => u.id === userId);
  
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  // Update only fields that are present in request
  const allowedFields = ['name', 'email', 'role', 'age', 'department'];
  
  allowedFields.forEach(field => {
    if (req.body[field] !== undefined) {
      user[field] = req.body[field];
    }
  });
  
  user.updatedAt = new Date();
  
  res.json(user);
});

// Alternative implementation with validation
app.patch('/api/users/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  const user = users.find(u => u.id === userId);
  
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  // Validate each field if provided
  if (req.body.email && !isValidEmail(req.body.email)) {
    return res.status(400).json({ error: 'Invalid email format' });
  }
  
  if (req.body.age && req.body.age < 0) {
    return res.status(400).json({ error: 'Age must be positive' });
  }
  
  // Apply updates
  Object.keys(req.body).forEach(key => {
    if (key !== 'id' && user.hasOwnProperty(key)) {
      user[key] = req.body[key];
    }
  });
  
  user.updatedAt = new Date();
  res.json(user);
});`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Client-Side Usage</h3>
        <CodeBlock
          code={`// PUT - Send complete resource
async function replaceUser(userId, userData) {
  const response = await fetch(\`/api/users/\${userId}\`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      name: userData.name,
      email: userData.email,
      role: userData.role,
      age: userData.age,
      department: userData.department
      // Must include ALL fields!
    })
  });
  
  return response.json();
}

// PATCH - Send only changes
async function updateUser(userId, changes) {
  const response = await fetch(\`/api/users/\${userId}\`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(changes) // Only what changed
  });
  
  return response.json();
}

// Usage examples
await replaceUser(123, {
  name: 'Alice Smith',
  email: 'alice@example.com',
  role: 'admin',
  age: 26,
  department: 'Engineering'
});

await updateUser(123, {
  role: 'admin'  // Only update role
});

await updateUser(123, {
  name: 'Alice Smith',
  email: 'alice.new@example.com'
  // Only update name and email
});`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">When to Use PUT vs PATCH</h3>
        <CodeBlock
          code={`// ✅ Use PUT when:

// 1. Replacing entire resource
PUT /api/settings
{
  "theme": "dark",
  "language": "en",
  "notifications": true,
  "autoSave": false
}

// 2. You have all the data
PUT /api/users/123
// Send complete user object

// 3. Resource has few fields
PUT /api/status/123
{
  "status": "active",
  "priority": "high"
}


// ✅ Use PATCH when:

// 1. Updating one or few fields
PATCH /api/users/123
{
  "email": "newemail@example.com"
}

// 2. Resource has many fields but you're changing few
PATCH /api/articles/456
{
  "published": true
}

// 3. Saving bandwidth (mobile apps, slow connections)
PATCH /api/profiles/123
{
  "bio": "Updated bio"
}

// 4. Partial form submissions
PATCH /api/users/123
{
  "preferences": {
    "newsletter": false
  }
}`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Idempotency</h3>
        <CodeBlock
          code={`// PUT is idempotent (same request = same result)
PUT /api/users/123
{ "name": "Alice", "email": "alice@example.com" }

// Request 1: Updates user
// Request 2: Same result (user already has these values)
// Request 3: Same result
// ✅ Idempotent

// PATCH can be idempotent but isn't guaranteed
PATCH /api/users/123
{ "name": "Alice" }

// If PATCH sets field to value: ✅ Idempotent
user.name = req.body.name;

// If PATCH increments value: ❌ Not idempotent
PATCH /api/posts/123
{ "views": 1 }  // Increment views

// Request 1: views = 100 + 1 = 101
// Request 2: views = 101 + 1 = 102
// Request 3: views = 102 + 1 = 103
// ❌ Different result each time`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Comparison Summary</h3>
        <CodeBlock
          code={`Feature          | PUT                    | PATCH
-----------------|------------------------|------------------------
Purpose          | Replace entire resource| Update specific fields
Request body     | Complete resource      | Only changed fields
Missing fields   | Set to null/default    | Remain unchanged
Bandwidth        | Higher (all data)      | Lower (only changes)
Idempotent       | Yes (by spec)          | Can be (not required)
Use case         | Full replacement       | Partial updates
Required fields  | All fields required    | Only changed fields
Validation       | Validate all fields    | Validate sent fields
Risk             | May lose data if field | Safer, only updates
                 | is forgotten           | what you send`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Best Practices</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>Use PATCH by default:</strong> More efficient for most updates</li>
          <li><strong>Use PUT sparingly:</strong> Only when replacing entire resource makes sense</li>
          <li><strong>Validate fields:</strong> Check each field whether PUT or PATCH</li>
          <li><strong>Document your API:</strong> Be clear about which method to use</li>
          <li><strong>Return updated resource:</strong> Send back complete resource after update</li>
          <li><strong>Handle errors properly:</strong> 400 for validation, 404 for not found</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Key Takeaways</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>PUT replaces entire resource (must send all fields)</li>
          <li>PATCH updates specific fields (only send what changes)</li>
          <li>PATCH is more efficient for partial updates</li>
          <li>PUT is idempotent, PATCH can be but isn't required</li>
          <li>Choose PATCH for most update operations</li>
          <li>Use PUT when you actually need to replace the whole resource</li>
        </ul>
      </section>
    </div>
  );
};