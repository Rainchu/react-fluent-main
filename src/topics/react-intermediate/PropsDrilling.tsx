import { CodeBlock } from "@/components/CodeBlock";

export const PropsDrillingContent = () => {
  return (
    <div className="space-y-6">
      <section>
        <h2 className="text-2xl font-semibold mb-4">What is Props Drilling?</h2>
        <p className="text-muted-foreground mb-4">
          Props drilling occurs when you pass data through multiple layers of components to reach 
          a deeply nested child component. While React's unidirectional data flow is powerful, 
          passing props through many intermediate components can make code harder to maintain.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">The Problem</h2>
        <CodeBlock
          code={`// Top-level component
function App() {
  const [user, setUser] = useState({ name: 'Alice', role: 'admin' });
  
  return <Dashboard user={user} />;
}

// Middle component - doesn't use 'user', just passes it down
function Dashboard({ user }) {
  return (
    <div>
      <Header user={user} />
      <Sidebar user={user} />
    </div>
  );
}

// Another middle component
function Sidebar({ user }) {
  return (
    <div>
      <Menu user={user} />
    </div>
  );
}

// Finally uses it!
function Menu({ user }) {
  return <div>Welcome, {user.name}</div>;
}

// Problem: Dashboard and Sidebar don't need 'user',
// they just pass it through (drilling)`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Why Props Drilling is Bad</h2>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground mb-4">
          <li><strong>Code Bloat:</strong> Intermediate components cluttered with unused props</li>
          <li><strong>Hard to Refactor:</strong> Changing prop names requires updates everywhere</li>
          <li><strong>Tight Coupling:</strong> Components become dependent on parent structure</li>
          <li><strong>Reduced Reusability:</strong> Components can't be used independently</li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Solution 1: Component Composition</h2>
        <CodeBlock
          code={`// Instead of drilling, pass components as children
function App() {
  const [user, setUser] = useState({ name: 'Alice', role: 'admin' });
  
  return (
    <Dashboard>
      <Header user={user} />
      <Sidebar>
        <Menu user={user} />
      </Sidebar>
    </Dashboard>
  );
}

// Now Dashboard and Sidebar don't need user prop
function Dashboard({ children }) {
  return <div className="dashboard">{children}</div>;
}

function Sidebar({ children }) {
  return <aside className="sidebar">{children}</aside>;
}

function Menu({ user }) {
  return <div>Welcome, {user.name}</div>;
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Solution 2: Context API</h2>
        <CodeBlock
          code={`import { createContext, useContext } from 'react';

// Create context
const UserContext = createContext(null);

// Provider at top level
function App() {
  const [user, setUser] = useState({ name: 'Alice', role: 'admin' });
  
  return (
    <UserContext.Provider value={user}>
      <Dashboard />
    </UserContext.Provider>
  );
}

// Middle components don't need props
function Dashboard() {
  return (
    <div>
      <Header />
      <Sidebar />
    </div>
  );
}

function Sidebar() {
  return (
    <div>
      <Menu />
    </div>
  );
}

// Consume context where needed
function Menu() {
  const user = useContext(UserContext);
  return <div>Welcome, {user.name}</div>;
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Solution 3: Custom Hooks</h2>
        <CodeBlock
          code={`// Custom hook encapsulates context logic
function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within UserProvider');
  }
  return context;
}

// Cleaner component code
function Menu() {
  const user = useUser();
  return <div>Welcome, {user.name}</div>;
}

function Profile() {
  const user = useUser();
  return (
    <div>
      <h2>{user.name}</h2>
      <p>Role: {user.role}</p>
    </div>
  );
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Solution 4: State Management Libraries</h2>
        <CodeBlock
          code={`// Using Zustand (lightweight state management)
import create from 'zustand';

const useUserStore = create((set) => ({
  user: { name: 'Alice', role: 'admin' },
  setUser: (user) => set({ user }),
}));

// Any component can access directly
function Menu() {
  const user = useUserStore((state) => state.user);
  return <div>Welcome, {user.name}</div>;
}

function Profile() {
  const user = useUserStore((state) => state.user);
  return <h2>{user.name}</h2>;
}

// No providers needed!`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">When Props Drilling is Okay</h2>
        <CodeBlock
          code={`// Short component chains (1-2 levels)
function Parent() {
  const [count, setCount] = useState(0);
  return <Child count={count} />;
}

function Child({ count }) {
  return <Grandchild count={count} />;
}

function Grandchild({ count }) {
  return <div>Count: {count}</div>;
}

// This is fine! Only 2 levels, clear data flow`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Best Practices</h2>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>Use Composition:</strong> Pass components as children when possible</li>
          <li><strong>Context for Global Data:</strong> Use Context API for widely-needed data</li>
          <li><strong>Keep Props Close:</strong> Move state closer to where it's used</li>
          <li><strong>Don't Over-Optimize:</strong> Props drilling through 1-2 levels is fine</li>
          <li><strong>State Management:</strong> Consider libraries for complex apps</li>
          <li><strong>Split Components:</strong> Create specialized components that fetch their own data</li>
        </ul>
      </section>
    </div>
  );
};
