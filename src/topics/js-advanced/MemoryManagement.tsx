import { CodeBlock } from "@/components/CodeBlock";

export const MemoryManagementContent = () => {
  return (
    <div className="space-y-6">
      <section>
        <h2 className="text-2xl font-semibold mb-4">Memory Management in JavaScript</h2>
        <p className="text-muted-foreground mb-4">
          JavaScript automatically manages memory through garbage collection, but understanding how 
          it works helps you write more efficient code and avoid memory leaks. Memory management 
          involves allocating memory when variables are created and freeing it when they're no 
          longer needed.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Memory Life Cycle</h2>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground mb-4">
          <li><strong>Allocation:</strong> Memory is allocated when you create variables, objects, or functions</li>
          <li><strong>Usage:</strong> Reading and writing to allocated memory</li>
          <li><strong>Release:</strong> Memory is released when no longer needed (garbage collection)</li>
        </ul>
        <CodeBlock
          code={`// 1. Allocation
let user = { name: 'Alice', age: 25 }; // Memory allocated

// 2. Usage
console.log(user.name); // Reading from memory
user.age = 26;          // Writing to memory

// 3. Release
user = null; // Object becomes eligible for garbage collection`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Garbage Collection</h2>
        <p className="text-muted-foreground mb-4">
          JavaScript uses automatic garbage collection to free memory. The two main algorithms are:
        </p>
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold mb-2">Reference Counting (Old Method)</h3>
            <CodeBlock
              code={`let obj1 = { name: 'Object 1' }; // Reference count: 1
let obj2 = obj1;                  // Reference count: 2

obj1 = null; // Reference count: 1
obj2 = null; // Reference count: 0, memory can be freed

// Problem: Circular references
let a = {};
let b = {};
a.ref = b; // a references b
b.ref = a; // b references a (circular!)
// Even if not used, reference count never reaches 0`}
            />
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-2">Mark-and-Sweep (Modern Method)</h3>
            <CodeBlock
              code={`// Modern engines use mark-and-sweep
// Starting from roots (global objects, call stack)
// Mark all reachable objects
// Sweep and collect unmarked objects

let user = { name: 'Alice' };
let admin = user; // Both reference same object

user = null; // Object still reachable via 'admin'
admin = null; // Now unreachable, will be collected`}
            />
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Common Memory Leaks</h2>
        <CodeBlock
          code={`// 1. Accidental Global Variables
function createLeak() {
  leakedVariable = 'This is global!'; // No 'let', 'const', or 'var'
}

// 2. Forgotten Timers
let data = loadLargeData();
setInterval(() => {
  console.log(data); // 'data' can never be garbage collected
}, 1000);

// 3. Detached DOM Elements
let elements = [];
function addElement() {
  let div = document.createElement('div');
  elements.push(div); // Reference kept even after removal
  document.body.appendChild(div);
}
// Even if div removed from DOM, it's still in 'elements' array

// 4. Closures Holding References
function outer() {
  let largeData = new Array(1000000);
  return function inner() {
    console.log('Hello'); // 'largeData' is retained unnecessarily
  };
}

// 5. Event Listeners Not Removed
let button = document.getElementById('btn');
let data = loadHugeData();
button.addEventListener('click', function() {
  console.log(data); // 'data' retained as long as listener exists
});
// If button removed but listener not cleaned up, memory leak!`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Preventing Memory Leaks</h2>
        <CodeBlock
          code={`// 1. Use 'let' and 'const' to avoid globals
function noLeak() {
  const localVariable = 'Local!';
}

// 2. Clear timers when done
const timerId = setInterval(() => {
  console.log('Running');
}, 1000);
// Clean up
clearInterval(timerId);

// 3. Remove event listeners
function cleanup() {
  const handler = () => console.log('Clicked');
  button.addEventListener('click', handler);
  
  // Later, remove it
  button.removeEventListener('click', handler);
}

// 4. Use WeakMap/WeakSet for caching
const cache = new WeakMap();
let obj = { data: 'important' };
cache.set(obj, 'cached value');
obj = null; // Cache entry automatically removed

// 5. Nullify references when done
let largeArray = new Array(1000000);
// Use the array...
largeArray = null; // Free for garbage collection

// 6. Use proper React cleanup
useEffect(() => {
  const subscription = api.subscribe();
  
  return () => {
    subscription.unsubscribe(); // Cleanup!
  };
}, []);`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Monitoring Memory Usage</h2>
        <CodeBlock
          code={`// Chrome DevTools Memory Profiler
// 1. Take heap snapshot before operation
// 2. Perform the operation
// 3. Take another snapshot
// 4. Compare to find leaks

// Performance API
if (performance.memory) {
  console.log('Used JS Heap:', 
    (performance.memory.usedJSHeapSize / 1048576).toFixed(2), 'MB');
  console.log('Total JS Heap:', 
    (performance.memory.totalJSHeapSize / 1048576).toFixed(2), 'MB');
}

// Monitor for leaks
function detectLeak() {
  const before = performance.memory.usedJSHeapSize;
  
  // Run your code
  for (let i = 0; i < 1000; i++) {
    createObjects();
  }
  
  const after = performance.memory.usedJSHeapSize;
  const leaked = (after - before) / 1048576;
  console.log('Potential leak:', leaked.toFixed(2), 'MB');
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Best Practices</h2>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>Scope Variables:</strong> Use block scope (let/const) instead of global variables</li>
          <li><strong>Clean Up:</strong> Always remove event listeners and clear timers</li>
          <li><strong>WeakMap/WeakSet:</strong> Use for caches that shouldn't prevent garbage collection</li>
          <li><strong>Null References:</strong> Set large objects to null when no longer needed</li>
          <li><strong>Profile Memory:</strong> Use Chrome DevTools to detect and fix leaks</li>
          <li><strong>Avoid Closures:</strong> Be careful with closures holding unnecessary references</li>
        </ul>
      </section>
    </div>
  );
};
