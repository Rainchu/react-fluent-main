import { CodeBlock } from "@/components/CodeBlock";
import { InteractivePlayground } from "@/components/InteractivePlayground";

export const UseStateHookContent = () => {
  return (
    <div className="space-y-6">
      <section>
        <h2 className="text-2xl font-semibold mb-4">What is useState?</h2>
        <p className="text-muted-foreground mb-4">
          useState is a React Hook that lets you add state to functional components. It returns 
          an array with two values: the current state and a function to update it. When state 
          changes, the component re-renders.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Basic Syntax</h2>
        <CodeBlock
          code={`import { useState } from 'react';

function Counter() {
  // Declare state variable
  const [count, setCount] = useState(0);
  //     ^state  ^updater    ^initial value
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Multiple State Variables</h2>
        <CodeBlock
          code={`function UserForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState(0);
  const [isSubscribed, setIsSubscribed] = useState(false);
  
  return (
    <form>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Name"
      />
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
      />
      <input
        type="number"
        value={age}
        onChange={(e) => setAge(Number(e.target.value))}
        placeholder="Age"
      />
      <label>
        <input
          type="checkbox"
          checked={isSubscribed}
          onChange={(e) => setIsSubscribed(e.target.checked)}
        />
        Subscribe to newsletter
      </label>
    </form>
  );
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">State with Objects</h2>
        <CodeBlock
          code={`function UserProfile() {
  const [user, setUser] = useState({
    name: 'John',
    age: 30,
    email: 'john@example.com'
  });
  
  // ❌ Wrong - Direct mutation
  const updateNameWrong = () => {
    user.name = 'Jane';  // Don't do this!
    setUser(user);  // React won't detect the change
  };
  
  // ✅ Correct - Create new object
  const updateName = (newName) => {
    setUser({
      ...user,  // Spread existing properties
      name: newName  // Override specific property
    });
  };
  
  // ✅ Multiple updates
  const updateProfile = () => {
    setUser({
      ...user,
      name: 'Jane',
      age: 31
    });
  };
  
  return (
    <div>
      <h2>{user.name}</h2>
      <p>Age: {user.age}</p>
      <p>Email: {user.email}</p>
      <button onClick={() => updateName('Jane')}>
        Change Name
      </button>
    </div>
  );
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">State with Arrays</h2>
        <CodeBlock
          code={`function TodoList() {
  const [todos, setTodos] = useState(['Learn React', 'Build app']);
  const [input, setInput] = useState('');
  
  // Add item
  const addTodo = () => {
    setTodos([...todos, input]);  // Create new array
    setInput('');
  };
  
  // Remove item
  const removeTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };
  
  // Update item
  const updateTodo = (index, newText) => {
    setTodos(todos.map((todo, i) => 
      i === index ? newText : todo
    ));
  };
  
  // Clear all
  const clearTodos = () => {
    setTodos([]);
  };
  
  return (
    <div>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={addTodo}>Add</button>
      <button onClick={clearTodos}>Clear All</button>
      
      <ul>
        {todos.map((todo, index) => (
          <li key={index}>
            {todo}
            <button onClick={() => removeTodo(index)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Functional Updates</h2>
        <CodeBlock
          code={`function Counter() {
  const [count, setCount] = useState(0);
  
  // ❌ Problem with current state
  const incrementTwice = () => {
    setCount(count + 1);
    setCount(count + 1);  // Still uses old count value!
    // Result: count increases by 1, not 2
  };
  
  // ✅ Solution: Use functional update
  const incrementTwiceCorrect = () => {
    setCount(prevCount => prevCount + 1);
    setCount(prevCount => prevCount + 1);
    // Result: count increases by 2
  };
  
  // Useful when update depends on previous state
  const handleClick = () => {
    setCount(prev => {
      const newValue = prev + 1;
      console.log('Updated to:', newValue);
      return newValue;
    });
  };
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={incrementTwiceCorrect}>+2</button>
    </div>
  );
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Lazy Initial State</h2>
        <CodeBlock
          code={`// ❌ Expensive calculation runs on every render
function Component() {
  const [data, setData] = useState(expensiveCalculation());
  // expensiveCalculation() runs every render!
}

// ✅ Pass function - only runs once
function Component() {
  const [data, setData] = useState(() => expensiveCalculation());
  // expensiveCalculation() runs only on initial render
}

// Example
function UserDashboard() {
  // Only read from localStorage once
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem('userSettings');
    return saved ? JSON.parse(saved) : defaultSettings;
  });
  
  return <div>{/* ... */}</div>;
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Common Patterns</h2>
        <CodeBlock
          code={`// Toggle boolean
const [isOpen, setIsOpen] = useState(false);
const toggle = () => setIsOpen(!isOpen);
// or
const toggle = () => setIsOpen(prev => !prev);

// Increment/Decrement
const [count, setCount] = useState(0);
const increment = () => setCount(prev => prev + 1);
const decrement = () => setCount(prev => prev - 1);
const reset = () => setCount(0);

// Input handling
const [value, setValue] = useState('');
const handleChange = (e) => setValue(e.target.value);
const clearInput = () => setValue('');

// Conditional state
const [status, setStatus] = useState('idle');
// status can be: 'idle' | 'loading' | 'success' | 'error'

const fetchData = async () => {
  setStatus('loading');
  try {
    const response = await fetch('/api/data');
    const data = await response.json();
    setStatus('success');
  } catch (error) {
    setStatus('error');
  }
};`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Try It Yourself</h2>
        <InteractivePlayground
          initialCode={`// Simple counter with useState pattern
let count = 0;
let render = () => {};

function useState(initialValue) {
  if (count === 0) {
    count = initialValue;
  }
  
  const setState = (newValue) => {
    count = typeof newValue === 'function' 
      ? newValue(count) 
      : newValue;
    render();
  };
  
  return [count, setState];
}

function Counter() {
  const [num, setNum] = useState(0);
  
  console.log('Rendering... Count:', num);
  
  // Simulate button clicks
  setTimeout(() => setNum(5), 1000);
  setTimeout(() => setNum(prev => prev + 3), 2000);
}

render = Counter;
Counter();`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Important Rules</h2>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>State updates are asynchronous</strong> - don't rely on state immediately after setting</li>
          <li><strong>State updates trigger re-renders</strong> - component function runs again</li>
          <li><strong>State is isolated</strong> - each component instance has its own state</li>
          <li><strong>Don't mutate state directly</strong> - always use the setter function</li>
          <li><strong>Use functional updates</strong> when new state depends on old state</li>
          <li><strong>Only call Hooks at the top level</strong> - not inside loops or conditions</li>
        </ul>
      </section>
    </div>
  );
};
