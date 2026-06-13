import { CodeBlock } from "@/components/CodeBlock";

export const NormalizationContent = () => (
  <div className="space-y-6">
    <section>
      <h2 className="text-2xl font-semibold mb-3">Database Normalization</h2>
      <p className="text-muted-foreground mb-4">
        Normalization is the process of organizing data in a database to reduce redundancy and 
        improve data integrity. It involves dividing large tables into smaller ones and defining 
        relationships between them.
      </p>
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">Why Normalize?</h3>
      <div className="grid md:grid-cols-2 gap-4 mb-4">
        <div className="bg-card border border-border rounded-lg p-4">
          <h4 className="font-semibold text-green-500 mb-2">Benefits</h4>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• Eliminates data redundancy</li>
            <li>• Prevents update anomalies</li>
            <li>• Ensures data consistency</li>
            <li>• Saves storage space</li>
          </ul>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <h4 className="font-semibold text-yellow-500 mb-2">Trade-offs</h4>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• More complex queries (JOINs)</li>
            <li>• Slightly slower reads</li>
            <li>• More tables to manage</li>
          </ul>
        </div>
      </div>
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">First Normal Form (1NF)</h3>
      <p className="text-muted-foreground mb-3">
        Each column must contain atomic (indivisible) values. No repeating groups or arrays.
      </p>
      <CodeBlock language="sql" code={`-- ❌ NOT in 1NF (multiple values in one column)
| student_id | name  | phone_numbers           |
|------------|-------|-------------------------|
| 1          | Alice | 123-456, 789-012        |
| 2          | Bob   | 555-123                 |

-- ✅ 1NF (atomic values, separate rows)
| student_id | name  | phone_number |
|------------|-------|--------------|
| 1          | Alice | 123-456      |
| 1          | Alice | 789-012      |
| 2          | Bob   | 555-123      |

-- Or better: separate table
CREATE TABLE students (
  id INT PRIMARY KEY,
  name VARCHAR(100)
);

CREATE TABLE student_phones (
  id INT PRIMARY KEY,
  student_id INT REFERENCES students(id),
  phone_number VARCHAR(20)
);`} />
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">Second Normal Form (2NF)</h3>
      <p className="text-muted-foreground mb-3">
        Must be in 1NF, plus all non-key columns must depend on the entire primary key 
        (no partial dependencies). Applies to composite primary keys.
      </p>
      <CodeBlock language="sql" code={`-- ❌ NOT in 2NF (student_name depends only on student_id, not full key)
| student_id | course_id | student_name | grade |
|------------|-----------|--------------|-------|
| 1          | CS101     | Alice        | A     |
| 1          | CS102     | Alice        | B     |
| 2          | CS101     | Bob          | B     |

-- Problem: If Alice changes name, must update multiple rows

-- ✅ 2NF (separate tables)
-- Students table
| student_id | student_name |
|------------|--------------|
| 1          | Alice        |
| 2          | Bob          |

-- Enrollments table (only grade depends on both keys)
| student_id | course_id | grade |
|------------|-----------|-------|
| 1          | CS101     | A     |
| 1          | CS102     | B     |
| 2          | CS101     | B     |`} />
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">Third Normal Form (3NF)</h3>
      <p className="text-muted-foreground mb-3">
        Must be in 2NF, plus no transitive dependencies. Non-key columns should not depend 
        on other non-key columns.
      </p>
      <CodeBlock language="sql" code={`-- ❌ NOT in 3NF (department_name depends on department_id, not employee_id)
| employee_id | employee_name | department_id | department_name |
|-------------|---------------|---------------|-----------------|
| 1           | Alice         | 10            | Engineering     |
| 2           | Bob           | 10            | Engineering     |
| 3           | Charlie       | 20            | Sales           |

-- Problem: department_name is transitively dependent
-- employee_id → department_id → department_name

-- ✅ 3NF (remove transitive dependency)
-- Employees table
| employee_id | employee_name | department_id |
|-------------|---------------|---------------|
| 1           | Alice         | 10            |
| 2           | Bob           | 10            |
| 3           | Charlie       | 20            |

-- Departments table
| department_id | department_name |
|---------------|-----------------|
| 10            | Engineering     |
| 20            | Sales           |`} />
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">Complete Example</h3>
      <CodeBlock language="sql" code={`-- Unnormalized Order Data
| order_id | customer | customer_email   | items                    | total |
|----------|----------|------------------|--------------------------|-------|
| 1        | Alice    | alice@email.com  | Laptop, Mouse, Keyboard  | 1500  |

-- Fully Normalized (3NF)

-- Customers
CREATE TABLE customers (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(255) UNIQUE
);

-- Products
CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100),
  price DECIMAL(10,2)
);

-- Orders
CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  customer_id INT REFERENCES customers(id),
  total DECIMAL(10,2),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Order Items (junction table)
CREATE TABLE order_items (
  id SERIAL PRIMARY KEY,
  order_id INT REFERENCES orders(id),
  product_id INT REFERENCES products(id),
  quantity INT,
  price DECIMAL(10,2)  -- Price at time of order
);`} />
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">When to Denormalize</h3>
      <div className="bg-card border border-border rounded-lg p-4 mb-4">
        <p className="text-muted-foreground mb-3">
          Sometimes denormalization is acceptable for performance:
        </p>
        <ul className="text-sm text-muted-foreground space-y-2">
          <li><strong>Read-heavy applications:</strong> Fewer JOINs = faster queries</li>
          <li><strong>Reporting/Analytics:</strong> Pre-computed aggregates</li>
          <li><strong>Caching:</strong> Storing computed values to avoid recalculation</li>
          <li><strong>Historical data:</strong> Storing snapshot of data at a point in time</li>
        </ul>
      </div>
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">Common Interview Questions</h3>
      <div className="space-y-4">
        <div className="bg-card border border-border rounded-lg p-4">
          <h4 className="font-semibold mb-2">Q: What is database normalization?</h4>
          <p className="text-sm text-muted-foreground">
            Normalization is the process of organizing database tables to minimize redundancy 
            and dependency. It involves dividing large tables into smaller ones and linking them 
            using relationships, following specific normal forms (1NF, 2NF, 3NF, etc.).
          </p>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <h4 className="font-semibold mb-2">Q: Explain the difference between 1NF, 2NF, and 3NF</h4>
          <p className="text-sm text-muted-foreground">
            <strong>1NF:</strong> Atomic values only, no repeating groups. <br />
            <strong>2NF:</strong> 1NF + no partial dependencies (all non-key columns depend on entire primary key). <br />
            <strong>3NF:</strong> 2NF + no transitive dependencies (non-key columns don&apos;t depend on other non-key columns).
          </p>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <h4 className="font-semibold mb-2">Q: What are update anomalies?</h4>
          <p className="text-sm text-muted-foreground">
            Update anomalies occur in denormalized data: <strong>Insert anomaly</strong> - cannot 
            add data without other unrelated data. <strong>Update anomaly</strong> - changing one 
            fact requires updating multiple rows. <strong>Delete anomaly</strong> - deleting data 
            unintentionally removes other information.
          </p>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <h4 className="font-semibold mb-2">Q: When would you denormalize a database?</h4>
          <p className="text-sm text-muted-foreground">
            Denormalization may be appropriate for read-heavy applications where JOIN performance 
            is critical, reporting/analytics systems, caching frequently accessed computed values, 
            or when storing historical snapshots of data.
          </p>
        </div>
      </div>
    </section>
  </div>
);
