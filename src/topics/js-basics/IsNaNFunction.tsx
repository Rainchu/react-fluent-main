import { CodeBlock } from "@/components/CodeBlock";

export const IsNaNFunctionContent = () => {
  return (
    <div className="space-y-6">
      <section>
        <h2 className="text-2xl font-semibold mb-4">What is isNaN?</h2>
        <p className="text-muted-foreground mb-4">
          The isNaN() function determines whether a value is NaN (Not-a-Number). However, it has
          quirky behavior because it coerces the value to a number first. ES6 introduced Number.isNaN()
          for more reliable checking.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Understanding NaN</h2>
        <CodeBlock
          code={`// NaN stands for "Not-a-Number"
// It's the result of invalid numeric operations

console.log(0 / 0);          // NaN
console.log(parseInt('abc')); // NaN
console.log(Math.sqrt(-1));  // NaN
console.log('hello' * 5);    // NaN

// NaN is a special number type
console.log(typeof NaN); // "number"

// NaN is not equal to anything, including itself!
console.log(NaN === NaN);  // false
console.log(NaN == NaN);   // false`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">isNaN() - The Old Way</h2>
        <CodeBlock
          code={`// isNaN() converts value to number first
console.log(isNaN(NaN));      // true
console.log(isNaN(123));      // false
console.log(isNaN('123'));    // false (converts '123' to 123)
console.log(isNaN('hello'));  // true (converts 'hello' to NaN)
console.log(isNaN(undefined)); // true (converts undefined to NaN)
console.log(isNaN({}));       // true (converts {} to NaN)
console.log(isNaN(true));     // false (converts true to 1)

// Quirky results
console.log(isNaN(''));       // false ('' converts to 0)
console.log(isNaN(' '));      // false (' ' converts to 0)
console.log(isNaN(null));     // false (null converts to 0)
console.log(isNaN([]));       // false ([] converts to 0)

// Problem: isNaN coerces non-numbers!
// It returns true for things that aren't actually NaN`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Number.isNaN() - The Better Way (ES6)</h2>
        <CodeBlock
          code={`// Number.isNaN() does NOT coerce values
// Returns true ONLY if value is actually NaN

console.log(Number.isNaN(NaN));       // true ✅
console.log(Number.isNaN(123));       // false
console.log(Number.isNaN('123'));     // false (string, not NaN)
console.log(Number.isNaN('hello'));   // false (string, not NaN)
console.log(Number.isNaN(undefined)); // false (undefined, not NaN)
console.log(Number.isNaN({}));        // false (object, not NaN)
console.log(Number.isNaN(true));      // false (boolean, not NaN)
console.log(Number.isNaN(''));        // false (string, not NaN)
console.log(Number.isNaN(null));      // false (null, not NaN)

// Much more reliable!
// Only returns true for actual NaN value`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Comparison: isNaN vs Number.isNaN</h2>
        <CodeBlock
          code={`const testValues = [
  NaN, 123, '123', 'hello', undefined, null, true, false, '', ' ', [], {}
];

console.log('Value      | isNaN() | Number.isNaN()');
console.log('-----------|---------|---------------');

testValues.forEach(value => {
  const old = isNaN(value);
  const modern = Number.isNaN(value);
  console.log(\`\${String(value).padEnd(10)} | \${old.toString().padEnd(7)} | \${modern}\`);
});

// Output:
// NaN        | true    | true      ✅ Both correct
// 123        | false   | false     ✅ Both correct
// 123        | false   | false     ✅ Both correct
// hello      | true    | false     ❌ isNaN() coerces
// undefined  | true    | false     ❌ isNaN() coerces
// null       | false   | false     🤔 Both say false
// true       | false   | false     ✅ Both correct
// false      | false   | false     ✅ Both correct
//            | false   | false     ❌ Empty string coerces to 0
//            | false   | false     ❌ Space coerces to 0
//            | false   | false     ❌ Empty array coerces to 0
// [object Object] | true | false   ❌ isNaN() coerces`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Practical Examples</h2>
        <CodeBlock
          code={`// 1. Validate numeric input
function validateNumber(input) {
  const num = Number(input);
  if (Number.isNaN(num)) {
    return 'Invalid number';
  }
  return \`Valid: \${num}\`;
}

console.log(validateNumber('123'));   // "Valid: 123"
console.log(validateNumber('abc'));   // "Invalid number"

// 2. Safe division
function safeDivide(a, b) {
  const result = a / b;
  if (Number.isNaN(result)) {
    return 'Cannot divide';
  }
  return result;
}

console.log(safeDivide(10, 2));  // 5
console.log(safeDivide(0, 0));   // "Cannot divide"

// 3. Parse with validation
function parseWithValidation(str) {
  const num = parseInt(str);
  if (Number.isNaN(num)) {
    return null;
  }
  return num;
}

console.log(parseWithValidation('42'));   // 42
console.log(parseWithValidation('abc'));  // null

// 4. Filter valid numbers
const values = [1, NaN, 2, NaN, 3];
const validNumbers = values.filter(v => !Number.isNaN(v));
console.log(validNumbers); // [1, 2, 3]`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Checking for NaN: Alternative Methods</h2>
        <CodeBlock
          code={`// Method 1: Number.isNaN() (Best)
console.log(Number.isNaN(NaN)); // true

// Method 2: Self-comparison (Works because NaN !== NaN)
function isNaNValue(value) {
  return value !== value;
}
console.log(isNaNValue(NaN)); // true

// Method 3: Object.is() (ES6)
console.log(Object.is(NaN, NaN)); // true
console.log(Object.is(value, NaN)); // true if value is NaN

// Method 4: typeof + isNaN combination
function isActuallyNaN(value) {
  return typeof value === 'number' && isNaN(value);
}
console.log(isActuallyNaN(NaN)); // true
console.log(isActuallyNaN('hello')); // false`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Key Takeaways</h2>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>Use Number.isNaN()</strong> - more reliable than isNaN()</li>
          <li><strong>isNaN() coerces values</strong> - converts to number first</li>
          <li><strong>NaN !== NaN</strong> - only value not equal to itself</li>
          <li><strong>typeof NaN is "number"</strong> - despite the name</li>
          <li><strong>NaN results from invalid operations</strong> - like 0/0 or parseInt('abc')</li>
        </ul>
      </section>
    </div>
  );
};
