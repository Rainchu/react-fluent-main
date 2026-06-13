import { CodeBlock } from "@/components/CodeBlock";
import { InteractivePlayground } from "@/components/InteractivePlayground";

export const NullUndefinedContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">null vs undefined</h2>
        <p className="text-muted-foreground leading-relaxed">
          Both null and undefined represent "no value" in JavaScript, but they're used differently.
          undefined means a variable has been declared but not assigned a value, while null is an
          intentional assignment indicating "no value" or "empty". Understanding this distinction
          helps write clearer, more intentional code.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">undefined</h3>
        <CodeBlock
          code={`// undefined is JavaScript's default "no value"

// 1. Variable declared but not assigned
let x;
console.log(x);  // undefined

// 2. Function with no return statement
function doSomething() {
  // no return
}
console.log(doSomething());  // undefined

// 3. Accessing non-existent object property
const person = { name: "Alice" };
console.log(person.age);  // undefined

// 4. Function parameter not provided
function greet(name) {
  console.log(name);  // undefined if not passed
}
greet();  // logs: undefined

// 5. Array element that doesn't exist
const arr = [1, 2, 3];
console.log(arr[10]);  // undefined`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">null</h3>
        <CodeBlock
          code={`// null is an intentional "no value" assignment

// 1. Explicitly set to "no value"
let selectedUser = null;  // intentionally empty
console.log(selectedUser);  // null

// 2. Reset a variable
let currentTask = "Write code";
currentTask = null;  // clear it intentionally
console.log(currentTask);  // null

// 3. API returns null for "not found"
const findUser = (id) => {
  // user not found
  return null;
};

// 4. Initialize before assignment
let cachedData = null;
if (shouldFetchData) {
  cachedData = fetchData();
}

// 5. DOM queries return null when not found
const element = document.getElementById('nonexistent');
console.log(element);  // null`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Comparing null and undefined</h3>
        <CodeBlock
          code={`// Type checking
console.log(typeof undefined);  // "undefined"
console.log(typeof null);       // "object" (historical bug!)

// Equality comparison
console.log(undefined == null);   // true (loose equality)
console.log(undefined === null);  // false (strict equality)

// Truthiness - both are falsy
if (!undefined) console.log("undefined is falsy");  // runs
if (!null) console.log("null is falsy");            // runs

// Converting to boolean
console.log(Boolean(undefined));  // false
console.log(Boolean(null));       // false

// Converting to number
console.log(Number(undefined));   // NaN
console.log(Number(null));        // 0

// Converting to string
console.log(String(undefined));   // "undefined"
console.log(String(null));        // "null"`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Common Patterns</h3>
        <CodeBlock
          code={`// Default values with undefined
function greet(name = "Guest") {  // default if undefined
  return \`Hello, \${name}!\`;
}
console.log(greet());          // "Hello, Guest!"
console.log(greet(undefined)); // "Hello, Guest!"
console.log(greet(null));      // "Hello, null!" (null is a value!)

// Checking for null/undefined
const value = null;

// Check for null specifically
if (value === null) {
  console.log("value is null");
}

// Check for undefined specifically
if (value === undefined) {
  console.log("value is undefined");
}

// Check for both (either null or undefined)
if (value == null) {  // loose equality catches both!
  console.log("value is null or undefined");
}

// Nullish coalescing operator (??)
const user = null;
const username = user ?? "Anonymous";  // "Anonymous"
console.log(username);`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Optional Chaining</h3>
        <CodeBlock
          code={`// Safely access nested properties
const user = {
  name: "Alice",
  address: null
};

// Old way - verbose checks
const city1 = user && user.address && user.address.city;
console.log(city1);  // undefined

// Modern way - optional chaining
const city2 = user?.address?.city;
console.log(city2);  // undefined (no error!)

// Works with arrays
const users = null;
console.log(users?.[0]?.name);  // undefined (safe)

// Works with functions
const obj = {
  method: null
};
console.log(obj.method?.());  // undefined (doesn't throw)`}
        />
      </section>

      <InteractivePlayground
        initialCode={`// Experiment with null and undefined
console.log("=== undefined Examples ===");
let notAssigned;
console.log("Declared but not assigned:", notAssigned);

function noReturn() {}
console.log("Function with no return:", noReturn());

const obj = { name: "Bob" };
console.log("Non-existent property:", obj.age);

console.log("\\n=== null Examples ===");
let intentionallyEmpty = null;
console.log("Explicitly set to null:", intentionallyEmpty);

console.log("\\n=== Comparisons ===");
console.log("undefined == null:", undefined == null);
console.log("undefined === null:", undefined === null);
console.log("typeof undefined:", typeof undefined);
console.log("typeof null:", typeof null);

console.log("\\n=== Nullish Coalescing ===");
const value1 = null ?? "default";
const value2 = undefined ?? "default";
const value3 = 0 ?? "default";  // 0 is NOT null/undefined!
console.log({ value1, value2, value3 });`}
      />

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Best Practices</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>Use undefined</strong> for uninitialized or missing values</li>
          <li><strong>Use null</strong> when you want to explicitly represent "no value"</li>
          <li><strong>Never assign undefined</strong> - let JavaScript handle it</li>
          <li><strong>Use == null</strong> to check for both null and undefined</li>
          <li><strong>Use optional chaining (?.)</strong> for safe property access</li>
          <li><strong>Use nullish coalescing (??)</strong> for default values</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Quick Comparison</h3>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b">
                <th className="text-left p-2">Feature</th>
                <th className="text-left p-2">undefined</th>
                <th className="text-left p-2">null</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              <tr className="border-b">
                <td className="p-2">Type</td>
                <td className="p-2">undefined</td>
                <td className="p-2">object (bug)</td>
              </tr>
              <tr className="border-b">
                <td className="p-2">Meaning</td>
                <td className="p-2">Not assigned</td>
                <td className="p-2">Intentionally empty</td>
              </tr>
              <tr className="border-b">
                <td className="p-2">Default value</td>
                <td className="p-2">✅ Yes</td>
                <td className="p-2">❌ No</td>
              </tr>
              <tr className="border-b">
                <td className="p-2">Assigned by JS</td>
                <td className="p-2">✅ Yes</td>
                <td className="p-2">❌ No</td>
              </tr>
              <tr>
                <td className="p-2">Explicit assignment</td>
                <td className="p-2">❌ Avoid</td>
                <td className="p-2">✅ OK</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
