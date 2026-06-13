import { CodeBlock } from "@/components/CodeBlock";

export const WeakMapWeakSetContent = () => {
  return (
    <div className="space-y-6">
      <section>
        <h2 className="text-2xl font-semibold mb-4">WeakMap and WeakSet</h2>
        <p className="text-muted-foreground mb-4">
          WeakMap and WeakSet are special collections that hold "weak" references to objects. They allow 
          garbage collection of their entries when there are no other references to the objects, preventing 
          memory leaks.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">WeakMap</h2>
        <CodeBlock
          code={`// WeakMap: keys must be objects
const wm = new WeakMap();

let obj1 = { name: 'Alice' };
let obj2 = { name: 'Bob' };

// Set values
wm.set(obj1, 'User data for Alice');
wm.set(obj2, 'User data for Bob');

// Get values
console.log(wm.get(obj1)); // "User data for Alice"
console.log(wm.get(obj2)); // "User data for Bob"

// Check if key exists
console.log(wm.has(obj1)); // true

// Delete entry
wm.delete(obj2);
console.log(wm.has(obj2)); // false

// When obj1 is garbage collected
obj1 = null;
// The entry in WeakMap is automatically removed!

// WeakMap limitations:
// ❌ Cannot iterate (no .keys(), .values(), .entries())
// ❌ Cannot get size (no .size property)
// ✅ Keys must be objects (not primitives)`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">WeakMap Use Cases</h2>
        <CodeBlock
          code={`// 1. Private data storage
const privateData = new WeakMap();

class User {
  constructor(name, password) {
    this.name = name;
    // Store password privately
    privateData.set(this, { password });
  }
  
  checkPassword(password) {
    return privateData.get(this).password === password;
  }
}

const user = new User('Alice', 'secret123');
console.log(user.checkPassword('secret123')); // true
console.log(user.password); // undefined (not accessible!)

// 2. Caching/Memoization
const cache = new WeakMap();

function expensiveOperation(obj) {
  if (cache.has(obj)) {
    console.log('Returning cached result');
    return cache.get(obj);
  }
  
  console.log('Computing result...');
  const result = obj.value * 2;
  cache.set(obj, result);
  return result;
}

let data = { value: 100 };
console.log(expensiveOperation(data)); // Computing... 200
console.log(expensiveOperation(data)); // Cached: 200

// 3. DOM node metadata
const elementMetadata = new WeakMap();

function addMetadata(element, data) {
  elementMetadata.set(element, data);
}

function getMetadata(element) {
  return elementMetadata.get(element);
}

// When DOM element is removed, metadata is auto-cleaned!`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">WeakSet</h2>
        <CodeBlock
          code={`// WeakSet: only stores objects
const ws = new WeakSet();

let obj1 = { id: 1 };
let obj2 = { id: 2 };

// Add objects
ws.add(obj1);
ws.add(obj2);

// Check if object exists
console.log(ws.has(obj1)); // true
console.log(ws.has(obj2)); // true

// Delete object
ws.delete(obj2);
console.log(ws.has(obj2)); // false

// Cannot add primitives
// ws.add(1); // TypeError!
// ws.add('hello'); // TypeError!

// When obj1 is garbage collected
obj1 = null;
// The entry in WeakSet is automatically removed!

// WeakSet limitations:
// ❌ Cannot iterate
// ❌ Cannot get size
// ✅ Only objects allowed`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">WeakSet Use Cases</h2>
        <CodeBlock
          code={`// 1. Tracking visited objects (prevent infinite loops)
const visited = new WeakSet();

function traverse(obj) {
  if (visited.has(obj)) {
    console.log('Already visited this object');
    return;
  }
  
  visited.add(obj);
  console.log('Visiting:', obj);
  
  // Process object...
}

// 2. Marking objects
const marked = new WeakSet();

class Task {
  constructor(name) {
    this.name = name;
  }
  
  complete() {
    marked.add(this);
    console.log(\`\${this.name} completed\`);
  }
  
  isCompleted() {
    return marked.has(this);
  }
}

const task1 = new Task('Learn JavaScript');
console.log(task1.isCompleted()); // false
task1.complete();
console.log(task1.isCompleted()); // true

// 3. Checking if objects are "special"
const admins = new WeakSet();

class User {
  constructor(name) {
    this.name = name;
  }
  
  makeAdmin() {
    admins.add(this);
  }
  
  isAdmin() {
    return admins.has(this);
  }
}

const user = new User('Alice');
console.log(user.isAdmin()); // false
user.makeAdmin();
console.log(user.isAdmin()); // true`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Map vs WeakMap Comparison</h2>
        <CodeBlock
          code={`// Regular Map
const map = new Map();
let obj = { data: 'value' };
map.set(obj, 'metadata');

obj = null; // Object is set to null
// But Map still holds reference!
// Object is NOT garbage collected
console.log(map.size); // 1 (still there)

// WeakMap
const weakMap = new WeakMap();
let obj2 = { data: 'value' };
weakMap.set(obj2, 'metadata');

obj2 = null; // Object is set to null
// WeakMap doesn't prevent garbage collection
// Object CAN be garbage collected
// Entry automatically removed from WeakMap

// Regular Map features:
const normalMap = new Map();
normalMap.set('key1', 'value1');
normalMap.set('key2', 'value2');
console.log(normalMap.size); // 2
console.log([...normalMap.keys()]); // ['key1', 'key2']
normalMap.forEach((v, k) => console.log(k, v));

// WeakMap limitations:
const wm = new WeakMap();
// console.log(wm.size); // undefined
// wm.forEach() // Not available
// [...wm.keys()] // Not available`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">When to Use Each</h2>
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-primary mb-2">Use WeakMap when:</h3>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
              <li>Storing metadata about objects</li>
              <li>Caching results for objects</li>
              <li>Need automatic cleanup when objects are removed</li>
              <li>Implementing private properties</li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-primary mb-2">Use WeakSet when:</h3>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
              <li>Marking/tagging objects</li>
              <li>Tracking visited objects</li>
              <li>Checking object membership</li>
              <li>Need automatic cleanup</li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-destructive mb-2">Use regular Map/Set when:</h3>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
              <li>Need to iterate over entries</li>
              <li>Need to know the size</li>
              <li>Keys can be primitives</li>
              <li>Need full control over lifecycle</li>
            </ul>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Key Takeaways</h2>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>WeakMap and WeakSet hold weak references to objects</li>
          <li>Entries are automatically garbage collected when objects are removed</li>
          <li>Keys/values must be objects (not primitives)</li>
          <li>Cannot iterate or get size</li>
          <li>Perfect for caching, private data, and metadata</li>
          <li>Prevent memory leaks in long-running applications</li>
        </ul>
      </section>
    </div>
  );
};
