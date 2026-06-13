import { CodeBlock } from "@/components/CodeBlock";
import { InteractivePlayground } from "@/components/InteractivePlayground";

export const AggregationContent = () => (
  <div className="space-y-6">
    <section>
      <h2 className="text-2xl font-semibold mb-3">Database Aggregation</h2>
      <p className="text-muted-foreground mb-4">
        Aggregation functions perform calculations on a set of values and return a single result. 
        They're essential for generating reports, analytics, and summarizing data.
      </p>
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">Common Aggregation Functions</h3>
      <CodeBlock language="sql" code={`-- COUNT: Number of rows
SELECT COUNT(*) FROM orders;                    -- Total orders
SELECT COUNT(DISTINCT user_id) FROM orders;    -- Unique customers

-- SUM: Total of numeric values
SELECT SUM(total) FROM orders WHERE status = 'completed';

-- AVG: Average value
SELECT AVG(total) FROM orders;

-- MIN/MAX: Smallest/Largest value
SELECT MIN(total), MAX(total) FROM orders;

-- Combined example
SELECT 
  COUNT(*) as order_count,
  SUM(total) as revenue,
  AVG(total) as avg_order_value,
  MIN(total) as smallest_order,
  MAX(total) as largest_order
FROM orders
WHERE created_at > '2024-01-01';`} />
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">GROUP BY</h3>
      <p className="text-muted-foreground mb-4">
        GROUP BY divides rows into groups and applies aggregate functions to each group.
      </p>
      <CodeBlock language="sql" code={`-- Sales by category
SELECT 
  category,
  COUNT(*) as product_count,
  SUM(sales) as total_sales,
  AVG(price) as avg_price
FROM products
GROUP BY category;

-- Monthly revenue
SELECT 
  DATE_TRUNC('month', created_at) as month,
  COUNT(*) as orders,
  SUM(total) as revenue
FROM orders
GROUP BY DATE_TRUNC('month', created_at)
ORDER BY month DESC;

-- Top customers
SELECT 
  user_id,
  COUNT(*) as order_count,
  SUM(total) as total_spent
FROM orders
GROUP BY user_id
ORDER BY total_spent DESC
LIMIT 10;`} />
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">HAVING Clause</h3>
      <p className="text-muted-foreground mb-4">
        HAVING filters groups after aggregation (WHERE filters before).
      </p>
      <CodeBlock language="sql" code={`-- Categories with more than 10 products
SELECT category, COUNT(*) as count
FROM products
GROUP BY category
HAVING COUNT(*) > 10;

-- Customers who spent more than $1000
SELECT 
  user_id,
  SUM(total) as total_spent
FROM orders
GROUP BY user_id
HAVING SUM(total) > 1000;

-- WHERE vs HAVING
SELECT category, AVG(price) as avg_price
FROM products
WHERE status = 'active'        -- Filter rows BEFORE grouping
GROUP BY category
HAVING AVG(price) > 50;        -- Filter groups AFTER aggregation`} />
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">Aggregation in Supabase</h3>
      <CodeBlock language="javascript" code={`// Using Supabase for aggregation

// Simple count
const { count } = await supabase
  .from('orders')
  .select('*', { count: 'exact', head: true });

// With RPC for complex aggregation
const { data } = await supabase.rpc('get_sales_summary', {
  start_date: '2024-01-01',
  end_date: '2024-12-31'
});

// The PostgreSQL function:
/*
CREATE FUNCTION get_sales_summary(start_date DATE, end_date DATE)
RETURNS TABLE (
  total_orders BIGINT,
  total_revenue DECIMAL,
  avg_order_value DECIMAL
) AS $$
  SELECT 
    COUNT(*),
    SUM(total),
    AVG(total)
  FROM orders
  WHERE created_at BETWEEN start_date AND end_date;
$$ LANGUAGE SQL;
*/`} />
    </section>

    <InteractivePlayground
      title="JavaScript Aggregation"
      description="Practice array aggregation methods"
      initialCode={`const orders = [
  { id: 1, category: 'Electronics', total: 299.99 },
  { id: 2, category: 'Books', total: 29.99 },
  { id: 3, category: 'Electronics', total: 149.99 },
  { id: 4, category: 'Books', total: 19.99 },
  { id: 5, category: 'Electronics', total: 499.99 }
];

// Count orders
const count = orders.length;

// Sum totals
const sum = orders.reduce((acc, o) => acc + o.total, 0);

// Average
const avg = sum / count;

// Group by category
const grouped = orders.reduce((acc, order) => {
  const cat = order.category;
  if (!acc[cat]) acc[cat] = { count: 0, total: 0 };
  acc[cat].count++;
  acc[cat].total += order.total;
  return acc;
}, {});

console.log('Count:', count);
console.log('Sum:', sum.toFixed(2));
console.log('Average:', avg.toFixed(2));
console.log('By Category:', grouped);`}
    />
  </div>
);
