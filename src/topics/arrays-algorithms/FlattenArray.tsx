import { CodeBlock } from "@/components/CodeBlock";
import { InteractivePlayground } from "@/components/InteractivePlayground";

export const FlattenArrayContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Flatten Nested Array</h2>
        <p className="text-muted-foreground leading-relaxed">
          Flattening an array means converting a nested array structure into a single-level array.
          This is useful when working with hierarchical data, API responses, or when you need to
          process all elements uniformly regardless of their nesting depth.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Method 1: Using flat() (Modern ES2019)</h3>
        <CodeBlock
          code={`// flat() method - simplest approach
const nested = [1, [2, 3], [4, [5, 6]]];

// Flatten one level
const flat1 = nested.flat();
console.log(flat1);  // [1, 2, 3, 4, [5, 6]]

// Flatten two levels
const flat2 = nested.flat(2);
console.log(flat2);  // [1, 2, 3, 4, 5, 6]

// Flatten all levels (Infinity)
const deeplyNested = [1, [2, [3, [4, [5]]]]];
const flattened = deeplyNested.flat(Infinity);
console.log(flattened);  // [1, 2, 3, 4, 5]

// Default depth is 1
const arr = [[1, 2], [3, 4]];
console.log(arr.flat());  // [1, 2, 3, 4]

// Works with mixed types
const mixed = [1, 'a', [2, 'b', [3, 'c']]];
console.log(mixed.flat(2));  // [1, 'a', 2, 'b', 3, 'c']`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Method 2: Using flatMap()</h3>
        <CodeBlock
          code={`// flatMap() - map and flatten in one step
const numbers = [1, 2, 3];

// Create pairs and flatten
const pairs = numbers.flatMap(n => [n, n * 2]);
console.log(pairs);  // [1, 2, 2, 4, 3, 6]

// Split strings and flatten
const words = ['hello world', 'foo bar'];
const allWords = words.flatMap(s => s.split(' '));
console.log(allWords);  // ['hello', 'world', 'foo', 'bar']

// Only flattens one level
const arr = [1, [2, [3]]];
const result = arr.flatMap(x => x);
console.log(result);  // [1, 2, [3]]

// Remove empty arrays
const data = [1, [], 2, [3, 4], [], 5];
const filtered = data.flatMap(x => x);
console.log(filtered);  // [1, 2, 3, 4, 5]`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Method 3: Using Recursion</h3>
        <CodeBlock
          code={`// Recursive flatten (works for any depth)
function flattenRecursive(arr) {
  const result = [];
  
  for (let item of arr) {
    if (Array.isArray(item)) {
      result.push(...flattenRecursive(item));
    } else {
      result.push(item);
    }
  }
  
  return result;
}

const nested = [1, [2, [3, [4, 5]]]];
console.log(flattenRecursive(nested));  // [1, 2, 3, 4, 5]

// More concise recursive version
function flatten(arr) {
  return arr.reduce((acc, item) => 
    Array.isArray(item) 
      ? acc.concat(flatten(item))
      : acc.concat(item)
  , []);
}

const arr = [[1, 2], [3, [4, 5, [6]]]];
console.log(flatten(arr));  // [1, 2, 3, 4, 5, 6]

// Using recursion with spread
function flattenSpread(arr) {
  return arr.reduce((acc, item) =>
    acc.concat(Array.isArray(item) ? flattenSpread(item) : item)
  , []);
}

console.log(flattenSpread([1, [2, [3, [4]]]]));  // [1, 2, 3, 4]`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Method 4: Using reduce() + concat()</h3>
        <CodeBlock
          code={`// Flatten one level with reduce
const nested = [[1, 2], [3, 4], [5, 6]];
const flattened = nested.reduce((acc, arr) => acc.concat(arr), []);
console.log(flattened);  // [1, 2, 3, 4, 5, 6]

// Alternative with spread
const flat2 = nested.reduce((acc, arr) => [...acc, ...arr], []);
console.log(flat2);  // [1, 2, 3, 4, 5, 6]

// Flatten multiple levels with recursive reduce
function flattenDeep(arr) {
  return arr.reduce((acc, item) =>
    Array.isArray(item)
      ? acc.concat(flattenDeep(item))
      : acc.concat(item)
  , []);
}

const deep = [1, [2, [3, [4, [5]]]]];
console.log(flattenDeep(deep));  // [1, 2, 3, 4, 5]

// Flatten with filter (removes falsy values)
const arr = [1, [2, [3, null, 4]], undefined, 5];
const flattened2 = flattenDeep(arr).filter(Boolean);
console.log(flattened2);  // [1, 2, 3, 4, 5]`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Method 5: Using Stack (Iterative)</h3>
        <CodeBlock
          code={`// Iterative approach with stack (no recursion)
function flattenIterative(arr) {
  const stack = [...arr];
  const result = [];
  
  while (stack.length) {
    const item = stack.pop();
    
    if (Array.isArray(item)) {
      stack.push(...item);
    } else {
      result.unshift(item);  // Add to beginning to maintain order
    }
  }
  
  return result;
}

const nested = [1, [2, [3, [4, 5]]]];
console.log(flattenIterative(nested));  // [1, 2, 3, 4, 5]

// Alternative with reverse
function flattenStack(arr) {
  const stack = [...arr];
  const result = [];
  
  while (stack.length) {
    const item = stack.shift();  // Take from beginning
    
    if (Array.isArray(item)) {
      stack.unshift(...item);
    } else {
      result.push(item);
    }
  }
  
  return result;
}

console.log(flattenStack([[1, 2], [3, [4, 5]]]));  // [1, 2, 3, 4, 5]`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Practical Examples</h3>
        <CodeBlock
          code={`// Flatten array of arrays from API response
const categories = [
  { items: [1, 2, 3] },
  { items: [4, 5] },
  { items: [6, 7, 8, 9] }
];

const allItems = categories.flatMap(cat => cat.items);
console.log(allItems);  // [1, 2, 3, 4, 5, 6, 7, 8, 9]

// Flatten nested menu structure
const menu = [
  {
    name: 'Home',
    children: [
      { name: 'About' },
      { name: 'Contact' }
    ]
  },
  {
    name: 'Products',
    children: [
      { name: 'Electronics' },
      { name: 'Clothing' }
    ]
  }
];

const allPages = menu.flatMap(item => [
  item.name,
  ...item.children.map(child => child.name)
]);
console.log(allPages);

// Flatten and transform
const data = [[1, 2], [3, 4], [5, 6]];
const doubled = data.flat().map(n => n * 2);
console.log(doubled);  // [2, 4, 6, 8, 10, 12]

// Flatten with condition
const numbers = [[1, 2], [3, 4], [5, 6]];
const evenNumbers = numbers.flat().filter(n => n % 2 === 0);
console.log(evenNumbers);  // [2, 4, 6]`}
        />
      </section>

      <InteractivePlayground
        initialCode={`// Try different flattening methods
const nested = [1, [2, 3], [4, [5, 6]], [[7, 8]], 9];

console.log("=== Original nested array ===");
console.log(nested);

console.log("\\n=== Method 1: flat(1) - one level ===");
console.log(nested.flat());

console.log("\\n=== Method 2: flat(2) - two levels ===");
console.log(nested.flat(2));

console.log("\\n=== Method 3: flat(Infinity) - all levels ===");
console.log(nested.flat(Infinity));

console.log("\\n=== Method 4: Custom recursive ===");
function flattenAll(arr) {
  return arr.reduce((acc, item) =>
    Array.isArray(item)
      ? acc.concat(flattenAll(item))
      : acc.concat(item)
  , []);
}
console.log(flattenAll(nested));

console.log("\\n=== Practical example: Extract all values ===");
const data = [
  { values: [1, 2, 3] },
  { values: [4, 5] },
  { values: [6, 7, 8] }
];
const allValues = data.flatMap(obj => obj.values);
console.log("All values:", allValues);
console.log("Sum:", allValues.reduce((sum, n) => sum + n, 0));

// Try your own nested arrays!`}
      />

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Performance Comparison</h3>
        <div className="bg-card border border-border rounded-lg p-6 space-y-3">
          <div>
            <strong>flat():</strong> Fastest and cleanest for modern browsers
          </div>
          <div>
            <strong>flatMap():</strong> Best when mapping and flattening simultaneously
          </div>
          <div>
            <strong>Recursion:</strong> Flexible but slower for deeply nested arrays
          </div>
          <div>
            <strong>Iterative:</strong> Good performance, no stack overflow risk
          </div>
          <div>
            <strong>reduce():</strong> Works everywhere but less efficient
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Best Practices</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Use flat() for modern browsers - it's the standard</li>
          <li>Specify depth parameter to avoid unnecessary flattening</li>
          <li>Use flatMap() when transforming and flattening in one step</li>
          <li>For very deep nesting, consider iterative approach to avoid stack overflow</li>
          <li>Check browser compatibility before using flat()/flatMap()</li>
          <li>Consider whether you need to flatten or can work with nested structure</li>
        </ul>
      </section>
    </div>
  );
};
