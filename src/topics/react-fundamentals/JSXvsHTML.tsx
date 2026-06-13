import { CodeBlock } from "@/components/CodeBlock";
import { InteractivePlayground } from "@/components/InteractivePlayground";

export const JSXvsHTMLContent = () => {
  return (
    <div className="space-y-6">
      <section>
        <h2 className="text-2xl font-semibold mb-4">What is JSX?</h2>
        <p className="text-muted-foreground mb-4">
          JSX (JavaScript XML) is a syntax extension for JavaScript that looks similar to HTML. 
          It allows you to write HTML-like code in your JavaScript files. JSX makes it easier 
          to write and visualize the structure of your React components.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Key Differences</h2>
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold mb-2">1. className vs class</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-medium mb-2">HTML</p>
                <CodeBlock code={`<div class="container">Hello</div>`} />
              </div>
              <div>
                <p className="text-sm font-medium mb-2">JSX</p>
                <CodeBlock code={`<div className="container">Hello</div>`} />
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2">2. Self-Closing Tags</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-medium mb-2">HTML (optional)</p>
                <CodeBlock code={`<img src="logo.png">
<input type="text">
<br>`} />
              </div>
              <div>
                <p className="text-sm font-medium mb-2">JSX (required)</p>
                <CodeBlock code={`<img src="logo.png" />
<input type="text" />
<br />`} />
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2">3. JavaScript Expressions</h3>
            <CodeBlock
              code={`// JSX allows JavaScript expressions in curly braces
const name = "Alice";
const element = <h1>Hello, {name}!</h1>;

// You can use any JavaScript expression
const user = { firstName: "John", lastName: "Doe" };
const greeting = (
  <div>
    <h1>Welcome, {user.firstName} {user.lastName}</h1>
    <p>Current time: {new Date().toLocaleTimeString()}</p>
    <p>2 + 2 = {2 + 2}</p>
  </div>
);`}
            />
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2">4. Inline Styles</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-medium mb-2">HTML</p>
                <CodeBlock code={`<div style="color: red; font-size: 16px;">
  Text
</div>`} />
              </div>
              <div>
                <p className="text-sm font-medium mb-2">JSX (object syntax)</p>
                <CodeBlock code={`<div style={{ color: 'red', fontSize: 16 }}>
  Text
</div>`} />
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2">5. Event Handlers</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-medium mb-2">HTML</p>
                <CodeBlock code={`<button onclick="handleClick()">
  Click me
</button>`} />
              </div>
              <div>
                <p className="text-sm font-medium mb-2">JSX (camelCase)</p>
                <CodeBlock code={`<button onClick={handleClick}>
  Click me
</button>`} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">More JSX Differences</h2>
        <CodeBlock
          code={`// htmlFor instead of for (label)
<label htmlFor="input-id">Name:</label>
<input id="input-id" />

// Attribute names use camelCase
<div
  className="box"
  onClick={handleClick}
  onMouseEnter={handleHover}
  tabIndex={0}
  aria-label="Description"
/>

// Comments in JSX
<div>
  {/* This is a comment in JSX */}
  <p>Visible content</p>
</div>

// Boolean attributes
<input disabled={true} />  // or just <input disabled />
<input checked={false} />
<button type="submit" autoFocus />`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">JSX Must Return Single Root Element</h2>
        <CodeBlock
          code={`// ❌ Wrong - Multiple root elements
function Component() {
  return (
    <h1>Title</h1>
    <p>Paragraph</p>
  );
}

// ✅ Correct - Wrapped in single element
function Component() {
  return (
    <div>
      <h1>Title</h1>
      <p>Paragraph</p>
    </div>
  );
}

// ✅ Also correct - Using Fragment
function Component() {
  return (
    <>
      <h1>Title</h1>
      <p>Paragraph</p>
    </>
  );
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Key Takeaways</h2>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>JSX is not HTML - it's JavaScript that looks like HTML</li>
          <li>JSX gets compiled to JavaScript function calls</li>
          <li>Use <code>className</code> instead of <code>class</code></li>
          <li>All tags must be closed (self-closing for single tags)</li>
          <li>Event handlers use camelCase (onClick, onChange, etc.)</li>
          <li>JavaScript expressions go inside curly braces {'{}'}</li>
          <li>Must return a single root element (or use Fragments)</li>
        </ul>
      </section>
    </div>
  );
};
