import { CodeBlock } from "@/components/CodeBlock";

export const EventLoopContent = () => {
  return (
    <div className="space-y-6">
      <section>
        <h2 className="text-2xl font-semibold mb-4">What is the Event Loop?</h2>
        <p className="text-muted-foreground mb-4">
          The Event Loop is the mechanism that allows JavaScript to perform non-blocking operations 
          despite being single-threaded. It continuously checks if the call stack is empty and then 
          processes tasks from the callback queue, enabling asynchronous behavior.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">JavaScript Runtime Components</h2>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>Call Stack:</strong> Tracks function execution (LIFO - Last In, First Out)</li>
          <li><strong>Web APIs:</strong> Browser-provided APIs (setTimeout, fetch, DOM events)</li>
          <li><strong>Callback Queue:</strong> Holds callbacks ready to be executed</li>
          <li><strong>Microtask Queue:</strong> Holds promises and higher-priority tasks</li>
          <li><strong>Event Loop:</strong> Monitors and transfers tasks from queues to call stack</li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">How the Event Loop Works</h2>
        <CodeBlock
          code={`console.log('1: Start');

setTimeout(() => {
  console.log('2: Timeout callback');
}, 0);

Promise.resolve().then(() => {
  console.log('3: Promise callback');
});

console.log('4: End');

// Output order:
// 1: Start
// 4: End
// 3: Promise callback
// 2: Timeout callback`}
        />
        <p className="text-muted-foreground mt-4">
          Even with 0ms delay, setTimeout runs after all synchronous code and microtasks. 
          Promises (microtasks) have higher priority than setTimeout (macrotasks).
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Macrotasks vs Microtasks</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <h3 className="text-lg font-semibold mb-2">Macrotasks</h3>
            <CodeBlock
              code={`// Macrotasks (Task Queue)
setTimeout(() => {
  console.log('setTimeout');
}, 0);

setInterval(() => {
  console.log('setInterval');
}, 100);

// I/O operations
// UI rendering`}
            />
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-2">Microtasks</h3>
            <CodeBlock
              code={`// Microtasks (Job Queue)
Promise.resolve().then(() => {
  console.log('Promise');
});

queueMicrotask(() => {
  console.log('Microtask');
});

// MutationObserver
// process.nextTick (Node.js)`}
            />
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Event Loop Execution Order</h2>
        <CodeBlock
          code={`console.log('1: Sync code');

setTimeout(() => console.log('2: setTimeout 1'), 0);

Promise.resolve()
  .then(() => console.log('3: Promise 1'))
  .then(() => console.log('4: Promise 2'));

setTimeout(() => console.log('5: setTimeout 2'), 0);

Promise.resolve()
  .then(() => console.log('6: Promise 3'));

console.log('7: More sync code');

// Output:
// 1: Sync code
// 7: More sync code
// 3: Promise 1
// 6: Promise 3
// 4: Promise 2
// 2: setTimeout 1
// 5: setTimeout 2`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Blocking the Event Loop</h2>
        <CodeBlock
          code={`// BAD: Blocking operation
function heavyComputation() {
  let result = 0;
  for (let i = 0; i < 1000000000; i++) {
    result += i;
  }
  return result;
}

console.log('Start');
heavyComputation(); // Blocks everything
console.log('End');

// GOOD: Non-blocking with Web Workers
const worker = new Worker('worker.js');
worker.postMessage({ cmd: 'compute' });
worker.onmessage = (e) => {
  console.log('Result:', e.data);
};`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Key Takeaways</h2>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>Single Thread:</strong> JavaScript runs on a single thread</li>
          <li><strong>Non-Blocking:</strong> Async operations don't block the main thread</li>
          <li><strong>Microtasks First:</strong> Promises run before setTimeout callbacks</li>
          <li><strong>Call Stack Priority:</strong> Synchronous code always runs first</li>
          <li><strong>Avoid Blocking:</strong> Use async patterns for heavy operations</li>
        </ul>
      </section>
    </div>
  );
};
