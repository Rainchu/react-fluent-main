import { CodeBlock } from "@/components/CodeBlock";

export const WhatIsPostgresContent = () => (
  <div className="space-y-6">
    <section>
      <h2 className="text-2xl font-semibold mb-3">What is PostgreSQL?</h2>
      <p className="text-muted-foreground mb-4">
        PostgreSQL (often called "Postgres") is a powerful, open-source object-relational database 
        system with over 35 years of active development. It's known for reliability, feature robustness, 
        and performance.
      </p>
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">Key Features of PostgreSQL</h3>
      <div className="grid md:grid-cols-2 gap-4 mb-4">
        <div className="bg-card border border-border rounded-lg p-4">
          <h4 className="font-semibold text-primary mb-2">ACID Compliant</h4>
          <p className="text-sm text-muted-foreground">
            Full support for transactions with Atomicity, Consistency, Isolation, and Durability.
          </p>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <h4 className="font-semibold text-primary mb-2">JSON/JSONB Support</h4>
          <p className="text-sm text-muted-foreground">
            Store and query JSON data with powerful operators and indexing.
          </p>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <h4 className="font-semibold text-primary mb-2">Full-Text Search</h4>
          <p className="text-sm text-muted-foreground">
            Built-in text search capabilities without external tools.
          </p>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <h4 className="font-semibold text-primary mb-2">Extensible</h4>
          <p className="text-sm text-muted-foreground">
            Custom functions, data types, operators, and extensions.
          </p>
        </div>
      </div>
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">Basic PostgreSQL Commands</h3>
      <CodeBlock language="sql" code={`-- Create a database
CREATE DATABASE my_app;

-- Connect to database (psql)
\\c my_app

-- Create a table
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(100),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Insert data
INSERT INTO users (email, name) 
VALUES ('john@example.com', 'John Doe');

-- Query data
SELECT * FROM users WHERE email LIKE '%@example.com';

-- Update data
UPDATE users SET name = 'Jane Doe' WHERE id = 1;

-- Delete data
DELETE FROM users WHERE id = 1;`} />
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">PostgreSQL Data Types</h3>
      <CodeBlock language="sql" code={`-- Numeric Types
INTEGER, BIGINT, SMALLINT    -- Whole numbers
DECIMAL, NUMERIC             -- Exact precision
REAL, DOUBLE PRECISION       -- Floating point

-- Character Types
VARCHAR(n)                   -- Variable-length string
TEXT                         -- Unlimited length string
CHAR(n)                      -- Fixed-length string

-- Date/Time Types
DATE                         -- Date only
TIME                         -- Time only
TIMESTAMP                    -- Date and time
TIMESTAMPTZ                  -- Timestamp with timezone
INTERVAL                     -- Time span

-- Boolean
BOOLEAN                      -- true/false

-- UUID
UUID                         -- Universally unique identifier

-- JSON Types
JSON                         -- JSON data (text storage)
JSONB                        -- Binary JSON (faster queries)

-- Array Type
INTEGER[]                    -- Array of integers
TEXT[]                       -- Array of text`} />
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">Common Interview Questions</h3>
      <div className="space-y-4">
        <div className="bg-card border border-border rounded-lg p-4">
          <h4 className="font-semibold mb-2">Q: What is the difference between PostgreSQL and MySQL?</h4>
          <p className="text-sm text-muted-foreground">
            PostgreSQL is more feature-rich with better support for complex queries, JSON, 
            full-text search, and advanced data types. MySQL is often faster for simple read-heavy 
            operations and is easier to set up. PostgreSQL follows SQL standards more strictly.
          </p>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <h4 className="font-semibold mb-2">Q: What is JSONB in PostgreSQL?</h4>
          <p className="text-sm text-muted-foreground">
            JSONB is a binary format for storing JSON data. Unlike JSON (which stores as text), 
            JSONB is parsed once on input, making queries faster. It also supports indexing with 
            GIN indexes for efficient lookups.
          </p>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <h4 className="font-semibold mb-2">Q: What are PostgreSQL extensions?</h4>
          <p className="text-sm text-muted-foreground">
            Extensions add functionality to PostgreSQL. Popular ones include: pgcrypto (encryption), 
            PostGIS (geospatial data), pg_trgm (fuzzy text search), and uuid-ossp (UUID generation).
          </p>
        </div>
      </div>
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">PostgreSQL Extensions Example</h3>
      <CodeBlock language="sql" code={`-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Use UUID as primary key
CREATE TABLE products (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  price DECIMAL(10, 2)
);

-- Enable full-text search extension
CREATE EXTENSION IF NOT EXISTS pg_trgm;

-- Create index for fuzzy search
CREATE INDEX idx_products_name_trgm 
ON products USING gin(name gin_trgm_ops);

-- Fuzzy search query
SELECT * FROM products 
WHERE name % 'cofee'  -- Finds 'coffee' even with typo
ORDER BY similarity(name, 'cofee') DESC;`} />
    </section>
  </div>
);
