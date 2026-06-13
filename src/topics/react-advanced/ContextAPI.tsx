import { CodeBlock } from "@/components/CodeBlock";

export const ContextAPIContent = () => {
  return (
    <div className="space-y-6">
      <section>
        <h2 className="text-2xl font-semibold mb-4">What is the Context API?</h2>
        <p className="text-muted-foreground mb-4">
          The Context API is React's built-in solution for sharing data across the component tree 
          without prop drilling. It allows you to create global state that any component can access, 
          regardless of how deeply nested it is in the component hierarchy.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Creating and Using Context</h2>
        <CodeBlock
          code={`import { createContext, useContext, useState } from 'react';

// 1. Create Context
const ThemeContext = createContext(null);

// 2. Create Provider Component
function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');
  
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };
  
  const value = { theme, toggleTheme };
  
  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

// 3. Custom Hook for easier consumption
function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}

// 4. Use in components
function App() {
  return (
    <ThemeProvider>
      <Header />
      <Content />
    </ThemeProvider>
  );
}

function Header() {
  const { theme, toggleTheme } = useTheme();
  return (
    <header className={theme}>
      <button onClick={toggleTheme}>
        Toggle Theme
      </button>
    </header>
  );
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Multiple Contexts</h2>
        <CodeBlock
          code={`// User Context
const UserContext = createContext(null);

function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
}

// Settings Context
const SettingsContext = createContext(null);

function SettingsProvider({ children }) {
  const [settings, setSettings] = useState({ notifications: true });
  return (
    <SettingsContext.Provider value={{ settings, setSettings }}>
      {children}
    </SettingsContext.Provider>
  );
}

// Compose multiple providers
function App() {
  return (
    <UserProvider>
      <SettingsProvider>
        <ThemeProvider>
          <Dashboard />
        </ThemeProvider>
      </SettingsProvider>
    </UserProvider>
  );
}

// Use multiple contexts
function Profile() {
  const { user } = useContext(UserContext);
  const { theme } = useContext(ThemeContext);
  const { settings } = useContext(SettingsContext);
  
  return (
    <div className={theme}>
      <h1>{user.name}</h1>
      <p>Notifications: {settings.notifications ? 'On' : 'Off'}</p>
    </div>
  );
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Context with Reducer</h2>
        <CodeBlock
          code={`import { createContext, useContext, useReducer } from 'react';

// Define actions and reducer
const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_ITEM':
      return { ...state, items: [...state.items, action.payload] };
    case 'REMOVE_ITEM':
      return { 
        ...state, 
        items: state.items.filter(item => item.id !== action.payload) 
      };
    case 'CLEAR_CART':
      return { ...state, items: [] };
    default:
      return state;
  }
};

const CartContext = createContext(null);

function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });
  
  const addItem = (item) => {
    dispatch({ type: 'ADD_ITEM', payload: item });
  };
  
  const removeItem = (id) => {
    dispatch({ type: 'REMOVE_ITEM', payload: id });
  };
  
  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };
  
  const value = { 
    items: state.items, 
    addItem, 
    removeItem, 
    clearCart 
  };
  
  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Default Values</h2>
        <CodeBlock
          code={`// Provide default value for development/testing
const ThemeContext = createContext({
  theme: 'light',
  toggleTheme: () => {
    console.warn('toggleTheme not implemented');
  }
});

// Can use without provider (uses defaults)
function TestComponent() {
  const { theme } = useContext(ThemeContext);
  return <div>{theme}</div>; // 'light'
}

// But better to always use provider
function App() {
  return (
    <ThemeProvider>
      <TestComponent />
    </ThemeProvider>
  );
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Performance Optimization</h2>
        <CodeBlock
          code={`import { memo, useMemo } from 'react';

// Problem: All consumers re-render when any value changes
function UnoptimizedProvider({ children }) {
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState('light');
  
  // Every render creates new object = all consumers re-render
  const value = { user, setUser, theme, setTheme };
  
  return (
    <Context.Provider value={value}>
      {children}
    </Context.Provider>
  );
}

// Solution 1: useMemo to prevent unnecessary re-renders
function OptimizedProvider({ children }) {
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState('light');
  
  const value = useMemo(
    () => ({ user, setUser, theme, setTheme }),
    [user, theme]
  );
  
  return (
    <Context.Provider value={value}>
      {children}
    </Context.Provider>
  );
}

// Solution 2: Split contexts
function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const value = useMemo(() => ({ user, setUser }), [user]);
  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');
  const value = useMemo(() => ({ theme, setTheme }), [theme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

// Solution 3: Memoize consumers
const ExpensiveComponent = memo(function ExpensiveComponent() {
  const { user } = useContext(UserContext);
  return <div>{user.name}</div>;
});`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">When to Use Context</h2>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>Theme/Styling:</strong> Dark mode, UI preferences</li>
          <li><strong>User Authentication:</strong> Current user, permissions</li>
          <li><strong>Language/i18n:</strong> Current locale, translations</li>
          <li><strong>Global Settings:</strong> App-wide configuration</li>
          <li><strong>Avoid Prop Drilling:</strong> Data needed by many components</li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">When NOT to Use Context</h2>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>Frequent Updates:</strong> Context isn't optimized for high-frequency changes</li>
          <li><strong>Complex State:</strong> Use state management libraries instead</li>
          <li><strong>Short Prop Chains:</strong> Passing through 1-2 levels is fine</li>
          <li><strong>Performance Critical:</strong> Every context change re-renders all consumers</li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Best Practices</h2>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>Custom Hooks:</strong> Always create useX hooks for contexts</li>
          <li><strong>Split Contexts:</strong> Separate concerns to reduce re-renders</li>
          <li><strong>Memoize Values:</strong> Use useMemo for context values</li>
          <li><strong>Error Handling:</strong> Throw errors if context used without provider</li>
          <li><strong>Type Safety:</strong> Use TypeScript for context types</li>
          <li><strong>Documentation:</strong> Document what each context provides</li>
        </ul>
      </section>
    </div>
  );
};
