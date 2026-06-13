import { CodeBlock } from "@/components/CodeBlock";

export const StatelessStatefulContent = () => {
  return (
    <div className="space-y-6">
      <section>
        <h2 className="text-2xl font-semibold mb-4">Stateless vs Stateful Components</h2>
        <p className="text-muted-foreground mb-4">
          Components in React can be categorized as stateless (presentational) or stateful (container) 
          based on whether they manage their own state. Understanding this distinction helps create 
          cleaner, more maintainable component architectures.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Stateless Components (Presentational)</h2>
        <p className="text-muted-foreground mb-4">
          Stateless components don't manage state. They receive data via props and simply render UI. 
          They're also called "presentational" or "dumb" components.
        </p>
        <CodeBlock
          code={`// Stateless component - just displays data
function UserCard({ name, email, avatar }) {
  return (
    <div className="user-card">
      <img src={avatar} alt={name} />
      <h2>{name}</h2>
      <p>{email}</p>
    </div>
  );
}

// Another stateless component
function Button({ text, onClick, variant }) {
  return (
    <button 
      className={\`btn btn-\${variant}\`}
      onClick={onClick}
    >
      {text}
    </button>
  );
}

// Stateless list component
function TodoList({ todos, onToggle }) {
  return (
    <ul>
      {todos.map(todo => (
        <li 
          key={todo.id}
          onClick={() => onToggle(todo.id)}
          style={{ 
            textDecoration: todo.completed ? 'line-through' : 'none' 
          }}
        >
          {todo.text}
        </li>
      ))}
    </ul>
  );
}

// Usage
<UserCard 
  name="Alice" 
  email="alice@example.com" 
  avatar="/avatar.jpg" 
/>`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Stateful Components (Container)</h2>
        <p className="text-muted-foreground mb-4">
          Stateful components manage state using useState or other state management. They're also called 
          "container" or "smart" components.
        </p>
        <CodeBlock
          code={`import { useState } from 'react';

// Stateful component - manages its own state
function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
      <button onClick={() => setCount(count - 1)}>
        Decrement
      </button>
    </div>
  );
}

// Form with state
function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('All fields required');
      return;
    }
    // Submit login
    console.log('Login:', { email, password });
  };
  
  return (
    <form onSubmit={handleSubmit}>
      {error && <p className="error">{error}</p>}
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
      />
      <button type="submit">Login</button>
    </form>
  );
}

// Todo app with state
function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');
  
  const addTodo = () => {
    setTodos([...todos, { 
      id: Date.now(), 
      text: input, 
      completed: false 
    }]);
    setInput('');
  };
  
  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };
  
  return (
    <div>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Add todo"
      />
      <button onClick={addTodo}>Add</button>
      <ul>
        {todos.map(todo => (
          <li 
            key={todo.id}
            onClick={() => toggleTodo(todo.id)}
            style={{ 
              textDecoration: todo.completed ? 'line-through' : 'none' 
            }}
          >
            {todo.text}
          </li>
        ))}
      </ul>
    </div>
  );
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Combining Both: Container/Presentational Pattern</h2>
        <CodeBlock
          code={`// Stateless presentational components
function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className="todo-item">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />
      <span className={todo.completed ? 'completed' : ''}>
        {todo.text}
      </span>
      <button onClick={() => onDelete(todo.id)}>Delete</button>
    </li>
  );
}

function TodoList({ todos, onToggle, onDelete }) {
  return (
    <ul>
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}

// Stateful container component
function TodoContainer() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn React', completed: false },
    { id: 2, text: 'Build projects', completed: false }
  ]);
  
  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };
  
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };
  
  return (
    <div>
      <h1>My Todos</h1>
      <TodoList 
        todos={todos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
      />
    </div>
  );
}

// Container manages state and logic
// Presentational components just display data`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Key Differences</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b">
                <th className="text-left p-2">Aspect</th>
                <th className="text-left p-2">Stateless</th>
                <th className="text-left p-2">Stateful</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              <tr className="border-b">
                <td className="p-2">State</td>
                <td className="p-2">No state (no useState)</td>
                <td className="p-2">Has state (useState, useReducer)</td>
              </tr>
              <tr className="border-b">
                <td className="p-2">Data Source</td>
                <td className="p-2">Receives data via props</td>
                <td className="p-2">Manages own data</td>
              </tr>
              <tr className="border-b">
                <td className="p-2">Purpose</td>
                <td className="p-2">Display/present data</td>
                <td className="p-2">Manage logic and state</td>
              </tr>
              <tr className="border-b">
                <td className="p-2">Reusability</td>
                <td className="p-2">Highly reusable</td>
                <td className="p-2">Less reusable</td>
              </tr>
              <tr className="border-b">
                <td className="p-2">Testing</td>
                <td className="p-2">Easy to test</td>
                <td className="p-2">More complex to test</td>
              </tr>
              <tr className="border-b">
                <td className="p-2">Also Called</td>
                <td className="p-2">Presentational, Dumb</td>
                <td className="p-2">Container, Smart</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Benefits of Separation</h2>
        <CodeBlock
          code={`// 1. Reusability
// Stateless Button can be used anywhere
function Button({ onClick, children, variant }) {
  return (
    <button className={\`btn-\${variant}\`} onClick={onClick}>
      {children}
    </button>
  );
}

// Used in different stateful components
function LoginForm() {
  return <Button variant="primary">Login</Button>;
}

function SignupForm() {
  return <Button variant="secondary">Sign Up</Button>;
}

// 2. Easier Testing
// Test stateless component
test('Button renders correctly', () => {
  const result = render(<Button>Click me</Button>);
  expect(result.text()).toBe('Click me');
});

// 3. Better Separation of Concerns
// Stateful: Handles business logic
function UserListContainer() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    fetchUsers().then(data => {
      setUsers(data);
      setLoading(false);
    });
  }, []);
  
  if (loading) return <Loading />;
  return <UserList users={users} />;
}

// Stateless: Handles presentation
function UserList({ users }) {
  return (
    <ul>
      {users.map(user => (
        <UserCard key={user.id} user={user} />
      ))}
    </ul>
  );
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Modern React: Less Strict Separation</h2>
        <p className="text-muted-foreground mb-4">
          With Hooks, the distinction is less strict. Components can have some local UI state while 
          still being mostly presentational.
        </p>
        <CodeBlock
          code={`// Mostly presentational, but has local UI state
function Accordion({ title, children }) {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="accordion">
      <button onClick={() => setIsOpen(!isOpen)}>
        {title}
      </button>
      {isOpen && <div>{children}</div>}
    </div>
  );
}

// This is fine! Local UI state doesn't make it "stateful"
// in the traditional sense. It's still reusable and presentational.`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Key Takeaways</h2>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Stateless: No state, receives data via props, focuses on presentation</li>
          <li>Stateful: Manages state, handles logic and data fetching</li>
          <li>Separation improves reusability and testing</li>
          <li>Stateless components are easier to understand and maintain</li>
          <li>Modern React with Hooks makes the distinction less strict</li>
          <li>Local UI state (like isOpen) is acceptable in presentational components</li>
        </ul>
      </section>
    </div>
  );
};
