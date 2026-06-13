import { CodeBlock } from "@/components/CodeBlock";

export const AcidContent = () => (
  <div className="space-y-6">
    <section>
      <h2 className="text-2xl font-semibold mb-3">ACID Properties</h2>
      <p className="text-muted-foreground mb-4">
        ACID is an acronym describing four essential properties that guarantee database 
        transactions are processed reliably, even in the face of errors, power failures, 
        or other issues.
      </p>
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">The Four Properties</h3>
      
      <div className="space-y-4">
        <div className="bg-card border border-border rounded-lg p-4">
          <h4 className="font-semibold text-primary mb-2">A - Atomicity</h4>
          <p className="text-sm text-muted-foreground mb-2">
            All operations in a transaction succeed or all fail together. No partial updates.
          </p>
          <CodeBlock language="sql" code={`-- Transfer money: Both operations must succeed or both fail
BEGIN;
  UPDATE accounts SET balance = balance - 100 WHERE id = 1;
  UPDATE accounts SET balance = balance + 100 WHERE id = 2;
COMMIT;
-- If either UPDATE fails, both are rolled back`} />
        </div>

        <div className="bg-card border border-border rounded-lg p-4">
          <h4 className="font-semibold text-primary mb-2">C - Consistency</h4>
          <p className="text-sm text-muted-foreground mb-2">
            Database moves from one valid state to another. All rules, constraints, and 
            triggers are enforced.
          </p>
          <CodeBlock language="sql" code={`-- Consistency ensures constraints are always valid
CREATE TABLE accounts (
  id SERIAL PRIMARY KEY,
  balance DECIMAL(10, 2) CHECK (balance >= 0)  -- No negative balances
);

-- This will fail if it violates the constraint
UPDATE accounts SET balance = -50 WHERE id = 1;
-- Error: violates check constraint`} />
        </div>

        <div className="bg-card border border-border rounded-lg p-4">
          <h4 className="font-semibold text-primary mb-2">I - Isolation</h4>
          <p className="text-sm text-muted-foreground mb-2">
            Concurrent transactions don't interfere with each other. Each transaction 
            sees a consistent snapshot of the database.
          </p>
          <CodeBlock language="sql" code={`-- Transaction 1               -- Transaction 2
BEGIN;                         BEGIN;
SELECT balance FROM accounts;  
-- Returns: 1000
                               UPDATE accounts SET balance = 500;
                               COMMIT;
SELECT balance FROM accounts;  
-- Still returns: 1000 (isolated from Transaction 2)
COMMIT;
-- Now sees: 500`} />
        </div>

        <div className="bg-card border border-border rounded-lg p-4">
          <h4 className="font-semibold text-primary mb-2">D - Durability</h4>
          <p className="text-sm text-muted-foreground mb-2">
            Once a transaction is committed, it remains committed even if the system crashes.
            Data is written to permanent storage.
          </p>
          <CodeBlock language="sql" code={`-- After COMMIT, data is guaranteed to persist
BEGIN;
  INSERT INTO orders (user_id, total) VALUES (1, 99.99);
COMMIT;  -- Data is now safely stored

-- Even if the server crashes immediately after,
-- the order will exist when the database restarts`} />
        </div>
      </div>
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">Transactions in Practice</h3>
      <CodeBlock language="javascript" code={`// Using transactions in Supabase/PostgreSQL
const { data, error } = await supabase.rpc('transfer_funds', {
  from_account: 1,
  to_account: 2,
  amount: 100
});

// The function in PostgreSQL:
/*
CREATE OR REPLACE FUNCTION transfer_funds(
  from_account INT,
  to_account INT,
  amount DECIMAL
) RETURNS VOID AS $$
BEGIN
  -- Atomic: both updates succeed or both fail
  UPDATE accounts SET balance = balance - amount 
  WHERE id = from_account;
  
  UPDATE accounts SET balance = balance + amount 
  WHERE id = to_account;
  
  -- If we get here, COMMIT happens automatically
EXCEPTION
  WHEN OTHERS THEN
    -- On any error, ROLLBACK happens automatically
    RAISE;
END;
$$ LANGUAGE plpgsql;
*/`} />
    </section>
  </div>
);
