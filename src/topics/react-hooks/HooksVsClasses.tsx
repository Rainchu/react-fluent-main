import { CodeBlock } from "@/components/CodeBlock";

export const HooksVsClassesContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Hooks vs Class Components</h2>
        <p className="text-muted-foreground leading-relaxed">
          React Hooks were introduced in React 16.8 as a way to use state and lifecycle features 
          in functional components. They've largely replaced class components as the preferred way 
          to write React components.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">The Old Way: Class Components</h3>
        <CodeBlock
          code={`import React, { Component } from 'react';

class Counter extends Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 0,
      name: 'React'
    };
    // Need to bind methods
    this.handleIncrement = this.handleIncrement.bind(this);
  }

  handleIncrement() {
    this.setState({ count: this.state.count + 1 });
  }

  componentDidMount() {
    document.title = \`Count: \${this.state.count}\`;
  }

  componentDidUpdate() {
    document.title = \`Count: \${this.state.count}\`;
  }

  componentWillUnmount() {
    document.title = 'React App';
  }

  render() {
    return (
      <div>
        <h1>{this.state.name}</h1>
        <p>Count: {this.state.count}</p>
        <button onClick={this.handleIncrement}>Increment</button>
      </div>
    );
  }
}`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">The Modern Way: Hooks</h3>
        <CodeBlock
          code={`import { useState, useEffect } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  const [name] = useState('React');

  // Combines componentDidMount, componentDidUpdate, and componentWillUnmount
  useEffect(() => {
    document.title = \`Count: \${count}\`;

    return () => {
      document.title = 'React App';
    };
  }, [count]);

  return (
    <div>
      <h1>{name}</h1>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Key Differences</h3>
        <div className="space-y-4">
          <div className="p-4 bg-muted/50 rounded-lg">
            <h4 className="font-semibold mb-2">1. Less Boilerplate</h4>
            <p className="text-muted-foreground">
              Hooks eliminate the need for constructor, super(), and this binding. 
              Code is more concise and easier to read.
            </p>
          </div>

          <div className="p-4 bg-muted/50 rounded-lg">
            <h4 className="font-semibold mb-2">2. No 'this' Keyword</h4>
            <p className="text-muted-foreground">
              Hooks remove the confusion around 'this' keyword in JavaScript. 
              No more binding or arrow functions to maintain correct context.
            </p>
          </div>

          <div className="p-4 bg-muted/50 rounded-lg">
            <h4 className="font-semibold mb-2">3. Better Code Reusability</h4>
            <p className="text-muted-foreground">
              Custom Hooks allow you to extract and share stateful logic between components, 
              which was difficult with class components.
            </p>
          </div>

          <div className="p-4 bg-muted/50 rounded-lg">
            <h4 className="font-semibold mb-2">4. Simpler Lifecycle Management</h4>
            <p className="text-muted-foreground">
              useEffect combines componentDidMount, componentDidUpdate, and componentWillUnmount 
              into a single API.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Reusing Logic: Hooks vs HOCs</h3>
        <CodeBlock
          code={`// Old way: Higher-Order Component (HOC)
function withWindowWidth(Component) {
  return class extends React.Component {
    state = { width: window.innerWidth };

    componentDidMount() {
      window.addEventListener('resize', this.handleResize);
    }

    componentWillUnmount() {
      window.removeEventListener('resize', this.handleResize);
    }

    handleResize = () => {
      this.setState({ width: window.innerWidth });
    };

    render() {
      return <Component width={this.state.width} {...this.props} />;
    }
  };
}

// Usage: const MyComponentWithWidth = withWindowWidth(MyComponent);

// Modern way: Custom Hook
function useWindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return width;
}

// Usage: const width = useWindowWidth();`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Multiple State Values</h3>
        <CodeBlock
          code={`// Class Component: Single state object
class Form extends Component {
  state = {
    name: '',
    email: '',
    age: 0
  };

  handleNameChange = (e) => {
    this.setState({ name: e.target.value });
  };

  // More handlers...
}

// Hooks: Separate state for each value
function Form() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState(0);

  // Cleaner, more focused updates
  return (
    <input 
      value={name} 
      onChange={(e) => setName(e.target.value)} 
    />
  );
}`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Why Hooks Won</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Simpler mental model without classes and 'this'</li>
          <li>Better code organization by feature, not lifecycle</li>
          <li>Easier to test and compose logic</li>
          <li>Smaller bundle sizes (functions vs classes)</li>
          <li>Better TypeScript integration</li>
          <li>Forward compatibility with React's future features</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">When to Still Use Classes</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Legacy codebases that haven't migrated yet</li>
          <li>Error boundaries (no Hook equivalent yet)</li>
          <li>Maintaining existing class-based libraries</li>
          <li>Team preference or company standards (rare)</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Key Takeaways</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Hooks are the modern, preferred way to write React</li>
          <li>Functional components with Hooks are simpler and more powerful</li>
          <li>No need for 'this', binding, or complex lifecycle methods</li>
          <li>Better code reusability with custom Hooks</li>
          <li>Class components still work but are legacy</li>
        </ul>
      </section>
    </div>
  );
};
