import { CodeBlock } from "@/components/CodeBlock";

export const ForeignKeyContent = () => (
  <div className="space-y-6">
    <section>
      <h2 className="text-2xl font-semibold mb-3">Foreign Keys</h2>
      <p className="text-muted-foreground mb-4">
        A foreign key is a column (or set of columns) in one table that references the primary 
        key of another table. It creates a link between tables and enforces referential integrity, 
        ensuring that relationships between records remain valid.
      </p>
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">Creating Foreign Keys</h3>
      <CodeBlock language="sql" code={`-- Parent table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(100)
);

-- Child table with foreign key
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  total DECIMAL(10, 2),
  created_at TIMESTAMP DEFAULT NOW(),
  
  -- Foreign key constraint
  FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Alternative syntax
CREATE TABLE posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),  -- Inline foreign key
  title VARCHAR(255),
  content TEXT
);`} />
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">Referential Actions</h3>
      <p className="text-muted-foreground mb-4">
        Define what happens when a referenced row is deleted or updated:
      </p>
      <CodeBlock language="sql" code={`-- ON DELETE CASCADE: Delete child rows when parent is deleted
CREATE TABLE comments (
  id UUID PRIMARY KEY,
  post_id UUID REFERENCES posts(id) ON DELETE CASCADE,
  content TEXT
);
-- Deleting a post automatically deletes all its comments

-- ON DELETE SET NULL: Set foreign key to NULL
CREATE TABLE orders (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE SET NULL
);
-- Deleting a user sets order.user_id to NULL

-- ON DELETE RESTRICT (default): Prevent deletion if children exist
CREATE TABLE categories (
  id UUID PRIMARY KEY,
  parent_id UUID REFERENCES categories(id) ON DELETE RESTRICT
);
-- Cannot delete a category if it has sub-categories

-- ON UPDATE CASCADE: Update child when parent key changes
CREATE TABLE inventory (
  product_code VARCHAR(50) REFERENCES products(code) ON UPDATE CASCADE
);`} />
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">Relationship Types</h3>
      <CodeBlock language="sql" code={`-- One-to-Many: User has many orders
CREATE TABLE orders (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id)  -- Many orders -> One user
);

-- One-to-One: User has one profile
CREATE TABLE profiles (
  id UUID PRIMARY KEY,
  user_id UUID UNIQUE REFERENCES users(id)  -- UNIQUE makes it 1:1
);

-- Many-to-Many: Users and Roles (requires junction table)
CREATE TABLE user_roles (
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  role_id UUID REFERENCES roles(id) ON DELETE CASCADE,
  PRIMARY KEY (user_id, role_id)  -- Composite primary key
);`} />
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">Querying with Foreign Keys</h3>
      <CodeBlock language="javascript" code={`// Supabase: Query with related data
const { data: orders } = await supabase
  .from('orders')
  .select(\`
    id,
    total,
    created_at,
    users (
      id,
      name,
      email
    )
  \`)
  .eq('status', 'completed');

// Result includes nested user data
// { id: '...', total: 99.99, users: { name: 'John', email: '...' } }

// Insert with foreign key validation
const { error } = await supabase
  .from('orders')
  .insert({ 
    user_id: 'non-existent-id',  // This will fail!
    total: 50.00 
  });
// Error: Foreign key violation`} />
    </section>
  </div>
);
