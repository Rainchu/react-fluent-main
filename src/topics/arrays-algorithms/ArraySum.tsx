import { CodeBlock } from "@/components/CodeBlock";
import { InteractivePlayground } from "@/components/InteractivePlayground";

export const ArraySumContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Sum of Array</h2>
        <p className="text-muted-foreground leading-relaxed">
          Calculating the sum of array elements is one of the most common operations in programming.
          Whether you're totaling prices, computing averages, or aggregating data, JavaScript offers
          several elegant ways to sum arrays. Understanding these methods helps you write cleaner
          and more efficient code.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Method 1: Using reduce() (Most Common)</h3>
        <CodeBlock
          code={`// reduce() is the standard way to sum arrays
const numbers = [1, 2, 3, 4, 5];
const sum = numbers.reduce((total, num) => total + num, 0);

console.log(sum);  // 15

// More explicit version
const sum2 = numbers.reduce((accumulator, currentValue) => {
  return accumulator + currentValue;
}, 0);  // 0 is the initial value

console.log(sum2);  // 15

// Without initial value (uses first element)
const sum3 = numbers.reduce((a, b) => a + b);
console.log(sum3);  // 15

// Empty array with initial value
const empty = [];
const emptySum = empty.reduce((a, b) => a + b, 0);
console.log(emptySum);  // 0 (safe!)

// Sum of prices
const prices = [19.99, 29.99, 9.99, 49.99];
const total = prices.reduce((sum, price) => sum + price, 0);
console.log("Total:", total.toFixed(2));  // 109.96`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Method 2: Using for Loop</h3>
        <CodeBlock
          code={`// Traditional for loop approach
const numbers = [1, 2, 3, 4, 5];
let sum = 0;

for (let i = 0; i < numbers.length; i++) {
  sum += numbers[i];
}

console.log(sum);  // 15

// for...of loop (cleaner)
const numbers2 = [10, 20, 30, 40];
let total = 0;

for (const num of numbers2) {
  total += num;
}

console.log(total);  // 100

// forEach method
const numbers3 = [5, 10, 15];
let result = 0;

numbers3.forEach(num => {
  result += num;
});

console.log(result);  // 30

// With index
const values = [1, 2, 3, 4, 5];
let sum2 = 0;

values.forEach((value, index) => {
  console.log(\`Adding \${value} at index \${index}\`);
  sum2 += value;
});

console.log("Total:", sum2);  // 15`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Method 3: Using eval() (Not Recommended)</h3>
        <CodeBlock
          code={`// eval with join (DON'T USE IN PRODUCTION)
const numbers = [1, 2, 3, 4, 5];
const sum = eval(numbers.join('+'));
console.log(sum);  // 15

// Why not to use eval:
// 1. Security risk
// 2. Poor performance
// 3. Hard to debug
// 4. Doesn't handle empty arrays well

// Better alternatives exist (reduce, loops)
// Only shown for educational purposes`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Summing Object Properties</h3>
        <CodeBlock
          code={`// Sum property values from array of objects
const products = [
  { name: 'Laptop', price: 999 },
  { name: 'Mouse', price: 25 },
  { name: 'Keyboard', price: 75 },
  { name: 'Monitor', price: 300 }
];

// Sum all prices
const totalPrice = products.reduce((sum, product) => sum + product.price, 0);
console.log("Total:", totalPrice);  // 1399

// Sum with condition
const expensiveTotal = products
  .filter(p => p.price > 50)
  .reduce((sum, p) => sum + p.price, 0);
console.log("Expensive items total:", expensiveTotal);  // 1374

// Sum multiple properties
const items = [
  { quantity: 2, price: 10 },
  { quantity: 3, price: 15 },
  { quantity: 1, price: 20 }
];

const total = items.reduce((sum, item) => 
  sum + (item.quantity * item.price), 0
);
console.log("Total cost:", total);  // 85

// Calculate average
const scores = [
  { student: 'Alice', score: 85 },
  { student: 'Bob', score: 92 },
  { student: 'Charlie', score: 78 }
];

const totalScore = scores.reduce((sum, s) => sum + s.score, 0);
const average = totalScore / scores.length;
console.log("Average score:", average.toFixed(2));  // 85.00`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Advanced Sum Calculations</h3>
        <CodeBlock
          code={`// Sum with conditional logic
const numbers = [1, -2, 3, -4, 5, -6];

// Sum only positive numbers
const positiveSum = numbers.reduce((sum, num) => 
  num > 0 ? sum + num : sum, 0
);
console.log("Positive sum:", positiveSum);  // 9

// Sum only negative numbers
const negativeSum = numbers.reduce((sum, num) => 
  num < 0 ? sum + num : sum, 0
);
console.log("Negative sum:", negativeSum);  // -12

// Sum of absolute values
const absSum = numbers.reduce((sum, num) => sum + Math.abs(num), 0);
console.log("Absolute sum:", absSum);  // 21

// Running sum (cumulative)
const values = [1, 2, 3, 4, 5];
const runningSum = values.reduce((acc, num) => {
  const newSum = (acc.length > 0 ? acc[acc.length - 1] : 0) + num;
  return [...acc, newSum];
}, []);
console.log(runningSum);  // [1, 3, 6, 10, 15]

// Sum of squares
const nums = [1, 2, 3, 4, 5];
const sumOfSquares = nums.reduce((sum, n) => sum + n * n, 0);
console.log("Sum of squares:", sumOfSquares);  // 55

// Sum even indices only
const arr = [10, 20, 30, 40, 50];
const evenIndexSum = arr.reduce((sum, num, index) => 
  index % 2 === 0 ? sum + num : sum, 0
);
console.log("Even index sum:", evenIndexSum);  // 90 (10 + 30 + 50)

// Sum with max limit
const amounts = [100, 200, 150, 300, 250];
const maxLimit = 500;
let limited = 0;

for (const amount of amounts) {
  if (limited + amount <= maxLimit) {
    limited += amount;
  } else {
    break;
  }
}
console.log("Limited sum:", limited);  // 450`}
        />
      </section>

      <InteractivePlayground
        initialCode={`// Try different sum calculations
const expenses = [
  { category: 'Food', amount: 50 },
  { category: 'Transport', amount: 30 },
  { category: 'Food', amount: 40 },
  { category: 'Entertainment', amount: 60 },
  { category: 'Transport', amount: 20 }
];

console.log("=== All expenses ===");
console.log(expenses);

console.log("\\n=== Total expenses ===");
const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);
console.log("$" + total);

console.log("\\n=== Food expenses only ===");
const foodTotal = expenses
  .filter(exp => exp.category === 'Food')
  .reduce((sum, exp) => sum + exp.amount, 0);
console.log("$" + foodTotal);

console.log("\\n=== Sum by category ===");
const byCategory = expenses.reduce((acc, exp) => {
  acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
  return acc;
}, {});
console.log(byCategory);

console.log("\\n=== Average expense ===");
const average = total / expenses.length;
console.log("$" + average.toFixed(2));

console.log("\\n=== Number operations ===");
const numbers = [5, 10, 15, 20, 25];
console.log("Sum:", numbers.reduce((a, b) => a + b, 0));
console.log("Product:", numbers.reduce((a, b) => a * b, 1));
console.log("Min:", Math.min(...numbers));
console.log("Max:", Math.max(...numbers));

// Try your own calculations!`}
      />

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Common Use Cases</h3>
        <div className="bg-card border border-border rounded-lg p-6 space-y-3">
          <div>
            <strong>Shopping cart total:</strong> Sum prices of all items
          </div>
          <div>
            <strong>Calculate average:</strong> Sum divided by count
          </div>
          <div>
            <strong>Aggregate data:</strong> Sum metrics across records
          </div>
          <div>
            <strong>Running totals:</strong> Cumulative sum over time
          </div>
          <div>
            <strong>Financial calculations:</strong> Total income, expenses, profit
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Best Practices</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Use reduce() for most sum operations - it's concise and functional</li>
          <li>Always provide initial value (0) to handle empty arrays safely</li>
          <li>For objects, map to values first then sum</li>
          <li>Use filter() before reduce() for conditional sums</li>
          <li>Consider precision issues with floating point numbers</li>
          <li>For large arrays, for loops may be slightly faster than reduce</li>
          <li>Handle null/undefined values appropriately</li>
        </ul>
      </section>
    </div>
  );
};
