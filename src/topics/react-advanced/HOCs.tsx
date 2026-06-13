import { CodeBlock } from "@/components/CodeBlock";

export const HOCsContent = () => {
  return (
    <div className="space-y-6">
      <section>
        <h2 className="text-2xl font-semibold mb-4">What are Higher-Order Components?</h2>
        <p className="text-muted-foreground mb-4">
          A Higher-Order Component (HOC) is a function that takes a component and returns a new 
          component with additional props or behavior. HOCs are a pattern for reusing component 
          logic, similar to higher-order functions in JavaScript.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Basic HOC Pattern</h2>
        <CodeBlock
          code={`// HOC is a function that takes a component
function withLoading(Component) {
  return function WithLoadingComponent({ isLoading, ...props }) {
    if (isLoading) {
      return <div>Loading...</div>;
    }
    return <Component {...props} />;
  };
}

// Original component
function UserList({ users }) {
  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}

// Enhanced component with loading state
const UserListWithLoading = withLoading(UserList);

// Usage
function App() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  return (
    <UserListWithLoading 
      isLoading={isLoading} 
      users={users} 
    />
  );
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Authentication HOC</h2>
        <CodeBlock
          code={`function withAuth(Component) {
  return function AuthenticatedComponent(props) {
    const { user, isAuthenticated } = useAuth();
    
    if (!isAuthenticated) {
      return <Navigate to="/login" />;
    }
    
    return <Component {...props} user={user} />;
  };
}

// Protected component
function Dashboard({ user }) {
  return (
    <div>
      <h1>Welcome, {user.name}</h1>
      <p>Your dashboard content</p>
    </div>
  );
}

// Wrap with authentication
const ProtectedDashboard = withAuth(Dashboard);

// Usage
function App() {
  return (
    <Routes>
      <Route path="/dashboard" element={<ProtectedDashboard />} />
      <Route path="/login" element={<Login />} />
    </Routes>
  );
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Data Fetching HOC</h2>
        <CodeBlock
          code={`function withData(Component, fetchFunction) {
  return function WithDataComponent(props) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    
    useEffect(() => {
      fetchFunction()
        .then(result => {
          setData(result);
          setLoading(false);
        })
        .catch(err => {
          setError(err);
          setLoading(false);
        });
    }, []);
    
    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error.message}</div>;
    
    return <Component {...props} data={data} />;
  };
}

// Component that needs data
function ProductList({ data }) {
  return (
    <ul>
      {data.map(product => (
        <li key={product.id}>{product.name}</li>
      ))}
    </ul>
  );
}

// Fetch function
const fetchProducts = () => 
  fetch('/api/products').then(res => res.json());

// Enhanced component
const ProductListWithData = withData(ProductList, fetchProducts);`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Logging HOC</h2>
        <CodeBlock
          code={`function withLogging(Component) {
  return function LoggingComponent(props) {
    useEffect(() => {
      console.log('Component mounted:', Component.name);
      console.log('Props:', props);
      
      return () => {
        console.log('Component unmounted:', Component.name);
      };
    }, [props]);
    
    return <Component {...props} />;
  };
}

// Any component
function Button({ label, onClick }) {
  return <button onClick={onClick}>{label}</button>;
}

// Add logging
const ButtonWithLogging = withLogging(Button);

// Usage logs mount, props, and unmount
<ButtonWithLogging label="Click Me" onClick={handleClick} />`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Composing Multiple HOCs</h2>
        <CodeBlock
          code={`// Multiple HOCs can be composed
function compose(...hocs) {
  return (Component) => {
    return hocs.reduceRight((acc, hoc) => hoc(acc), Component);
  };
}

// Or manually
const EnhancedComponent = withAuth(
  withLoading(
    withLogging(
      Dashboard
    )
  )
);

// Cleaner with compose
const EnhancedComponent = compose(
  withAuth,
  withLoading,
  withLogging
)(Dashboard);

// Usage
function App() {
  return <EnhancedComponent isLoading={false} />;
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">HOC vs Hooks</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <h3 className="text-lg font-semibold mb-2">HOC Approach</h3>
            <CodeBlock
              code={`// HOC pattern
function withTheme(Component) {
  return function ThemedComponent(props) {
    const theme = useTheme();
    return <Component {...props} theme={theme} />;
  };
}

const ThemedButton = withTheme(Button);

// Wrapper hell with multiple HOCs
export default withAuth(
  withTheme(
    withLogging(Button)
  )
);`}
            />
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-2">Hooks Approach</h3>
            <CodeBlock
              code={`// Modern hooks pattern
function Button(props) {
  const theme = useTheme();
  const user = useAuth();
  useLogging('Button');
  
  return <button style={theme}>...</button>;
}

// Cleaner, more readable
// No wrapper hell`}
            />
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">HOC Best Practices</h2>
        <CodeBlock
          code={`// 1. Pass unrelated props through
function withSomething(Component) {
  return function Enhanced({ specialProp, ...restProps }) {
    // Use specialProp
    // Pass rest through
    return <Component {...restProps} />;
  };
}

// 2. Maximize composability
// HOCs should do one thing well
function withAuth(Component) { /* auth only */ }
function withLoading(Component) { /* loading only */ }

// 3. Use display names for debugging
function withAuth(Component) {
  const WithAuth = (props) => {
    // HOC logic
    return <Component {...props} />;
  };
  
  WithAuth.displayName = \`WithAuth(\${Component.displayName || Component.name})\`;
  return WithAuth;
}

// 4. Don't mutate the original component
// BAD
function withSomething(Component) {
  Component.prototype.extra = () => {};
  return Component;
}

// GOOD
function withSomething(Component) {
  return function Enhanced(props) {
    return <Component {...props} />;
  };
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">When to Use HOCs</h2>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>Legacy Code:</strong> Working with older React codebases</li>
          <li><strong>Third-Party Libraries:</strong> Some libraries still use HOCs</li>
          <li><strong>Cross-Cutting Concerns:</strong> Logic needed by many components</li>
          <li><strong>Conditional Rendering:</strong> Show loading, auth gates, etc.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Modern Alternative: Custom Hooks</h2>
        <p className="text-muted-foreground mb-4">
          In modern React, custom hooks are generally preferred over HOCs because they're simpler, 
          more composable, and avoid wrapper hell. However, HOCs are still useful for working with 
          class components or when wrapping third-party components.
        </p>
      </section>
    </div>
  );
};
