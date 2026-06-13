import { CodeBlock } from "@/components/CodeBlock";
import { InteractivePlayground } from "@/components/InteractivePlayground";

export const FilterEvenOddContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Filter Even/Odd Numbers</h2>
        <p className="text-muted-foreground leading-relaxed">
          Filtering arrays to separate even and odd numbers is a fundamental programming task
          that demonstrates array manipulation and conditional logic. JavaScript provides multiple
          elegant ways to filter numbers, from the built-in filter() method to manual loops.
          This skill extends to filtering any data based on conditions.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Filtering Even Numbers</h3>
        <CodeBlock
          code={`// Filter even numbers using filter()
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const evens = numbers.filter(num => num % 2 === 0);
console.log(evens);  // [2, 4, 6, 8, 10]

// More explicit version
const evenNumbers = numbers.filter(function(num) {
  return num % 2 === 0;
});
console.log(evenNumbers);  // [2, 4, 6, 8, 10]

// Check if number is even
function isEven(num) {
  return num % 2 === 0;
}

const evens2 = numbers.filter(isEven);
console.log(evens2);  // [2, 4, 6, 8, 10]

// Using for loop
const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const evenArray = [];

for (let i = 0; i < nums.length; i++) {
  if (nums[i] % 2 === 0) {
    evenArray.push(nums[i]);
  }
}
console.log(evenArray);  // [2, 4, 6, 8, 10]

// Using reduce
const evensReduce = numbers.reduce((acc, num) => {
  if (num % 2 === 0) acc.push(num);
  return acc;
}, []);
console.log(evensReduce);  // [2, 4, 6, 8, 10]`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Filtering Odd Numbers</h3>
        <CodeBlock
          code={`// Filter odd numbers
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const odds = numbers.filter(num => num % 2 !== 0);
console.log(odds);  // [1, 3, 5, 7, 9]

// Alternative: check if remainder is 1
const odds2 = numbers.filter(num => num % 2 === 1);
console.log(odds2);  // [1, 3, 5, 7, 9]

// Using logical NOT
const odds3 = numbers.filter(num => !(num % 2 === 0));
console.log(odds3);  // [1, 3, 5, 7, 9]

// Check if number is odd
function isOdd(num) {
  return num % 2 !== 0;
}

const oddNumbers = numbers.filter(isOdd);
console.log(oddNumbers);  // [1, 3, 5, 7, 9]

// Using for loop
const oddArray = [];
for (const num of numbers) {
  if (num % 2 !== 0) {
    oddArray.push(num);
  }
}
console.log(oddArray);  // [1, 3, 5, 7, 9]`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Separating Both at Once</h3>
        <CodeBlock
          code={`// Separate into even and odd arrays in one pass
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// Using reduce (most efficient)
const separated = numbers.reduce((acc, num) => {
  if (num % 2 === 0) {
    acc.evens.push(num);
  } else {
    acc.odds.push(num);
  }
  return acc;
}, { evens: [], odds: [] });

console.log("Evens:", separated.evens);  // [2, 4, 6, 8, 10]
console.log("Odds:", separated.odds);    // [1, 3, 5, 7, 9]

// Using two separate filters (less efficient)
const evens = numbers.filter(n => n % 2 === 0);
const odds = numbers.filter(n => n % 2 !== 0);
console.log("Evens:", evens);
console.log("Odds:", odds);

// Using for loop
const result = { evens: [], odds: [] };
for (const num of numbers) {
  if (num % 2 === 0) {
    result.evens.push(num);
  } else {
    result.odds.push(num);
  }
}
console.log(result);

// Using forEach
const groups = { evens: [], odds: [] };
numbers.forEach(num => {
  (num % 2 === 0 ? groups.evens : groups.odds).push(num);
});
console.log(groups);`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Advanced Filtering</h3>
        <CodeBlock
          code={`// Filter and transform
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// Get doubled even numbers
const doubledEvens = numbers
  .filter(n => n % 2 === 0)
  .map(n => n * 2);
console.log(doubledEvens);  // [4, 8, 12, 16, 20]

// Get squared odd numbers
const squaredOdds = numbers
  .filter(n => n % 2 !== 0)
  .map(n => n * n);
console.log(squaredOdds);  // [1, 9, 25, 49, 81]

// Count even and odd numbers
const count = numbers.reduce((acc, num) => {
  if (num % 2 === 0) {
    acc.evenCount++;
  } else {
    acc.oddCount++;
  }
  return acc;
}, { evenCount: 0, oddCount: 0 });
console.log(count);  // { evenCount: 5, oddCount: 5 }

// Sum of even vs odd
const sums = numbers.reduce((acc, num) => {
  if (num % 2 === 0) {
    acc.evenSum += num;
  } else {
    acc.oddSum += num;
  }
  return acc;
}, { evenSum: 0, oddSum: 0 });
console.log(sums);  // { evenSum: 30, oddSum: 25 }

// Filter even, keep odd at original position (replace with null)
const mixed = numbers.map(n => n % 2 === 0 ? n : null);
console.log(mixed);  // [null, 2, null, 4, null, 6, null, 8, null, 10]

// Find first/last even number
const firstEven = numbers.find(n => n % 2 === 0);
const lastEven = numbers.reverse().find(n => n % 2 === 0);
console.log("First even:", firstEven);  // 2
console.log("Last even:", lastEven);    // 10`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Filtering Objects by Even/Odd Property</h3>
        <CodeBlock
          code={`// Filter objects based on numeric property
const items = [
  { id: 1, value: 10 },
  { id: 2, value: 15 },
  { id: 3, value: 20 },
  { id: 4, value: 25 },
  { id: 5, value: 30 }
];

// Items with even values
const evenValues = items.filter(item => item.value % 2 === 0);
console.log(evenValues);
// [{ id: 1, value: 10 }, { id: 3, value: 20 }, { id: 5, value: 30 }]

// Items with odd IDs
const oddIds = items.filter(item => item.id % 2 !== 0);
console.log(oddIds);
// [{ id: 1, ... }, { id: 3, ... }, { id: 5, ... }]

// Group by even/odd value
const grouped = items.reduce((acc, item) => {
  const key = item.value % 2 === 0 ? 'even' : 'odd';
  if (!acc[key]) acc[key] = [];
  acc[key].push(item);
  return acc;
}, {});
console.log(grouped);

// Products with even prices
const products = [
  { name: 'A', price: 19.99 },
  { name: 'B', price: 20.00 },
  { name: 'C', price: 15.50 },
  { name: 'D', price: 30.00 }
];

const evenPrices = products.filter(p => Math.floor(p.price) % 2 === 0);
console.log(evenPrices);`}
        />
      </section>

      <InteractivePlayground
        initialCode={`// Try filtering even and odd numbers
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

console.log("=== Original array ===");
console.log(numbers);

console.log("\\n=== Even numbers ===");
const evens = numbers.filter(n => n % 2 === 0);
console.log(evens);
console.log("Count:", evens.length);
console.log("Sum:", evens.reduce((sum, n) => sum + n, 0));

console.log("\\n=== Odd numbers ===");
const odds = numbers.filter(n => n % 2 !== 0);
console.log(odds);
console.log("Count:", odds.length);
console.log("Sum:", odds.reduce((sum, n) => sum + n, 0));

console.log("\\n=== Separate both efficiently ===");
const separated = numbers.reduce((acc, n) => {
  if (n % 2 === 0) {
    acc.evens.push(n);
  } else {
    acc.odds.push(n);
  }
  return acc;
}, { evens: [], odds: [] });
console.log(separated);

console.log("\\n=== Statistics ===");
console.log("Total numbers:", numbers.length);
console.log("Even percentage:", ((evens.length / numbers.length) * 100).toFixed(1) + "%");
console.log("Odd percentage:", ((odds.length / numbers.length) * 100).toFixed(1) + "%");

console.log("\\n=== Transform filtered ===");
const evenSquares = numbers
  .filter(n => n % 2 === 0)
  .map(n => n * n);
console.log("Squares of evens:", evenSquares);

// Try your own filtering!`}
      />

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Performance Comparison</h3>
        <div className="bg-card border border-border rounded-lg p-6 space-y-3">
          <div>
            <strong>filter():</strong> Clean, readable, creates new array
          </div>
          <div>
            <strong>reduce() (both):</strong> Most efficient for separating both in one pass
          </div>
          <div>
            <strong>for loop:</strong> Fastest for large arrays, more verbose
          </div>
          <div>
            <strong>Two filters:</strong> Less efficient (iterates array twice)
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Best Practices</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Use filter() for readability with small to medium arrays</li>
          <li>Use reduce() when separating both even and odd in one pass</li>
          <li>Modulo operator (%) is the standard way to check even/odd</li>
          <li>Even: <code>num % 2 === 0</code>, Odd: <code>num % 2 !== 0</code></li>
          <li>Chain filter() with map() for transform operations</li>
          <li>Consider for loops for very large arrays (better performance)</li>
          <li>Extract conditions into named functions for clarity</li>
        </ul>
      </section>
    </div>
  );
};
