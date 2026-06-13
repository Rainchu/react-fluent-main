import { CodeBlock } from "@/components/CodeBlock";
import { InteractivePlayground } from "@/components/InteractivePlayground";

export const PromisesContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Promises & async/await</h2>
        <p className="text-muted-foreground leading-relaxed">
          Promises represent asynchronous operations that will complete in the future, either
          successfully (resolved) or unsuccessfully (rejected). async/await is syntactic sugar
          over Promises, making asynchronous code look and behave like synchronous code. These
          are essential for handling API calls, file operations, and any delayed operations.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Promise Basics</h3>
        <CodeBlock
          code={`// Creating a Promise
const myPromise = new Promise((resolve, reject) => {
  const success = true;
  
  setTimeout(() => {
    if (success) {
      resolve("Operation successful!");
    } else {
      reject("Operation failed!");
    }
  }, 1000);
});

// Using the Promise
myPromise
  .then(result => {
    console.log(result);  // "Operation successful!"
  })
  .catch(error => {
    console.error(error);
  })
  .finally(() => {
    console.log("Promise completed");
  });

// Promise has 3 states:
// 1. Pending - initial state
// 2. Fulfilled - operation completed successfully
// 3. Rejected - operation failed`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Chaining Promises</h3>
        <CodeBlock
          code={`// Promises can be chained for sequential operations
function fetchUser(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id, name: 'Alice' });
    }, 500);
  });
}

function fetchPosts(userId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, title: 'Post 1' },
        { id: 2, title: 'Post 2' }
      ]);
    }, 500);
  });
}

function fetchComments(postId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(['Comment 1', 'Comment 2']);
    }, 500);
  });
}

// Chain them together
fetchUser(1)
  .then(user => {
    console.log('User:', user);
    return fetchPosts(user.id);  // Return next promise
  })
  .then(posts => {
    console.log('Posts:', posts);
    return fetchComments(posts[0].id);
  })
  .then(comments => {
    console.log('Comments:', comments);
  })
  .catch(error => {
    console.error('Error:', error);
  });`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">async/await Syntax</h3>
        <CodeBlock
          code={`// async/await makes Promise code cleaner and easier to read
async function fetchUserData() {
  try {
    // await pauses execution until Promise resolves
    const user = await fetchUser(1);
    console.log('User:', user);
    
    const posts = await fetchPosts(user.id);
    console.log('Posts:', posts);
    
    const comments = await fetchComments(posts[0].id);
    console.log('Comments:', comments);
    
    return { user, posts, comments };
  } catch (error) {
    console.error('Error:', error);
  }
}

// Call async function
fetchUserData().then(data => {
  console.log('All data:', data);
});

// async functions always return a Promise
async function sayHello() {
  return "Hello!";  // Automatically wrapped in Promise
}

sayHello().then(msg => console.log(msg));  // "Hello!"`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Promise.all() - Parallel Execution</h3>
        <CodeBlock
          code={`// Run multiple Promises in parallel
async function fetchAllData() {
  try {
    // All requests happen simultaneously
    const [users, posts, comments] = await Promise.all([
      fetch('/api/users').then(r => r.json()),
      fetch('/api/posts').then(r => r.json()),
      fetch('/api/comments').then(r => r.json())
    ]);
    
    console.log({ users, posts, comments });
    return { users, posts, comments };
  } catch (error) {
    // If ANY promise fails, catch is triggered
    console.error('One of the requests failed:', error);
  }
}

// Example with simulated delays
const promise1 = new Promise(resolve => setTimeout(() => resolve('First'), 1000));
const promise2 = new Promise(resolve => setTimeout(() => resolve('Second'), 2000));
const promise3 = new Promise(resolve => setTimeout(() => resolve('Third'), 500));

Promise.all([promise1, promise2, promise3])
  .then(results => {
    console.log(results);  // ['First', 'Second', 'Third'] after 2 seconds
  });`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Promise Methods Comparison</h3>
        <CodeBlock
          code={`// Promise.all() - wait for all, fail if any fails
Promise.all([promise1, promise2, promise3])
  .then(results => console.log('All succeeded:', results))
  .catch(error => console.log('One failed:', error));

// Promise.allSettled() - wait for all, get all results
Promise.allSettled([promise1, promise2, promise3])
  .then(results => {
    results.forEach(result => {
      if (result.status === 'fulfilled') {
        console.log('Success:', result.value);
      } else {
        console.log('Failed:', result.reason);
      }
    });
  });

// Promise.race() - first to complete wins
Promise.race([promise1, promise2, promise3])
  .then(result => console.log('First to finish:', result));

// Promise.any() - first successful, ignore failures
Promise.any([promise1, promise2, promise3])
  .then(result => console.log('First success:', result))
  .catch(error => console.log('All failed:', error));`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Error Handling</h3>
        <CodeBlock
          code={`// Traditional Promise error handling
function riskyOperation() {
  return new Promise((resolve, reject) => {
    const random = Math.random();
    if (random > 0.5) {
      resolve('Success!');
    } else {
      reject(new Error('Something went wrong'));
    }
  });
}

riskyOperation()
  .then(result => console.log(result))
  .catch(error => console.error('Caught:', error.message))
  .finally(() => console.log('Cleanup'));

// async/await error handling
async function handleRiskyOperation() {
  try {
    const result = await riskyOperation();
    console.log(result);
  } catch (error) {
    console.error('Caught:', error.message);
  } finally {
    console.log('Cleanup');
  }
}

// Handle multiple operations
async function multipleOperations() {
  try {
    const result1 = await operation1();
    const result2 = await operation2();
    const result3 = await operation3();
    return { result1, result2, result3 };
  } catch (error) {
    // Catches error from ANY of the operations
    console.error('Operation failed:', error);
    throw error;  // Re-throw if needed
  }
}`}
        />
      </section>

      <InteractivePlayground
        initialCode={`// Experiment with Promises and async/await
console.log("=== Basic Promise ===");

function delay(ms, value) {
  return new Promise(resolve => {
    setTimeout(() => resolve(value), ms);
  });
}

// Using .then()
delay(500, "Hello")
  .then(result => {
    console.log(result);
    return delay(500, "World");
  })
  .then(result => {
    console.log(result);
  });

// Using async/await
async function asyncExample() {
  console.log("\\n=== Async/Await ===");
  const msg1 = await delay(500, "Hello");
  console.log(msg1);
  const msg2 = await delay(500, "World");
  console.log(msg2);
}

asyncExample();

// Parallel execution
async function parallelExample() {
  console.log("\\n=== Parallel Execution ===");
  const start = Date.now();
  
  const [result1, result2, result3] = await Promise.all([
    delay(1000, "Task 1"),
    delay(1000, "Task 2"),
    delay(1000, "Task 3")
  ]);
  
  const elapsed = Date.now() - start;
  console.log(result1, result2, result3);
  console.log(\`Completed in \${elapsed}ms (all ran in parallel!)\`);
}

parallelExample();`}
      />

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Best Practices</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>Use async/await</strong> for cleaner, more readable async code</li>
          <li><strong>Always handle errors</strong> with try/catch or .catch()</li>
          <li><strong>Use Promise.all()</strong> for parallel operations when possible</li>
          <li><strong>Don't forget await</strong> - without it, you get a Promise, not the value</li>
          <li><strong>Avoid mixing</strong> .then() and async/await in the same function</li>
          <li>Use finally() for cleanup code that always runs</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Common Patterns</h3>
        <div className="bg-card border border-border rounded-lg p-6 space-y-4">
          <div>
            <strong>Retry logic:</strong>
            <CodeBlock code={`async function retry(fn, retries = 3) {
  for (let i = 0; i < retries; i++) {
    try {
      return await fn();
    } catch (e) {
      if (i === retries - 1) throw e;
    }
  }
}`} />
          </div>
          <div>
            <strong>Timeout wrapper:</strong>
            <CodeBlock code={`function timeout(promise, ms) {
  return Promise.race([
    promise,
    new Promise((_, reject) => 
      setTimeout(() => reject(new Error('Timeout')), ms)
    )
  ]);
}`} />
          </div>
        </div>
      </section>
    </div>
  );
};
