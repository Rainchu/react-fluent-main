import { CodeBlock } from "@/components/CodeBlock";
import { InteractivePlayground } from "@/components/InteractivePlayground";

export const ControlledUncontrolledContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Controlled vs Uncontrolled Components</h2>
        <p className="text-muted-foreground leading-relaxed">
          In React, form inputs can be either controlled (React manages the value) or uncontrolled 
          (DOM manages the value). Understanding the difference is crucial for form handling.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Uncontrolled Components</h3>
        <p className="text-muted-foreground">
          Uncontrolled components store their own state in the DOM. You access their values using refs.
        </p>
        <CodeBlock
          code={`import { useRef } from 'react';

function UncontrolledForm() {
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Get values from DOM
    const name = nameRef.current.value;
    const email = emailRef.current.value;
    
    console.log('Submitted:', { name, email });
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        ref={nameRef}
        defaultValue="John"
        placeholder="Name"
      />
      <input
        type="email"
        ref={emailRef}
        defaultValue="john@example.com"
        placeholder="Email"
      />
      <button type="submit">Submit</button>
    </form>
  );
}

// File input is always uncontrolled
function FileUpload() {
  const fileRef = useRef(null);
  
  const handleSubmit = (e) => {
    e.preventDefault();
    const file = fileRef.current.files[0];
    console.log('File:', file.name);
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input type="file" ref={fileRef} />
      <button type="submit">Upload</button>
    </form>
  );
}`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Controlled Components</h3>
        <p className="text-muted-foreground">
          Controlled components have their values controlled by React state. Changes flow through React.
        </p>
        <CodeBlock
          code={`import { useState } from 'react';

function ControlledForm() {
  const [name, setName] = useState('John');
  const [email, setEmail] = useState('john@example.com');
  
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Submitted:', { name, email });
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Name"
      />
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
      />
      <button type="submit">Submit</button>
    </form>
  );
}

// Real-time validation with controlled inputs
function ControlledWithValidation() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  
  const handleChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    
    // Real-time validation
    if (value && !value.includes('@')) {
      setError('Email must contain @');
    } else {
      setError('');
    }
  };
  
  return (
    <div>
      <input
        type="email"
        value={email}
        onChange={handleChange}
        placeholder="Email"
      />
      {error && <p className="error">{error}</p>}
      <p>Current value: {email}</p>
    </div>
  );
}`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Side-by-Side Comparison</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <h4 className="font-semibold mb-2">Uncontrolled</h4>
            <CodeBlock
              code={`// DOM manages state
function Uncontrolled() {
  const inputRef = useRef(null);
  
  const handleClick = () => {
    // Read from DOM
    alert(inputRef.current.value);
  };
  
  return (
    <>
      <input
        ref={inputRef}
        defaultValue="Hello"
      />
      <button onClick={handleClick}>
        Show Value
      </button>
    </>
  );
}`}
            />
          </div>
          <div>
            <h4 className="font-semibold mb-2">Controlled</h4>
            <CodeBlock
              code={`// React manages state
function Controlled() {
  const [value, setValue] = useState('Hello');
  
  const handleClick = () => {
    // Value already in state
    alert(value);
  };
  
  return (
    <>
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button onClick={handleClick}>
        Show Value
      </button>
    </>
  );
}`}
            />
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Key Differences</h3>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b">
                <th className="text-left p-2">Feature</th>
                <th className="text-left p-2">Uncontrolled</th>
                <th className="text-left p-2">Controlled</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground text-sm">
              <tr className="border-b">
                <td className="p-2">Value stored</td>
                <td className="p-2">In DOM</td>
                <td className="p-2">In React state</td>
              </tr>
              <tr className="border-b">
                <td className="p-2">Access value</td>
                <td className="p-2">Using ref</td>
                <td className="p-2">From state variable</td>
              </tr>
              <tr className="border-b">
                <td className="p-2">Update value</td>
                <td className="p-2">User types directly</td>
                <td className="p-2">Via onChange handler</td>
              </tr>
              <tr className="border-b">
                <td className="p-2">Initial value</td>
                <td className="p-2">defaultValue</td>
                <td className="p-2">value prop</td>
              </tr>
              <tr className="border-b">
                <td className="p-2">Validation</td>
                <td className="p-2">On submit</td>
                <td className="p-2">Real-time possible</td>
              </tr>
              <tr className="border-b">
                <td className="p-2">Code</td>
                <td className="p-2">Less code</td>
                <td className="p-2">More code</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">When to Use Each</h3>
        <CodeBlock
          code={`// Use UNCONTROLLED when:

// 1. Simple forms (just need final values)
function SimpleForm() {
  const nameRef = useRef();
  
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(nameRef.current.value);
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input ref={nameRef} />
      <button>Submit</button>
    </form>
  );
}

// 2. File inputs (always uncontrolled)
function FileInput() {
  const fileRef = useRef();
  // Files cannot be controlled
  return <input type="file" ref={fileRef} />;
}

// Use CONTROLLED when:

// 1. Real-time validation
function EmailInput() {
  const [email, setEmail] = useState('');
  const isValid = email.includes('@');
  
  return (
    <input
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      className={isValid ? 'valid' : 'invalid'}
    />
  );
}

// 2. Conditional rendering based on input
function ConditionalForm() {
  const [showPhone, setShowPhone] = useState(false);
  
  return (
    <>
      <input
        type="checkbox"
        checked={showPhone}
        onChange={(e) => setShowPhone(e.target.checked)}
      />
      <label>Add phone number</label>
      
      {showPhone && (
        <input type="tel" placeholder="Phone" />
      )}
    </>
  );
}

// 3. Dynamic input formatting
function PhoneInput() {
  const [phone, setPhone] = useState('');
  
  const handleChange = (e) => {
    // Format as (123) 456-7890
    let value = e.target.value.replace(/\\D/g, '');
    if (value.length > 3) value = \`(\${value.slice(0,3)}) \${value.slice(3)}\`;
    if (value.length > 9) value = \`\${value.slice(0,9)}-\${value.slice(9,13)}\`;
    setPhone(value);
  };
  
  return (
    <input
      value={phone}
      onChange={handleChange}
      placeholder="Phone number"
    />
  );
}

// 4. Multiple inputs need to interact
function PasswordMatch() {
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const matches = password === confirm;
  
  return (
    <>
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <input
        type="password"
        value={confirm}
        onChange={(e) => setConfirm(e.target.value)}
      />
      {!matches && <p>Passwords don't match</p>}
    </>
  );
}`}
        />
      </section>

      <InteractivePlayground
        initialCode={`// Try both approaches!
// This code won't work in the playground but shows the concepts

// Uncontrolled
function UncontrolledExample() {
  const inputRef = useRef(null);
  return <input ref={inputRef} defaultValue="Uncontrolled" />;
}

// Controlled
function ControlledExample() {
  const [value, setValue] = useState('Controlled');
  return (
    <input
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  );
}

console.log('Both work, but controlled gives more control!');`}
      />

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Key Takeaways</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Controlled: React manages value via state and onChange</li>
          <li>Uncontrolled: DOM manages value, accessed via ref</li>
          <li>Controlled is preferred for most use cases</li>
          <li>Use controlled for validation, formatting, dynamic forms</li>
          <li>Use uncontrolled for simple forms or file inputs</li>
          <li>File inputs are always uncontrolled</li>
        </ul>
      </section>
    </div>
  );
};
