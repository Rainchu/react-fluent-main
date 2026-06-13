import { CodeBlock } from "@/components/CodeBlock";

export const SqlVsNosqlContent = () => (
  <div className="space-y-6">
    <section>
      <h2 className="text-2xl font-semibold mb-3">SQL vs NoSQL Databases</h2>
      <p className="text-muted-foreground mb-4">
        SQL (relational) and NoSQL (non-relational) databases represent two fundamentally different 
        approaches to storing and organizing data, each with distinct strengths.
      </p>
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">SQL Databases</h3>
      <p className="text-muted-foreground mb-4">
        SQL databases use structured tables with predefined schemas. Data is organized in rows and 
        columns with relationships defined through foreign keys.
      </p>
      <CodeBlock language="sql" code={`-- SQL Database Example (PostgreSQL)
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  total DECIMAL(10, 2),
  status VARCHAR(50)
);

-- Query with JOIN
SELECT u.name, o.total, o.status
FROM users u
JOIN orders o ON u.id = o.user_id
WHERE o.status = 'completed';`} />
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">NoSQL Databases</h3>
      <p className="text-muted-foreground mb-4">
        NoSQL databases offer flexible schemas and are designed for specific data models like 
        documents, key-value pairs, graphs, or wide-columns.
      </p>
      <CodeBlock language="javascript" code={`// NoSQL Database Example (MongoDB)
// Document-based - flexible schema
const user = {
  _id: ObjectId("507f1f77bcf86cd799439011"),
  email: "user@example.com",
  name: "John Doe",
  orders: [
    { total: 99.99, status: "completed", items: ["item1", "item2"] },
    { total: 149.99, status: "pending", items: ["item3"] }
  ],
  preferences: {
    theme: "dark",
    notifications: true
  }
};

// Query
db.users.find({ 
  "orders.status": "completed" 
}).projection({ name: 1, orders: 1 });`} />
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">Key Differences</h3>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-card border border-border rounded-lg p-4">
          <h4 className="font-semibold text-primary mb-2">SQL</h4>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• Fixed schema structure</li>
            <li>• ACID compliance</li>
            <li>• Complex queries with JOINs</li>
            <li>• Vertical scaling</li>
            <li>• Best for structured data</li>
          </ul>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <h4 className="font-semibold text-primary mb-2">NoSQL</h4>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• Flexible schema</li>
            <li>• Eventual consistency (often)</li>
            <li>• Simple queries, denormalized data</li>
            <li>• Horizontal scaling</li>
            <li>• Best for unstructured/semi-structured data</li>
          </ul>
        </div>
      </div>
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">When to Use Each</h3>
      <CodeBlock language="javascript" code={`// Use SQL when:
// - Data has clear relationships
// - Need complex queries and transactions
// - Data integrity is critical
// Examples: Banking, E-commerce, ERP systems

// Use NoSQL when:
// - Schema may change frequently
// - Need horizontal scalability
// - Working with large volumes of unstructured data
// Examples: Social media, IoT, Real-time analytics

// Popular Databases:
// SQL: PostgreSQL, MySQL, SQLite, SQL Server
// NoSQL: MongoDB, Redis, Cassandra, DynamoDB`} />
    </section>
  </div>
);
