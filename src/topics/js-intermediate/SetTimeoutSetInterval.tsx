import { CodeBlock } from "@/components/CodeBlock";
import { InteractivePlayground } from "@/components/InteractivePlayground";

export const SetTimeoutSetIntervalContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">setTimeout and setInterval</h2>
        <p className="text-muted-foreground leading-relaxed">
          setTimeout and setInterval are used to execute code after a delay or repeatedly at intervals. 
          They're essential for creating timed behaviors and animations in JavaScript.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">setTimeout - Execute Once After Delay</h3>
        <CodeBlock
          code={`// Basic setTimeout
setTimeout(() => {
  console.log('Executed after 2 seconds');
}, 2000);

// setTimeout with parameters
setTimeout((name, age) => {
  console.log(\`\${name} is \${age} years old\`);
}, 1000, 'Alice', 25);

// Storing timeout ID
const timeoutId = setTimeout(() => {
  console.log('This might not run');
}, 3000);

// Cancel timeout before it executes
clearTimeout(timeoutId);
console.log('Timeout cancelled');`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">setInterval - Execute Repeatedly</h3>
        <CodeBlock
          code={`// Basic setInterval
let count = 0;
const intervalId = setInterval(() => {
  count++;
  console.log('Count:', count);
  
  // Stop after 5 iterations
  if (count === 5) {
    clearInterval(intervalId);
    console.log('Interval stopped');
  }
}, 1000);

// Clock example
const clockId = setInterval(() => {
  const now = new Date();
  console.log(now.toLocaleTimeString());
}, 1000);

// Stop clock after 10 seconds
setTimeout(() => {
  clearInterval(clockId);
  console.log('Clock stopped');
}, 10000);`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Common Patterns</h3>
        <CodeBlock
          code={`// 1. Debouncing with setTimeout
let debounceTimer;
function debounce(func, delay) {
  return function(...args) {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      func.apply(this, args);
    }, delay);
  };
}

const searchHandler = debounce((query) => {
  console.log('Searching for:', query);
}, 500);

// 2. Countdown timer
function countdown(seconds) {
  let remaining = seconds;
  
  console.log(remaining);
  
  const timer = setInterval(() => {
    remaining--;
    console.log(remaining);
    
    if (remaining === 0) {
      clearInterval(timer);
      console.log('Time is up!');
    }
  }, 1000);
  
  return timer;
}

// 3. Retry with exponential backoff
function retryWithBackoff(fn, maxRetries = 3) {
  let retries = 0;
  
  function attempt() {
    fn().catch((error) => {
      if (retries < maxRetries) {
        const delay = Math.pow(2, retries) * 1000;
        retries++;
        console.log(\`Retry \${retries} after \${delay}ms\`);
        setTimeout(attempt, delay);
      } else {
        console.log('Max retries reached');
      }
    });
  }
  
  attempt();
}`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Important Gotchas</h3>
        <CodeBlock
          code={`// Problem: 'this' context
const obj = {
  name: 'Alice',
  greet: function() {
    setTimeout(function() {
      console.log('Hello, ' + this.name); // undefined!
    }, 1000);
  }
};

// Solution 1: Arrow function (preserves this)
const obj2 = {
  name: 'Bob',
  greet: function() {
    setTimeout(() => {
      console.log('Hello, ' + this.name); // Works!
    }, 1000);
  }
};

// Solution 2: bind()
const obj3 = {
  name: 'Charlie',
  greet: function() {
    setTimeout(function() {
      console.log('Hello, ' + this.name);
    }.bind(this), 1000);
  }
};

// Problem: setTimeout is not exact
console.log('Start:', Date.now());
setTimeout(() => {
  console.log('End:', Date.now());
  // Delay might be slightly more than 100ms
}, 100);`}
        />
      </section>

      <InteractivePlayground
        initialCode={`// Try setTimeout and setInterval!
console.log('Starting...');

// Delayed greeting
setTimeout(() => {
  console.log('Hello after 1 second!');
}, 1000);

// Counter with setInterval
let counter = 0;
const interval = setInterval(() => {
  counter++;
  console.log('Counter:', counter);
  
  if (counter >= 3) {
    clearInterval(interval);
    console.log('Counter stopped');
  }
}, 1500);

// Try creating your own countdown or stopwatch!`}
      />

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Key Takeaways</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>setTimeout executes code once after a delay</li>
          <li>setInterval executes code repeatedly at intervals</li>
          <li>Always clear timers with clearTimeout/clearInterval</li>
          <li>Arrow functions preserve 'this' context</li>
          <li>Delays are minimum, not guaranteed exact timing</li>
        </ul>
      </section>
    </div>
  );
};
