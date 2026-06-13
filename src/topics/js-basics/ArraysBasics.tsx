import { CodeBlock } from "@/components/CodeBlock";

export const ArraysBasicsContent = () => {
  return (
    <div className="space-y-6">
      <section>
        <h2 className="text-2xl font-semibold mb-4">What is an Array?</h2>
        <p className="text-muted-foreground mb-4">
          An array is an ordered collection of values. Arrays can store multiple values in a single
          variable and provide methods to access, add, remove, and manipulate these values.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Creating Arrays</h2>
        <CodeBlock
          code={`// Array literal (recommended)
const fruits = ['apple', 'banana', 'orange'];

// Array constructor
const numbers = new Array(1, 2, 3);

// Empty array
const empty = [];

// Mixed types (possible but not recommended)
const mixed = [1, 'text', true, null, { name: 'Alice' }];

// Array with length (creates empty slots)
const sparse = new Array(5); // [empty × 5]`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Accessing Elements</h2>
        <CodeBlock
          code={`const colors = ['red', 'green', 'blue'];

// Access by index (zero-based)
console.log(colors[0]); // "red"
console.log(colors[1]); // "green"
console.log(colors[2]); // "blue"

// Access last element
console.log(colors[colors.length - 1]); // "blue"

// Access non-existent index
console.log(colors[10]); // undefined

// Get array length
console.log(colors.length); // 3`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Modifying Arrays</h2>
        <CodeBlock
          code={`const numbers = [1, 2, 3];

// Change existing element
numbers[0] = 10;
console.log(numbers); // [10, 2, 3]

// Add to end
numbers.push(4);
console.log(numbers); // [10, 2, 3, 4]

// Remove from end
const last = numbers.pop();
console.log(last);     // 4
console.log(numbers);  // [10, 2, 3]

// Add to beginning
numbers.unshift(0);
console.log(numbers); // [0, 10, 2, 3]

// Remove from beginning
const first = numbers.shift();
console.log(first);   // 0
console.log(numbers); // [10, 2, 3]`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Array Methods</h2>
        <CodeBlock
          code={`const arr = [1, 2, 3, 4, 5];

// Find element
console.log(arr.includes(3)); // true
console.log(arr.indexOf(3));  // 2

// Convert to string
console.log(arr.join('-'));   // "1-2-3-4-5"
console.log(arr.toString());  // "1,2,3,4,5"

// Slice (extract portion)
console.log(arr.slice(1, 3)); // [2, 3]

// Splice (remove/add elements)
const removed = arr.splice(1, 2); // Remove 2 elements at index 1
console.log(removed);  // [2, 3]
console.log(arr);      // [1, 4, 5]

// Reverse
arr.reverse();
console.log(arr); // [5, 4, 1]

// Sort
arr.sort();
console.log(arr); // [1, 4, 5]`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Looping Through Arrays</h2>
        <CodeBlock
          code={`const fruits = ['apple', 'banana', 'orange'];

// For loop
for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}

// For...of loop (recommended)
for (const fruit of fruits) {
  console.log(fruit);
}

// forEach method
fruits.forEach((fruit, index) => {
  console.log(\`\${index}: \${fruit}\`);
});

// Map (creates new array)
const uppercase = fruits.map(fruit => fruit.toUpperCase());
console.log(uppercase); // ['APPLE', 'BANANA', 'ORANGE']`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Key Takeaways</h2>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>Arrays are zero-indexed</strong> - first element is at index 0</li>
          <li><strong>Arrays are mutable</strong> - can be modified after creation</li>
          <li><strong>Arrays can hold any type</strong> - but same type is recommended</li>
          <li><strong>Use length property</strong> - to get number of elements</li>
          <li><strong>Many built-in methods</strong> - push, pop, map, filter, reduce</li>
        </ul>
      </section>
    </div>
  );
};
