import { CodeBlock } from "@/components/CodeBlock";

export const DataTypesContent = () => {
  return (
    <div className="space-y-6">
      <section>
        <h2 className="text-2xl font-semibold mb-4">JavaScript Data Types</h2>
        <p className="text-muted-foreground mb-4">
          JavaScript has 8 data types: 7 primitive types and 1 reference type (Object).
          Understanding these is fundamental to working with JavaScript.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Primitive Types</h2>
        <CodeBlock
          code={`// 1. String - text data
const name = "Alice";
const greeting = 'Hello';
const template = \`Hi \${name}\`;

// 2. Number - integers and decimals
const age = 25;
const price = 19.99;
const negative = -10;
const infinity = Infinity;

// 3. Boolean - true or false
const isActive = true;
const hasAccess = false;

// 4. Undefined - variable declared but not assigned
let notAssigned;
console.log(notAssigned); // undefined

// 5. Null - intentional absence of value
const emptyValue = null;

// 6. Symbol - unique identifier
const id = Symbol('id');
const id2 = Symbol('id');
console.log(id === id2); // false (always unique)

// 7. BigInt - large integers
const bigNumber = 9007199254740991n;
const anotherBig = BigInt(9007199254740991);`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Reference Type (Object)</h2>
        <CodeBlock
          code={`// 8. Object - collections of key-value pairs
const person = {
  name: "Alice",
  age: 25
};

// Arrays are objects
const numbers = [1, 2, 3];
console.log(typeof numbers); // "object"

// Functions are objects
function greet() {
  return "Hello";
}
console.log(typeof greet); // "function"

// Dates are objects
const now = new Date();
console.log(typeof now); // "object"`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Checking Data Types</h2>
        <CodeBlock
          code={`console.log(typeof "text");      // "string"
console.log(typeof 42);          // "number"
console.log(typeof true);        // "boolean"
console.log(typeof undefined);   // "undefined"
console.log(typeof null);        // "object" (JavaScript quirk!)
console.log(typeof Symbol());    // "symbol"
console.log(typeof 10n);         // "bigint"
console.log(typeof {});          // "object"
console.log(typeof []);          // "object"
console.log(typeof function(){}); // "function"

// Better way to check for null
console.log(null === null); // true

// Check if array
console.log(Array.isArray([])); // true`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Type Conversion</h2>
        <CodeBlock
          code={`// String conversion
String(123);        // "123"
String(true);       // "true"

// Number conversion
Number("123");      // 123
Number("123abc");   // NaN
Number(true);       // 1
Number(false);      // 0

// Boolean conversion
Boolean(1);         // true
Boolean(0);         // false
Boolean("");        // false
Boolean("text");    // true
Boolean(null);      // false
Boolean(undefined); // false`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Key Takeaways</h2>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>Primitives are immutable</strong> - values cannot be changed</li>
          <li><strong>Objects are mutable</strong> - properties can be modified</li>
          <li><strong>typeof null returns "object"</strong> - historical JavaScript bug</li>
          <li><strong>Use typeof to check types</strong> - except for null and arrays</li>
          <li><strong>Symbols are always unique</strong> - even with same description</li>
        </ul>
      </section>
    </div>
  );
};
