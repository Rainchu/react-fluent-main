import { CodeBlock } from "@/components/CodeBlock";

export const TypeofOperatorContent = () => {
  return (
    <div className="space-y-6">
      <section>
        <h2 className="text-2xl font-semibold mb-4">What is typeof?</h2>
        <p className="text-muted-foreground mb-4">
          The typeof operator returns a string indicating the type of a variable or expression.
          It's useful for type checking and validation in JavaScript.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Basic Usage</h2>
        <CodeBlock
          code={`// Syntax
typeof operand
typeof(operand)

// Examples
console.log(typeof 42);        // "number"
console.log(typeof "hello");   // "string"
console.log(typeof true);      // "boolean"
console.log(typeof undefined); // "undefined"
console.log(typeof function(){}); // "function"
console.log(typeof {});        // "object"
console.log(typeof []);        // "object"
console.log(typeof null);      // "object" (historical bug)`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">All Possible Return Values</h2>
        <CodeBlock
          code={`// 1. "string"
console.log(typeof "text");
console.log(typeof 'text');
console.log(typeof \`text\`);

// 2. "number"
console.log(typeof 42);
console.log(typeof 3.14);
console.log(typeof NaN);       // "number" (Not a Number is still number type!)
console.log(typeof Infinity);

// 3. "boolean"
console.log(typeof true);
console.log(typeof false);

// 4. "undefined"
console.log(typeof undefined);
let x;
console.log(typeof x);

// 5. "object"
console.log(typeof {});
console.log(typeof []);
console.log(typeof null);      // Bug in JavaScript!
console.log(typeof new Date());

// 6. "function"
console.log(typeof function() {});
console.log(typeof class {});
console.log(typeof Math.sin);

// 7. "symbol"
console.log(typeof Symbol());
console.log(typeof Symbol('id'));

// 8. "bigint"
console.log(typeof 10n);
console.log(typeof BigInt(10));`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Common Gotchas</h2>
        <CodeBlock
          code={`// 1. typeof null returns "object" (JavaScript bug)
console.log(typeof null); // "object" ❌
// Correct way to check for null:
console.log(value === null); // ✅

// 2. typeof NaN returns "number"
console.log(typeof NaN); // "number"
// Use isNaN() instead:
console.log(isNaN(NaN)); // true

// 3. typeof array returns "object"
console.log(typeof []); // "object"
// Use Array.isArray() instead:
console.log(Array.isArray([])); // true

// 4. typeof doesn't work with undeclared variables
try {
  console.log(nonExistentVar); // ReferenceError
} catch (e) {
  console.log('Variable not declared');
}
// But typeof returns "undefined" without error:
console.log(typeof nonExistentVar); // "undefined"`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Practical Use Cases</h2>
        <CodeBlock
          code={`// 1. Type checking before operations
function double(value) {
  if (typeof value !== 'number') {
    throw new Error('Value must be a number');
  }
  return value * 2;
}

// 2. Checking if function exists
if (typeof myFunction === 'function') {
  myFunction();
}

// 3. Feature detection
if (typeof localStorage !== 'undefined') {
  localStorage.setItem('key', 'value');
}

// 4. Type guards in conditionals
function process(value) {
  if (typeof value === 'string') {
    return value.toUpperCase();
  } else if (typeof value === 'number') {
    return value * 2;
  }
  return value;
}

// 5. Default values
function greet(name) {
  if (typeof name === 'undefined') {
    name = 'Guest';
  }
  return \`Hello, \${name}!\`;
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Better Type Checking Methods</h2>
        <CodeBlock
          code={`// For null
const isNull = value => value === null;

// For array
const isArray = value => Array.isArray(value);

// For plain object
const isObject = value => 
  value !== null && typeof value === 'object' && !Array.isArray(value);

// For date
const isDate = value => value instanceof Date;

// For function
const isFunction = value => typeof value === 'function';

// Comprehensive type check
function getType(value) {
  if (value === null) return 'null';
  if (Array.isArray(value)) return 'array';
  if (value instanceof Date) return 'date';
  return typeof value;
}

console.log(getType(null));        // "null"
console.log(getType([]));          // "array"
console.log(getType(new Date()));  // "date"
console.log(getType(42));          // "number"`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Key Takeaways</h2>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>typeof returns a string</strong> - one of 8 possible values</li>
          <li><strong>typeof null is "object"</strong> - this is a JavaScript bug</li>
          <li><strong>typeof NaN is "number"</strong> - use isNaN() to check</li>
          <li><strong>typeof array is "object"</strong> - use Array.isArray()</li>
          <li><strong>Safe for undeclared variables</strong> - returns "undefined"</li>
        </ul>
      </section>
    </div>
  );
};
