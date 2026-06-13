import { CodeBlock } from "@/components/CodeBlock";

export const LifecycleMethodsContent = () => {
  return (
    <div className="space-y-6">
      <section>
        <h2 className="text-2xl font-semibold mb-4">React Lifecycle Methods</h2>
        <p className="text-muted-foreground mb-4">
          Lifecycle methods are special methods in class components that run at specific points in a 
          component's life. In modern React with function components, these are replaced by the useEffect Hook.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">The Three Phases</h2>
        <div className="grid md:grid-cols-3 gap-4 mb-4">
          <div className="p-4 border rounded">
            <h3 className="font-semibold text-primary mb-2">1. Mounting</h3>
            <p className="text-sm text-muted-foreground">Component is created and inserted into DOM</p>
          </div>
          <div className="p-4 border rounded">
            <h3 className="font-semibold text-primary mb-2">2. Updating</h3>
            <p className="text-sm text-muted-foreground">Component re-renders due to state/props changes</p>
          </div>
          <div className="p-4 border rounded">
            <h3 className="font-semibold text-primary mb-2">3. Unmounting</h3>
            <p className="text-sm text-muted-foreground">Component is removed from DOM</p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Class Component Lifecycle</h2>
        <CodeBlock
          code={`class LifecycleDemo extends React.Component {
  // 1. MOUNTING PHASE
  
  constructor(props) {
    super(props);
    this.state = { count: 0 };
    console.log('1. Constructor - Initialize state');
  }
  
  static getDerivedStateFromProps(props, state) {
    console.log('2. getDerivedStateFromProps - Sync state with props');
    return null; // or return new state
  }
  
  componentDidMount() {
    console.log('3. componentDidMount - After first render');
    // Perfect for:
    // - API calls
    // - Set up subscriptions
    // - Add event listeners
    fetch('/api/data')
      .then(res => res.json())
      .then(data => this.setState({ data }));
  }
  
  // 2. UPDATING PHASE
  
  shouldComponentUpdate(nextProps, nextState) {
    console.log('4. shouldComponentUpdate - Should re-render?');
    // Return false to prevent re-render
    return true;
  }
  
  componentDidUpdate(prevProps, prevState) {
    console.log('5. componentDidUpdate - After re-render');
    // Perfect for:
    // - Responding to prop/state changes
    // - Updating based on comparisons
    if (this.state.count !== prevState.count) {
      console.log('Count changed!');
    }
  }
  
  // 3. UNMOUNTING PHASE
  
  componentWillUnmount() {
    console.log('6. componentWillUnmount - Before removal');
    // Perfect for:
    // - Cleanup subscriptions
    // - Remove event listeners
    // - Cancel API requests
  }
  
  render() {
    console.log('Render - Creating virtual DOM');
    return <div>{this.state.count}</div>;
  }
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Modern Approach: useEffect Hook</h2>
        <CodeBlock
          code={`import { useState, useEffect } from 'react';

function LifecycleWithHooks() {
  const [count, setCount] = useState(0);
  
  // ComponentDidMount + ComponentDidUpdate
  useEffect(() => {
    console.log('Component mounted or count updated');
    document.title = \`Count: \${count}\`;
  }); // No dependency array = runs after every render
  
  // ComponentDidMount only (runs once)
  useEffect(() => {
    console.log('Component mounted');
    
    // Fetch data
    fetch('/api/data')
      .then(res => res.json())
      .then(data => console.log(data));
  }, []); // Empty array = runs once
  
  // ComponentDidUpdate (specific dependency)
  useEffect(() => {
    console.log('Count changed:', count);
  }, [count]); // Runs when count changes
  
  // ComponentWillUnmount (cleanup)
  useEffect(() => {
    const timer = setInterval(() => {
      console.log('Tick');
    }, 1000);
    
    // Cleanup function (like componentWillUnmount)
    return () => {
      console.log('Cleanup: Clear interval');
      clearInterval(timer);
    };
  }, []);
  
  return <div>{count}</div>;
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Lifecycle Method to Hook Mapping</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b">
                <th className="text-left p-2">Class Component</th>
                <th className="text-left p-2">Function Component (Hooks)</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              <tr className="border-b">
                <td className="p-2">constructor()</td>
                <td className="p-2">useState()</td>
              </tr>
              <tr className="border-b">
                <td className="p-2">componentDidMount()</td>
                <td className="p-2">useEffect with empty array</td>
              </tr>
              <tr className="border-b">
                <td className="p-2">componentDidUpdate()</td>
                <td className="p-2">useEffect with dependencies</td>
              </tr>
              <tr className="border-b">
                <td className="p-2">componentWillUnmount()</td>
                <td className="p-2">useEffect cleanup function</td>
              </tr>
              <tr className="border-b">
                <td className="p-2">shouldComponentUpdate()</td>
                <td className="p-2">React.memo() or useMemo()</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Common Patterns</h2>
        <CodeBlock
          code={`// 1. Fetch data on mount
function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  
  useEffect(() => {
    fetch(\`/api/users/\${userId}\`)
      .then(r => r.json())
      .then(setUser);
  }, [userId]); // Re-fetch if userId changes
  
  return <div>{user?.name}</div>;
}

// 2. Set up and clean up subscription
function ChatRoom({ roomId }) {
  useEffect(() => {
    const socket = connectToChat(roomId);
    
    // Cleanup when component unmounts or roomId changes
    return () => {
      socket.disconnect();
    };
  }, [roomId]);
  
  return <div>Chat Room {roomId}</div>;
}

// 3. Add and remove event listener
function WindowSize() {
  const [width, setWidth] = useState(window.innerWidth);
  
  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    
    window.addEventListener('resize', handleResize);
    
    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);
  
  return <div>Width: {width}px</div>;
}

// 4. Timer with cleanup
function Timer() {
  const [seconds, setSeconds] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds(s => s + 1);
    }, 1000);
    
    return () => clearInterval(interval);
  }, []);
  
  return <div>{seconds} seconds</div>;
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Lifecycle Flow Diagram</h2>
        <CodeBlock
          code={`// Component Lifecycle Flow

MOUNTING:
1. constructor() → Initialize state
2. render() → Create virtual DOM
3. React updates DOM
4. componentDidMount() / useEffect(() => {}, [])
   ↓
   Component is now on screen

UPDATING (when props/state change):
1. render() → Create new virtual DOM
2. React compares and updates DOM
3. componentDidUpdate() / useEffect(() => {}, [deps])
   ↓
   Component updated on screen

UNMOUNTING:
1. componentWillUnmount() / useEffect cleanup
2. Component removed from DOM

// Example timeline
<Component />
  ↓
constructor() / useState()     // State initialized
  ↓
render()                       // First render
  ↓
componentDidMount()           // After first render
  ↓
[User changes state]
  ↓
render()                      // Re-render
  ↓
componentDidUpdate()          // After re-render
  ↓
[Component removed]
  ↓
componentWillUnmount()       // Cleanup`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Key Takeaways</h2>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Lifecycle has 3 phases: Mounting, Updating, Unmounting</li>
          <li>Class components use lifecycle methods</li>
          <li>Function components use useEffect Hook</li>
          <li>useEffect(() =&gt; {}, []) = componentDidMount</li>
          <li>useEffect cleanup = componentWillUnmount</li>
          <li>Always clean up subscriptions and listeners</li>
          <li>Modern React prefers Hooks over class lifecycle</li>
        </ul>
      </section>
    </div>
  );
};
