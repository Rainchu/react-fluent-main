import { CodeBlock } from "@/components/CodeBlock";

export const VirtualDOMContent = () => {
  return (
    <div className="space-y-6">
      <section>
        <h2 className="text-2xl font-semibold mb-4">What is the Virtual DOM?</h2>
        <p className="text-muted-foreground mb-4">
          The Virtual DOM is a lightweight JavaScript representation of the actual DOM. React keeps 
          this virtual copy in memory and syncs it with the real DOM through a process called 
          reconciliation. This makes updates much faster than directly manipulating the DOM.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">How Virtual DOM Works</h2>
        <CodeBlock
          code={`// 1. Initial render creates Virtual DOM
const virtualDOM = {
  type: 'div',
  props: {
    className: 'container',
    children: [
      {
        type: 'h1',
        props: { children: 'Hello World' }
      },
      {
        type: 'p',
        props: { children: 'Welcome to React' }
      }
    ]
  }
};

// 2. State changes trigger new Virtual DOM
// 3. React compares (diffs) old and new Virtual DOM
// 4. Only changed elements update in real DOM`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Virtual DOM vs Real DOM</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <h3 className="text-lg font-semibold mb-2">Real DOM</h3>
            <CodeBlock
              code={`// Updating real DOM (Slow)
const element = document.getElementById('title');
element.textContent = 'New Title';
element.style.color = 'blue';

// Each change triggers:
// - Layout recalculation
// - Repainting
// - Style recalculation`}
            />
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-2">Virtual DOM</h3>
            <CodeBlock
              code={`// React with Virtual DOM (Fast)
const [title, setTitle] = useState('Hello');

setTitle('New Title');
// React batches changes
// Updates only what changed
// Single DOM update`}
            />
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">The Reconciliation Process</h2>
        <CodeBlock
          code={`// Step 1: Component renders Virtual DOM tree
function App() {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}

// Step 2: State changes, new Virtual DOM created
// Old Virtual DOM:
{
  type: 'div',
  children: [
    { type: 'h1', children: 'Count: 0' },
    { type: 'button', children: 'Increment' }
  ]
}

// New Virtual DOM:
{
  type: 'div',
  children: [
    { type: 'h1', children: 'Count: 1' }, // Changed!
    { type: 'button', children: 'Increment' } // Same
  ]
}

// Step 3: React diffs and updates only <h1>`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Diffing Algorithm</h2>
        <p className="text-muted-foreground mb-4">
          React uses an efficient diffing algorithm with O(n) complexity:
        </p>
        <CodeBlock
          code={`// Rule 1: Different types = replace entire subtree
// Old:
<div><span>Text</span></div>

// New:
<section><span>Text</span></section>
// React: Replace entire div with section

// Rule 2: Same type = update props/attributes
// Old:
<div className="container">Content</div>

// New:
<div className="wrapper">Content</div>
// React: Only update className

// Rule 3: Children with keys = efficient reordering
// Old:
<ul>
  <li key="a">Item A</li>
  <li key="b">Item B</li>
</ul>

// New:
<ul>
  <li key="b">Item B</li>
  <li key="a">Item A</li>
  <li key="c">Item C</li>
</ul>
// React: Reorder existing items, add new one`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Batching Updates</h2>
        <CodeBlock
          code={`function handleClick() {
  // React 18: Automatic batching
  setCount(c => c + 1);
  setFlag(f => !f);
  setName('Alice');
  
  // All updates batched into single render
  // Only one Virtual DOM comparison
  // Only one real DOM update
}

// Before React 18:
setTimeout(() => {
  setCount(c => c + 1); // Separate render
  setFlag(f => !f);      // Separate render
}, 1000);

// React 18: Still batched!
setTimeout(() => {
  setCount(c => c + 1);
  setFlag(f => !f);
  // Single batched update
}, 1000);`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Performance Benefits</h2>
        <CodeBlock
          code={`// Without Virtual DOM (100 updates)
for (let i = 0; i < 100; i++) {
  element.textContent = i;
  // 100 DOM updates = SLOW
}

// With Virtual DOM (React)
function Counter() {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setCount(i++);
      // Virtual DOM batches and optimizes
      // Much faster!
    }, 10);
    
    return () => clearInterval(interval);
  }, []);
  
  return <div>{count}</div>;
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Common Misconceptions</h2>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>Virtual DOM is always faster:</strong> Not true - for simple updates, direct DOM manipulation can be faster</li>
          <li><strong>React doesn't touch the DOM:</strong> False - React updates the real DOM, just efficiently</li>
          <li><strong>Virtual DOM is a copy:</strong> It's a representation, not an exact copy</li>
          <li><strong>More Virtual DOM = better:</strong> Virtual DOM has overhead; optimize when needed</li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Key Advantages</h2>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>Performance:</strong> Minimizes expensive DOM operations</li>
          <li><strong>Batching:</strong> Multiple updates combined into one</li>
          <li><strong>Declarative:</strong> Describe UI, React handles updates</li>
          <li><strong>Cross-Platform:</strong> Same concept works for React Native</li>
          <li><strong>Developer Experience:</strong> Write code without worrying about optimization</li>
        </ul>
      </section>
    </div>
  );
};
