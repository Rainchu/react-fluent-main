import { CodeBlock } from "@/components/CodeBlock";
import { InteractivePlayground } from "@/components/InteractivePlayground";

export const ReduceMethodContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">What is reduce()?</h2>
        <p className="text-muted-foreground leading-relaxed">
          The reduce() method executes a reducer function on each element of an array, resulting in a 
          single output value. It's one of the most powerful array methods for transforming arrays into 
          any data structure.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Basic Syntax</h3>
        <CodeBlock
          code={`// Syntax
array.reduce((accumulator, currentValue, index, array) => {
  // return new accumulator value
}, initialValue);

// Simple example: Sum of numbers
const numbers = [1, 2, 3, 4, 5];

const sum = numbers.reduce((acc, num) => {
  return acc + num;
}, 0);

console.log(sum); // 15

// Step by step:
// acc=0, num=1 → return 0+1=1
// acc=1, num=2 → return 1+2=3
// acc=3, num=3 → return 3+3=6
// acc=6, num=4 → return 6+4=10
// acc=10, num=5 → return 10+5=15`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Common Use Cases</h3>
        <CodeBlock
          code={`const numbers = [1, 2, 3, 4, 5];

// 1. Sum
const sum = numbers.reduce((acc, n) => acc + n, 0);
console.log(sum); // 15

// 2. Product
const product = numbers.reduce((acc, n) => acc * n, 1);
console.log(product); // 120

// 3. Max value
const max = numbers.reduce((acc, n) => Math.max(acc, n), -Infinity);
console.log(max); // 5

// 4. Count occurrences
const fruits = ['apple', 'banana', 'apple', 'orange', 'banana', 'apple'];
const count = fruits.reduce((acc, fruit) => {
  acc[fruit] = (acc[fruit] || 0) + 1;
  return acc;
}, {});
console.log(count); // { apple: 3, banana: 2, orange: 1 }

// 5. Flatten array
const nested = [[1, 2], [3, 4], [5, 6]];
const flat = nested.reduce((acc, arr) => acc.concat(arr), []);
console.log(flat); // [1, 2, 3, 4, 5, 6]

// 6. Group by property
const people = [
  { name: 'Alice', age: 25 },
  { name: 'Bob', age: 30 },
  { name: 'Charlie', age: 25 }
];

const grouped = people.reduce((acc, person) => {
  const age = person.age;
  if (!acc[age]) acc[age] = [];
  acc[age].push(person);
  return acc;
}, {});

console.log(grouped);
// {
//   25: [{ name: 'Alice', age: 25 }, { name: 'Charlie', age: 25 }],
//   30: [{ name: 'Bob', age: 30 }]
// }`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Advanced Examples</h3>
        <CodeBlock
          code={`// 1. Remove duplicates
const nums = [1, 2, 2, 3, 3, 3, 4, 5, 5];
const unique = nums.reduce((acc, num) => {
  if (!acc.includes(num)) {
    acc.push(num);
  }
  return acc;
}, []);
console.log(unique); // [1, 2, 3, 4, 5]

// 2. Build object from array
const users = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
  { id: 3, name: 'Charlie' }
];

const usersById = users.reduce((acc, user) => {
  acc[user.id] = user;
  return acc;
}, {});

console.log(usersById);
// {
//   1: { id: 1, name: 'Alice' },
//   2: { id: 2, name: 'Bob' },
//   3: { id: 3, name: 'Charlie' }
// }

// 3. Function composition
const compose = (...functions) => {
  return functions.reduce((acc, fn) => {
    return (...args) => acc(fn(...args));
  });
};

const addOne = x => x + 1;
const double = x => x * 2;
const square = x => x * x;

const calculate = compose(square, double, addOne);
console.log(calculate(3)); // ((3 + 1) * 2)^2 = 64

// 4. Calculate average
const scores = [85, 90, 78, 92, 88];
const average = scores.reduce((acc, score, i, arr) => {
  acc += score;
  if (i === arr.length - 1) {
    return acc / arr.length;
  }
  return acc;
}, 0);
console.log(average); // 86.6

// 5. Create lookup table
const products = [
  { id: 1, name: 'Laptop', category: 'electronics' },
  { id: 2, name: 'Phone', category: 'electronics' },
  { id: 3, name: 'Desk', category: 'furniture' }
];

const byCategory = products.reduce((acc, product) => {
  const { category } = product;
  acc[category] = acc[category] || [];
  acc[category].push(product);
  return acc;
}, {});

console.log(byCategory);`}
        />
      </section>

      <InteractivePlayground
        initialCode={`// Try reduce() yourself!
const transactions = [
  { type: 'deposit', amount: 100 },
  { type: 'withdrawal', amount: 30 },
  { type: 'deposit', amount: 50 },
  { type: 'withdrawal', amount: 20 }
];

// Calculate final balance
const balance = transactions.reduce((acc, transaction) => {
  if (transaction.type === 'deposit') {
    return acc + transaction.amount;
  } else {
    return acc - transaction.amount;
  }
}, 0);

console.log('Final balance:', balance);

// Try grouping by type
const byType = transactions.reduce((acc, t) => {
  acc[t.type] = acc[t.type] || [];
  acc[t.type].push(t);
  return acc;
}, {});

console.log('By type:', byType);`}
      />

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Key Takeaways</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>reduce() transforms array into single value</li>
          <li>Accumulator stores intermediate result</li>
          <li>Always provide initial value as second argument</li>
          <li>Can return any data type (number, object, array)</li>
          <li>Very powerful for data transformation</li>
        </ul>
      </section>
    </div>
  );
};
