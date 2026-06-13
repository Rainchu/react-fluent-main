import { CodeBlock } from "@/components/CodeBlock";

export const ReactStrictModeContent = () => {
  return (
    <div className="space-y-6">
      <section>
        <h2 className="text-2xl font-semibold mb-4">What is React Strict Mode?</h2>
        <p className="text-muted-foreground mb-4">
          React Strict Mode is a development tool that helps identify potential problems in your application. 
          It activates additional checks and warnings for its descendants, making it easier to write reliable 
          React code.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">How to Enable Strict Mode</h2>
        <CodeBlock
          code={`import { StrictMode } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));

// Wrap your app in StrictMode
root.render(
  <StrictMode>
    <App />
  </StrictMode>
);

// Or wrap specific components
function App() {
  return (
    <div>
      <Header />
      <StrictMode>
        <Main />  {/* Only this part is checked */}
      </StrictMode>
      <Footer />
    </div>
  );
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">What Strict Mode Does</h2>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground mb-4">
          <li>Identifies components with unsafe lifecycles</li>
          <li>Warns about legacy string ref API usage</li>
          <li>Warns about deprecated findDOMNode usage</li>
          <li>Detects unexpected side effects</li>
          <li>Detects legacy context API</li>
          <li>Ensures reusable state</li>
        </ul>
        <p className="text-sm text-muted-foreground">
          ⚠️ Strict Mode only runs in development. It does not impact production builds.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Double Rendering in Development</h2>
        <p className="text-muted-foreground mb-4">
          In Strict Mode, React intentionally renders components twice in development to help detect 
          side effects and ensure components are pure.
        </p>
        <CodeBlock
          code={`function Counter() {
  const [count, setCount] = useState(0);
  
  console.log('Rendering Counter'); 
  // This will log TWICE in development with StrictMode
  // But only ONCE in production
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}

// Why double render?
// React wants to make sure your component is "pure"
// Pure = same props/state = same output
// Double rendering helps catch side effects

// ❌ This is NOT pure (side effect in render)
function BadComponent() {
  document.title = 'Page Title'; // Side effect!
  return <div>Hello</div>;
}

// ✅ This IS pure (side effect in useEffect)
function GoodComponent() {
  useEffect(() => {
    document.title = 'Page Title'; // Correct place for side effects
  }, []);
  
  return <div>Hello</div>;
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Detecting Side Effects</h2>
        <CodeBlock
          code={`// ❌ BAD: Side effects during render
function UserProfile({ user }) {
  // This runs twice in StrictMode
  localStorage.setItem('lastUser', user.id); // Side effect!
  
  return <div>{user.name}</div>;
}

// ✅ GOOD: Side effects in useEffect
function UserProfile({ user }) {
  useEffect(() => {
    // This runs once (after render)
    localStorage.setItem('lastUser', user.id);
  }, [user.id]);
  
  return <div>{user.name}</div>;
}

// ❌ BAD: Mutating external objects
let externalCounter = 0;

function BadCounter() {
  externalCounter++; // Mutation during render!
  return <div>{externalCounter}</div>;
}

// ✅ GOOD: Using React state
function GoodCounter() {
  const [counter, setCounter] = useState(0);
  return (
    <div>
      {counter}
      <button onClick={() => setCounter(counter + 1)}>+</button>
    </div>
  );
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Deprecated API Warnings</h2>
        <CodeBlock
          code={`// ❌ Strict Mode will warn about these:

// 1. Legacy string refs
class MyComponent extends React.Component {
  render() {
    return <input ref="myInput" />; // Warning!
  }
}

// ✅ Use callback refs or useRef
function MyComponent() {
  const inputRef = useRef(null);
  return <input ref={inputRef} />;
}

// 2. findDOMNode
import { findDOMNode } from 'react-dom';

class MyComponent extends React.Component {
  handleClick = () => {
    const node = findDOMNode(this); // Warning!
  }
}

// ✅ Use refs instead
function MyComponent() {
  const nodeRef = useRef(null);
  
  const handleClick = () => {
    const node = nodeRef.current;
  };
  
  return <div ref={nodeRef} />;
}

// 3. Legacy context API
class MyComponent extends React.Component {
  static childContextTypes = { // Warning!
    color: PropTypes.string
  };
}

// ✅ Use new Context API
const ColorContext = React.createContext('blue');`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Ensuring Reusable State</h2>
        <CodeBlock
          code={`// React 18+ Strict Mode feature
// Tests that state can be preserved and restored

function TodoList() {
  const [todos, setTodos] = useState([]);
  
  useEffect(() => {
    // In StrictMode, React will:
    // 1. Run this effect
    // 2. Run the cleanup
    // 3. Run the effect again
    
    const subscription = api.subscribeTodos((newTodos) => {
      setTodos(newTodos);
    });
    
    return () => {
      subscription.unsubscribe();
    };
  }, []);
  
  return <ul>{/* render todos */}</ul>;
}

// This helps catch bugs where cleanup doesn't work properly`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Common Strict Mode "Issues"</h2>
        <CodeBlock
          code={`// Issue 1: "My component renders twice!"
// This is INTENTIONAL and ONLY in development
function MyComponent() {
  console.log('Render'); // Logs twice in dev, once in prod
  return <div>Hello</div>;
}
// Solution: This is expected! It helps find bugs.

// Issue 2: "My useEffect runs twice!"
// Cleanup runs, then effect runs again
function MyComponent() {
  useEffect(() => {
    console.log('Effect'); // Runs twice
    
    return () => {
      console.log('Cleanup'); // Also runs
    };
  }, []);
  
  return <div>Hello</div>;
}
// Solution: This is expected! Make sure cleanup works correctly.

// Issue 3: "My API call happens twice!"
function DataFetcher() {
  useEffect(() => {
    fetch('/api/data'); // Happens twice
  }, []);
  
  return <div>Loading...</div>;
}
// Solution: This is expected! In production it only runs once.
// You can also use cleanup to cancel the request:

function DataFetcher() {
  useEffect(() => {
    const controller = new AbortController();
    
    fetch('/api/data', { signal: controller.signal })
      .then(r => r.json())
      .then(setData);
    
    return () => controller.abort(); // Cleanup
  }, []);
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Should You Disable Strict Mode?</h2>
        <div className="space-y-4">
          <div className="p-4 border-l-4 border-destructive bg-destructive/10">
            <p className="font-semibold mb-2">❌ Don't Disable It</p>
            <p className="text-sm text-muted-foreground">
              The "issues" Strict Mode reveals are actual problems in your code that could cause bugs 
              in production. Fix the issues instead of disabling Strict Mode.
            </p>
          </div>
          
          <div className="p-4 border-l-4 border-primary bg-primary/10">
            <p className="font-semibold mb-2">✅ Keep It Enabled</p>
            <p className="text-sm text-muted-foreground">
              Strict Mode helps you write better, more reliable React code. The double rendering and 
              extra checks only happen in development and help catch bugs early.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Key Takeaways</h2>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Strict Mode is a development-only tool for finding problems</li>
          <li>It intentionally double-renders components to find bugs</li>
          <li>Only affects development builds, not production</li>
          <li>Helps identify side effects and impure components</li>
          <li>Warns about deprecated APIs and unsafe patterns</li>
          <li>Keep it enabled - it makes your app more reliable</li>
          <li>Fix the issues it reveals instead of disabling it</li>
        </ul>
      </section>
    </div>
  );
};
