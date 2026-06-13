import { CodeBlock } from "@/components/CodeBlock";

export const TriggersAndFunctionsContent = () => (
  <div className="space-y-6">
    <section>
      <h2 className="text-2xl font-semibold mb-3">Database Triggers & Functions</h2>
      <p className="text-muted-foreground mb-4">
        Triggers are database objects that automatically execute functions when specific events 
        occur (INSERT, UPDATE, DELETE). Functions are reusable blocks of code that can perform 
        complex operations within the database.
      </p>
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">Creating a Function</h3>
      <CodeBlock language="sql" code={`-- Basic function that returns a value
CREATE OR REPLACE FUNCTION get_user_count()
RETURNS INTEGER
LANGUAGE sql
AS $$
  SELECT COUNT(*)::INTEGER FROM users;
$$;

-- Usage
SELECT get_user_count();

-- Function with parameters
CREATE OR REPLACE FUNCTION get_user_by_email(user_email TEXT)
RETURNS TABLE(id UUID, name TEXT, email TEXT)
LANGUAGE sql
AS $$
  SELECT id, name, email 
  FROM users 
  WHERE email = user_email;
$$;

-- Usage
SELECT * FROM get_user_by_email('john@example.com');`} />
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">PL/pgSQL Functions</h3>
      <CodeBlock language="sql" code={`-- Function with logic (PL/pgSQL)
CREATE OR REPLACE FUNCTION update_user_stats(user_id UUID)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER  -- Runs with function owner's privileges
SET search_path = public
AS $$
DECLARE
  post_count INTEGER;
BEGIN
  -- Count user's posts
  SELECT COUNT(*) INTO post_count
  FROM posts WHERE author_id = user_id;
  
  -- Update user's stats
  UPDATE user_stats 
  SET total_posts = post_count,
      updated_at = NOW()
  WHERE id = user_id;
  
  -- Insert if not exists
  IF NOT FOUND THEN
    INSERT INTO user_stats (id, total_posts)
    VALUES (user_id, post_count);
  END IF;
END;
$$;`} />
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">Creating Triggers</h3>
      <CodeBlock language="sql" code={`-- Trigger function to auto-update timestamps
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

-- Attach trigger to table
CREATE TRIGGER set_updated_at
  BEFORE UPDATE ON posts
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();

-- Now every UPDATE on posts automatically sets updated_at`} />
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">Common Trigger Patterns</h3>
      <CodeBlock language="sql" code={`-- 1. Audit Log Trigger
CREATE OR REPLACE FUNCTION log_changes()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  INSERT INTO audit_log (table_name, action, old_data, new_data, changed_at)
  VALUES (
    TG_TABLE_NAME,
    TG_OP,
    CASE WHEN TG_OP = 'DELETE' THEN row_to_json(OLD) ELSE NULL END,
    CASE WHEN TG_OP != 'DELETE' THEN row_to_json(NEW) ELSE NULL END,
    NOW()
  );
  RETURN COALESCE(NEW, OLD);
END;
$$;

-- 2. Auto-create profile on user signup (Supabase)
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO profiles (id, email, display_name)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1))
  );
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION handle_new_user();

-- 3. Validate data before insert
CREATE OR REPLACE FUNCTION validate_order()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  IF NEW.quantity <= 0 THEN
    RAISE EXCEPTION 'Quantity must be positive';
  END IF;
  
  IF NEW.price < 0 THEN
    RAISE EXCEPTION 'Price cannot be negative';
  END IF;
  
  RETURN NEW;
END;
$$;`} />
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">Trigger Timing Options</h3>
      <div className="bg-card border border-border rounded-lg p-4 mb-4">
        <ul className="text-muted-foreground space-y-2">
          <li><strong>BEFORE:</strong> Runs before the operation - can modify or reject the row</li>
          <li><strong>AFTER:</strong> Runs after the operation - good for audit logs, notifications</li>
          <li><strong>INSTEAD OF:</strong> Replaces the operation (used with views)</li>
          <li><strong>FOR EACH ROW:</strong> Trigger fires once per affected row</li>
          <li><strong>FOR EACH STATEMENT:</strong> Trigger fires once per SQL statement</li>
        </ul>
      </div>
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">Common Interview Questions</h3>
      <div className="space-y-4">
        <div className="bg-card border border-border rounded-lg p-4">
          <h4 className="font-semibold mb-2">Q: When should you use triggers vs application code?</h4>
          <p className="text-sm text-muted-foreground">
            Use triggers for data integrity, audit logs, and operations that must happen regardless 
            of how data is modified. Use application code for business logic that may need to be 
            easily changed, tested, or that requires external services.
          </p>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <h4 className="font-semibold mb-2">Q: What is SECURITY DEFINER?</h4>
          <p className="text-sm text-muted-foreground">
            SECURITY DEFINER makes a function run with the privileges of the user who created it, 
            not the user who calls it. This is useful for allowing limited operations on tables 
            the caller doesn't have direct access to. Always set search_path when using it.
          </p>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <h4 className="font-semibold mb-2">Q: What are NEW and OLD in triggers?</h4>
          <p className="text-sm text-muted-foreground">
            NEW contains the new row data (available in INSERT/UPDATE). OLD contains the original 
            row data (available in UPDATE/DELETE). In BEFORE triggers, you can modify NEW to 
            change what gets written to the database.
          </p>
        </div>
      </div>
    </section>
  </div>
);
