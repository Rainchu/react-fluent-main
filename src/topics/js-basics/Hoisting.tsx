import { CodeBlock } from "@/components/CodeBlock";
import { InteractivePlayground } from "@/components/InteractivePlayground";

export const HoistingContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">What is Hoisting?</h2>
        <p className="text-muted-foreground leading-relaxed">
          Hoisting is JavaScript's default behavior of moving declarations to the top of their scope
          before code execution. This means you can use variables and functions before they are declared.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Function Hoisting</h3>
        <CodeBlock
          code={`// Function declarations are fully hoisted
sayHello();  // Works! Outputs: "Hello!"

function sayHello() {
  console.log("Hello!");
}

// This is what JavaScript "sees":
// function sayHello() { console.log("Hello!"); }
// sayHello();

// But function expressions are NOT hoisted
try {
  sayGoodbye();  // TypeError: sayGoodbye is not a function
} catch (e) {
  console.log("Error:", e.message);
}

const sayGoodbye = function() {
  console.log("Goodbye!");
};`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Variable Hoisting with var</h3>
        <CodeBlock
          code={`// Variables declared with var are hoisted
console.log(x);  // undefined (not an error!)
var x = 5;
console.log(x);  // 5

// JavaScript interprets it as:
// var x;
// console.log(x);  // undefined
// x = 5;
// console.log(x);  // 5

// Another example
function example() {
  console.log(message);  // undefined
  var message = "Hello";
  console.log(message);  // "Hello"
}

example();`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">let and const Hoisting (Temporal Dead Zone)</h3>
        <CodeBlock
          code={`// let and const ARE hoisted, but with a "temporal dead zone"
try {
  console.log(a);  // ReferenceError!
  let a = 10;
} catch (e) {
  console.log("Error with let:", e.message);
}

try {
  console.log(b);  // ReferenceError!
  const b = 20;
} catch (e) {
  console.log("Error with const:", e.message);
}

// The temporal dead zone is the time between
// entering scope and the actual declaration
{
  // TDZ starts
  console.log("Before declaration");
  // accessing 'x' here would throw error
  
  let x = 5;  // TDZ ends
  console.log(x);  // 5 - now it's safe
}`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Class Hoisting</h3>
        <CodeBlock
          code={`// Classes are NOT hoisted like function declarations
try {
  const dog = new Dog("Buddy");  // ReferenceError!
} catch (e) {
  console.log("Error:", e.message);
}

class Dog {
  constructor(name) {
    this.name = name;
  }
}

// Correct way: declare before use
const cat = new Dog("Whiskers");
console.log(cat.name);  // "Whiskers"`}
        />
      </section>

      <InteractivePlayground
        initialCode={`// Experiment with hoisting
console.log("=== Function Hoisting ===");
greet();  // Try this - it works!

function greet() {
  console.log("Hello from hoisted function!");
}

console.log("\\n=== Variable Hoisting ===");
console.log(myVar);  // undefined
var myVar = "I'm hoisted!";
console.log(myVar);  // "I'm hoisted!"

console.log("\\n=== Temporal Dead Zone ===");
try {
  console.log(myLet);  // This will error
  let myLet = "Can't access before declaration";
} catch (e) {
  console.log("TDZ Error:", e.message);
}

// Now declare and use it properly
let myLet = "Now it works!";
console.log(myLet);`}
      />

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Best Practices</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>Always declare before use</strong> - even though hoisting exists, don't rely on it</li>
          <li><strong>Use const and let</strong> instead of var - they help catch errors early</li>
          <li><strong>Declare functions at the top</strong> of their scope for clarity</li>
          <li>Be aware of hoisting when debugging unexpected behavior</li>
          <li>Function declarations are fully hoisted, function expressions are not</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Hoisting Summary</h3>
        <div className="bg-card border border-border rounded-lg p-6 space-y-3">
          <div>
            <strong className="text-success">✅ Fully Hoisted:</strong>
            <p className="text-muted-foreground">Function declarations - can use before declaration</p>
          </div>
          <div>
            <strong className="text-warning">⚠️ Partially Hoisted:</strong>
            <p className="text-muted-foreground">var - hoisted but initialized as undefined</p>
          </div>
          <div>
            <strong className="text-destructive">❌ Not Accessible Before Declaration:</strong>
            <p className="text-muted-foreground">let, const, classes - temporal dead zone</p>
          </div>
        </div>
      </section>
    </div>
  );
};
