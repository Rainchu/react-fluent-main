import { CodeBlock } from "@/components/CodeBlock";

export const UseMemoContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">What is useMemo?</h2>
        <p className="text-muted-foreground leading-relaxed">
          useMemo is a React Hook that memoizes the result of an expensive computation. It only 
          recalculates when dependencies change, improving performance by avoiding unnecessary calculations.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Basic Syntax</h3>
        <CodeBlock
          code={`import { useMemo } from 'react';

const memoizedValue = useMemo(
  () => computeExpensiveValue(a, b),
  [a, b] // Dependencies
);`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Problem Without useMemo</h3>
        <CodeBlock
          code={`function ProductList({ products, filter }) {
  const [count, setCount] = useState(0);

  // This calculation runs on EVERY render
  // Even when only count changes!
  const filteredProducts = products.filter(product => 
    product.category === filter
  );

  const expensiveCalculation = filteredProducts.reduce((total, product) => {
    // Imagine this is a very slow operation
    return total + product.price * product.quantity;
  }, 0);

  return (
    <div>
      <p>Total: {expensiveCalculation}</p>
      <button onClick={() => setCount(count + 1)}>
        Render count: {count}
      </button>
    </div>
  );
}`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Solution With useMemo</h3>
        <CodeBlock
          code={`function ProductList({ products, filter }) {
  const [count, setCount] = useState(0);

  // Only recalculates when products or filter changes
  const filteredProducts = useMemo(() => {
    console.log('Filtering products...');
    return products.filter(product => 
      product.category === filter
    );
  }, [products, filter]);

  // Only recalculates when filteredProducts changes
  const expensiveCalculation = useMemo(() => {
    console.log('Calculating total...');
    return filteredProducts.reduce((total, product) => {
      return total + product.price * product.quantity;
    }, 0);
  }, [filteredProducts]);

  return (
    <div>
      <p>Total: {expensiveCalculation}</p>
      <button onClick={() => setCount(count + 1)}>
        Render count: {count}
      </button>
    </div>
  );
}`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Common Use Cases</h3>
        <CodeBlock
          code={`// 1. Expensive calculations
const sortedList = useMemo(() => {
  return items.sort((a, b) => a.value - b.value);
}, [items]);

// 2. Filtering large arrays
const searchResults = useMemo(() => {
  return data.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
}, [data, searchTerm]);

// 3. Creating complex objects
const chartData = useMemo(() => {
  return {
    labels: data.map(d => d.label),
    datasets: [{
      data: data.map(d => d.value),
      backgroundColor: colors
    }]
  };
}, [data, colors]);

// 4. Referential equality for dependencies
const options = useMemo(() => ({
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(formData)
}), [formData]);

useEffect(() => {
  fetch('/api/submit', options);
}, [options]); // Won't cause infinite loop`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">useMemo vs useCallback</h3>
        <CodeBlock
          code={`// useMemo - memoizes the RESULT of a function
const memoizedValue = useMemo(() => {
  return computeExpensiveValue(a, b);
}, [a, b]);

// useCallback - memoizes the FUNCTION itself
const memoizedCallback = useCallback(() => {
  doSomething(a, b);
}, [a, b]);

// They're similar!
// useCallback(fn, deps) === useMemo(() => fn, deps)

// Example comparison
const sum = useMemo(() => a + b, [a, b]); // Returns 5
const add = useCallback(() => a + b, [a, b]); // Returns function`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Real-World Example</h3>
        <CodeBlock
          code={`function Dashboard({ users, transactions, dateRange }) {
  // Expensive filtering
  const filteredTransactions = useMemo(() => {
    return transactions.filter(t => 
      t.date >= dateRange.start && t.date <= dateRange.end
    );
  }, [transactions, dateRange]);

  // Complex calculation
  const statistics = useMemo(() => {
    const total = filteredTransactions.reduce((sum, t) => sum + t.amount, 0);
    const average = total / filteredTransactions.length;
    const max = Math.max(...filteredTransactions.map(t => t.amount));
    
    return { total, average, max };
  }, [filteredTransactions]);

  // Create chart data
  const chartData = useMemo(() => {
    const grouped = filteredTransactions.reduce((acc, t) => {
      const date = t.date.toDateString();
      acc[date] = (acc[date] || 0) + t.amount;
      return acc;
    }, {});

    return Object.entries(grouped).map(([date, amount]) => ({
      date,
      amount
    }));
  }, [filteredTransactions]);

  return (
    <div>
      <Stats data={statistics} />
      <Chart data={chartData} />
      <TransactionList items={filteredTransactions} />
    </div>
  );
}`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">When NOT to Use useMemo</h3>
        <CodeBlock
          code={`// ❌ Don't use for simple calculations
const doubled = useMemo(() => count * 2, [count]); // Overkill

// ✅ Just calculate directly
const doubled = count * 2;

// ❌ Don't use for every single value
const name = useMemo(() => user.name, [user]); // Unnecessary

// ✅ Direct access is fine
const name = user.name;

// ❌ Don't use without measuring performance first
// Premature optimization can make code harder to read`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Key Takeaways</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>useMemo caches computation results</li>
          <li>Only recalculates when dependencies change</li>
          <li>Use for expensive calculations or filtering</li>
          <li>Helps prevent unnecessary re-renders</li>
          <li>Don't overuse - measure performance first</li>
        </ul>
      </section>
    </div>
  );
};
