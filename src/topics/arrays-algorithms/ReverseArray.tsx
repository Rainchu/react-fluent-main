import { CodeBlock } from "@/components/CodeBlock";
import { InteractivePlayground } from "@/components/InteractivePlayground";

export const ReverseArrayContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Reverse an Array</h2>
        <p className="text-muted-foreground leading-relaxed">
          Reversing an array means changing the order of elements so that the first element becomes 
          the last, the second becomes the second-to-last, and so on. JavaScript provides multiple 
          ways to reverse arrays, each with different characteristics regarding mutation and performance.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Method 1: Using reverse() (Mutates Original)</h3>
        <CodeBlock
          code={`// reverse() modifies the original array
const numbers = [1, 2, 3, 4, 5];
const reversed = numbers.reverse();

console.log(reversed);  // [5, 4, 3, 2, 1]
console.log(numbers);   // [5, 4, 3, 2, 1] - original array modified!

// Works with any array type
const fruits = ['apple', 'banana', 'cherry'];
fruits.reverse();
console.log(fruits);  // ['cherry', 'banana', 'apple']`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Method 2: Using Spread + reverse() (Immutable)</h3>
        <CodeBlock
          code={`// Create a copy first, then reverse
const numbers = [1, 2, 3, 4, 5];
const reversed = [...numbers].reverse();

console.log(reversed);  // [5, 4, 3, 2, 1]
console.log(numbers);   // [1, 2, 3, 4, 5] - original unchanged

// Or using slice()
const numbers2 = [10, 20, 30];
const reversed2 = numbers2.slice().reverse();
console.log(reversed2);  // [30, 20, 10]
console.log(numbers2);   // [10, 20, 30] - original unchanged`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Method 3: Using for Loop (Manual)</h3>
        <CodeBlock
          code={`// Reverse manually using a loop
function reverseArray(arr) {
  const result = [];
  for (let i = arr.length - 1; i >= 0; i--) {
    result.push(arr[i]);
  }
  return result;
}

const numbers = [1, 2, 3, 4, 5];
const reversed = reverseArray(numbers);
console.log(reversed);  // [5, 4, 3, 2, 1]
console.log(numbers);   // [1, 2, 3, 4, 5] - original unchanged

// In-place reversal (mutates original)
function reverseInPlace(arr) {
  let left = 0;
  let right = arr.length - 1;
  
  while (left < right) {
    // Swap elements
    [arr[left], arr[right]] = [arr[right], arr[left]];
    left++;
    right--;
  }
  return arr;
}

const nums = [1, 2, 3, 4, 5];
reverseInPlace(nums);
console.log(nums);  // [5, 4, 3, 2, 1]`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Method 4: Using reduce()</h3>
        <CodeBlock
          code={`// Reverse using reduce (functional approach)
const numbers = [1, 2, 3, 4, 5];
const reversed = numbers.reduce((acc, item) => [item, ...acc], []);

console.log(reversed);  // [5, 4, 3, 2, 1]
console.log(numbers);   // [1, 2, 3, 4, 5] - original unchanged

// Alternative reduce approach
const reversed2 = numbers.reduce((acc, item) => {
  acc.unshift(item);
  return acc;
}, []);
console.log(reversed2);  // [5, 4, 3, 2, 1]`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Method 5: Using Recursion</h3>
        <CodeBlock
          code={`// Reverse using recursion
function reverseRecursive(arr, index = 0) {
  if (index >= arr.length) {
    return [];
  }
  return [...reverseRecursive(arr, index + 1), arr[index]];
}

const numbers = [1, 2, 3, 4, 5];
const reversed = reverseRecursive(numbers);
console.log(reversed);  // [5, 4, 3, 2, 1]

// More efficient tail-recursive version
function reverseRecursiveTail(arr, result = []) {
  if (arr.length === 0) {
    return result;
  }
  return reverseRecursiveTail(arr.slice(1), [arr[0], ...result]);
}

const reversed2 = reverseRecursiveTail([10, 20, 30]);
console.log(reversed2);  // [30, 20, 10]`}
        />
      </section>

      <InteractivePlayground
        initialCode={`// Try different array reversal methods
const colors = ['red', 'green', 'blue', 'yellow'];

console.log("=== Original array ===");
console.log(colors);

console.log("\\n=== Method 1: spread + reverse ===");
const reversed1 = [...colors].reverse();
console.log("Reversed:", reversed1);
console.log("Original:", colors);

console.log("\\n=== Method 2: for loop ===");
function reverseWithLoop(arr) {
  const result = [];
  for (let i = arr.length - 1; i >= 0; i--) {
    result.push(arr[i]);
  }
  return result;
}
const reversed2 = reverseWithLoop(colors);
console.log("Reversed:", reversed2);

console.log("\\n=== Method 3: reduce ===");
const reversed3 = colors.reduce((acc, item) => [item, ...acc], []);
console.log("Reversed:", reversed3);

console.log("\\n=== Reverse string using array methods ===");
const text = "hello";
const reversedText = text.split('').reverse().join('');
console.log("Original:", text);
console.log("Reversed:", reversedText);

// Try your own arrays!`}
      />

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Performance Comparison</h3>
        <div className="bg-card border border-border rounded-lg p-6 space-y-3">
          <div>
            <strong>reverse():</strong> Fastest, but mutates original array
          </div>
          <div>
            <strong>[...arr].reverse():</strong> Fast, creates new array (immutable)
          </div>
          <div>
            <strong>for loop:</strong> Good performance, flexible control
          </div>
          <div>
            <strong>reduce():</strong> Slower, functional style, immutable
          </div>
          <div>
            <strong>Recursion:</strong> Slowest, elegant but not practical for large arrays
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Common Use Cases</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Reversing strings by converting to array and back</li>
          <li>Processing data in reverse chronological order</li>
          <li>Implementing stack operations (LIFO)</li>
          <li>Creating mirror effects in UI elements</li>
          <li>Reversing animation sequences</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Best Practices</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Use <code>[...arr].reverse()</code> when you need immutability</li>
          <li>Use <code>arr.reverse()</code> when mutation is acceptable and performance matters</li>
          <li>Avoid recursion for large arrays (stack overflow risk)</li>
          <li>For strings, use: <code>str.split('').reverse().join('')</code></li>
          <li>Consider readability over micro-optimizations for small arrays</li>
        </ul>
      </section>
    </div>
  );
};
