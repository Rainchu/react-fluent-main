import { CodeBlock } from "@/components/CodeBlock";
import { InteractivePlayground } from "@/components/InteractivePlayground";

export const IIFEContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">What is an IIFE?</h2>
        <p className="text-muted-foreground leading-relaxed">
          IIFE stands for Immediately Invoked Function Expression. It's a function that runs as soon 
          as it's defined. IIFEs are useful for creating private scope and avoiding global namespace pollution.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Basic Syntax</h3>
        <CodeBlock
          code={`// IIFE Syntax
(function() {
  console.log('This runs immediately!');
})();

// With arrow function
(() => {
  console.log('Arrow IIFE!');
})();

// IIFE with parameters
(function(name) {
  console.log('Hello, ' + name);
})('Alice');`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Why Use IIFE?</h3>
        <CodeBlock
          code={`// Without IIFE - pollutes global scope
var counter = 0;
function increment() {
  counter++;
}

// With IIFE - private scope
var counter = (function() {
  var count = 0; // Private variable
  return {
    increment: function() {
      count++;
      return count;
    },
    decrement: function() {
      count--;
      return count;
    },
    get: function() {
      return count;
    }
  };
})();

console.log(counter.increment()); // 1
console.log(counter.increment()); // 2
console.log(counter.get());       // 2
console.log(counter.count);       // undefined (private!)`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">IIFE with Return Value</h3>
        <CodeBlock
          code={`// IIFE that returns a value
const result = (function(a, b) {
  return a + b;
})(5, 10);

console.log(result); // 15

// Module pattern with IIFE
const calculator = (function() {
  // Private variables
  const pi = 3.14159;
  
  // Private function
  function square(x) {
    return x * x;
  }
  
  // Public API
  return {
    add: (a, b) => a + b,
    multiply: (a, b) => a * b,
    circleArea: (r) => pi * square(r)
  };
})();

console.log(calculator.add(2, 3));        // 5
console.log(calculator.circleArea(10));   // 314.159
console.log(calculator.pi);               // undefined`}
        />
      </section>

      <InteractivePlayground
        initialCode={`// Try IIFE yourself!
// Create a counter with IIFE
const myCounter = (function() {
  let count = 0;
  
  return {
    increment: function() {
      count++;
      console.log('Count:', count);
      return count;
    },
    reset: function() {
      count = 0;
      console.log('Reset to:', count);
    }
  };
})();

myCounter.increment();
myCounter.increment();
myCounter.increment();
myCounter.reset();

// Try creating your own IIFE module!`}
      />

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Key Takeaways</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>IIFE creates private scope immediately</li>
          <li>Prevents global namespace pollution</li>
          <li>Commonly used for module pattern</li>
          <li>Variables inside IIFE are private</li>
          <li>Can return values or objects</li>
        </ul>
      </section>
    </div>
  );
};
