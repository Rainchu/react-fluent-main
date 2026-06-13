import { CodeBlock } from "@/components/CodeBlock";
import { InteractivePlayground } from "@/components/InteractivePlayground";

export const FindMaxMinContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Find Max & Min</h2>
        <p className="text-muted-foreground leading-relaxed">
          Finding the maximum and minimum values in an array is a common task in programming.
          JavaScript offers several approaches, from built-in methods to manual iteration.
          Understanding these methods helps you choose the most efficient solution for your use case.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Method 1: Using Math.max() and Math.min()</h3>
        <CodeBlock
          code={`// Spread operator with Math.max/min (most concise)
const numbers = [5, 2, 9, 1, 7, 6];

const max = Math.max(...numbers);
const min = Math.min(...numbers);

console.log("Max:", max);  // 9
console.log("Min:", min);  // 1

// Works with any numeric array
const prices = [19.99, 9.99, 29.99, 14.99];
console.log("Highest price:", Math.max(...prices));  // 29.99
console.log("Lowest price:", Math.min(...prices));   // 9.99

// Be careful with very large arrays (argument limit)
// This will fail with very large arrays:
// const huge = new Array(100000).fill(1);
// Math.max(...huge); // RangeError: Maximum call stack size exceeded`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Method 2: Using reduce()</h3>
        <CodeBlock
          code={`// Find max using reduce
const numbers = [5, 2, 9, 1, 7, 6];

const max = numbers.reduce((max, current) => 
  current > max ? current : max
);
console.log("Max:", max);  // 9

// Find min using reduce
const min = numbers.reduce((min, current) => 
  current < min ? current : min
);
console.log("Min:", min);  // 1

// Find both in one pass
const result = numbers.reduce((acc, current) => ({
  max: current > acc.max ? current : acc.max,
  min: current < acc.min ? current : acc.min
}), { max: -Infinity, min: Infinity });

console.log("Max:", result.max);  // 9
console.log("Min:", result.min);  // 1

// With initial values
const scores = [85, 92, 78, 95, 88];
const maxScore = scores.reduce((max, score) => Math.max(max, score), -Infinity);
const minScore = scores.reduce((min, score) => Math.min(min, score), Infinity);
console.log("Highest score:", maxScore);  // 95
console.log("Lowest score:", minScore);   // 78`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Method 3: Using for Loop</h3>
        <CodeBlock
          code={`// Manual iteration (most control and efficient for large arrays)
function findMaxMin(arr) {
  if (arr.length === 0) return { max: undefined, min: undefined };
  
  let max = arr[0];
  let min = arr[0];
  
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) max = arr[i];
    if (arr[i] < min) min = arr[i];
  }
  
  return { max, min };
}

const numbers = [5, 2, 9, 1, 7, 6];
const result = findMaxMin(numbers);
console.log("Max:", result.max);  // 9
console.log("Min:", result.min);  // 1

// Find max only
function findMax(arr) {
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) max = arr[i];
  }
  return max;
}

console.log("Max:", findMax([3, 7, 2, 9, 1]));  // 9`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Method 4: Using sort()</h3>
        <CodeBlock
          code={`// Sort and take first/last elements
const numbers = [5, 2, 9, 1, 7, 6];

// Create a copy to avoid mutating original
const sorted = [...numbers].sort((a, b) => a - b);

const min = sorted[0];
const max = sorted[sorted.length - 1];

console.log("Min:", min);  // 1
console.log("Max:", max);  // 9
console.log("Original:", numbers);  // [5, 2, 9, 1, 7, 6] - unchanged

// Note: Sorting is less efficient (O(n log n)) vs other methods (O(n))
// Only use if you need the sorted array anyway

// Find top 3 highest numbers
const top3 = [...numbers].sort((a, b) => b - a).slice(0, 3);
console.log("Top 3:", top3);  // [9, 7, 6]`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Finding Max/Min in Object Arrays</h3>
        <CodeBlock
          code={`// Find object with max/min property value
const products = [
  { name: 'Laptop', price: 999 },
  { name: 'Phone', price: 699 },
  { name: 'Tablet', price: 499 },
  { name: 'Watch', price: 299 }
];

// Most expensive product
const mostExpensive = products.reduce((max, product) => 
  product.price > max.price ? product : max
);
console.log("Most expensive:", mostExpensive);
// { name: 'Laptop', price: 999 }

// Cheapest product
const cheapest = products.reduce((min, product) => 
  product.price < min.price ? product : min
);
console.log("Cheapest:", cheapest);
// { name: 'Watch', price: 299 }

// Just the prices
const maxPrice = Math.max(...products.map(p => p.price));
const minPrice = Math.min(...products.map(p => p.price));
console.log("Price range:", minPrice, "-", maxPrice);  // 299 - 999

// Find student with highest score
const students = [
  { name: 'Alice', score: 85 },
  { name: 'Bob', score: 92 },
  { name: 'Charlie', score: 78 }
];

const topStudent = students.reduce((best, student) => 
  student.score > best.score ? student : best
);
console.log("Top student:", topStudent.name);  // Bob`}
        />
      </section>

      <InteractivePlayground
        initialCode={`// Try finding max and min values
const temperatures = [23, 18, 31, 15, 28, 19, 25];

console.log("=== Temperatures ===");
console.log(temperatures);

console.log("\\n=== Method 1: Math.max/min ===");
const maxTemp = Math.max(...temperatures);
const minTemp = Math.min(...temperatures);
console.log("Highest:", maxTemp + "°C");
console.log("Lowest:", minTemp + "°C");

console.log("\\n=== Method 2: reduce ===");
const result = temperatures.reduce((acc, temp) => ({
  max: temp > acc.max ? temp : acc.max,
  min: temp < acc.min ? temp : acc.min
}), { max: -Infinity, min: Infinity });
console.log("Range:", result.min + "°C to " + result.max + "°C");

console.log("\\n=== Object array example ===");
const employees = [
  { name: 'Alice', salary: 75000 },
  { name: 'Bob', salary: 65000 },
  { name: 'Charlie', salary: 85000 },
  { name: 'Diana', salary: 70000 }
];

const highestPaid = employees.reduce((max, emp) => 
  emp.salary > max.salary ? emp : max
);
console.log("Highest paid:", highestPaid.name, "$" + highestPaid.salary);

const avgSalary = employees.reduce((sum, emp) => sum + emp.salary, 0) / employees.length;
console.log("Average salary: $" + avgSalary);

// Try your own examples!`}
      />

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Performance Comparison</h3>
        <div className="bg-card border border-border rounded-lg p-6 space-y-3">
          <div>
            <strong>Math.max/min with spread:</strong> Fast, concise, but has array size limit
          </div>
          <div>
            <strong>reduce():</strong> Good performance, functional style, works with large arrays
          </div>
          <div>
            <strong>for loop:</strong> Best performance, especially for large arrays
          </div>
          <div>
            <strong>sort():</strong> Slower (O(n log n)), only use if you need sorted array
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Best Practices</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Use Math.max/min with spread for small to medium arrays</li>
          <li>Use reduce() or for loop for very large arrays</li>
          <li>Handle empty arrays to avoid errors</li>
          <li>For object arrays, extract the property first or use reduce</li>
          <li>Avoid sort() unless you need the sorted array</li>
          <li>Consider finding both max and min in one pass for efficiency</li>
        </ul>
      </section>
    </div>
  );
};
