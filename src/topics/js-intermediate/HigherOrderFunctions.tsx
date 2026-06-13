import { CodeBlock } from "@/components/CodeBlock";
import { InteractivePlayground } from "@/components/InteractivePlayground";

export const HigherOrderFunctionsContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">What are Higher-Order Functions?</h2>
        <p className="text-muted-foreground leading-relaxed">
          A higher-order function is a function that either takes one or more functions as arguments, 
          or returns a function as its result. They're powerful tools for creating reusable and composable code.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Functions as Arguments</h3>
        <CodeBlock
          code={`// Higher-order function that takes a function
function repeat(n, action) {
  for (let i = 0; i < n; i++) {
    action(i);
  }
}

repeat(3, console.log);
// Output: 0, 1, 2

repeat(3, (i) => {
  console.log('Iteration:', i);
});
// Output: Iteration: 0, Iteration: 1, Iteration: 2`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Functions Returning Functions</h3>
        <CodeBlock
          code={`// Function that returns a function
function multiplyBy(factor) {
  return function(number) {
    return number * factor;
  };
}

const double = multiplyBy(2);
const triple = multiplyBy(3);

console.log(double(5));  // 10
console.log(triple(5));  // 15

// Arrow function version
const power = (exponent) => (base) => {
  return Math.pow(base, exponent);
};

const square = power(2);
const cube = power(3);

console.log(square(4));  // 16
console.log(cube(3));    // 27`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Built-in Higher-Order Functions</h3>
        <CodeBlock
          code={`const numbers = [1, 2, 3, 4, 5];

// map() - transforms each element
const doubled = numbers.map(n => n * 2);
console.log(doubled); // [2, 4, 6, 8, 10]

// filter() - selects elements
const evens = numbers.filter(n => n % 2 === 0);
console.log(evens); // [2, 4]

// reduce() - combines elements
const sum = numbers.reduce((acc, n) => acc + n, 0);
console.log(sum); // 15

// forEach() - performs action on each
numbers.forEach(n => console.log(n * n));

// find() - finds first matching element
const found = numbers.find(n => n > 3);
console.log(found); // 4`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Practical Examples</h3>
        <CodeBlock
          code={`// 1. Creating validators
function createValidator(regex, message) {
  return function(value) {
    if (!regex.test(value)) {
      return message;
    }
    return null;
  };
}

const emailValidator = createValidator(
  /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/,
  'Invalid email'
);

console.log(emailValidator('test@example.com')); // null (valid)
console.log(emailValidator('invalid'));          // "Invalid email"

// 2. Function composition
function compose(...functions) {
  return function(value) {
    return functions.reduceRight((acc, fn) => fn(acc), value);
  };
}

const addOne = x => x + 1;
const double = x => x * 2;
const square = x => x * x;

const calculate = compose(square, double, addOne);
console.log(calculate(3)); // ((3 + 1) * 2)^2 = 64`}
        />
      </section>

      <InteractivePlayground
        initialCode={`// Try higher-order functions!
function greaterThan(n) {
  return function(m) {
    return m > n;
  };
}

const greaterThan10 = greaterThan(10);
console.log(greaterThan10(11)); // true
console.log(greaterThan10(9));  // false

// Create a logger wrapper
function withLogging(fn) {
  return function(...args) {
    console.log('Calling with:', args);
    const result = fn(...args);
    console.log('Result:', result);
    return result;
  };
}

const add = (a, b) => a + b;
const loggedAdd = withLogging(add);
loggedAdd(2, 3);`}
      />

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Key Takeaways</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Higher-order functions accept or return functions</li>
          <li>Enable powerful abstraction and reusability</li>
          <li>map, filter, reduce are common examples</li>
          <li>Perfect for creating specialized functions</li>
          <li>Core concept in functional programming</li>
        </ul>
      </section>
    </div>
  );
};
