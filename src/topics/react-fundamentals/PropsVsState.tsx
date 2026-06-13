import { CodeBlock } from "@/components/CodeBlock";
import { InteractivePlayground } from "@/components/InteractivePlayground";

export const PropsVsStateContent = () => {
  return (
    <div className="space-y-6">
      <section>
        <h2 className="text-2xl font-semibold mb-4">Props vs State</h2>
        <p className="text-muted-foreground mb-4">
          Props and State are both plain JavaScript objects that hold information affecting the 
          component's render output. However, they serve different purposes and are managed differently.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">What are Props?</h2>
        <p className="text-muted-foreground mb-4">
          Props (short for "properties") are how components receive data from their parent. Props 
          are read-only and cannot be modified by the component that receives them.
        </p>
        <CodeBlock
          code={`// Parent component passes props
function App() {
  return (
    <UserCard 
      name="Alice" 
      age={28} 
      role="Developer" 
    />
  );
}

// Child component receives props
function UserCard(props) {
  return (
    <div>
      <h2>{props.name}</h2>
      <p>Age: {props.age}</p>
      <p>Role: {props.role}</p>
    </div>
  );
}

// With destructuring
function UserCard({ name, age, role }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>Age: {age}</p>
      <p>Role: {role}</p>
    </div>
  );
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">What is State?</h2>
        <p className="text-muted-foreground mb-4">
          State is data that a component manages internally. Unlike props, state can be changed 
          by the component itself. When state changes, the component re-renders.
        </p>
        <CodeBlock
          code={`import { useState } from 'react';

function Counter() {
  // State declaration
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
      <button onClick={() => setCount(0)}>
        Reset
      </button>
    </div>
  );
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Key Differences</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b">
                <th className="text-left p-3 font-semibold">Aspect</th>
                <th className="text-left p-3 font-semibold">Props</th>
                <th className="text-left p-3 font-semibold">State</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              <tr className="border-b">
                <td className="p-3">Mutability</td>
                <td className="p-3">Immutable (read-only)</td>
                <td className="p-3">Mutable (can be changed)</td>
              </tr>
              <tr className="border-b">
                <td className="p-3">Ownership</td>
                <td className="p-3">Owned by parent</td>
                <td className="p-3">Owned by component</td>
              </tr>
              <tr className="border-b">
                <td className="p-3">Source</td>
                <td className="p-3">Passed from parent</td>
                <td className="p-3">Defined in component</td>
              </tr>
              <tr className="border-b">
                <td className="p-3">Updates</td>
                <td className="p-3">Parent updates them</td>
                <td className="p-3">Component updates them</td>
              </tr>
              <tr className="border-b">
                <td className="p-3">Purpose</td>
                <td className="p-3">Configure component</td>
                <td className="p-3">Manage component data</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Combining Props and State</h2>
        <CodeBlock
          code={`function ParentComponent() {
  const [theme, setTheme] = useState('light');
  
  return (
    <div>
      <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
        Toggle Theme
      </button>
      {/* Passing state as props to child */}
      <ChildComponent theme={theme} />
    </div>
  );
}

function ChildComponent({ theme }) {
  // Child has its own state
  const [count, setCount] = useState(0);
  
  return (
    <div className={theme}>
      {/* Using props from parent */}
      <p>Current theme: {theme}</p>
      
      {/* Using own state */}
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
        <h2 className="text-2xl font-semibold mb-4">Props Flow (One-Way Data Flow)</h2>
        <CodeBlock
          code={`// Data flows DOWN from parent to children
function App() {
  const userData = {
    name: "John",
    email: "john@example.com"
  };
  
  return <Profile user={userData} />;
}

function Profile({ user }) {
  // Profile can read props but cannot modify them
  // user.name = "Jane"; // ❌ Don't do this!
  
  return <UserInfo user={user} />;
}

function UserInfo({ user }) {
  // Props continue flowing down
  return (
    <div>
      <h2>{user.name}</h2>
      <p>{user.email}</p>
    </div>
  );
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">When to Use Props vs State?</h2>
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold mb-2">Use Props when:</h3>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
              <li>Passing data from parent to child</li>
              <li>Configuring child components</li>
              <li>The data doesn't change within the component</li>
              <li>Sharing data between sibling components (via common parent)</li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-2">Use State when:</h3>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
              <li>Data changes over time within the component</li>
              <li>Handling user input (forms, toggles, etc.)</li>
              <li>Managing component-specific data</li>
              <li>Triggering re-renders when data changes</li>
            </ul>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Try It Yourself</h2>
        <InteractivePlayground
          initialCode={`// Experiment with props and state
function Demo() {
  const [message, setMessage] = React.useState("Hello");
  
  return React.createElement('div', null,
    React.createElement('input', {
      value: message,
      onChange: (e) => setMessage(e.target.value),
      style: { padding: '8px', marginBottom: '10px' }
    }),
    React.createElement(DisplayMessage, { text: message })
  );
}

function DisplayMessage({ text }) {
  return React.createElement('div', null,
    'You typed: ' + text
  );
}

// Note: This is using React.createElement since eval doesn't support JSX
const root = document.createElement('div');
document.body.appendChild(root);
console.log('Component rendered! (Check the interactive preview)');`}
        />
      </section>
    </div>
  );
};
