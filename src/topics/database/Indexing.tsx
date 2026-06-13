import { CodeBlock } from "@/components/CodeBlock";

export const IndexingContent = () => (
  <div className="space-y-6">
    <section>
      <h2 className="text-2xl font-semibold mb-3">Database Indexing</h2>
      <p className="text-muted-foreground mb-4">
        An index is a data structure that improves the speed of data retrieval operations on a 
        database table. Think of it like a book's index - instead of reading every page, you 
        can quickly find specific topics.
      </p>
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">How Indexes Work</h3>
      <CodeBlock language="sql" code={`-- Without index: Full table scan (slow)
-- Database checks every row
SELECT * FROM users WHERE email = 'john@example.com';
-- Time: O(n) - checks all rows

-- With index: Direct lookup (fast)
CREATE INDEX idx_users_email ON users(email);
-- Time: O(log n) - uses B-tree structure

-- Now the same query is much faster
SELECT * FROM users WHERE email = 'john@example.com';`} />
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">Types of Indexes</h3>
      <CodeBlock language="sql" code={`-- 1. Single Column Index
CREATE INDEX idx_name ON users(name);

-- 2. Composite (Multi-column) Index
-- Order matters! Leftmost column is searched first
CREATE INDEX idx_name_email ON users(name, email);

-- 3. Unique Index
-- Ensures no duplicate values
CREATE UNIQUE INDEX idx_unique_email ON users(email);

-- 4. Partial Index
-- Index only specific rows
CREATE INDEX idx_active_users ON users(email) 
WHERE status = 'active';

-- 5. Full-Text Index (for text search)
CREATE INDEX idx_content ON articles USING gin(to_tsvector('english', content));`} />
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">When to Use Indexes</h3>
      <div className="bg-card border border-border rounded-lg p-4 mb-4">
        <h4 className="font-semibold text-green-500 mb-2">✓ Good Candidates for Indexing</h4>
        <ul className="text-sm text-muted-foreground space-y-1">
          <li>• Columns used frequently in WHERE clauses</li>
          <li>• Columns used in JOIN conditions</li>
          <li>• Columns used in ORDER BY</li>
          <li>• Foreign key columns</li>
          <li>• Columns with high cardinality (many unique values)</li>
        </ul>
      </div>
      <div className="bg-card border border-border rounded-lg p-4">
        <h4 className="font-semibold text-red-500 mb-2">✗ Poor Candidates for Indexing</h4>
        <ul className="text-sm text-muted-foreground space-y-1">
          <li>• Small tables (full scan might be faster)</li>
          <li>• Columns rarely used in queries</li>
          <li>• Columns with low cardinality (few unique values)</li>
          <li>• Tables with frequent INSERT/UPDATE/DELETE</li>
        </ul>
      </div>
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">Index Performance Trade-offs</h3>
      <CodeBlock language="sql" code={`-- Indexes speed up reads but slow down writes
-- Every INSERT/UPDATE/DELETE must also update indexes

-- Check if an index is being used
EXPLAIN ANALYZE SELECT * FROM users WHERE email = 'test@example.com';

-- View existing indexes
SELECT indexname, indexdef FROM pg_indexes WHERE tablename = 'users';

-- Remove unused indexes
DROP INDEX idx_unused_column;

-- Best Practice: Monitor index usage
SELECT 
  schemaname, tablename, indexname, idx_scan
FROM pg_stat_user_indexes
ORDER BY idx_scan ASC; -- Low scans = potentially unused`} />
    </section>
  </div>
);
