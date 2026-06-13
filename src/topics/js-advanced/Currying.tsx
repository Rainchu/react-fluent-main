import { CodeBlock } from "@/components/CodeBlock";
import { InteractivePlayground } from "@/components/InteractivePlayground";

export const CurryingContent = () => {
  return (
    <div className="space-y-6">
      <section>
        <h2 className="text-2xl font-semibold mb-4">What is Currying?</h2>
        <p className="text-muted-foreground mb-4">
          Currying is a functional programming technique where a function with multiple arguments 
          is transformed into a sequence of functions, each taking a single argument. Instead of 
          taking all arguments at once, a curried function takes the first argument and returns 
          a new function that takes the next argument, and so on.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Basic Example</h2>
        <CodeBlock
          code={`// Regular function
function add(a, b, c) {
  return a + b + c;
}
console.log(add(1, 2, 3)); // 6

// Curried function
function curriedAdd(a) {
  return function(b) {
    return function(c) {
      return a + b + c;
    }
  }
}
console.log(curriedAdd(1)(2)(3)); // 6

// With arrow functions
const curriedAddArrow = a => b => c => a + b + c;
console.log(curriedAddArrow(1)(2)(3)); // 6`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Practical Use Cases</h2>
        <CodeBlock
          code={`// Creating specialized functions
const multiply = x => y => x * y;

const double = multiply(2);
const triple = multiply(3);

console.log(double(5));  // 10
console.log(triple(5));  // 15

// Event handling
const handleEvent = eventType => callback => element => {
  element.addEventListener(eventType, callback);
};

const onClick = handleEvent('click');
const onClickLog = onClick(e => console.log('Clicked!'));

// Reusable configuration
const apiRequest = baseURL => endpoint => params => {
  return fetch(\`\${baseURL}\${endpoint}\`, params);
};

const myAPI = apiRequest('https://api.example.com');
const getUsers = myAPI('/users');
const getPosts = myAPI('/posts');`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Creating a Curry Helper</h2>
        <CodeBlock
          code={`function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn.apply(this, args);
    } else {
      return function(...nextArgs) {
        return curried.apply(this, args.concat(nextArgs));
      }
    }
  };
}

// Usage
function sum(a, b, c) {
  return a + b + c;
}

const curriedSum = curry(sum);

console.log(curriedSum(1)(2)(3));     // 6
console.log(curriedSum(1, 2)(3));     // 6
console.log(curriedSum(1)(2, 3));     // 6
console.log(curriedSum(1, 2, 3));     // 6`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Try It Yourself</h2>
        <InteractivePlayground
          initialCode={`// Create a curried function for calculating discount
const calculatePrice = price => discount => tax => {
  const afterDiscount = price - (price * discount / 100);
  const withTax = afterDiscount + (afterDiscount * tax / 100);
  return withTax.toFixed(2);
};

// Create specialized pricing functions
const itemPrice = calculatePrice(100);
const with10PercentOff = itemPrice(10);
const finalPrice = with10PercentOff(8);

console.log('Final price:', finalPrice);

// Try creating your own curried functions!`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Key Benefits</h2>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>Reusability:</strong> Create specialized functions from general ones</li>
          <li><strong>Partial Application:</strong> Supply arguments incrementally</li>
          <li><strong>Function Composition:</strong> Easier to compose small functions</li>
          <li><strong>Code Organization:</strong> More modular and testable code</li>
        </ul>
      </section>
    </div>
  );
};
