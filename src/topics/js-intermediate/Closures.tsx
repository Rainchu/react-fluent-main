import { CodeBlock } from "@/components/CodeBlock";
import { InteractivePlayground } from "@/components/InteractivePlayground";

export const ClosuresContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Closures</h2>
        <p className="text-muted-foreground leading-relaxed">
          A closure is a function that has access to variables from its outer (enclosing) scope,
          even after that outer function has finished executing. Closures are created every time
          a function is created in JavaScript. They're fundamental to many patterns like data
          privacy, callbacks, and higher-order functions.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Basic Closure Example</h3>
        <CodeBlock
          code={`// Inner function has access to outer function's variables
function outer() {
  const message = "Hello from outer!";
  
  function inner() {
    console.log(message);  // Can access 'message'
  }
  
  return inner;
}

const myFunction = outer();
myFunction();  // "Hello from outer!" - still has access!

// Even though outer() finished, inner() remembers 'message'`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Private Variables Pattern</h3>
        <CodeBlock
          code={`// Closures enable data privacy
function createCounter() {
  let count = 0;  // Private variable
  
  return {
    increment: function() {
      count++;
      return count;
    },
    decrement: function() {
      count--;
      return count;
    },
    getCount: function() {
      return count;
    }
  };
}

const counter = createCounter();
console.log(counter.increment());  // 1
console.log(counter.increment());  // 2
console.log(counter.decrement());  // 1
console.log(counter.getCount());   // 1

// Can't access count directly
console.log(counter.count);  // undefined - private!`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Function Factory Pattern</h3>
        <CodeBlock
          code={`// Create customized functions using closures
function createMultiplier(multiplier) {
  return function(number) {
    return number * multiplier;
  };
}

const double = createMultiplier(2);
const triple = createMultiplier(3);
const quadruple = createMultiplier(4);

console.log(double(5));      // 10
console.log(triple(5));      // 15
console.log(quadruple(5));   // 20

// Each function "remembers" its own multiplier

// Greeting generator
function createGreeter(greeting) {
  return function(name) {
    return \`\${greeting}, \${name}!\`;
  };
}

const sayHello = createGreeter("Hello");
const sayHi = createGreeter("Hi");
console.log(sayHello("Alice"));  // "Hello, Alice!"
console.log(sayHi("Bob"));       // "Hi, Bob!"`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Closures in Loops</h3>
        <CodeBlock
          code={`// Common closure pitfall with var
console.log("=== Problem with var ===");
for (var i = 0; i < 3; i++) {
  setTimeout(function() {
    console.log(i);  // All print 3! (var is function-scoped)
  }, 100);
}

// Solution 1: Use let (block-scoped)
console.log("\\n=== Solution with let ===");
for (let i = 0; i < 3; i++) {
  setTimeout(function() {
    console.log(i);  // Prints 0, 1, 2 correctly
  }, 100);
}

// Solution 2: IIFE to capture value
console.log("\\n=== Solution with IIFE ===");
for (var i = 0; i < 3; i++) {
  (function(index) {
    setTimeout(function() {
      console.log(index);  // Prints 0, 1, 2
    }, 100);
  })(i);
}`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Practical Use Cases</h3>
        <CodeBlock
          code={`// 1. Event handlers with context
function setupButtons() {
  const buttons = ['Submit', 'Cancel', 'Delete'];
  
  buttons.forEach((label, index) => {
    // Each handler remembers its own label and index
    const handler = function() {
      console.log(\`Button \${index}: \${label} clicked\`);
    };
    // In real app: button.addEventListener('click', handler);
    console.log(\`Handler created for: \${label}\`);
  });
}

setupButtons();

// 2. Memoization (caching)
function createCache() {
  const cache = {};  // Private cache
  
  return function(key, value) {
    if (value !== undefined) {
      cache[key] = value;
      return value;
    }
    return cache[key];
  };
}

const myCache = createCache();
myCache('user1', { name: 'Alice' });
console.log(myCache('user1'));  // { name: 'Alice' }

// 3. Module pattern
const calculator = (function() {
  let result = 0;  // Private
  
  return {
    add: (n) => { result += n; return result; },
    subtract: (n) => { result -= n; return result; },
    reset: () => { result = 0; return result; },
    getResult: () => result
  };
})();

calculator.add(10);
calculator.subtract(3);
console.log(calculator.getResult());  // 7`}
        />
      </section>

      <InteractivePlayground
        initialCode={`// Experiment with closures
console.log("=== Counter with Closure ===");
function makeCounter(start = 0) {
  let count = start;
  
  return {
    increment() {
      count++;
      console.log(\`Count: \${count}\`);
      return count;
    },
    decrement() {
      count--;
      console.log(\`Count: \${count}\`);
      return count;
    },
    reset() {
      count = start;
      console.log(\`Reset to: \${count}\`);
      return count;
    }
  };
}

const counter1 = makeCounter(0);
const counter2 = makeCounter(100);

counter1.increment();  // 1
counter1.increment();  // 2
counter2.increment();  // 101
counter1.decrement();  // 1

console.log("\\n=== Function Factory ===");
function power(exponent) {
  return function(base) {
    return Math.pow(base, exponent);
  };
}

const square = power(2);
const cube = power(3);
console.log("5 squared:", square(5));   // 25
console.log("5 cubed:", cube(5));       // 125`}
      />

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Key Takeaways</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Closures let inner functions access outer function variables</li>
          <li>Created automatically when functions are defined</li>
          <li>Persist even after outer function completes</li>
          <li>Enable data privacy and encapsulation</li>
          <li>Useful for callbacks, event handlers, and function factories</li>
          <li>Be careful with closures in loops (use let or IIFE)</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Common Interview Questions</h3>
        <div className="bg-card border border-border rounded-lg p-6 space-y-3">
          <div>
            <strong className="text-foreground">Q: What is a closure?</strong>
            <p className="text-muted-foreground">A function that retains access to variables from its outer scope.</p>
          </div>
          <div>
            <strong className="text-foreground">Q: Why are closures useful?</strong>
            <p className="text-muted-foreground">Data privacy, function factories, callbacks with context.</p>
          </div>
          <div>
            <strong className="text-foreground">Q: When are closures created?</strong>
            <p className="text-muted-foreground">Every time a function is created in JavaScript.</p>
          </div>
        </div>
      </section>
    </div>
  );
};
