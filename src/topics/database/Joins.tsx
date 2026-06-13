import { CodeBlock } from "@/components/CodeBlock";

export const JoinsContent = () => (
  <div className="space-y-6">
    <section>
      <h2 className="text-2xl font-semibold mb-3">SQL Joins</h2>
      <p className="text-muted-foreground mb-4">
        Joins combine rows from two or more tables based on a related column. Understanding joins 
        is essential for working with relational databases and is a common interview topic.
      </p>
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">Types of Joins</h3>
      <div className="grid md:grid-cols-2 gap-4 mb-4">
        <div className="bg-card border border-border rounded-lg p-4">
          <h4 className="font-semibold text-primary mb-2">INNER JOIN</h4>
          <p className="text-sm text-muted-foreground">
            Returns only matching rows from both tables.
          </p>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <h4 className="font-semibold text-primary mb-2">LEFT JOIN</h4>
          <p className="text-sm text-muted-foreground">
            Returns all rows from left table + matching rows from right.
          </p>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <h4 className="font-semibold text-primary mb-2">RIGHT JOIN</h4>
          <p className="text-sm text-muted-foreground">
            Returns all rows from right table + matching rows from left.
          </p>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <h4 className="font-semibold text-primary mb-2">FULL OUTER JOIN</h4>
          <p className="text-sm text-muted-foreground">
            Returns all rows from both tables, with NULLs where no match.
          </p>
        </div>
      </div>
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">Sample Tables</h3>
      <CodeBlock language="sql" code={`-- Users table
| id | name    | department_id |
|----|---------|---------------|
| 1  | Alice   | 10            |
| 2  | Bob     | 20            |
| 3  | Charlie | NULL          |

-- Departments table
| id | name       |
|----|------------|
| 10 | Engineering|
| 20 | Sales      |
| 30 | Marketing  |`} />
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">INNER JOIN</h3>
      <CodeBlock language="sql" code={`-- Only users WITH a department
SELECT u.name, d.name as department
FROM users u
INNER JOIN departments d ON u.department_id = d.id;

-- Result:
| name  | department  |
|-------|-------------|
| Alice | Engineering |
| Bob   | Sales       |
-- Charlie is excluded (no matching department)`} />
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">LEFT JOIN</h3>
      <CodeBlock language="sql" code={`-- All users, with department if exists
SELECT u.name, d.name as department
FROM users u
LEFT JOIN departments d ON u.department_id = d.id;

-- Result:
| name    | department  |
|---------|-------------|
| Alice   | Engineering |
| Bob     | Sales       |
| Charlie | NULL        |
-- Charlie included with NULL department`} />
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">RIGHT JOIN</h3>
      <CodeBlock language="sql" code={`-- All departments, with users if exist
SELECT u.name, d.name as department
FROM users u
RIGHT JOIN departments d ON u.department_id = d.id;

-- Result:
| name  | department  |
|-------|-------------|
| Alice | Engineering |
| Bob   | Sales       |
| NULL  | Marketing   |
-- Marketing included with NULL user`} />
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">FULL OUTER JOIN</h3>
      <CodeBlock language="sql" code={`-- All users AND all departments
SELECT u.name, d.name as department
FROM users u
FULL OUTER JOIN departments d ON u.department_id = d.id;

-- Result:
| name    | department  |
|---------|-------------|
| Alice   | Engineering |
| Bob     | Sales       |
| Charlie | NULL        |
| NULL    | Marketing   |`} />
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">Joins in Supabase</h3>
      <CodeBlock language="javascript" code={`// Supabase automatically handles joins with foreign keys
// Just select the related table name

// Get posts with author details
const { data } = await supabase
  .from('posts')
  .select(\`
    id,
    title,
    content,
    author:users (
      id,
      name,
      email
    )
  \`);

// Result: Each post has an 'author' object with user data

// Multiple nested joins
const { data } = await supabase
  .from('orders')
  .select(\`
    id,
    total,
    customer:users (name, email),
    items:order_items (
      quantity,
      product:products (name, price)
    )
  \`);`} />
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">Common Interview Questions</h3>
      <div className="space-y-4">
        <div className="bg-card border border-border rounded-lg p-4">
          <h4 className="font-semibold mb-2">Q: What's the difference between INNER JOIN and LEFT JOIN?</h4>
          <p className="text-sm text-muted-foreground">
            INNER JOIN returns only rows where there's a match in both tables. LEFT JOIN returns 
            all rows from the left table and matched rows from the right table - if there's no 
            match, NULL values are returned for right table columns.
          </p>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <h4 className="font-semibold mb-2">Q: Can you join more than two tables?</h4>
          <p className="text-sm text-muted-foreground">
            Yes! You can chain multiple JOINs. For example: SELECT * FROM orders JOIN users 
            ON orders.user_id = users.id JOIN products ON orders.product_id = products.id. 
            Each JOIN adds another table to the result set.
          </p>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <h4 className="font-semibold mb-2">Q: What is a self-join?</h4>
          <p className="text-sm text-muted-foreground">
            A self-join joins a table to itself. Useful for hierarchical data like employees 
            and managers: SELECT e.name, m.name as manager FROM employees e LEFT JOIN employees m 
            ON e.manager_id = m.id.
          </p>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <h4 className="font-semibold mb-2">Q: What is a CROSS JOIN?</h4>
          <p className="text-sm text-muted-foreground">
            CROSS JOIN returns the Cartesian product - every row from the first table paired 
            with every row from the second. If table A has 3 rows and table B has 4, the result 
            has 12 rows. Rarely used but useful for generating combinations.
          </p>
        </div>
      </div>
    </section>
  </div>
);
