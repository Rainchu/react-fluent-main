import { CodeBlock } from "@/components/CodeBlock";
import { InteractivePlayground } from "@/components/InteractivePlayground";

export const RemoveDuplicatesContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Remove Duplicates</h2>
        <p className="text-muted-foreground leading-relaxed">
          Removing duplicate values from an array is a common task in data processing.
          JavaScript offers several elegant ways to get unique values, from the modern Set
          approach to functional programming methods. Each technique has its own advantages
          depending on your specific needs.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Method 1: Using Set (Most Common)</h3>
        <CodeBlock
          code={`// Set automatically removes duplicates
const numbers = [1, 2, 3, 2, 4, 3, 5, 1];
const unique = [...new Set(numbers)];

console.log(unique);  // [1, 2, 3, 4, 5]

// One-liner version
const arr = [1, 1, 2, 2, 3, 3];
const uniqueArr = [...new Set(arr)];
console.log(uniqueArr);  // [1, 2, 3]

// Works with strings
const letters = ['a', 'b', 'c', 'a', 'b', 'd'];
const uniqueLetters = [...new Set(letters)];
console.log(uniqueLetters);  // ['a', 'b', 'c', 'd']

// Using Array.from instead of spread
const nums = [5, 5, 6, 7, 6, 8];
const uniqueNums = Array.from(new Set(nums));
console.log(uniqueNums);  // [5, 6, 7, 8]`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Method 2: Using filter() + indexOf()</h3>
        <CodeBlock
          code={`// Filter keeping only first occurrence
const numbers = [1, 2, 3, 2, 4, 3, 5, 1];
const unique = numbers.filter((item, index) => 
  numbers.indexOf(item) === index
);

console.log(unique);  // [1, 2, 3, 4, 5]

// How it works:
// indexOf returns the FIRST index where item appears
// We only keep items where current index matches first index

// Alternative with includes (less efficient)
const arr = [1, 1, 2, 2, 3, 3];
const unique2 = arr.filter((item, index, self) => 
  self.indexOf(item) === index
);
console.log(unique2);  // [1, 2, 3]

// Case-insensitive for strings
const words = ['Apple', 'banana', 'APPLE', 'Cherry', 'banana'];
const uniqueWords = words.filter((word, index, self) => 
  self.findIndex(w => w.toLowerCase() === word.toLowerCase()) === index
);
console.log(uniqueWords);  // ['Apple', 'banana', 'Cherry']`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Method 3: Using reduce()</h3>
        <CodeBlock
          code={`// Build unique array with reduce
const numbers = [1, 2, 3, 2, 4, 3, 5, 1];
const unique = numbers.reduce((acc, item) => {
  if (!acc.includes(item)) {
    acc.push(item);
  }
  return acc;
}, []);

console.log(unique);  // [1, 2, 3, 4, 5]

// More functional approach
const arr = [1, 1, 2, 2, 3, 3];
const unique2 = arr.reduce((acc, item) => 
  acc.includes(item) ? acc : [...acc, item]
, []);
console.log(unique2);  // [1, 2, 3]

// Using Set within reduce (for complex conditions)
const data = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
  { id: 1, name: 'Alice' },
  { id: 3, name: 'Charlie' }
];

const uniqueById = data.reduce((acc, item) => {
  const exists = acc.find(x => x.id === item.id);
  if (!exists) acc.push(item);
  return acc;
}, []);
console.log(uniqueById);`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Method 4: Using Object/Map Keys</h3>
        <CodeBlock
          code={`// Use object keys (converts to strings)
const numbers = [1, 2, 3, 2, 4, 3, 5, 1];
const unique = Object.keys(
  numbers.reduce((acc, item) => {
    acc[item] = true;
    return acc;
  }, {})
).map(Number);

console.log(unique);  // [1, 2, 3, 4, 5]

// Using Map (preserves data types)
const arr = [1, '1', 2, '2', 1, 2];
const uniqueMap = new Map(arr.map(item => [item, true]));
const unique2 = [...uniqueMap.keys()];
console.log(unique2);  // [1, '1', 2, '2'] - types preserved

// Count occurrences while removing duplicates
const items = ['apple', 'banana', 'apple', 'cherry', 'banana', 'apple'];
const counts = items.reduce((acc, item) => {
  acc[item] = (acc[item] || 0) + 1;
  return acc;
}, {});
console.log(counts);
// { apple: 3, banana: 2, cherry: 1 }
console.log(Object.keys(counts));  // ['apple', 'banana', 'cherry']`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Removing Duplicates from Object Arrays</h3>
        <CodeBlock
          code={`// Remove duplicates based on property
const users = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
  { id: 1, name: 'Alice' },
  { id: 3, name: 'Charlie' },
  { id: 2, name: 'Bob' }
];

// Using Map with JSON.stringify
const uniqueUsers = Array.from(
  new Map(users.map(user => [user.id, user])).values()
);
console.log(uniqueUsers);
// [{ id: 1, name: 'Alice' }, { id: 2, name: 'Bob' }, { id: 3, name: 'Charlie' }]

// Using filter
const unique2 = users.filter((user, index, self) =>
  self.findIndex(u => u.id === user.id) === index
);
console.log(unique2);

// Remove duplicates by multiple properties
const products = [
  { brand: 'Apple', model: 'iPhone' },
  { brand: 'Samsung', model: 'Galaxy' },
  { brand: 'Apple', model: 'iPhone' },
  { brand: 'Apple', model: 'iPad' }
];

const uniqueProducts = products.filter((product, index, self) =>
  self.findIndex(p => 
    p.brand === product.brand && p.model === product.model
  ) === index
);
console.log(uniqueProducts);

// Using Set with JSON.stringify (simple objects only)
const unique3 = Array.from(
  new Set(products.map(JSON.stringify))
).map(JSON.parse);
console.log(unique3);`}
        />
      </section>

      <InteractivePlayground
        initialCode={`// Try different duplicate removal methods
const numbers = [1, 2, 3, 2, 4, 3, 5, 1, 4, 5];

console.log("=== Original array ===");
console.log(numbers);

console.log("\\n=== Method 1: Set ===");
const unique1 = [...new Set(numbers)];
console.log(unique1);

console.log("\\n=== Method 2: filter + indexOf ===");
const unique2 = numbers.filter((item, index) => 
  numbers.indexOf(item) === index
);
console.log(unique2);

console.log("\\n=== Method 3: reduce ===");
const unique3 = numbers.reduce((acc, item) => {
  if (!acc.includes(item)) acc.push(item);
  return acc;
}, []);
console.log(unique3);

console.log("\\n=== Object array example ===");
const students = [
  { id: 1, name: 'Alice', grade: 'A' },
  { id: 2, name: 'Bob', grade: 'B' },
  { id: 1, name: 'Alice', grade: 'A' },
  { id: 3, name: 'Charlie', grade: 'A' }
];

const uniqueStudents = Array.from(
  new Map(students.map(s => [s.id, s])).values()
);
console.log(uniqueStudents);

console.log("\\n=== Count unique elements ===");
console.log("Unique count:", new Set(numbers).size);
console.log("Original count:", numbers.length);
console.log("Duplicates removed:", numbers.length - new Set(numbers).size);

// Try your own arrays!`}
      />

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Performance Comparison</h3>
        <div className="bg-card border border-border rounded-lg p-6 space-y-3">
          <div>
            <strong>Set:</strong> Fastest and most concise for primitive values
          </div>
          <div>
            <strong>filter + indexOf:</strong> Clear and readable, slower for large arrays
          </div>
          <div>
            <strong>reduce:</strong> Flexible but slower due to includes() checks
          </div>
          <div>
            <strong>Map:</strong> Best for objects with unique identifier property
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Best Practices</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Use Set for primitive values - it's the fastest and cleanest</li>
          <li>Use Map for objects with unique identifier</li>
          <li>For complex objects, use filter with findIndex</li>
          <li>Consider whether order needs to be preserved</li>
          <li>Be aware that Set uses strict equality (===)</li>
          <li>For case-insensitive uniqueness, normalize values first</li>
        </ul>
      </section>
    </div>
  );
};
