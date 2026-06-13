import { CodeBlock } from "@/components/CodeBlock";

export const EventDelegationContent = () => {
  return (
    <div className="space-y-6">
      <section>
        <h2 className="text-2xl font-semibold mb-4">What is Event Delegation?</h2>
        <p className="text-muted-foreground mb-4">
          Event delegation is a technique where you attach a single event listener to a parent element 
          instead of attaching listeners to multiple child elements. It uses event bubbling to handle 
          events on child elements efficiently.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Without Event Delegation (Bad)</h2>
        <CodeBlock
          code={`// Inefficient: Adding listener to each button
const buttons = document.querySelectorAll('.button');

buttons.forEach(button => {
  button.addEventListener('click', (e) => {
    console.log('Button clicked:', e.target.textContent);
  });
});

// Problems:
// 1. Memory inefficient (multiple listeners)
// 2. Doesn't work for dynamically added buttons
// 3. Hard to manage many event listeners`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">With Event Delegation (Good)</h2>
        <CodeBlock
          code={`// Efficient: Single listener on parent
const container = document.querySelector('.button-container');

container.addEventListener('click', (e) => {
  // Check if clicked element is a button
  if (e.target.classList.contains('button')) {
    console.log('Button clicked:', e.target.textContent);
  }
});

// Benefits:
// 1. Only one event listener (memory efficient)
// 2. Works for dynamically added buttons automatically
// 3. Easier to manage`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Practical Example: Todo List</h2>
        <CodeBlock
          code={`<ul id="todo-list">
  <li>
    <span class="task">Buy milk</span>
    <button class="delete">Delete</button>
  </li>
  <li>
    <span class="task">Walk dog</span>
    <button class="delete">Delete</button>
  </li>
</ul>

// Event delegation for delete buttons
const todoList = document.getElementById('todo-list');

todoList.addEventListener('click', (e) => {
  // Handle delete button clicks
  if (e.target.classList.contains('delete')) {
    const li = e.target.closest('li');
    li.remove();
  }
  
  // Handle task clicks (toggle complete)
  if (e.target.classList.contains('task')) {
    e.target.classList.toggle('completed');
  }
});

// Add new todo (works automatically with delegation!)
function addTodo(text) {
  const li = document.createElement('li');
  li.innerHTML = \`
    <span class="task">\${text}</span>
    <button class="delete">Delete</button>
  \`;
  todoList.appendChild(li);
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Using closest() for Nested Elements</h2>
        <CodeBlock
          code={`<div class="card-container">
  <div class="card" data-id="1">
    <h3>Card Title</h3>
    <p>Card content</p>
    <button class="like-btn">
      <span class="icon">❤️</span>
      Like
    </button>
  </div>
</div>

const container = document.querySelector('.card-container');

container.addEventListener('click', (e) => {
  // Find the closest button element
  const button = e.target.closest('.like-btn');
  
  if (button) {
    // Get the card even if icon was clicked
    const card = button.closest('.card');
    const cardId = card.dataset.id;
    
    console.log(\`Liked card \${cardId}\`);
    button.classList.toggle('liked');
  }
});

// This works even if user clicks:
// - The button
// - The icon inside the button
// - The text inside the button`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Event Delegation with matches()</h2>
        <CodeBlock
          code={`const table = document.querySelector('table');

table.addEventListener('click', (e) => {
  // Check if clicked element matches selector
  if (e.target.matches('td')) {
    console.log('Cell clicked:', e.target.textContent);
  }
  
  // Handle multiple element types
  if (e.target.matches('.edit-btn')) {
    const row = e.target.closest('tr');
    editRow(row);
  }
  
  if (e.target.matches('.delete-btn')) {
    const row = e.target.closest('tr');
    deleteRow(row);
  }
});

// Using helper function
function delegate(parent, selector, event, handler) {
  parent.addEventListener(event, (e) => {
    if (e.target.matches(selector)) {
      handler(e);
    }
  });
}

// Usage
delegate(document, '.button', 'click', (e) => {
  console.log('Button clicked!');
});`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">When to Use Event Delegation</h2>
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-primary mb-2">✅ Good Use Cases:</h3>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
              <li>Many similar elements (buttons, list items, table rows)</li>
              <li>Dynamically added/removed elements</li>
              <li>Large lists or tables</li>
              <li>Menu items, dropdowns</li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-destructive mb-2">❌ Not Ideal For:</h3>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
              <li>Events that don't bubble (focus, blur, load)</li>
              <li>Very specific, unique elements</li>
              <li>When you need exact event target</li>
            </ul>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Key Takeaways</h2>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Attach one listener to parent instead of many to children</li>
          <li>Uses event bubbling to capture events</li>
          <li>More memory efficient with many elements</li>
          <li>Automatically works for dynamically added elements</li>
          <li>Use e.target.matches() or e.target.closest() to identify elements</li>
        </ul>
      </section>
    </div>
  );
};
