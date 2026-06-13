import { CodeBlock } from "@/components/CodeBlock";
import { InteractivePlayground } from "@/components/InteractivePlayground";

export const EqualityOperatorsContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">== vs === (Equality Operators)</h2>
        <p className="text-muted-foreground leading-relaxed">
          JavaScript has two equality operators: == (loose equality) and === (strict equality).
          The key difference is that == performs type coercion before comparison, while === 
          checks both value and type without conversion. Understanding this distinction is crucial
          for writing predictable code and avoiding subtle bugs.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Loose Equality (==)</h3>
        <CodeBlock
          code={`// == converts types before comparing
console.log(5 == "5");        // true (string "5" converted to number)
console.log(0 == false);      // true (false converted to 0)
console.log(null == undefined); // true (special case)
console.log("" == 0);         // true (empty string to 0)
console.log("1" == true);     // true (both become 1)

// Unexpected behaviors
console.log("0" == false);    // true
console.log([1] == 1);        // true (array converted to string "1")
console.log([1,2] == "1,2");  // true`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Strict Equality (===)</h3>
        <CodeBlock
          code={`// === checks value AND type, no conversion
console.log(5 === "5");        // false (different types)
console.log(0 === false);      // false (number vs boolean)
console.log(null === undefined); // false (different types)
console.log("" === 0);         // false
console.log("1" === true);     // false

// Same type, same value = true
console.log(5 === 5);          // true
console.log("hello" === "hello"); // true
console.log(true === true);    // true

// Works as expected
console.log(42 === 42);        // true
console.log("test" === "test"); // true`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Type Coercion Examples</h3>
        <CodeBlock
          code={`// String to Number
console.log("42" == 42);       // true (string converted)
console.log("42" === 42);      // false (no conversion)

// Boolean to Number
console.log(true == 1);        // true (true → 1)
console.log(true === 1);       // false (different types)

// Null and Undefined
console.log(null == undefined);  // true (special rule)
console.log(null === undefined); // false (different types)

// Objects and Primitives
const obj = { value: 42 };
console.log(obj == 42);        // false
console.log(obj === 42);       // false

// Arrays
console.log([1,2] == "1,2");   // true (array → string)
console.log([1,2] === "1,2");  // false`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Inequality Operators</h3>
        <CodeBlock
          code={`// != (loose inequality) - with type coercion
console.log(5 != "5");         // false (converts to same value)
console.log(5 != 10);          // true

// !== (strict inequality) - no type coercion
console.log(5 !== "5");        // true (different types)
console.log(5 !== 10);         // true
console.log(5 !== 5);          // false

// Best practice: use !== for consistency
const userInput = "0";
if (userInput !== 0) {
  console.log("Not the number zero"); // This runs!
}`}
        />
      </section>

      <InteractivePlayground
        initialCode={`// Experiment with == vs ===
console.log("=== Loose Equality (==) ===");
console.log("5 == 5:", 5 == 5);
console.log("5 == '5':", 5 == "5");
console.log("0 == false:", 0 == false);
console.log("null == undefined:", null == undefined);
console.log("'' == 0:", "" == 0);

console.log("\\n=== Strict Equality (===) ===");
console.log("5 === 5:", 5 === 5);
console.log("5 === '5':", 5 === "5");
console.log("0 === false:", 0 === false);
console.log("null === undefined:", null === undefined);
console.log("'' === 0:", "" === 0);

console.log("\\n=== Real World Example ===");
const formValue = "123";
const numericId = 123;

console.log("Using ==:", formValue == numericId);  // true
console.log("Using ===:", formValue === numericId); // false

// Which one is safer? Try === always!`}
      />

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Best Practices</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>Always use ===</strong> unless you have a specific reason for ==</li>
          <li><strong>Avoid ==</strong> to prevent unexpected type coercion bugs</li>
          <li><strong>Use !== instead of !=</strong> for consistency</li>
          <li>ESLint has rules to enforce === usage</li>
          <li>Most modern codebases ban == in their style guides</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Common Gotchas</h3>
        <div className="bg-card border border-border rounded-lg p-6 space-y-3">
          <div>
            <strong className="text-destructive">Dangerous:</strong>
            <CodeBlock code={`if (x == true) { /* might not work as expected */ }`} />
          </div>
          <div>
            <strong className="text-success">Safe:</strong>
            <CodeBlock code={`if (x === true) { /* explicit check */ }
// Or just:
if (x) { /* truthy check */ }`} />
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Quick Reference</h3>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b">
                <th className="text-left p-2">Operator</th>
                <th className="text-left p-2">Type Coercion</th>
                <th className="text-left p-2">Checks Type</th>
                <th className="text-left p-2">Recommended</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              <tr className="border-b">
                <td className="p-2">==</td>
                <td className="p-2">✅ Yes</td>
                <td className="p-2">❌ No</td>
                <td className="p-2">❌ Avoid</td>
              </tr>
              <tr className="border-b">
                <td className="p-2">===</td>
                <td className="p-2">❌ No</td>
                <td className="p-2">✅ Yes</td>
                <td className="p-2">✅ Use this</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
