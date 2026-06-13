import { CodeBlock } from "@/components/CodeBlock";

export const UseCallbackContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">What is useCallback?</h2>
        <p className="text-muted-foreground leading-relaxed">
          useCallback is a React Hook that returns a memoized version of a callback function. 
          It helps optimize performance by preventing unnecessary re-creation of functions on every render.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Basic Syntax</h3>
        <CodeBlock
          code={`import { useCallback } from 'react';

const memoizedCallback = useCallback(
  () => {
    doSomething(a, b);
  },
  [a, b] // Dependencies
);`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Problem Without useCallback</h3>
        <CodeBlock
          code={`function ParentComponent() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState('');

  // This function is recreated on every render
  const handleClick = () => {
    console.log('Button clicked');
  };

  return (
    <>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <ChildComponent onClick={handleClick} />
      <button onClick={() => setCount(count + 1)}>Count: {count}</button>
    </>
  );
}

// Child re-renders even when text changes
// because handleClick is a new function reference every time
const ChildComponent = React.memo(({ onClick }) => {
  console.log('Child rendered');
  return <button onClick={onClick}>Click Me</button>;
});`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Solution With useCallback</h3>
        <CodeBlock
          code={`function ParentComponent() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState('');

  // Function is only recreated when dependencies change
  const handleClick = useCallback(() => {
    console.log('Button clicked');
  }, []); // Empty array = never recreated

  return (
    <>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <ChildComponent onClick={handleClick} />
      <button onClick={() => setCount(count + 1)}>Count: {count}</button>
    </>
  );
}

// Child only re-renders when onClick actually changes
const ChildComponent = React.memo(({ onClick }) => {
  console.log('Child rendered');
  return <button onClick={onClick}>Click Me</button>;
});`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">With Dependencies</h3>
        <CodeBlock
          code={`function TodoList() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all');

  // Recreated only when filter changes
  const filterTodos = useCallback(() => {
    if (filter === 'completed') {
      return todos.filter(todo => todo.completed);
    }
    if (filter === 'active') {
      return todos.filter(todo => !todo.completed);
    }
    return todos;
  }, [todos, filter]);

  // Recreated only when setTodos changes (never, since it's from useState)
  const addTodo = useCallback((text) => {
    setTodos(prev => [...prev, { id: Date.now(), text, completed: false }]);
  }, []);

  const toggleTodo = useCallback((id) => {
    setTodos(prev => prev.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  }, []);

  return (
    <div>
      <AddTodoForm onAdd={addTodo} />
      <FilterButtons filter={filter} setFilter={setFilter} />
      <TodoItems todos={filterTodos()} onToggle={toggleTodo} />
    </div>
  );
}`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Common Use Cases</h3>
        <CodeBlock
          code={`// 1. Passing callbacks to optimized child components
const MemoizedChild = React.memo(ChildComponent);
const handleClick = useCallback(() => {
  // handle click
}, []);

// 2. Event handlers that depend on props/state
const handleSubmit = useCallback(() => {
  submitForm(userId, formData);
}, [userId, formData]);

// 3. Functions passed to useEffect
useEffect(() => {
  fetchData();
}, [fetchData]); // fetchData should be memoized

const fetchData = useCallback(async () => {
  const response = await fetch(\`/api/user/\${userId}\`);
  const data = await response.json();
  setData(data);
}, [userId]);

// 4. Custom hooks
function useDebounce(callback, delay) {
  const callbackRef = useCallback(callback, [callback]);
  
  useEffect(() => {
    const handler = setTimeout(callbackRef, delay);
    return () => clearTimeout(handler);
  }, [callbackRef, delay]);
}`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">When NOT to Use useCallback</h3>
        <CodeBlock
          code={`// ❌ Don't use for simple inline handlers
<button onClick={useCallback(() => setCount(c => c + 1), [])}>
  Increment
</button>

// ✅ Just use inline
<button onClick={() => setCount(c => c + 1)}>
  Increment
</button>

// ❌ Don't use without React.memo on child
const Child = ({ onClick }) => <button onClick={onClick}>Click</button>;

// ✅ Only useful with React.memo
const Child = React.memo(({ onClick }) => (
  <button onClick={onClick}>Click</button>
));`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Key Takeaways</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>useCallback memoizes functions to prevent recreation</li>
          <li>Most useful with React.memo child components</li>
          <li>Dependencies determine when function is recreated</li>
          <li>Don't overuse - only optimize when needed</li>
          <li>Similar to useMemo but for functions specifically</li>
        </ul>
      </section>
    </div>
  );
};
