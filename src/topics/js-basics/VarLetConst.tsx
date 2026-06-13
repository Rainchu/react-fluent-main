import { CodeBlock } from "@/components/CodeBlock";
import { InteractivePlayground } from "@/components/InteractivePlayground";

export const VarLetConstContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">var vs let vs const</h2>
        <p className="text-muted-foreground leading-relaxed">
          JavaScript has three ways to declare variables: var (old), let, and const (modern ES6).
          Understanding their differences is crucial for writing clean, bug-free code.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Scope Differences</h3>
        <CodeBlock
          code={`// var is function-scoped
function varTest() {
  var x = 1;
  if (true) {
    var x = 2;  // Same variable!
    console.log(x);  // 2
  }
  console.log(x);  // 2 (modified)
}

// let is block-scoped
function letTest() {
  let y = 1;
  if (true) {
    let y = 2;  // Different variable!
    console.log(y);  // 2
  }
  console.log(y);  // 1 (not modified)
}

varTest();
letTest();`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Hoisting Behavior</h3>
        <CodeBlock
          code={`// var is hoisted and initialized with undefined
console.log(a);  // undefined (no error)
var a = 5;
console.log(a);  // 5

// let is hoisted but NOT initialized (temporal dead zone)
try {
  console.log(b);  // ReferenceError!
  let b = 10;
} catch (e) {
  console.log("Error:", e.message);
}

// const also has temporal dead zone
try {
  console.log(c);  // ReferenceError!
  const c = 15;
} catch (e) {
  console.log("Error:", e.message);
}`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Reassignment</h3>
        <CodeBlock
          code={`// var and let can be reassigned
var x = 1;
x = 2;  // OK
console.log(x);  // 2

let y = 1;
y = 2;  // OK
console.log(y);  // 2

// const cannot be reassigned
const z = 1;
try {
  z = 2;  // TypeError!
} catch (e) {
  console.log("Error:", e.message);
}

// But objects/arrays can be mutated
const person = { name: "Alice" };
person.name = "Bob";  // OK
console.log(person);  // { name: "Bob" }

const numbers = [1, 2, 3];
numbers.push(4);  // OK
console.log(numbers);  // [1, 2, 3, 4]`}
        />
      </section>

      <InteractivePlayground
        initialCode={`// Experiment with var, let, and const
console.log("=== Scope Test ===");
{
  var varVariable = "I'm var";
  let letVariable = "I'm let";
  const constVariable = "I'm const";
}
console.log(varVariable);  // Works (var leaks out)
// console.log(letVariable);  // Uncomment to see error
// console.log(constVariable);  // Uncomment to see error

console.log("\\n=== Reassignment Test ===");
var a = 1;
let b = 2;
const c = 3;

a = 10;  // OK
b = 20;  // OK
// c = 30;  // Uncomment to see error

console.log({ a, b, c });`}
      />

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Best Practices</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>Use const by default</strong> - prevents accidental reassignment</li>
          <li><strong>Use let</strong> when you need to reassign the variable</li>
          <li><strong>Avoid var</strong> - it has confusing scoping rules</li>
          <li>const prevents reassignment but NOT mutation of objects/arrays</li>
          <li>Block scoping (let/const) is more predictable than function scoping (var)</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Quick Reference</h3>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b">
                <th className="text-left p-2">Feature</th>
                <th className="text-left p-2">var</th>
                <th className="text-left p-2">let</th>
                <th className="text-left p-2">const</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              <tr className="border-b">
                <td className="p-2">Scope</td>
                <td className="p-2">Function</td>
                <td className="p-2">Block</td>
                <td className="p-2">Block</td>
              </tr>
              <tr className="border-b">
                <td className="p-2">Reassignable</td>
                <td className="p-2">✅ Yes</td>
                <td className="p-2">✅ Yes</td>
                <td className="p-2">❌ No</td>
              </tr>
              <tr className="border-b">
                <td className="p-2">Hoisted</td>
                <td className="p-2">✅ Yes (initialized)</td>
                <td className="p-2">⚠️ Yes (not initialized)</td>
                <td className="p-2">⚠️ Yes (not initialized)</td>
              </tr>
              <tr>
                <td className="p-2">Modern</td>
                <td className="p-2">❌ No</td>
                <td className="p-2">✅ Yes (ES6)</td>
                <td className="p-2">✅ Yes (ES6)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
