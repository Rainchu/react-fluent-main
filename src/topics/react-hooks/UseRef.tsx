import { CodeBlock } from "@/components/CodeBlock";

export const UseRefContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">What is useRef?</h2>
        <p className="text-muted-foreground leading-relaxed">
          useRef is a React Hook that returns a mutable ref object which persists for the lifetime 
          of the component. It's commonly used to access DOM elements directly or store mutable values 
          that don't trigger re-renders when changed.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Basic Syntax</h3>
        <CodeBlock
          code={`import { useRef } from 'react';

const ref = useRef(initialValue);

// Access the value
ref.current // Returns the current value

// Update the value (doesn't trigger re-render)
ref.current = newValue;`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Use Case 1: Accessing DOM Elements</h3>
        <CodeBlock
          code={`function TextInput() {
  const inputRef = useRef(null);

  const focusInput = () => {
    // Access the DOM element directly
    inputRef.current.focus();
  };

  return (
    <>
      <input ref={inputRef} type="text" />
      <button onClick={focusInput}>Focus Input</button>
    </>
  );
}

// Multiple refs
function Form() {
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({
      name: nameRef.current.value,
      email: emailRef.current.value,
      password: passwordRef.current.value
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input ref={nameRef} placeholder="Name" />
      <input ref={emailRef} type="email" placeholder="Email" />
      <input ref={passwordRef} type="password" placeholder="Password" />
      <button type="submit">Submit</button>
    </form>
  );
}`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Use Case 2: Storing Mutable Values</h3>
        <CodeBlock
          code={`function Timer() {
  const [count, setCount] = useState(0);
  const intervalRef = useRef(null);

  const startTimer = () => {
    // Store interval ID in ref
    intervalRef.current = setInterval(() => {
      setCount(c => c + 1);
    }, 1000);
  };

  const stopTimer = () => {
    // Access stored interval ID
    clearInterval(intervalRef.current);
  };

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={startTimer}>Start</button>
      <button onClick={stopTimer}>Stop</button>
    </div>
  );
}

// Tracking previous value
function Counter() {
  const [count, setCount] = useState(0);
  const prevCountRef = useRef();

  useEffect(() => {
    prevCountRef.current = count;
  });

  const prevCount = prevCountRef.current;

  return (
    <div>
      <p>Current: {count}</p>
      <p>Previous: {prevCount}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">useRef vs useState</h3>
        <CodeBlock
          code={`// useState - causes re-render when updated
const [state, setState] = useState(0);
setState(1); // ✅ Component re-renders

// useRef - does NOT cause re-render when updated
const ref = useRef(0);
ref.current = 1; // ❌ Component does NOT re-render

// Example: Click counter that doesn't re-render
function ClickCounter() {
  const clicksRef = useRef(0);
  const [, forceUpdate] = useState();

  const handleClick = () => {
    clicksRef.current += 1;
    console.log('Clicks:', clicksRef.current);
    // Component doesn't re-render automatically
  };

  return (
    <div>
      <button onClick={handleClick}>
        Click me (check console)
      </button>
      <button onClick={forceUpdate}>
        Show count: {clicksRef.current}
      </button>
    </div>
  );
}`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Common Patterns</h3>
        <CodeBlock
          code={`// 1. Avoiding stale closures in intervals
function Counter() {
  const [count, setCount] = useState(0);
  const countRef = useRef(count);

  useEffect(() => {
    countRef.current = count;
  }, [count]);

  useEffect(() => {
    const interval = setInterval(() => {
      // Always has latest count value
      console.log('Current count:', countRef.current);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return <button onClick={() => setCount(c => c + 1)}>{count}</button>;
}

// 2. Measuring DOM elements
function Box() {
  const boxRef = useRef(null);
  const [dimensions, setDimensions] = useState({});

  useEffect(() => {
    if (boxRef.current) {
      const { width, height } = boxRef.current.getBoundingClientRect();
      setDimensions({ width, height });
    }
  }, []);

  return (
    <div ref={boxRef}>
      <p>Width: {dimensions.width}px</p>
      <p>Height: {dimensions.height}px</p>
    </div>
  );
}

// 3. Storing callback functions
function SearchBox() {
  const [query, setQuery] = useState('');
  const timeoutRef = useRef(null);

  const handleSearch = (value) => {
    // Clear previous timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // Set new timeout
    timeoutRef.current = setTimeout(() => {
      console.log('Searching for:', value);
      // Make API call
    }, 500);
  };

  return (
    <input
      value={query}
      onChange={(e) => {
        setQuery(e.target.value);
        handleSearch(e.target.value);
      }}
    />
  );
}`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Ref Forwarding</h3>
        <CodeBlock
          code={`import { forwardRef } from 'react';

// Child component that forwards ref
const CustomInput = forwardRef((props, ref) => {
  return <input ref={ref} {...props} />;
});

// Parent component using forwarded ref
function Parent() {
  const inputRef = useRef(null);

  return (
    <>
      <CustomInput ref={inputRef} />
      <button onClick={() => inputRef.current.focus()}>
        Focus Custom Input
      </button>
    </>
  );
}`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Key Takeaways</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>useRef creates a mutable container that persists</li>
          <li>Changing .current does NOT trigger re-renders</li>
          <li>Perfect for accessing DOM elements</li>
          <li>Store values that shouldn't cause re-renders</li>
          <li>Useful for timers, intervals, and previous values</li>
        </ul>
      </section>
    </div>
  );
};
