import { CodeBlock } from "@/components/CodeBlock";

export const CrudOperationsContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">CRUD Operations</h2>
        <p className="text-muted-foreground leading-relaxed">
          CRUD stands for Create, Read, Update, and Delete - the four basic operations for 
          persistent storage. These operations map directly to HTTP methods in REST APIs and 
          form the foundation of most data-driven applications.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">CRUD to HTTP Method Mapping</h3>
        <CodeBlock
          code={`CRUD Operation | HTTP Method | Description
---------------|-------------|--------------------------------------
Create         | POST        | Create new resource
Read           | GET         | Retrieve resource(s)
Update         | PUT/PATCH   | Modify existing resource
Delete         | DELETE      | Remove resource

// REST API endpoints for users
POST   /api/users          // Create new user
GET    /api/users          // Read all users
GET    /api/users/:id      // Read single user
PUT    /api/users/:id      // Update user (full replacement)
PATCH  /api/users/:id      // Update user (partial)
DELETE /api/users/:id      // Delete user`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Complete CRUD API Example</h3>
        <CodeBlock
          code={`const express = require('express');
const app = express();

app.use(express.json());

// In-memory database (in production, use real database)
let users = [
  { id: 1, name: 'Alice', email: 'alice@example.com', role: 'admin' },
  { id: 2, name: 'Bob', email: 'bob@example.com', role: 'user' }
];
let nextId = 3;

// CREATE - Add new user
app.post('/api/users', (req, res) => {
  const { name, email, role } = req.body;
  
  // Validation
  if (!name || !email) {
    return res.status(400).json({ 
      error: 'Name and email are required' 
    });
  }
  
  // Check for duplicates
  if (users.some(u => u.email === email)) {
    return res.status(409).json({ 
      error: 'Email already exists' 
    });
  }
  
  // Create user
  const newUser = {
    id: nextId++,
    name,
    email,
    role: role || 'user',
    createdAt: new Date()
  };
  
  users.push(newUser);
  
  // Return 201 Created
  res.status(201).json(newUser);
});

// READ - Get all users
app.get('/api/users', (req, res) => {
  // Optional: filtering and pagination
  let result = users;
  
  if (req.query.role) {
    result = result.filter(u => u.role === req.query.role);
  }
  
  res.json({
    data: result,
    total: result.length
  });
});

// READ - Get single user
app.get('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  
  if (!user) {
    return res.status(404).json({ 
      error: 'User not found' 
    });
  }
  
  res.json(user);
});

// UPDATE - Replace entire user (PUT)
app.put('/api/users/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  const index = users.findIndex(u => u.id === userId);
  
  if (index === -1) {
    return res.status(404).json({ 
      error: 'User not found' 
    });
  }
  
  const { name, email, role } = req.body;
  
  // Validation
  if (!name || !email || !role) {
    return res.status(400).json({ 
      error: 'Name, email, and role are required' 
    });
  }
  
  // Update user
  users[index] = {
    id: userId,
    name,
    email,
    role,
    updatedAt: new Date()
  };
  
  res.json(users[index]);
});

// UPDATE - Partial update (PATCH)
app.patch('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  
  if (!user) {
    return res.status(404).json({ 
      error: 'User not found' 
    });
  }
  
  // Update only provided fields
  if (req.body.name !== undefined) user.name = req.body.name;
  if (req.body.email !== undefined) user.email = req.body.email;
  if (req.body.role !== undefined) user.role = req.body.role;
  
  user.updatedAt = new Date();
  
  res.json(user);
});

// DELETE - Remove user
app.delete('/api/users/:id', (req, res) => {
  const index = users.findIndex(u => u.id === parseInt(req.params.id));
  
  if (index === -1) {
    return res.status(404).json({ 
      error: 'User not found' 
    });
  }
  
  users.splice(index, 1);
  
  // Return 204 No Content
  res.status(204).send();
});

app.listen(3000, () => {
  console.log('CRUD API running on port 3000');
});`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Client-Side CRUD Operations</h3>
        <CodeBlock
          code={`// CRUD operations using fetch()

// CREATE - Add new user
async function createUser(userData) {
  const response = await fetch('/api/users', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(userData)
  });
  
  if (!response.ok) {
    throw new Error('Failed to create user');
  }
  
  return response.json();
}

// Usage
const newUser = await createUser({
  name: 'Charlie',
  email: 'charlie@example.com',
  role: 'user'
});
console.log('Created:', newUser);

// READ - Get all users
async function getUsers(filters = {}) {
  const params = new URLSearchParams(filters);
  const response = await fetch(\`/api/users?\${params}\`);
  
  if (!response.ok) {
    throw new Error('Failed to fetch users');
  }
  
  return response.json();
}

// Usage
const users = await getUsers({ role: 'admin' });
console.log('Users:', users);

// READ - Get single user
async function getUser(userId) {
  const response = await fetch(\`/api/users/\${userId}\`);
  
  if (response.status === 404) {
    throw new Error('User not found');
  }
  
  if (!response.ok) {
    throw new Error('Failed to fetch user');
  }
  
  return response.json();
}

// Usage
const user = await getUser(123);
console.log('User:', user);

// UPDATE - Full replacement
async function updateUser(userId, userData) {
  const response = await fetch(\`/api/users/\${userId}\`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(userData)
  });
  
  if (!response.ok) {
    throw new Error('Failed to update user');
  }
  
  return response.json();
}

// Usage
const updated = await updateUser(123, {
  name: 'Alice Smith',
  email: 'alice.smith@example.com',
  role: 'admin'
});

// UPDATE - Partial update
async function patchUser(userId, changes) {
  const response = await fetch(\`/api/users/\${userId}\`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(changes)
  });
  
  if (!response.ok) {
    throw new Error('Failed to update user');
  }
  
  return response.json();
}

// Usage
const patched = await patchUser(123, {
  role: 'admin'  // Only update role
});

// DELETE - Remove user
async function deleteUser(userId) {
  const response = await fetch(\`/api/users/\${userId}\`, {
    method: 'DELETE'
  });
  
  if (response.status === 404) {
    throw new Error('User not found');
  }
  
  if (!response.ok) {
    throw new Error('Failed to delete user');
  }
  
  return true;
}

// Usage
await deleteUser(123);
console.log('User deleted');`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">CRUD with Database</h3>
        <CodeBlock
          code={`// Using a database (e.g., PostgreSQL with pg library)
const { Pool } = require('pg');
const pool = new Pool();

// CREATE
app.post('/api/users', async (req, res) => {
  try {
    const { name, email, role } = req.body;
    
    const result = await pool.query(
      'INSERT INTO users (name, email, role) VALUES ($1, $2, $3) RETURNING *',
      [name, email, role || 'user']
    );
    
    res.status(201).json(result.rows[0]);
  } catch (error) {
    if (error.code === '23505') {  // Unique violation
      return res.status(409).json({ error: 'Email already exists' });
    }
    res.status(500).json({ error: 'Database error' });
  }
});

// READ - All
app.get('/api/users', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM users ORDER BY created_at DESC'
    );
    
    res.json({
      data: result.rows,
      total: result.rowCount
    });
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
});

// READ - Single
app.get('/api/users/:id', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM users WHERE id = $1',
      [req.params.id]
    );
    
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
});

// UPDATE
app.put('/api/users/:id', async (req, res) => {
  try {
    const { name, email, role } = req.body;
    
    const result = await pool.query(
      'UPDATE users SET name = $1, email = $2, role = $3, updated_at = NOW() WHERE id = $4 RETURNING *',
      [name, email, role, req.params.id]
    );
    
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
});

// DELETE
app.delete('/api/users/:id', async (req, res) => {
  try {
    const result = await pool.query(
      'DELETE FROM users WHERE id = $1',
      [req.params.id]
    );
    
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
});`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">React CRUD Example</h3>
        <CodeBlock
          code={`import { useState, useEffect } from 'react';

function UserManager() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // READ - Fetch users
  useEffect(() => {
    fetchUsers();
  }, []);

  async function fetchUsers() {
    setLoading(true);
    try {
      const response = await fetch('/api/users');
      const data = await response.json();
      setUsers(data.data);
    } catch (err) {
      setError('Failed to load users');
    } finally {
      setLoading(false);
    }
  }

  // CREATE
  async function handleCreate(userData) {
    try {
      const response = await fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      });
      
      const newUser = await response.json();
      setUsers([...users, newUser]);
    } catch (err) {
      setError('Failed to create user');
    }
  }

  // UPDATE
  async function handleUpdate(userId, updates) {
    try {
      const response = await fetch(\`/api/users/\${userId}\`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });
      
      const updatedUser = await response.json();
      setUsers(users.map(u => u.id === userId ? updatedUser : u));
    } catch (err) {
      setError('Failed to update user');
    }
  }

  // DELETE
  async function handleDelete(userId) {
    try {
      await fetch(\`/api/users/\${userId}\`, {
        method: 'DELETE'
      });
      
      setUsers(users.filter(u => u.id !== userId));
    } catch (err) {
      setError('Failed to delete user');
    }
  }

  return (
    <div>
      <h1>User Management</h1>
      
      {error && <div className="error">{error}</div>}
      
      {loading ? (
        <div>Loading...</div>
      ) : (
        <ul>
          {users.map(user => (
            <li key={user.id}>
              {user.name} ({user.email})
              <button onClick={() => handleUpdate(user.id, { role: 'admin' })}>
                Make Admin
              </button>
              <button onClick={() => handleDelete(user.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
      
      <button onClick={() => handleCreate({ 
        name: 'New User', 
        email: 'new@example.com' 
      })}>
        Add User
      </button>
    </div>
  );
}`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">CRUD Best Practices</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>Validate input:</strong> Check data before creating/updating</li>
          <li><strong>Return created resource:</strong> Send back the new resource with POST</li>
          <li><strong>Use 404 for not found:</strong> When resource doesn't exist</li>
          <li><strong>Use 409 for conflicts:</strong> When duplicate data exists</li>
          <li><strong>Use 204 for delete:</strong> No content after successful deletion</li>
          <li><strong>Include timestamps:</strong> createdAt and updatedAt fields</li>
          <li><strong>Soft delete option:</strong> Consider marking as deleted instead of removing</li>
          <li><strong>Authorization:</strong> Check if user can perform the operation</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Key Takeaways</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>CRUD = Create, Read, Update, Delete operations</li>
          <li>Maps to POST, GET, PUT/PATCH, DELETE HTTP methods</li>
          <li>Foundation of most data-driven applications</li>
          <li>Always validate input and handle errors properly</li>
          <li>Use appropriate status codes (201, 404, 204)</li>
          <li>Implement proper authorization for each operation</li>
        </ul>
      </section>
    </div>
  );
};