import { CodeBlock } from "@/components/CodeBlock";

export const PromisesVsAsyncContent = () => {
  return (
    <div className="space-y-6">
      <section>
        <h2 className="text-2xl font-semibold mb-4">Promises vs Async/Await</h2>
        <p className="text-muted-foreground mb-4">
          Both Promises and async/await are used to handle asynchronous operations in JavaScript. 
          Async/await is syntactic sugar built on top of Promises, providing a cleaner, more readable way 
          to write asynchronous code.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Same Operation: Both Ways</h2>
        <CodeBlock
          code={`// Using Promises
function fetchUserPromise(userId) {
  return fetch(\`https://api.example.com/users/\${userId}\`)
    .then(response => response.json())
    .then(user => {
      console.log('User:', user);
      return user;
    })
    .catch(error => {
      console.error('Error:', error);
      throw error;
    });
}

// Using async/await (cleaner!)
async function fetchUserAsync(userId) {
  try {
    const response = await fetch(\`https://api.example.com/users/\${userId}\`);
    const user = await response.json();
    console.log('User:', user);
    return user;
  } catch (error) {
    console.error('Error:', error);
    throw error;
  }
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Chaining Multiple Operations</h2>
        <CodeBlock
          code={`// With Promises (harder to read)
function getFullUserDataPromise(userId) {
  let userData;
  
  return fetch(\`/api/users/\${userId}\`)
    .then(res => res.json())
    .then(user => {
      userData = user;
      return fetch(\`/api/posts?userId=\${userId}\`);
    })
    .then(res => res.json())
    .then(posts => {
      userData.posts = posts;
      return fetch(\`/api/comments?userId=\${userId}\`);
    })
    .then(res => res.json())
    .then(comments => {
      userData.comments = comments;
      return userData;
    });
}

// With async/await (much cleaner!)
async function getFullUserDataAsync(userId) {
  const userRes = await fetch(\`/api/users/\${userId}\`);
  const user = await userRes.json();
  
  const postsRes = await fetch(\`/api/posts?userId=\${userId}\`);
  const posts = await postsRes.json();
  
  const commentsRes = await fetch(\`/api/comments?userId=\${userId}\`);
  const comments = await commentsRes.json();
  
  return {
    ...user,
    posts,
    comments
  };
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Error Handling</h2>
        <CodeBlock
          code={`// Promises: .catch() for errors
function fetchDataPromise() {
  return fetch('/api/data')
    .then(res => {
      if (!res.ok) throw new Error('Request failed');
      return res.json();
    })
    .then(data => {
      console.log(data);
      return data;
    })
    .catch(error => {
      console.error('Error:', error.message);
      // Handle specific errors
      if (error.message === 'Request failed') {
        // Do something
      }
      throw error;
    });
}

// Async/await: try/catch for errors
async function fetchDataAsync() {
  try {
    const res = await fetch('/api/data');
    if (!res.ok) throw new Error('Request failed');
    
    const data = await res.json();
    console.log(data);
    return data;
  } catch (error) {
    console.error('Error:', error.message);
    // Handle specific errors
    if (error.message === 'Request failed') {
      // Do something
    }
    throw error;
  }
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Parallel Execution</h2>
        <CodeBlock
          code={`// Promises: Promise.all()
function fetchAllDataPromise() {
  const user = fetch('/api/user').then(r => r.json());
  const posts = fetch('/api/posts').then(r => r.json());
  const comments = fetch('/api/comments').then(r => r.json());
  
  return Promise.all([user, posts, comments])
    .then(([userData, postsData, commentsData]) => {
      return { userData, postsData, commentsData };
    });
}

// Async/await: Still use Promise.all()
async function fetchAllDataAsync() {
  // Execute in parallel (fast!)
  const [userData, postsData, commentsData] = await Promise.all([
    fetch('/api/user').then(r => r.json()),
    fetch('/api/posts').then(r => r.json()),
    fetch('/api/comments').then(r => r.json())
  ]);
  
  return { userData, postsData, commentsData };
}

// Sequential (slow - don't do this!)
async function fetchAllDataSequential() {
  const user = await fetch('/api/user').then(r => r.json());
  const posts = await fetch('/api/posts').then(r => r.json());
  const comments = await fetch('/api/comments').then(r => r.json());
  // Each waits for previous - much slower!
  
  return { user, posts, comments };
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Key Differences</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <h3 className="text-lg font-semibold mb-2">Promises</h3>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground text-sm">
              <li>Uses .then() and .catch()</li>
              <li>Function chaining</li>
              <li>Error handling with .catch()</li>
              <li>Can be harder to read with nesting</li>
              <li>Returns a Promise object</li>
              <li>Works in all modern browsers</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-2">Async/Await</h3>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground text-sm">
              <li>Uses async and await keywords</li>
              <li>Looks like synchronous code</li>
              <li>Error handling with try/catch</li>
              <li>More readable and cleaner</li>
              <li>Built on top of Promises</li>
              <li>ES2017 feature (widely supported)</li>
            </ul>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">When to Use Each</h2>
        <CodeBlock
          code={`// Use Promises when:
// 1. Simple single operation
fetch('/api/data')
  .then(r => r.json())
  .then(data => console.log(data));

// 2. You need Promise.race or Promise.any
Promise.race([
  fetch('/api/fast'),
  fetch('/api/slow')
]).then(r => r.json());

// Use async/await when:
// 1. Multiple sequential operations
async function processData() {
  const data = await fetchData();
  const processed = await processIt(data);
  const saved = await saveIt(processed);
  return saved;
}

// 2. Complex error handling
async function complexOperation() {
  try {
    const step1 = await operation1();
    const step2 = await operation2(step1);
    return step2;
  } catch (error) {
    if (error.code === 'AUTH_ERROR') {
      await refreshAuth();
      return complexOperation(); // Retry
    }
    throw error;
  }
}

// 3. Conditional async operations
async function conditionalFetch(condition) {
  if (condition) {
    const data = await fetch('/api/special');
    return data.json();
  }
  return null;
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Key Takeaways</h2>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Async/await is syntactic sugar over Promises</li>
          <li>Async/await makes code more readable and maintainable</li>
          <li>Both can handle the same async operations</li>
          <li>Use try/catch with async/await for error handling</li>
          <li>Use Promise.all() for parallel execution in both</li>
          <li>Async functions always return a Promise</li>
        </ul>
      </section>
    </div>
  );
};
