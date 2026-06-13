import { CodeBlock } from "@/components/CodeBlock";

export const GeneratorsContent = () => {
  return (
    <div className="space-y-6">
      <section>
        <h2 className="text-2xl font-semibold mb-4">What are Generator Functions?</h2>
        <p className="text-muted-foreground mb-4">
          Generator functions are special functions that can pause their execution and resume later. 
          They are defined using the function* syntax and use the yield keyword to pause and return 
          values. Unlike regular functions that run to completion, generators can be paused and 
          resumed multiple times.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Basic Syntax</h2>
        <CodeBlock
          code={`// Regular function
function regularFunction() {
  return 1;
  return 2; // Never reached
  return 3; // Never reached
}

// Generator function
function* generatorFunction() {
  yield 1;
  yield 2;
  yield 3;
}

const gen = generatorFunction();
console.log(gen.next()); // { value: 1, done: false }
console.log(gen.next()); // { value: 2, done: false }
console.log(gen.next()); // { value: 3, done: false }
console.log(gen.next()); // { value: undefined, done: true }`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Iterating Through Generators</h2>
        <CodeBlock
          code={`function* numberGenerator() {
  yield 1;
  yield 2;
  yield 3;
}

// Using for...of loop
for (const num of numberGenerator()) {
  console.log(num); // 1, 2, 3
}

// Using spread operator
const numbers = [...numberGenerator()];
console.log(numbers); // [1, 2, 3]

// Manual iteration
const gen = numberGenerator();
let result = gen.next();
while (!result.done) {
  console.log(result.value);
  result = gen.next();
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Passing Values to Generators</h2>
        <CodeBlock
          code={`function* conversation() {
  const name = yield 'What is your name?';
  const age = yield \`Hello \${name}, how old are you?\`;
  return \`Nice to meet you, \${name}! You are \${age} years old.\`;
}

const chat = conversation();

console.log(chat.next().value);        // What is your name?
console.log(chat.next('Alice').value); // Hello Alice, how old are you?
console.log(chat.next(25).value);      // Nice to meet you, Alice! You are 25 years old.`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Infinite Sequences</h2>
        <CodeBlock
          code={`// Infinite ID generator
function* idGenerator() {
  let id = 1;
  while (true) {
    yield id++;
  }
}

const ids = idGenerator();
console.log(ids.next().value); // 1
console.log(ids.next().value); // 2
console.log(ids.next().value); // 3

// Fibonacci sequence
function* fibonacci() {
  let [prev, curr] = [0, 1];
  while (true) {
    yield curr;
    [prev, curr] = [curr, prev + curr];
  }
}

const fib = fibonacci();
console.log(fib.next().value); // 1
console.log(fib.next().value); // 1
console.log(fib.next().value); // 2
console.log(fib.next().value); // 3
console.log(fib.next().value); // 5`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Delegating to Another Generator</h2>
        <CodeBlock
          code={`function* generator1() {
  yield 1;
  yield 2;
}

function* generator2() {
  yield 'a';
  yield 'b';
}

function* combinedGenerator() {
  yield* generator1(); // Delegate to generator1
  yield* generator2(); // Delegate to generator2
  yield 'done';
}

console.log([...combinedGenerator()]);
// [1, 2, 'a', 'b', 'done']`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Real-World Use Cases</h2>
        <CodeBlock
          code={`// Custom iterator
function* range(start, end, step = 1) {
  for (let i = start; i <= end; i += step) {
    yield i;
  }
}

for (const num of range(1, 10, 2)) {
  console.log(num); // 1, 3, 5, 7, 9
}

// Lazy evaluation
function* lazyMap(array, fn) {
  for (const item of array) {
    yield fn(item);
  }
}

const numbers = [1, 2, 3, 4, 5];
const doubled = lazyMap(numbers, x => x * 2);
console.log(doubled.next().value); // 2
console.log(doubled.next().value); // 4

// Async operations control
function* fetchUsers() {
  yield fetch('/api/users');
  yield fetch('/api/profiles');
  yield fetch('/api/settings');
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Key Benefits</h2>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>Lazy Evaluation:</strong> Generate values on demand, not all at once</li>
          <li><strong>Memory Efficient:</strong> Process large datasets without loading everything</li>
          <li><strong>Infinite Sequences:</strong> Create unlimited sequences of values</li>
          <li><strong>State Management:</strong> Maintain state between function calls</li>
          <li><strong>Async Control:</strong> Better control over asynchronous operations</li>
        </ul>
      </section>
    </div>
  );
};
