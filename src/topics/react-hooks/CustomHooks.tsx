import { CodeBlock } from "@/components/CodeBlock";
import { InteractivePlayground } from "@/components/InteractivePlayground";

export const CustomHooksContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">What are Custom Hooks?</h2>
        <p className="text-muted-foreground leading-relaxed">
          Custom Hooks are JavaScript functions that start with "use" and can call other Hooks. 
          They allow you to extract component logic into reusable functions, making your code more 
          maintainable and reducing duplication.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Why Use Custom Hooks?</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Reuse stateful logic between components</li>
          <li>Keep components clean and focused</li>
          <li>Share logic without render props or HOCs</li>
          <li>Better code organization and testability</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Basic Custom Hook Example</h3>
        <CodeBlock
          code={`import { useState, useEffect } from 'react';

// Custom hook for fetching data
function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetch(url)
      .then(response => response.json())
      .then(data => {
        setData(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err);
        setLoading(false);
      });
  }, [url]);

  return { data, loading, error };
}

// Using the custom hook
function UserProfile() {
  const { data, loading, error } = useFetch('/api/user');

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;
  
  return <div>Hello, {data.name}!</div>;
}`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">useLocalStorage Hook</h3>
        <CodeBlock
          code={`import { useState, useEffect } from 'react';

function useLocalStorage(key, initialValue) {
  // Get initial value from localStorage or use default
  const [value, setValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.log(error);
      return initialValue;
    }
  });

  // Update localStorage when value changes
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.log(error);
    }
  }, [key, value]);

  return [value, setValue];
}

// Usage
function App() {
  const [name, setName] = useLocalStorage('name', 'Guest');
  
  return (
    <div>
      <input 
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
      />
      <p>Hello, {name}!</p>
    </div>
  );
}`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">useToggle Hook</h3>
        <CodeBlock
          code={`import { useState } from 'react';

function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue);

  const toggle = () => setValue(prev => !prev);
  const setTrue = () => setValue(true);
  const setFalse = () => setValue(false);

  return [value, { toggle, setTrue, setFalse }];
}

// Usage
function Modal() {
  const [isOpen, { toggle, setTrue, setFalse }] = useToggle(false);

  return (
    <>
      <button onClick={toggle}>Toggle Modal</button>
      <button onClick={setTrue}>Open Modal</button>
      <button onClick={setFalse}>Close Modal</button>
      
      {isOpen && (
        <div className="modal">
          <h2>Modal Content</h2>
          <button onClick={toggle}>Close</button>
        </div>
      )}
    </>
  );
}`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">useDebounce Hook</h3>
        <CodeBlock
          code={`import { useState, useEffect } from 'react';

function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

// Usage - Search with debounce
function SearchBox() {
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearch = useDebounce(searchTerm, 500);

  useEffect(() => {
    if (debouncedSearch) {
      // API call happens only after user stops typing for 500ms
      console.log('Searching for:', debouncedSearch);
    }
  }, [debouncedSearch]);

  return (
    <input
      type="text"
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      placeholder="Search..."
    />
  );
}`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Custom Hook Rules</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Always start custom hook names with "use"</li>
          <li>Can call other Hooks inside custom Hooks</li>
          <li>Follow all Hook rules (don't call in loops, conditions, etc.)</li>
          <li>Custom Hooks share logic, not state</li>
          <li>Each component using a custom Hook has independent state</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Key Takeaways</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Custom Hooks extract reusable logic</li>
          <li>Must start with "use" prefix</li>
          <li>Can use other built-in or custom Hooks</li>
          <li>Each usage creates independent state</li>
          <li>Makes code more maintainable and testable</li>
        </ul>
      </section>
    </div>
  );
};
