import { CodeBlock } from "@/components/CodeBlock";

export const WhatIsReactContent = () => {
  return (
    <div className="space-y-6">
      <section>
        <h2 className="text-2xl font-semibold mb-4">What is React?</h2>
        <p className="text-muted-foreground mb-4">
          React is a JavaScript library for building user interfaces, particularly single-page 
          applications (SPAs). Created by Facebook (Meta), React allows developers to create 
          reusable UI components that efficiently update and render when data changes.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Key Features</h2>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>Component-Based:</strong> Build encapsulated components that manage their own state</li>
          <li><strong>Declarative:</strong> Design simple views for each state, React efficiently updates the right components</li>
          <li><strong>Virtual DOM:</strong> React creates an in-memory representation of the DOM for fast updates</li>
          <li><strong>JSX:</strong> Write HTML-like syntax directly in JavaScript</li>
          <li><strong>Unidirectional Data Flow:</strong> Data flows in one direction, making code more predictable</li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">A Simple React Component</h2>
        <CodeBlock
          code={`import React from 'react';

// Function Component
function Welcome(props) {
  return <h1>Hello, {props.name}!</h1>;
}

// Using the component
function App() {
  return (
    <div>
      <Welcome name="Alice" />
      <Welcome name="Bob" />
      <Welcome name="Charlie" />
    </div>
  );
}

export default App;`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">React vs Vanilla JavaScript</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <h3 className="text-lg font-semibold mb-2">Vanilla JavaScript</h3>
            <CodeBlock
              code={`// Vanilla JS - Imperative
const button = document.createElement('button');
button.textContent = 'Click me';
button.onclick = () => {
  button.textContent = 'Clicked!';
};
document.body.appendChild(button);`}
            />
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-2">React</h3>
            <CodeBlock
              code={`// React - Declarative
function Button() {
  const [text, setText] = useState('Click me');
  
  return (
    <button onClick={() => setText('Clicked!')}>
      {text}
    </button>
  );
}`}
            />
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Why Use React?</h2>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>Reusable Components:</strong> Build once, use everywhere</li>
          <li><strong>Better Performance:</strong> Virtual DOM optimizes rendering</li>
          <li><strong>Rich Ecosystem:</strong> Thousands of libraries and tools</li>
          <li><strong>Strong Community:</strong> Excellent support and resources</li>
          <li><strong>Mobile Development:</strong> React Native for mobile apps</li>
          <li><strong>SEO Friendly:</strong> Server-side rendering capabilities</li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Popular Apps Built with React</h2>
        <p className="text-muted-foreground">
          Facebook, Instagram, Netflix, Airbnb, Uber, WhatsApp Web, Reddit, Discord, and thousands 
          more companies use React to build their user interfaces.
        </p>
      </section>
    </div>
  );
};
