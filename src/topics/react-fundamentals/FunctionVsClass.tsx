import { CodeBlock } from "@/components/CodeBlock";

export const FunctionVsClassContent = () => {
  return (
    <div className="space-y-6">
      <section>
        <h2 className="text-2xl font-semibold mb-4">Function vs Class Components</h2>
        <p className="text-muted-foreground mb-4">
          React components can be defined as either function components or class components. Modern React 
          heavily favors function components with Hooks, but understanding both is important for working 
          with existing codebases.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Function Components (Modern)</h2>
        <CodeBlock
          code={`import React, { useState, useEffect } from 'react';

// Simple function component
function Welcome(props) {
  return <h1>Hello, {props.name}!</h1>;
}

// With Hooks
function Counter() {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    document.title = \`Count: \${count}\`;
  }, [count]);
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}

// Arrow function component
const Greeting = ({ name }) => {
  return <h2>Welcome, {name}!</h2>;
};

export default Counter;`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Class Components (Legacy)</h2>
        <CodeBlock
          code={`import React, { Component } from 'react';

// Simple class component
class Welcome extends Component {
  render() {
    return <h1>Hello, {this.props.name}!</h1>;
  }
}

// With state and lifecycle
class Counter extends Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 0
    };
  }
  
  componentDidMount() {
    document.title = \`Count: \${this.state.count}\`;
  }
  
  componentDidUpdate() {
    document.title = \`Count: \${this.state.count}\`;
  }
  
  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };
  
  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>
          Increment
        </button>
      </div>
    );
  }
}

export default Counter;`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Side-by-Side Comparison</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <h3 className="text-lg font-semibold mb-2">Function Component</h3>
            <CodeBlock
              code={`function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    fetch(\`/api/users/\${userId}\`)
      .then(r => r.json())
      .then(data => {
        setUser(data);
        setLoading(false);
      });
  }, [userId]);
  
  if (loading) return <div>Loading...</div>;
  
  return (
    <div>
      <h1>{user.name}</h1>
      <p>{user.email}</p>
    </div>
  );
}`}
            />
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-2">Class Component</h3>
            <CodeBlock
              code={`class UserProfile extends Component {
  constructor(props) {
    super(props);
    this.state = {
      user: null,
      loading: true
    };
  }
  
  componentDidMount() {
    this.fetchUser();
  }
  
  componentDidUpdate(prevProps) {
    if (prevProps.userId !== this.props.userId) {
      this.fetchUser();
    }
  }
  
  fetchUser() {
    fetch(\`/api/users/\${this.props.userId}\`)
      .then(r => r.json())
      .then(data => {
        this.setState({ user: data, loading: false });
      });
  }
  
  render() {
    if (this.state.loading) return <div>Loading...</div>;
    
    return (
      <div>
        <h1>{this.state.user.name}</h1>
        <p>{this.state.user.email}</p>
      </div>
    );
  }
}`}
            />
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Key Differences</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b">
                <th className="text-left p-2">Feature</th>
                <th className="text-left p-2">Function Components</th>
                <th className="text-left p-2">Class Components</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              <tr className="border-b">
                <td className="p-2">Syntax</td>
                <td className="p-2">Simple function</td>
                <td className="p-2">ES6 class extends Component</td>
              </tr>
              <tr className="border-b">
                <td className="p-2">State</td>
                <td className="p-2">useState Hook</td>
                <td className="p-2">this.state and this.setState()</td>
              </tr>
              <tr className="border-b">
                <td className="p-2">Lifecycle</td>
                <td className="p-2">useEffect Hook</td>
                <td className="p-2">Lifecycle methods</td>
              </tr>
              <tr className="border-b">
                <td className="p-2">this keyword</td>
                <td className="p-2">Not needed</td>
                <td className="p-2">Required (can be confusing)</td>
              </tr>
              <tr className="border-b">
                <td className="p-2">Code length</td>
                <td className="p-2">Shorter, cleaner</td>
                <td className="p-2">More boilerplate</td>
              </tr>
              <tr className="border-b">
                <td className="p-2">Performance</td>
                <td className="p-2">Slightly better</td>
                <td className="p-2">Good</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Why Function Components Are Preferred</h2>
        <CodeBlock
          code={`// 1. Less boilerplate
// Function: 10 lines
function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}

// Class: 20 lines
class Counter extends Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
    this.handleClick = this.handleClick.bind(this);
  }
  handleClick() {
    this.setState({ count: this.state.count + 1 });
  }
  render() {
    return <button onClick={this.handleClick}>{this.state.count}</button>;
  }
}

// 2. No 'this' confusion
// Function: Clear
function MyComponent() {
  const handleClick = () => {
    console.log('Clicked'); // No binding needed
  };
  return <button onClick={handleClick}>Click</button>;
}

// Class: Binding required
class MyComponent extends Component {
  handleClick() {
    console.log('Clicked'); // 'this' is undefined without binding
  }
  render() {
    return <button onClick={this.handleClick.bind(this)}>Click</button>;
  }
}

// 3. Easier to test
// Function: Pure function, easy to test
function Greeting({ name }) {
  return <h1>Hello, {name}!</h1>;
}
// Test: Just call it!
expect(Greeting({ name: 'Alice' })).toBe('<h1>Hello, Alice!</h1>');

// 4. Better code reuse with Hooks
function useUser(userId) {
  const [user, setUser] = useState(null);
  useEffect(() => {
    fetchUser(userId).then(setUser);
  }, [userId]);
  return user;
}

// Use in multiple components
function Profile({ userId }) {
  const user = useUser(userId);
  return <div>{user?.name}</div>;
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">When You Might Still See Class Components</h2>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>Legacy Code:</strong> Older projects built before Hooks (React 16.8)</li>
          <li><strong>Error Boundaries:</strong> Currently only possible with class components</li>
          <li><strong>Existing Documentation:</strong> Older tutorials and examples</li>
          <li><strong>Third-Party Libraries:</strong> Some libraries still use classes</li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Error Boundary (Class Component Only)</h2>
        <CodeBlock
          code={`// Error boundaries can ONLY be class components (for now)
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }
  
  componentDidCatch(error, errorInfo) {
    console.log('Error:', error, errorInfo);
  }
  
  render() {
    if (this.state.hasError) {
      return <h1>Something went wrong.</h1>;
    }
    return this.props.children;
  }
}

// Usage
<ErrorBoundary>
  <MyComponent />
</ErrorBoundary>`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Key Takeaways</h2>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Function components are modern, preferred approach</li>
          <li>Use Hooks (useState, useEffect) instead of class methods</li>
          <li>Function components are simpler and more readable</li>
          <li>No 'this' binding issues with function components</li>
          <li>Class components still needed for error boundaries</li>
          <li>Both produce the same output, just different syntax</li>
        </ul>
      </section>
    </div>
  );
};
