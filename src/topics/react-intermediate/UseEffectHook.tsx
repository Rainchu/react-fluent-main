import { CodeBlock } from "@/components/CodeBlock";
import { InteractivePlayground } from "@/components/InteractivePlayground";

export const UseEffectHookContent = () => {
  return (
    <div className="space-y-6">
      <section>
        <h2 className="text-2xl font-semibold mb-4">What is useEffect?</h2>
        <p className="text-muted-foreground mb-4">
          useEffect is a React Hook that lets you perform side effects in functional components. 
          Side effects include data fetching, subscriptions, timers, manually changing the DOM, 
          and more. It runs after render and can optionally clean up before the component unmounts.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Basic Syntax</h2>
        <CodeBlock
          code={`import { useEffect } from 'react';

function Component() {
  useEffect(() => {
    // Side effect code here
    console.log('Effect ran!');
    
    // Optional cleanup function
    return () => {
      console.log('Cleanup!');
    };
  }, [/* dependencies */]);
  
  return <div>Component</div>;
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Three Types of useEffect</h2>
        
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold mb-2">1. No Dependency Array - Runs After Every Render</h3>
            <CodeBlock
              code={`function Component() {
  const [count, setCount] = useState(0);
  
  // Runs after EVERY render
  useEffect(() => {
    console.log('Effect ran! Count:', count);
  });  // ⚠️ No dependency array
  
  return (
    <button onClick={() => setCount(count + 1)}>
      Clicked {count} times
    </button>
  );
}`}
            />
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2">2. Empty Dependency Array - Runs Once (Mount)</h3>
            <CodeBlock
              code={`function Component() {
  // Runs only ONCE after initial render
  useEffect(() => {
    console.log('Component mounted!');
    
    // Fetch data, set up subscriptions, etc.
    fetchData();
    
    return () => {
      console.log('Component unmounted!');
    };
  }, []);  // ✅ Empty array
  
  return <div>Component</div>;
}`}
            />
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2">3. With Dependencies - Runs When Dependencies Change</h3>
            <CodeBlock
              code={`function Component() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('John');
  
  // Runs when 'count' changes
  useEffect(() => {
    console.log('Count changed:', count);
    document.title = \`Count: \${count}\`;
  }, [count]);  // ✅ Dependency array with count
  
  // Runs when 'name' changes
  useEffect(() => {
    console.log('Name changed:', name);
  }, [name]);  // ✅ Dependency array with name
  
  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Count: {count}</button>
      <input value={name} onChange={(e) => setName(e.target.value)} />
    </div>
  );
}`}
            />
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Common Use Cases</h2>
        
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold mb-2">Fetching Data</h3>
            <CodeBlock
              code={`function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    // Reset states when userId changes
    setLoading(true);
    setError(null);
    
    // Fetch user data
    fetch(\`/api/users/\${userId}\`)
      .then(res => res.json())
      .then(data => {
        setUser(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [userId]);  // Re-fetch when userId changes
  
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  return <div>{user.name}</div>;
}`}
            />
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2">Setting Up Subscriptions</h3>
            <CodeBlock
              code={`function ChatRoom({ roomId }) {
  const [messages, setMessages] = useState([]);
  
  useEffect(() => {
    // Subscribe to chat room
    const subscription = chatAPI.subscribe(roomId, (message) => {
      setMessages(prev => [...prev, message]);
    });
    
    // Cleanup: unsubscribe when component unmounts
    // or when roomId changes
    return () => {
      subscription.unsubscribe();
    };
  }, [roomId]);
  
  return (
    <div>
      {messages.map(msg => <p key={msg.id}>{msg.text}</p>)}
    </div>
  );
}`}
            />
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2">Timers and Intervals</h3>
            <CodeBlock
              code={`function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  
  useEffect(() => {
    if (!isRunning) return;
    
    const intervalId = setInterval(() => {
      setSeconds(prev => prev + 1);
    }, 1000);
    
    // Cleanup: clear interval
    return () => clearInterval(intervalId);
  }, [isRunning]);
  
  return (
    <div>
      <p>Time: {seconds}s</p>
      <button onClick={() => setIsRunning(!isRunning)}>
        {isRunning ? 'Pause' : 'Start'}
      </button>
      <button onClick={() => setSeconds(0)}>Reset</button>
    </div>
  );
}`}
            />
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2">Event Listeners</h3>
            <CodeBlock
              code={`function WindowSize() {
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight
  });
  
  useEffect(() => {
    const handleResize = () => {
      setSize({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };
    
    // Add event listener
    window.addEventListener('resize', handleResize);
    
    // Cleanup: remove event listener
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);  // Empty array - set up once
  
  return <div>Window: {size.width} x {size.height}</div>;
}`}
            />
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Cleanup Functions</h2>
        <CodeBlock
          code={`function Component() {
  useEffect(() => {
    // Setup
    console.log('Setting up...');
    const subscription = dataSource.subscribe();
    const timerId = setTimeout(() => {}, 1000);
    window.addEventListener('resize', handler);
    
    // Cleanup runs:
    // 1. Before running effect again (if dependencies changed)
    // 2. When component unmounts
    return () => {
      console.log('Cleaning up...');
      subscription.unsubscribe();
      clearTimeout(timerId);
      window.removeEventListener('resize', handler);
    };
  }, [/* dependencies */]);
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Common Mistakes</h2>
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold mb-2">❌ Missing Dependencies</h3>
            <CodeBlock
              code={`function Component() {
  const [count, setCount] = useState(0);
  
  // ❌ Wrong - count is used but not in dependencies
  useEffect(() => {
    console.log(count);
  }, []);  // Missing count!
  
  // ✅ Correct
  useEffect(() => {
    console.log(count);
  }, [count]);
}`}
            />
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2">❌ Infinite Loops</h3>
            <CodeBlock
              code={`function Component() {
  const [data, setData] = useState([]);
  
  // ❌ Wrong - creates infinite loop
  useEffect(() => {
    setData([...data, 'new']);  // Changes data
  }, [data]);  // Triggers effect again!
  
  // ✅ Correct - use functional update
  useEffect(() => {
    setData(prev => [...prev, 'new']);
  }, []);  // Runs once
}`}
            />
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2">❌ Async in useEffect</h3>
            <CodeBlock
              code={`// ❌ Wrong - useEffect callback can't be async
useEffect(async () => {
  const data = await fetchData();
  setData(data);
}, []);

// ✅ Correct - define async function inside
useEffect(() => {
  const loadData = async () => {
    const data = await fetchData();
    setData(data);
  };
  
  loadData();
}, []);

// ✅ Or use .then()
useEffect(() => {
  fetchData().then(data => setData(data));
}, []);`}
            />
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Key Takeaways</h2>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>useEffect runs after render</strong> - not during render</li>
          <li><strong>Always specify dependencies</strong> - or use empty array if no deps</li>
          <li><strong>Return cleanup function</strong> when needed (subscriptions, timers, listeners)</li>
          <li><strong>Don't call hooks conditionally</strong> - useEffect must be at top level</li>
          <li><strong>Effects run in order</strong> they're defined</li>
          <li><strong>Cleanup runs before next effect</strong> and on unmount</li>
          <li><strong>Can't use async directly</strong> - define async function inside</li>
        </ul>
      </section>
    </div>
  );
};
