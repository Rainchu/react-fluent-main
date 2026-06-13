import { CodeBlock } from "@/components/CodeBlock";
import { InteractivePlayground } from "@/components/InteractivePlayground";

export const CallApplyBindContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">call, apply, bind</h2>
        <p className="text-muted-foreground leading-relaxed">
          These three methods allow you to explicitly set the 'this' context when calling functions.
          call() and apply() invoke the function immediately with a specified 'this' value, while
          bind() creates a new function with 'this' permanently bound. Understanding these is
          crucial for handling 'this' context in callbacks and method borrowing.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">call() - Invoke with Arguments</h3>
        <CodeBlock
          code={`// call() invokes function with specified 'this' and arguments
const person1 = {
  name: 'Alice',
  greet: function(greeting, punctuation) {
    return \`\${greeting}, I'm \${this.name}\${punctuation}\`;
  }
};

const person2 = { name: 'Bob' };

// Call greet with person2 as 'this'
console.log(person1.greet.call(person2, 'Hello', '!'));
// "Hello, I'm Bob!"

// Without call
console.log(person1.greet('Hi', '.'));
// "Hi, I'm Alice."

// Borrowing methods
const numbers = [5, 6, 2, 3, 7];
const max = Math.max.call(null, 5, 6, 2, 3, 7);
console.log(max);  // 7

// Array-like objects
function printArgs() {
  // arguments is array-like, not real array
  const args = Array.prototype.slice.call(arguments);
  console.log('Arguments:', args);
}
printArgs(1, 2, 3);  // Arguments: [1, 2, 3]`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">apply() - Invoke with Array</h3>
        <CodeBlock
          code={`// apply() is like call(), but takes arguments as array
const person = {
  introduce: function(greeting, hobby) {
    return \`\${greeting}! I'm \${this.name} and I like \${hobby}\`;
  }
};

const alice = { name: 'Alice' };
const args = ['Hello', 'coding'];

// Using apply with array of arguments
console.log(person.introduce.apply(alice, args));
// "Hello! I'm Alice and I like coding"

// Useful for variable number of arguments
const numbers = [5, 6, 2, 3, 7];
const max = Math.max.apply(null, numbers);
console.log('Max:', max);  // 7

const min = Math.min.apply(null, numbers);
console.log('Min:', min);  // 2

// Concatenating arrays (old way, before spread)
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
Array.prototype.push.apply(arr1, arr2);
console.log(arr1);  // [1, 2, 3, 4, 5, 6]

// Modern equivalent with spread
const combined = [...arr1, ...arr2];`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">bind() - Create Bound Function</h3>
        <CodeBlock
          code={`// bind() creates new function with permanent 'this' binding
const module = {
  x: 42,
  getX: function() {
    return this.x;
  }
};

// Problem: losing 'this' context
const unboundGetX = module.getX;
console.log(unboundGetX());  // undefined ('this' is global/undefined)

// Solution: bind to preserve context
const boundGetX = module.getX.bind(module);
console.log(boundGetX());  // 42

// Partial application - pre-set arguments
function multiply(a, b) {
  return a * b;
}

const double = multiply.bind(null, 2);  // First arg always 2
console.log(double(5));   // 10
console.log(double(10));  // 20

const triple = multiply.bind(null, 3);
console.log(triple(5));   // 15

// Event handlers
class Button {
  constructor(label) {
    this.label = label;
    this.clickCount = 0;
  }
  
  click() {
    this.clickCount++;
    console.log(\`\${this.label} clicked \${this.clickCount} times\`);
  }
}

const btn = new Button('Submit');
// Without bind, 'this' would be undefined or window
const handler = btn.click.bind(btn);
handler();  // "Submit clicked 1 times"
handler();  // "Submit clicked 2 times"`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Comparing call, apply, bind</h3>
        <CodeBlock
          code={`const obj = { name: 'Test Object' };

function greet(greeting, punctuation) {
  return \`\${greeting}, \${this.name}\${punctuation}\`;
}

// call - arguments individually
console.log(greet.call(obj, 'Hello', '!'));
// "Hello, Test Object!"

// apply - arguments as array
console.log(greet.apply(obj, ['Hi', '.']));
// "Hi, Test Object."

// bind - returns new function
const boundGreet = greet.bind(obj, 'Hey');
console.log(boundGreet('?'));  // "Hey, Test Object?"
console.log(boundGreet('!'));  // "Hey, Test Object!"

// Key differences:
// - call/apply: invoke immediately
// - bind: returns new function
// - call: args individually
// - apply: args as array`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Real-World Use Cases</h3>
        <CodeBlock
          code={`// 1. Method borrowing
const arr = ['a', 'b', 'c'];
const str = 'hello';

// Borrow array methods for string
const chars = Array.prototype.map.call(str, c => c.toUpperCase());
console.log(chars);  // ['H', 'E', 'L', 'L', 'O']

// 2. React class component binding (old pattern)
class OldComponent {
  constructor() {
    this.state = { count: 0 };
    // Bind methods in constructor
    this.handleClick = this.handleClick.bind(this);
  }
  
  handleClick() {
    this.state.count++;
    console.log('Count:', this.state.count);
  }
}

// 3. Function currying
function log(level, message) {
  console.log(\`[\${level}] \${message}\`);
}

const logError = log.bind(null, 'ERROR');
const logWarning = log.bind(null, 'WARNING');
const logInfo = log.bind(null, 'INFO');

logError('Something broke!');      // [ERROR] Something broke!
logWarning('Be careful!');         // [WARNING] Be careful!
logInfo('All systems operational'); // [INFO] All systems operational

// 4. setTimeout with context
class Timer {
  constructor(name) {
    this.name = name;
  }
  
  start() {
    // bind preserves 'this' for setTimeout
    setTimeout(function() {
      console.log(\`Timer \${this.name} finished\`);
    }.bind(this), 1000);
  }
}`}
        />
      </section>

      <InteractivePlayground
        initialCode={`// Practice call, apply, bind
const calculator = {
  value: 0,
  add: function(n) {
    this.value += n;
    return this.value;
  }
};

const obj1 = { value: 100 };
const obj2 = { value: 200 };

console.log("=== Using call ===");
console.log(calculator.add.call(obj1, 50));  // 150
console.log(obj1.value);  // 150

console.log("\\n=== Using apply ===");
// Imagine add took multiple numbers
function addAll() {
  const args = Array.prototype.slice.call(arguments);
  this.value = args.reduce((sum, n) => sum + n, this.value);
  return this.value;
}

console.log(addAll.apply(obj2, [10, 20, 30]));  // 260

console.log("\\n=== Using bind ===");
const addToObj1 = calculator.add.bind(obj1);
console.log(addToObj1(25));  // 175 (150 + 25)
console.log(addToObj1(25));  // 200 (175 + 25)

// Partial application
function multiply(a, b, c) {
  return a * b * c;
}

const multiplyBy2 = multiply.bind(null, 2);
const multiplyBy2And3 = multiply.bind(null, 2, 3);

console.log("\\n=== Partial Application ===");
console.log(multiplyBy2(5, 10));      // 2 * 5 * 10 = 100
console.log(multiplyBy2And3(4));      // 2 * 3 * 4 = 24`}
      />

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Best Practices</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>Use call</strong> when you have individual arguments</li>
          <li><strong>Use apply</strong> when you have an array of arguments</li>
          <li><strong>Use bind</strong> when you need a function to call later</li>
          <li>Arrow functions don't have their own 'this', so these methods don't affect them</li>
          <li>In modern JS, spread operator often replaces apply: Math.max(...array)</li>
          <li>Arrow functions in classes avoid the need for bind</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Quick Reference</h3>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b">
                <th className="text-left p-2">Method</th>
                <th className="text-left p-2">Invokes</th>
                <th className="text-left p-2">Arguments</th>
                <th className="text-left p-2">Returns</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              <tr className="border-b">
                <td className="p-2">call()</td>
                <td className="p-2">✅ Immediately</td>
                <td className="p-2">Individual</td>
                <td className="p-2">Function result</td>
              </tr>
              <tr className="border-b">
                <td className="p-2">apply()</td>
                <td className="p-2">✅ Immediately</td>
                <td className="p-2">Array</td>
                <td className="p-2">Function result</td>
              </tr>
              <tr>
                <td className="p-2">bind()</td>
                <td className="p-2">❌ Later</td>
                <td className="p-2">Individual</td>
                <td className="p-2">New function</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
