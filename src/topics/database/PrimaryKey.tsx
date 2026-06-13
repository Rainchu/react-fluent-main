import { CodeBlock } from "@/components/CodeBlock";

export const PrimaryKeyContent = () => (
  <div className="space-y-6">
    <section>
      <h2 className="text-2xl font-semibold mb-3">Primary Keys</h2>
      <p className="text-muted-foreground mb-4">
        A primary key is a column (or combination of columns) that uniquely identifies each row 
        in a database table. It ensures data integrity and serves as the main reference point 
        for relationships between tables.
      </p>
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">Primary Key Rules</h3>
      <div className="bg-card border border-border rounded-lg p-4 mb-4">
        <ul className="text-muted-foreground space-y-2">
          <li><strong>Unique:</strong> No two rows can have the same primary key value</li>
          <li><strong>Not Null:</strong> Primary key columns cannot contain NULL values</li>
          <li><strong>Immutable:</strong> Values should not change after creation</li>
          <li><strong>Single per table:</strong> Each table can have only one primary key</li>
        </ul>
      </div>
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">Types of Primary Keys</h3>
      <CodeBlock language="sql" code={`-- 1. Auto-increment Integer (Traditional)
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) NOT NULL
);

-- 2. UUID (Universally Unique Identifier)
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  total DECIMAL(10, 2)
);

-- 3. Natural Key (Using existing data)
CREATE TABLE countries (
  country_code CHAR(2) PRIMARY KEY,  -- 'US', 'UK', 'CA'
  name VARCHAR(100) NOT NULL
);

-- 4. Composite Primary Key (Multiple columns)
CREATE TABLE order_items (
  order_id UUID,
  product_id UUID,
  quantity INTEGER,
  PRIMARY KEY (order_id, product_id)
);`} />
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">Auto-increment vs UUID</h3>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-card border border-border rounded-lg p-4">
          <h4 className="font-semibold text-primary mb-2">Auto-increment</h4>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>✓ Smaller storage size</li>
            <li>✓ Better index performance</li>
            <li>✓ Human-readable</li>
            <li>✗ Exposes record count</li>
            <li>✗ Issues with distributed systems</li>
          </ul>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <h4 className="font-semibold text-primary mb-2">UUID</h4>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>✓ Globally unique</li>
            <li>✓ Can generate client-side</li>
            <li>✓ Better for distributed systems</li>
            <li>✗ Larger storage size</li>
            <li>✗ Harder to read/debug</li>
          </ul>
        </div>
      </div>
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">Primary Key in Practice</h3>
      <CodeBlock language="javascript" code={`// Using primary keys in queries

// Insert and get the new ID
const { data, error } = await supabase
  .from('users')
  .insert({ email: 'user@example.com', name: 'John' })
  .select('id')
  .single();

console.log(data.id); // Returns the primary key

// Fetch by primary key (most efficient query)
const { data: user } = await supabase
  .from('users')
  .select('*')
  .eq('id', userId)
  .single();

// Update by primary key
await supabase
  .from('users')
  .update({ name: 'Jane' })
  .eq('id', userId);

// Delete by primary key
await supabase
  .from('users')
  .delete()
  .eq('id', userId);`} />
    </section>
  </div>
);
