import { CodeBlock } from "@/components/CodeBlock";

export const ListKeysContent = () => {
  return (
    <div className="space-y-6">
      <section>
        <h2 className="text-2xl font-semibold mb-4">Why Does React Need Keys?</h2>
        <p className="text-muted-foreground mb-4">
          Keys help React identify which items in a list have changed, been added, or removed. 
          Keys give elements a stable identity and help React optimize rendering performance by 
          minimizing DOM manipulations.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Basic Example</h2>
        <CodeBlock
          code={`function TodoList() {
  const todos = [
    { id: 1, text: 'Learn React' },
    { id: 2, text: 'Build a project' },
    { id: 3, text: 'Deploy app' }
  ];
  
  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id}>
          {todo.text}
        </li>
      ))}
    </ul>
  );
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Without Keys - What Happens?</h2>
        <CodeBlock
          code={`// ❌ Warning: Each child should have a unique "key" prop
function BadList() {
  const items = ['Apple', 'Banana', 'Orange'];
  
  return (
    <ul>
      {items.map(item => (
        <li>{item}</li>  // Missing key!
      ))}
    </ul>
  );
}

// When items change order or are added/removed,
// React may re-render unnecessarily or incorrectly`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Good vs Bad Key Choices</h2>
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold mb-2 text-green-600">✅ Good Keys</h3>
            <CodeBlock
              code={`// Using unique IDs from database
function UserList({ users }) {
  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>
          {user.name}
        </li>
      ))}
    </ul>
  );
}

// Using unique identifiers
function ProductList({ products }) {
  return (
    <div>
      {products.map(product => (
        <ProductCard 
          key={product.sku}  // SKU is unique
          product={product}
        />
      ))}
    </div>
  );
}`}
            />
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2 text-red-600">❌ Bad Keys</h3>
            <CodeBlock
              code={`// Using array index (problematic if list can change)
function BadExample({ items }) {
  return (
    <ul>
      {items.map((item, index) => (
        <li key={index}>  {/* ❌ Avoid using index */}
          {item}
        </li>
      ))}
    </ul>
  );
}

// Using random values (creates new keys on every render)
function WorsExample({ items }) {
  return (
    <ul>
      {items.map(item => (
        <li key={Math.random()}>  {/* ❌ Never use random */}
          {item}
        </li>
      ))}
    </ul>
  );
}`}
            />
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Why Index as Key is Problematic</h2>
        <CodeBlock
          code={`// Example: Reordering items with index keys
const initialList = ['A', 'B', 'C'];

// React sees this with index keys:
// <li key={0}>A</li>
// <li key={1}>B</li>
// <li key={2}>C</li>

// After reordering to ['C', 'B', 'A']:
// <li key={0}>C</li>  // Same key, different content!
// <li key={1}>B</li>  // Same key, same content
// <li key={2}>A</li>  // Same key, different content!

// React thinks items 0 and 2 were updated, not reordered
// This can cause bugs with component state and performance issues`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">When Index Keys are Acceptable</h2>
        <CodeBlock
          code={`// ✅ OK to use index when:
// 1. List is static (never reordered, added to, or removed)
// 2. Items have no IDs
// 3. List will never be filtered or reordered

function StaticList() {
  const staticItems = ['Home', 'About', 'Contact'];
  
  return (
    <nav>
      {staticItems.map((item, index) => (
        <a key={index} href={\`#\${item.toLowerCase()}\`}>
          {item}
        </a>
      ))}
    </nav>
  );
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Creating Keys for Data Without IDs</h2>
        <CodeBlock
          code={`// If your data doesn't have IDs, create them:

// Option 1: Add IDs during data processing
function addIds(items) {
  return items.map((item, index) => ({
    ...item,
    id: \`\${Date.now()}-\${index}\`
  }));
}

// Option 2: Use a library like uuid
import { v4 as uuidv4 } from 'uuid';

function ProductList({ products }) {
  const productsWithIds = products.map(product => ({
    ...product,
    id: product.id || uuidv4()
  }));
  
  return (
    <div>
      {productsWithIds.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

// Option 3: Combine multiple fields to create unique key
function UserList({ users }) {
  return (
    <ul>
      {users.map(user => (
        <li key={\`\${user.email}-\${user.timestamp}\`}>
          {user.name}
        </li>
      ))}
    </ul>
  );
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Keys Must Be Unique Among Siblings</h2>
        <CodeBlock
          code={`// Keys only need to be unique among siblings
function App() {
  const fruits = [
    { id: 1, name: 'Apple' },
    { id: 2, name: 'Banana' }
  ];
  
  const vegetables = [
    { id: 1, name: 'Carrot' },  // OK - different list
    { id: 2, name: 'Broccoli' }
  ];
  
  return (
    <div>
      <h2>Fruits</h2>
      <ul>
        {fruits.map(item => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
      
      <h2>Vegetables</h2>
      <ul>
        {vegetables.map(item => (
          <li key={item.id}>{item.name}</li>  {/* Same IDs OK */}
        ))}
      </ul>
    </div>
  );
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Key Takeaways</h2>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>Always use keys</strong> when rendering lists with map()</li>
          <li><strong>Keys must be unique</strong> among siblings</li>
          <li><strong>Keys should be stable</strong> - same item = same key across renders</li>
          <li><strong>Prefer unique IDs</strong> over array indices</li>
          <li><strong>Never use Math.random()</strong> for keys</li>
          <li><strong>Index keys are OK</strong> only for static lists</li>
          <li><strong>Keys help performance</strong> by allowing React to track items efficiently</li>
        </ul>
      </section>
    </div>
  );
};
