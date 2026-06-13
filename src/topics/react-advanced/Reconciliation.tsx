import { CodeBlock } from "@/components/CodeBlock";

export const ReconciliationContent = () => {
  return (
    <div className="space-y-6">
      <section>
        <h2 className="text-2xl font-semibold mb-4">What is Reconciliation?</h2>
        <p className="text-muted-foreground mb-4">
          Reconciliation is React's algorithm for efficiently updating the UI. When state or props 
          change, React compares the new Virtual DOM tree with the previous one (diffing) and 
          determines the minimal set of changes needed to update the actual DOM.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">The Diffing Algorithm</h2>
        <p className="text-muted-foreground mb-4">
          React uses a heuristic O(n) algorithm instead of O(n³) by making two assumptions:
        </p>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground mb-4">
          <li>Elements of different types produce different trees</li>
          <li>The developer can hint at stable elements with a key prop</li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Different Element Types</h2>
        <CodeBlock
          code={`// When root element type changes, React tears down old tree
// Old tree:
<div>
  <Counter />
</div>

// New tree:
<span>
  <Counter />
</span>

// Result: React destroys old <div> and Counter completely
// Builds new <span> and Counter from scratch
// Counter loses all state!

function App() {
  const [showDiv, setShowDiv] = useState(true);
  
  return (
    <>
      {showDiv ? (
        <div><Counter /></div>
      ) : (
        <span><Counter /></span>
      )}
      <button onClick={() => setShowDiv(!showDiv)}>
        Toggle
      </button>
    </>
  );
  // Clicking toggle will reset Counter's state
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Same Element Type</h2>
        <CodeBlock
          code={`// When element type is same, React keeps DOM node
// and only updates changed attributes
// Old:
<div className="before" title="stuff" />

// New:
<div className="after" title="stuff" />

// Result: React only updates className attribute

function Component() {
  const [active, setActive] = useState(false);
  
  return (
    <div className={active ? 'active' : 'inactive'}>
      <p>Content preserved</p>
      <Counter /> {/* State preserved! */}
    </div>
  );
  // Toggling active only changes className
  // Child components keep their state
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Recursing on Children</h2>
        <CodeBlock
          code={`// React iterates over children of both trees simultaneously
// Old:
<ul>
  <li>first</li>
  <li>second</li>
</ul>

// New:
<ul>
  <li>first</li>
  <li>second</li>
  <li>third</li>
</ul>

// Efficient: React adds one <li> at the end

// But this is inefficient:
// Old:
<ul>
  <li>Duke</li>
  <li>Villanova</li>
</ul>

// New:
<ul>
  <li>Connecticut</li>
  <li>Duke</li>
  <li>Villanova</li>
</ul>

// Inefficient: React mutates every child
// instead of realizing it can keep Duke and Villanova`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Keys to the Rescue</h2>
        <CodeBlock
          code={`// Keys tell React which items are stable
// Old:
<ul>
  <li key="duke">Duke</li>
  <li key="villanova">Villanova</li>
</ul>

// New:
<ul>
  <li key="connecticut">Connecticut</li>
  <li key="duke">Duke</li>
  <li key="villanova">Villanova</li>
</ul>

// Efficient: React knows Duke and Villanova can be kept
// Only Connecticut is new

// Practical example
function TodoList({ todos }) {
  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id}>
          <TodoItem todo={todo} />
        </li>
      ))
      }
    </ul>
  );
}

// With keys, TodoItem components are preserved
// when list is reordered or items added/removed`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Bad Key Choices</h2>
        <CodeBlock
          code={`// BAD: Using array index as key
function List({ items }) {
  return (
    <ul>
      {items.map((item, index) => (
        <li key={index}>{item.name}</li>
      ))
      }
    </ul>
  );
}
// Problem: If items reorder, keys don't match
// React will mutate existing DOM instead of reordering

// BAD: Using non-stable values
function List({ items }) {
  return (
    <ul>
      {items.map(item => (
        <li key={Math.random()}>{item.name}</li>
      ))
      }
    </ul>
  );
}
// Problem: Keys change every render
// React recreates all items every time

// GOOD: Use stable, unique IDs
function List({ items }) {
  return (
    <ul>
      {items.map(item => (
        <li key={item.id}>{item.name}</li>
      ))
      }
    </ul>
  );
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Component State Preservation</h2>
        <CodeBlock
          code={`// State is tied to position in tree
function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>+</button>
    </div>
  );
}

function App() {
  const [show, setShow] = useState(true);
  
  return (
    <div>
      {show && <Counter />}
      {show && <Counter />}
      <button onClick={() => setShow(!show)}>Toggle</button>
    </div>
  );
}
// Each Counter maintains its own state
// Based on position in tree

// Force remount with key
function App() {
  const [version, setVersion] = useState(0);
  
  return (
    <>
      <Counter key={version} />
      <button onClick={() => setVersion(v => v + 1)}>
        Reset Counter
      </button>
    </>
  );
  // Changing key forces complete remount
  // Counter starts fresh with state reset
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Performance Optimization</h2>
        <CodeBlock
          code={`// React.memo prevents reconciliation if props haven't changed
const ExpensiveComponent = React.memo(function ExpensiveComponent({ data }) {
  console.log('Rendering ExpensiveComponent');
  // Expensive rendering logic
  return <div>{data}</div>;
});

function Parent() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState('Hello');
  
  return (
    <div>
      <button onClick={() => setCount(count + 1)}>
        Count: {count}
      </button>
      <ExpensiveComponent data={text} />
      {/* Only re-renders when 'text' changes, not 'count' */}
    </div>
  );
}

// useMemo for expensive calculations
function Component({ items }) {
  const expensiveValue = useMemo(() => {
    return items.reduce((sum, item) => sum + item.value, 0);
  }, [items]);
  
  return <div>Total: {expensiveValue}</div>;
  // Only recalculates when items array changes
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Key Takeaways</h2>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>Type Matters:</strong> Changing element type destroys and rebuilds subtree</li>
          <li><strong>Keys are Critical:</strong> Use stable, unique keys for lists</li>
          <li><strong>Position-Based:</strong> Component state tied to position in tree</li>
          <li><strong>Efficient Updates:</strong> React minimizes DOM operations</li>
          <li><strong>Force Remount:</strong> Change key to reset component state</li>
          <li><strong>Optimize:</strong> Use React.memo, useMemo, useCallback when needed</li>
        </ul>
      </section>
    </div>
  );
};
