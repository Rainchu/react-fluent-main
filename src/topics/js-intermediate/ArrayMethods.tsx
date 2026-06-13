import { CodeBlock } from "@/components/CodeBlock";
import { InteractivePlayground } from "@/components/InteractivePlayground";

export const ArrayMethodsContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">map, filter, reduce</h2>
        <p className="text-muted-foreground leading-relaxed">
          These three array methods are fundamental to functional programming in JavaScript.
          map() transforms each element, filter() selects elements based on conditions, and 
          reduce() combines elements into a single value. They don't mutate the original array
          and are essential for writing clean, declarative code.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">map() - Transform Elements</h3>
        <CodeBlock
          code={`// map() creates a new array by transforming each element
const numbers = [1, 2, 3, 4, 5];

// Double each number
const doubled = numbers.map(num => num * 2);
console.log(doubled);  // [2, 4, 6, 8, 10]

// Convert to objects
const users = ['Alice', 'Bob', 'Charlie'];
const userObjects = users.map((name, index) => ({
  id: index + 1,
  name: name,
  email: \`\${name.toLowerCase()}@example.com\`
}));
console.log(userObjects);
// [
//   { id: 1, name: 'Alice', email: 'alice@example.com' },
//   { id: 2, name: 'Bob', email: 'bob@example.com' },
//   { id: 3, name: 'Charlie', email: 'charlie@example.com' }
// ]

// Extract property from objects
const products = [
  { name: 'Laptop', price: 1000 },
  { name: 'Phone', price: 500 }
];
const prices = products.map(p => p.price);
console.log(prices);  // [1000, 500]`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">filter() - Select Elements</h3>
        <CodeBlock
          code={`// filter() creates new array with elements that pass a test
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// Get only even numbers
const evens = numbers.filter(num => num % 2 === 0);
console.log(evens);  // [2, 4, 6, 8, 10]

// Get numbers greater than 5
const greaterThanFive = numbers.filter(num => num > 5);
console.log(greaterThanFive);  // [6, 7, 8, 9, 10]

// Filter objects by property
const users = [
  { name: 'Alice', age: 25, active: true },
  { name: 'Bob', age: 30, active: false },
  { name: 'Charlie', age: 35, active: true }
];

const activeUsers = users.filter(user => user.active);
console.log(activeUsers);
// [{ name: 'Alice', ... }, { name: 'Charlie', ... }]

const adults = users.filter(user => user.age >= 30);
console.log(adults);
// [{ name: 'Bob', ... }, { name: 'Charlie', ... }]`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">reduce() - Combine Elements</h3>
        <CodeBlock
          code={`// reduce() reduces array to single value
const numbers = [1, 2, 3, 4, 5];

// Sum all numbers
const sum = numbers.reduce((total, num) => total + num, 0);
console.log(sum);  // 15

// Find maximum
const max = numbers.reduce((max, num) => num > max ? num : max, -Infinity);
console.log(max);  // 5

// Count occurrences
const fruits = ['apple', 'banana', 'apple', 'orange', 'banana', 'apple'];
const count = fruits.reduce((acc, fruit) => {
  acc[fruit] = (acc[fruit] || 0) + 1;
  return acc;
}, {});
console.log(count);
// { apple: 3, banana: 2, orange: 1 }

// Group by property
const people = [
  { name: 'Alice', department: 'Engineering' },
  { name: 'Bob', department: 'Sales' },
  { name: 'Charlie', department: 'Engineering' }
];
const grouped = people.reduce((acc, person) => {
  const dept = person.department;
  if (!acc[dept]) acc[dept] = [];
  acc[dept].push(person);
  return acc;
}, {});
console.log(grouped);`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Chaining Methods</h3>
        <CodeBlock
          code={`// Combine map, filter, reduce for powerful transformations
const transactions = [
  { type: 'income', amount: 1000 },
  { type: 'expense', amount: 200 },
  { type: 'income', amount: 500 },
  { type: 'expense', amount: 300 },
  { type: 'expense', amount: 100 }
];

// Calculate total expenses
const totalExpenses = transactions
  .filter(t => t.type === 'expense')  // only expenses
  .map(t => t.amount)                 // extract amounts
  .reduce((sum, amount) => sum + amount, 0);  // sum them
console.log(totalExpenses);  // 600

// Get doubled even numbers only
const numbers = [1, 2, 3, 4, 5, 6];
const result = numbers
  .filter(n => n % 2 === 0)  // [2, 4, 6]
  .map(n => n * 2);          // [4, 8, 12]
console.log(result);

// Calculate average of high scores
const scores = [45, 87, 92, 68, 55, 78, 95, 83];
const avgHighScores = scores
  .filter(score => score >= 80)  // [87, 92, 95, 83]
  .reduce((sum, score, idx, arr) => {
    sum += score;
    if (idx === arr.length - 1) return sum / arr.length;
    return sum;
  }, 0);
console.log(avgHighScores);  // 89.25`}
        />
      </section>

      <InteractivePlayground
        initialCode={`// Practice map, filter, reduce
const data = [
  { name: 'Apple', category: 'fruit', price: 2 },
  { name: 'Carrot', category: 'vegetable', price: 1 },
  { name: 'Banana', category: 'fruit', price: 1.5 },
  { name: 'Broccoli', category: 'vegetable', price: 2.5 }
];

console.log("=== Using map ===");
const names = data.map(item => item.name);
console.log("All names:", names);

console.log("\\n=== Using filter ===");
const fruits = data.filter(item => item.category === 'fruit');
console.log("Only fruits:", fruits);

console.log("\\n=== Using reduce ===");
const totalPrice = data.reduce((sum, item) => sum + item.price, 0);
console.log("Total price:", totalPrice);

console.log("\\n=== Chaining ===");
const expensiveFruits = data
  .filter(item => item.category === 'fruit')
  .filter(item => item.price >= 2)
  .map(item => item.name);
console.log("Expensive fruits:", expensiveFruits);

// Try creating your own transformations!`}
      />

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Best Practices</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>map</strong> - Use when transforming each element to new value</li>
          <li><strong>filter</strong> - Use when selecting subset based on condition</li>
          <li><strong>reduce</strong> - Use when combining elements into single value</li>
          <li>Always return a value in map and reduce callbacks</li>
          <li>Original array is never modified (immutable)</li>
          <li>Chain methods for complex transformations</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Common Patterns</h3>
        <div className="bg-card border border-border rounded-lg p-6 space-y-4">
          <div>
            <strong>Sum array:</strong>
            <CodeBlock code={`arr.reduce((sum, n) => sum + n, 0)`} />
          </div>
          <div>
            <strong>Find max:</strong>
            <CodeBlock code={`arr.reduce((max, n) => n > max ? n : max)`} />
          </div>
          <div>
            <strong>Remove duplicates:</strong>
            <CodeBlock code={`arr.filter((item, index) => arr.indexOf(item) === index)`} />
          </div>
          <div>
            <strong>Flatten array:</strong>
            <CodeBlock code={`arr.reduce((flat, arr) => flat.concat(arr), [])`} />
          </div>
        </div>
      </section>
    </div>
  );
};
