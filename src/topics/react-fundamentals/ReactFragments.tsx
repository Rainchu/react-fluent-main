import { CodeBlock } from "@/components/CodeBlock";

export const ReactFragmentsContent = () => {
  return (
    <div className="space-y-6">
      <section>
        <h2 className="text-2xl font-semibold mb-4">What are React Fragments?</h2>
        <p className="text-muted-foreground mb-4">
          React Fragments let you group multiple children elements without adding extra nodes to the DOM. 
          They solve the problem of needing a single parent element in JSX while keeping your DOM clean.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">The Problem: Extra Wrapper Divs</h2>
        <CodeBlock
          code={`// ❌ Problem: Must return single element
function UserInfo() {
  return (
    <h1>Name</h1>
    <p>Email</p>
    // Error! Can't return multiple elements
  );
}

// ❌ Bad solution: Extra div wrapper
function UserInfo() {
  return (
    <div>
      <h1>Name</h1>
      <p>Email</p>
    </div>
  );
}

// Rendered DOM:
<div class="user-list">
  <div>  {/* Extra unnecessary div! */}
    <h1>Name</h1>
    <p>Email</p>
  </div>
</div>

// This extra div can:
// - Break CSS layouts
// - Add unnecessary nesting
// - Make DOM inspection harder`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Solution: React Fragments</h2>
        <CodeBlock
          code={`import { Fragment } from 'react';

// Method 1: <Fragment> syntax
function UserInfo() {
  return (
    <Fragment>
      <h1>Name</h1>
      <p>Email</p>
    </Fragment>
  );
}

// Method 2: Short syntax <>...</>  (Recommended!)
function UserInfo() {
  return (
    <>
      <h1>Name</h1>
      <p>Email</p>
    </>
  );
}

// Rendered DOM (no extra wrapper!):
<div class="user-list">
  <h1>Name</h1>
  <p>Email</p>
</div>`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Practical Examples</h2>
        <CodeBlock
          code={`// 1. Returning multiple elements
function Columns() {
  return (
    <>
      <td>Column 1</td>
      <td>Column 2</td>
      <td>Column 3</td>
    </>
  );
}

function Table() {
  return (
    <table>
      <tr>
        <Columns />
      </tr>
    </table>
  );
}

// Renders correctly as:
// <table>
//   <tr>
//     <td>Column 1</td>
//     <td>Column 2</td>
//     <td>Column 3</td>
//   </tr>
// </table>

// 2. Conditional rendering
function UserProfile({ isAdmin }) {
  return (
    <div>
      <h1>Profile</h1>
      {isAdmin && (
        <>
          <button>Edit User</button>
          <button>Delete User</button>
          <button>View Logs</button>
        </>
      )}
    </div>
  );
}

// 3. List rendering
function TodoList({ todos }) {
  return (
    <ul>
      {todos.map(todo => (
        <Fragment key={todo.id}>
          <li>{todo.title}</li>
          <li className="description">{todo.description}</li>
        </Fragment>
      ))}
    </ul>
  );
}

// Note: Use <Fragment> when you need keys!
// Short syntax <> doesn't support keys`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Fragment with Keys</h2>
        <CodeBlock
          code={`import { Fragment } from 'react';

// ✅ Use <Fragment> when you need keys in lists
function GlossaryList({ items }) {
  return (
    <dl>
      {items.map(item => (
        <Fragment key={item.id}>
          <dt>{item.term}</dt>
          <dd>{item.definition}</dd>
        </Fragment>
      ))}
    </dl>
  );
}

// ❌ Short syntax doesn't support keys
function GlossaryList({ items }) {
  return (
    <dl>
      {items.map(item => (
        <> {/* Error: key not supported */}
          <dt>{item.term}</dt>
          <dd>{item.definition}</dd>
        </>
      ))}
    </dl>
  );
}

// Usage
const glossary = [
  { id: 1, term: 'React', definition: 'A JavaScript library' },
  { id: 2, term: 'JSX', definition: 'JavaScript XML' }
];

<GlossaryList items={glossary} />`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">When to Use Fragments</h2>
        <CodeBlock
          code={`// 1. Avoiding wrapper divs in layouts
function UserCard() {
  return (
    <>
      <UserAvatar />
      <UserName />
      <UserEmail />
    </>
  );
}

// 2. Table rows and cells
function ProductRow({ product }) {
  return (
    <>
      <td>{product.name}</td>
      <td>{product.price}</td>
      <td>{product.stock}</td>
    </>
  );
}

// 3. Conditional groups
function Toolbar({ isAuthenticated }) {
  return (
    <nav>
      <Logo />
      {isAuthenticated ? (
        <>
          <ProfileButton />
          <SettingsButton />
          <LogoutButton />
        </>
      ) : (
        <>
          <LoginButton />
          <SignupButton />
        </>
      )}
    </nav>
  );
}

// 4. Returning arrays of elements
function ListItems() {
  const items = ['Apple', 'Banana', 'Orange'];
  
  return (
    <>
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </>
  );
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Fragment vs Div: Comparison</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <h3 className="text-lg font-semibold mb-2">With Div (Bad)</h3>
            <CodeBlock
              code={`function Columns() {
  return (
    <div>
      <td>A</td>
      <td>B</td>
    </div>
  );
}

// Renders:
<table>
  <tr>
    <div>  {/* Invalid HTML! */}
      <td>A</td>
      <td>B</td>
    </div>
  </tr>
</table>

// Breaks table layout!`}
            />
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-2">With Fragment (Good)</h3>
            <CodeBlock
              code={`function Columns() {
  return (
    <>
      <td>A</td>
      <td>B</td>
    </>
  );
}

// Renders:
<table>
  <tr>
    <td>A</td>
    <td>B</td>
  </tr>
</table>

// Perfect! Valid HTML`}
            />
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Common Use Cases</h2>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>Table elements:</strong> td, tr without wrapper divs</li>
          <li><strong>List items:</strong> Multiple li elements from one component</li>
          <li><strong>Form fields:</strong> Group related inputs without extra divs</li>
          <li><strong>Conditional rendering:</strong> Show/hide multiple elements</li>
          <li><strong>Modal content:</strong> Multiple elements without wrapper</li>
          <li><strong>Layout components:</strong> Keep DOM structure clean</li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Key Takeaways</h2>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Fragments group elements without adding DOM nodes</li>
          <li>Use short syntax &lt;&gt;...&lt;/&gt; for most cases</li>
          <li>Use &lt;Fragment&gt; when you need keys</li>
          <li>Keeps DOM clean and improves performance</li>
          <li>Essential for table elements and valid HTML structure</li>
          <li>No extra CSS or layout issues from wrapper divs</li>
        </ul>
      </section>
    </div>
  );
};
