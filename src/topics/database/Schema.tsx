import { CodeBlock } from "@/components/CodeBlock";

export const SchemaContent = () => (
  <div className="space-y-6">
    <section>
      <h2 className="text-2xl font-semibold mb-3">Database Schema</h2>
      <p className="text-muted-foreground mb-4">
        A database schema is the blueprint that defines the structure of a database. It 
        specifies tables, columns, data types, relationships, constraints, and indexes - 
        essentially how data is organized and how tables relate to each other.
      </p>
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">Schema Components</h3>
      <CodeBlock language="sql" code={`-- Complete schema example for a blog application

-- Users table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  username VARCHAR(50) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Posts table with foreign key
CREATE TABLE posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  author_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  content TEXT,
  status VARCHAR(20) DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
  published_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Tags with many-to-many relationship
CREATE TABLE tags (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(50) UNIQUE NOT NULL
);

-- Junction table for posts and tags
CREATE TABLE post_tags (
  post_id UUID REFERENCES posts(id) ON DELETE CASCADE,
  tag_id UUID REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (post_id, tag_id)
);`} />
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">Data Types</h3>
      <CodeBlock language="sql" code={`-- Common PostgreSQL data types

-- Text types
VARCHAR(n)      -- Variable-length string up to n characters
TEXT            -- Unlimited length string
CHAR(n)         -- Fixed-length string

-- Numeric types
INTEGER         -- Whole numbers (-2B to 2B)
BIGINT          -- Large integers
SERIAL          -- Auto-incrementing integer
DECIMAL(p, s)   -- Exact decimal (precision, scale)
REAL            -- Floating point

-- Date/Time types
DATE            -- Date only
TIME            -- Time only
TIMESTAMP       -- Date and time
TIMESTAMPTZ     -- Timestamp with timezone

-- Other types
BOOLEAN         -- true/false
UUID            -- Universally unique identifier
JSON / JSONB    -- JSON data (JSONB is binary, faster)
ARRAY           -- Array of any type`} />
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">Constraints</h3>
      <CodeBlock language="sql" code={`CREATE TABLE products (
  id UUID PRIMARY KEY,                           -- Primary key
  sku VARCHAR(50) UNIQUE NOT NULL,               -- Unique + Not null
  name VARCHAR(255) NOT NULL,                    -- Required field
  price DECIMAL(10, 2) CHECK (price > 0),        -- Check constraint
  category_id UUID REFERENCES categories(id),    -- Foreign key
  stock INTEGER DEFAULT 0,                       -- Default value
  
  -- Table-level constraint
  CONSTRAINT valid_stock CHECK (stock >= 0)
);

-- Add constraint to existing table
ALTER TABLE products 
ADD CONSTRAINT unique_name_category UNIQUE (name, category_id);`} />
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">Schema Design Best Practices</h3>
      <div className="bg-card border border-border rounded-lg p-4">
        <ul className="text-muted-foreground space-y-2">
          <li><strong>Normalize data:</strong> Reduce redundancy by splitting into related tables</li>
          <li><strong>Use appropriate types:</strong> Choose the smallest type that fits your data</li>
          <li><strong>Add indexes:</strong> On columns frequently used in WHERE and JOIN</li>
          <li><strong>Set constraints:</strong> Enforce data integrity at the database level</li>
          <li><strong>Use UUIDs:</strong> For distributed systems and security</li>
          <li><strong>Track timestamps:</strong> Add created_at and updated_at columns</li>
          <li><strong>Plan for growth:</strong> Consider future requirements in your design</li>
        </ul>
      </div>
    </section>
  </div>
);
