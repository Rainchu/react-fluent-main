import { CodeBlock } from "@/components/CodeBlock";
import { InteractivePlayground } from "@/components/InteractivePlayground";

export const SortArrayContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Sort Array</h2>
        <p className="text-muted-foreground leading-relaxed">
          Sorting arrays is essential for organizing data. JavaScript's built-in sort() method
          is powerful but has quirks - it converts elements to strings by default. Understanding
          how to use custom comparator functions and different sorting algorithms helps you
          sort any type of data correctly and efficiently.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Basic Sorting with sort()</h3>
        <CodeBlock
          code={`// Default sort() converts to strings (careful with numbers!)
const fruits = ['banana', 'apple', 'cherry', 'date'];
fruits.sort();
console.log(fruits);  // ['apple', 'banana', 'cherry', 'date']

// Numbers sorted as strings (WRONG!)
const numbers = [10, 5, 40, 25, 1000, 1];
numbers.sort();
console.log(numbers);  // [1, 10, 1000, 25, 40, 5] - WRONG!

// Correct numeric sort with compare function
const nums = [10, 5, 40, 25, 1000, 1];
nums.sort((a, b) => a - b);  // Ascending
console.log(nums);  // [1, 5, 10, 25, 40, 1000]

// Descending order
const descending = [10, 5, 40, 25, 1000, 1];
descending.sort((a, b) => b - a);
console.log(descending);  // [1000, 40, 25, 10, 5, 1]

// sort() mutates the original array
const original = [3, 1, 2];
const sorted = original.sort((a, b) => a - b);
console.log(original);  // [1, 2, 3] - modified!
console.log(sorted);    // [1, 2, 3] - same reference`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Immutable Sorting</h3>
        <CodeBlock
          code={`// Create a copy first to avoid mutation
const numbers = [3, 1, 4, 1, 5, 9];

// Using spread operator
const sorted1 = [...numbers].sort((a, b) => a - b);
console.log(numbers);  // [3, 1, 4, 1, 5, 9] - unchanged
console.log(sorted1);  // [1, 1, 3, 4, 5, 9]

// Using slice()
const sorted2 = numbers.slice().sort((a, b) => a - b);
console.log(sorted2);  // [1, 1, 3, 4, 5, 9]

// Using Array.from()
const sorted3 = Array.from(numbers).sort((a, b) => a - b);
console.log(sorted3);  // [1, 1, 3, 4, 5, 9]

// Using toSorted() (ES2023 - newest way)
const sorted4 = numbers.toSorted((a, b) => a - b);
console.log(numbers);  // [3, 1, 4, 1, 5, 9] - unchanged
console.log(sorted4);  // [1, 1, 3, 4, 5, 9]`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Sorting Objects</h3>
        <CodeBlock
          code={`// Sort by property value
const users = [
  { name: 'Charlie', age: 30 },
  { name: 'Alice', age: 25 },
  { name: 'Bob', age: 35 }
];

// Sort by age (ascending)
const byAge = [...users].sort((a, b) => a.age - b.age);
console.log(byAge);
// [{ name: 'Alice', age: 25 }, { name: 'Charlie', age: 30 }, { name: 'Bob', age: 35 }]

// Sort by name (alphabetically)
const byName = [...users].sort((a, b) => a.name.localeCompare(b.name));
console.log(byName);
// [{ name: 'Alice', ... }, { name: 'Bob', ... }, { name: 'Charlie', ... }]

// Sort by multiple criteria
const products = [
  { category: 'Electronics', price: 999 },
  { category: 'Books', price: 15 },
  { category: 'Electronics', price: 699 },
  { category: 'Books', price: 25 }
];

const sorted = [...products].sort((a, b) => {
  // First by category
  const catCompare = a.category.localeCompare(b.category);
  if (catCompare !== 0) return catCompare;
  
  // Then by price
  return a.price - b.price;
});
console.log(sorted);

// Descending order for objects
const byPriceDesc = [...products].sort((a, b) => b.price - a.price);
console.log(byPriceDesc);`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">String Sorting</h3>
        <CodeBlock
          code={`// Case-sensitive (default)
const words = ['banana', 'Apple', 'cherry', 'Date'];
const sorted1 = [...words].sort();
console.log(sorted1);  // ['Apple', 'Date', 'banana', 'cherry']

// Case-insensitive sorting
const sorted2 = [...words].sort((a, b) => 
  a.toLowerCase().localeCompare(b.toLowerCase())
);
console.log(sorted2);  // ['Apple', 'banana', 'cherry', 'Date']

// Using localeCompare with options
const names = ['Zoe', 'Étienne', 'Alice', 'Ñoño'];
const sorted3 = [...names].sort((a, b) => 
  a.localeCompare(b, 'en', { sensitivity: 'base' })
);
console.log(sorted3);

// Sort by string length
const words2 = ['cat', 'elephant', 'dog', 'butterfly'];
const byLength = [...words2].sort((a, b) => a.length - b.length);
console.log(byLength);  // ['cat', 'dog', 'elephant', 'butterfly']

// Reverse alphabetical
const reversed = [...words].sort((a, b) => b.localeCompare(a));
console.log(reversed);`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Advanced Sorting Techniques</h3>
        <CodeBlock
          code={`// Sort by date
const events = [
  { name: 'Event A', date: new Date('2024-03-15') },
  { name: 'Event B', date: new Date('2024-01-10') },
  { name: 'Event C', date: new Date('2024-02-20') }
];

const sortedByDate = [...events].sort((a, b) => a.date - b.date);
console.log(sortedByDate);

// Sort boolean values (false first, then true)
const items = [
  { name: 'Item 1', active: true },
  { name: 'Item 2', active: false },
  { name: 'Item 3', active: true },
  { name: 'Item 4', active: false }
];

const sortedByActive = [...items].sort((a, b) => a.active - b.active);
console.log(sortedByActive);  // false values first

// Custom sort order
const priority = { high: 1, medium: 2, low: 3 };
const tasks = [
  { title: 'Task A', priority: 'low' },
  { title: 'Task B', priority: 'high' },
  { title: 'Task C', priority: 'medium' }
];

const sortedByPriority = [...tasks].sort((a, b) => 
  priority[a.priority] - priority[b.priority]
);
console.log(sortedByPriority);

// Stable sort (maintains order of equal elements)
const students = [
  { name: 'Alice', grade: 'A' },
  { name: 'Bob', grade: 'B' },
  { name: 'Charlie', grade: 'A' },
  { name: 'David', grade: 'B' }
];

const byGrade = [...students].sort((a, b) => 
  a.grade.localeCompare(b.grade)
);
console.log(byGrade);  // Maintains original order within same grade

// Sort with null/undefined handling
const data = [5, null, 3, undefined, 1, null, 4];
const sorted = [...data].sort((a, b) => {
  if (a === null || a === undefined) return 1;
  if (b === null || b === undefined) return -1;
  return a - b;
});
console.log(sorted);  // [1, 3, 4, 5, null, null, undefined]`}
        />
      </section>

      <InteractivePlayground
        initialCode={`// Try different sorting techniques
const students = [
  { name: 'Charlie', grade: 85, active: true },
  { name: 'Alice', grade: 92, active: false },
  { name: 'Bob', grade: 78, active: true },
  { name: 'Diana', grade: 92, active: true }
];

console.log("=== Original data ===");
console.log(students);

console.log("\\n=== Sort by name ===");
const byName = [...students].sort((a, b) => 
  a.name.localeCompare(b.name)
);
console.log(byName);

console.log("\\n=== Sort by grade (descending) ===");
const byGrade = [...students].sort((a, b) => b.grade - a.grade);
console.log(byGrade);

console.log("\\n=== Sort by active status ===");
const byActive = [...students].sort((a, b) => b.active - a.active);
console.log(byActive);

console.log("\\n=== Multi-level sort: grade desc, then name ===");
const multiSort = [...students].sort((a, b) => {
  const gradeCompare = b.grade - a.grade;
  if (gradeCompare !== 0) return gradeCompare;
  return a.name.localeCompare(b.name);
});
console.log(multiSort);

console.log("\\n=== Number sorting ===");
const numbers = [10, 5, 40, 25, 1000, 1];
console.log("Wrong:", [...numbers].sort());  // String sort
console.log("Correct:", [...numbers].sort((a, b) => a - b));

// Try your own sorting!`}
      />

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Performance & Complexity</h3>
        <div className="bg-card border border-border rounded-lg p-6 space-y-3">
          <div>
            <strong>Time Complexity:</strong> O(n log n) average for JavaScript's sort()
          </div>
          <div>
            <strong>Space Complexity:</strong> O(log n) for recursion stack
          </div>
          <div>
            <strong>Stability:</strong> Modern JavaScript sort() is stable (ES2019+)
          </div>
          <div>
            <strong>In-place:</strong> sort() mutates original, use toSorted() for immutable
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Best Practices</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Always provide compare function for numbers</li>
          <li>Use localeCompare() for string sorting (handles unicode)</li>
          <li>Create a copy before sorting to preserve original</li>
          <li>For objects, be explicit about which property to sort by</li>
          <li>Handle null/undefined values in compare function</li>
          <li>Use toSorted() (ES2023) for immutable sorting when available</li>
          <li>Keep compare functions simple and consistent</li>
        </ul>
      </section>
    </div>
  );
};
