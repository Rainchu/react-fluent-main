import { CodeBlock } from "@/components/CodeBlock";

export const WhatIsRestAPIContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">What is REST API?</h2>
        <p className="text-muted-foreground leading-relaxed">
          REST (Representational State Transfer) is an architectural style for designing networked 
          applications. A REST API (also called RESTful API) is an API that follows REST principles 
          to enable communication between client and server over HTTP.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Key Principles of REST</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>Client-Server Architecture:</strong> Separation of concerns between UI and data storage</li>
          <li><strong>Stateless:</strong> Each request contains all information needed, no session state on server</li>
          <li><strong>Cacheable:</strong> Responses can be cached to improve performance</li>
          <li><strong>Uniform Interface:</strong> Consistent way to interact with resources</li>
          <li><strong>Layered System:</strong> Client doesn't know if connected directly to server or intermediary</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">REST API Structure</h3>
        <CodeBlock
          code={`// REST API uses HTTP methods with URLs (endpoints)

// Base URL
https://api.example.com/v1

// Resources are represented as URLs
GET    /users          // Get all users
GET    /users/123      // Get user with ID 123
POST   /users          // Create new user
PUT    /users/123      // Update user 123
DELETE /users/123      // Delete user 123

// Nested resources
GET    /users/123/posts        // Get posts by user 123
POST   /users/123/posts        // Create post for user 123
GET    /posts/456/comments     // Get comments for post 456`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Creating a Simple REST API</h3>
        <CodeBlock
          code={`// Express.js REST API example
const express = require('express');
const app = express();

app.use(express.json()); // Parse JSON bodies

// In-memory data (in real app, use a database)
let users = [
  { id: 1, name: 'Alice', email: 'alice@example.com' },
  { id: 2, name: 'Bob', email: 'bob@example.com' }
];

// GET - Retrieve all users
app.get('/api/users', (req, res) => {
  res.json(users);
});

// GET - Retrieve single user
app.get('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  res.json(user);
});

// POST - Create new user
app.post('/api/users', (req, res) => {
  const newUser = {
    id: users.length + 1,
    name: req.body.name,
    email: req.body.email
  };
  
  users.push(newUser);
  res.status(201).json(newUser);
});

// PUT - Update user
app.put('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  user.name = req.body.name || user.name;
  user.email = req.body.email || user.email;
  
  res.json(user);
});

// DELETE - Delete user
app.delete('/api/users/:id', (req, res) => {
  const index = users.findIndex(u => u.id === parseInt(req.params.id));
  
  if (index === -1) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  users.splice(index, 1);
  res.status(204).send(); // No content
});

app.listen(3000, () => {
  console.log('REST API running on port 3000');
});`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Making REST API Calls</h3>
        <CodeBlock
          code={`// Using fetch() to call REST API

// GET request
async function getUsers() {
  const response = await fetch('https://api.example.com/users');
  const users = await response.json();
  console.log(users);
}

// POST request
async function createUser(userData) {
  const response = await fetch('https://api.example.com/users', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(userData)
  });
  
  const newUser = await response.json();
  return newUser;
}

// Usage
createUser({ 
  name: 'Charlie', 
  email: 'charlie@example.com' 
});

// PUT request
async function updateUser(id, updates) {
  const response = await fetch(\`https://api.example.com/users/\${id}\`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(updates)
  });
  
  return response.json();
}

// DELETE request
async function deleteUser(id) {
  const response = await fetch(\`https://api.example.com/users/\${id}\`, {
    method: 'DELETE'
  });
  
  if (response.ok) {
    console.log('User deleted');
  }
}`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">REST API Response Format</h3>
        <CodeBlock
          code={`// Successful response (200 OK)
{
  "id": 123,
  "name": "Alice",
  "email": "alice@example.com",
  "createdAt": "2024-01-15T10:30:00Z"
}

// Collection response
{
  "data": [
    { "id": 1, "name": "Alice" },
    { "id": 2, "name": "Bob" }
  ],
  "total": 2,
  "page": 1,
  "perPage": 10
}

// Error response (404 Not Found)
{
  "error": {
    "code": "USER_NOT_FOUND",
    "message": "User with ID 123 not found",
    "status": 404
  }
}

// Created response (201 Created)
{
  "id": 456,
  "name": "New User",
  "email": "new@example.com",
  "message": "User created successfully"
}`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">REST API Best Practices</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>Use nouns for resources:</strong> /users not /getUsers</li>
          <li><strong>Use HTTP methods:</strong> GET, POST, PUT, DELETE for actions</li>
          <li><strong>Use proper status codes:</strong> 200, 201, 404, 500, etc.</li>
          <li><strong>Version your API:</strong> /v1/users, /v2/users</li>
          <li><strong>Use plural names:</strong> /users not /user</li>
          <li><strong>Filter, sort, paginate:</strong> /users?page=1&sort=name</li>
          <li><strong>Return consistent responses:</strong> Standard JSON format</li>
          <li><strong>Use HTTPS:</strong> Secure communication</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Query Parameters</h3>
        <CodeBlock
          code={`// Filtering
GET /api/users?role=admin&status=active

// Sorting
GET /api/users?sort=name&order=asc

// Pagination
GET /api/users?page=2&limit=20

// Searching
GET /api/users?search=john

// Multiple filters
GET /api/posts?author=123&category=tech&published=true

// Server-side implementation
app.get('/api/users', (req, res) => {
  let result = users;
  
  // Filter by role
  if (req.query.role) {
    result = result.filter(u => u.role === req.query.role);
  }
  
  // Sort
  if (req.query.sort) {
    result.sort((a, b) => {
      return a[req.query.sort] > b[req.query.sort] ? 1 : -1;
    });
  }
  
  // Pagination
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const start = (page - 1) * limit;
  result = result.slice(start, start + limit);
  
  res.json({
    data: result,
    page,
    total: users.length
  });
});`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Key Takeaways</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>REST uses HTTP methods (GET, POST, PUT, DELETE) with URLs</li>
          <li>Resources are represented as nouns in URLs (/users, /posts)</li>
          <li>Stateless architecture - each request is independent</li>
          <li>Use proper HTTP status codes (200, 404, 500)</li>
          <li>Return JSON for data exchange</li>
          <li>REST APIs are scalable, cacheable, and widely used</li>
        </ul>
      </section>
    </div>
  );
};