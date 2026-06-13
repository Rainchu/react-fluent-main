import { CodeBlock } from "@/components/CodeBlock";
import { InteractivePlayground } from "@/components/InteractivePlayground";

export const EventBubblingContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Event Bubbling & Capturing</h2>
        <p className="text-muted-foreground leading-relaxed">
          Event propagation in the DOM has two phases: capturing (from window to target) and
          bubbling (from target back to window). Most events bubble up through parent elements,
          allowing you to handle events at different levels. Understanding this is crucial for
          efficient event handling and preventing unwanted behaviors.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Event Bubbling (Default)</h3>
        <CodeBlock
          code={`// Events bubble up from child to parent to ancestors
// HTML structure:
// <div id="outer">
//   <div id="middle">
//     <button id="inner">Click Me</button>
//   </div>
// </div>

const outer = document.getElementById('outer');
const middle = document.getElementById('middle');
const inner = document.getElementById('inner');

// All listeners fire when button is clicked
inner.addEventListener('click', () => {
  console.log('1. Button clicked (target)');
});

middle.addEventListener('click', () => {
  console.log('2. Middle div clicked (bubbling up)');
});

outer.addEventListener('click', () => {
  console.log('3. Outer div clicked (bubbling up)');
});

// When button is clicked, output is:
// 1. Button clicked (target)
// 2. Middle div clicked (bubbling up)
// 3. Outer div clicked (bubbling up)

// Event bubbles from innermost to outermost`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Event Capturing (Rare)</h3>
        <CodeBlock
          code={`// Capturing phase goes from window down to target
// Use third parameter 'true' or { capture: true }

const outer = document.getElementById('outer');
const middle = document.getElementById('middle');
const inner = document.getElementById('inner');

// Capture phase - fires BEFORE target
outer.addEventListener('click', () => {
  console.log('1. Outer (capturing)');
}, true);  // 'true' enables capturing

middle.addEventListener('click', () => {
  console.log('2. Middle (capturing)');
}, true);

inner.addEventListener('click', () => {
  console.log('3. Button (target)');
});

middle.addEventListener('click', () => {
  console.log('4. Middle (bubbling)');
});

outer.addEventListener('click', () => {
  console.log('5. Outer (bubbling)');
});

// Output when button clicked:
// 1. Outer (capturing) - going down
// 2. Middle (capturing) - going down
// 3. Button (target) - reached target
// 4. Middle (bubbling) - going up
// 5. Outer (bubbling) - going up`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Stopping Propagation</h3>
        <CodeBlock
          code={`// event.stopPropagation() stops bubbling
const outer = document.getElementById('outer');
const inner = document.getElementById('inner');

inner.addEventListener('click', (event) => {
  console.log('Button clicked');
  event.stopPropagation();  // Stop here, don't bubble up
});

outer.addEventListener('click', () => {
  console.log('Outer clicked');  // This won't fire!
});

// event.stopImmediatePropagation() stops all listeners
const button = document.getElementById('button');

button.addEventListener('click', (event) => {
  console.log('First handler');
  event.stopImmediatePropagation();
});

button.addEventListener('click', () => {
  console.log('Second handler');  // Won't fire!
});

// event.preventDefault() prevents default behavior
const link = document.querySelector('a');
link.addEventListener('click', (event) => {
  event.preventDefault();  // Don't navigate
  console.log('Link clicked but not followed');
});`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Event Delegation Pattern</h3>
        <CodeBlock
          code={`// Instead of adding listener to each item, add to parent
// HTML: <ul id="list"><li>Item 1</li><li>Item 2</li>...</ul>

// ❌ Bad - listener on each item
const items = document.querySelectorAll('li');
items.forEach(item => {
  item.addEventListener('click', () => {
    console.log('Item clicked:', item.textContent);
  });
});
// Problem: performance issues with many items
// Problem: doesn't work for dynamically added items

// ✅ Good - single listener on parent
const list = document.getElementById('list');
list.addEventListener('click', (event) => {
  // Check if clicked element is an li
  if (event.target.tagName === 'LI') {
    console.log('Item clicked:', event.target.textContent);
  }
});
// Benefits: only one listener
// Benefits: works for items added later

// Real world example: delete buttons
const container = document.getElementById('container');
container.addEventListener('click', (event) => {
  if (event.target.classList.contains('delete-btn')) {
    const item = event.target.closest('.item');
    item.remove();
  }
});`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Event Object Properties</h3>
        <CodeBlock
          code={`// Understanding event properties
document.addEventListener('click', (event) => {
  console.log('Target:', event.target);
  // Element that triggered the event
  
  console.log('Current Target:', event.currentTarget);
  // Element that listener is attached to
  
  console.log('Event Phase:', event.eventPhase);
  // 1 = capturing, 2 = at target, 3 = bubbling
  
  console.log('Bubbles:', event.bubbles);
  // true if event bubbles
  
  console.log('Cancelable:', event.cancelable);
  // true if preventDefault() works
});

// Practical example
const parent = document.getElementById('parent');
parent.addEventListener('click', (event) => {
  console.log('Clicked element:', event.target.id);
  console.log('Listener on:', event.currentTarget.id);
  
  // event.target = what you clicked
  // event.currentTarget = where listener is attached
  
  if (event.target !== event.currentTarget) {
    console.log('Clicked a child element');
  }
});`}
        />
      </section>

      <InteractivePlayground
        initialCode={`// Simulate event bubbling
console.log("=== Event Bubbling Demo ===");

// Simulate nested structure
const eventLog = [];

function handleEvent(level, event) {
  const msg = \`\${level} element: \${event.type} event\`;
  console.log(msg);
  eventLog.push(msg);
}

// Simulate clicking inner element
const fakeEvent = { 
  type: 'click',
  target: 'button',
  stopPropagation: function() {
    this.stopped = true;
    console.log("Propagation stopped!");
  },
  stopped: false
};

console.log("\\nClicking inner button...");
handleEvent('Inner', fakeEvent);

if (!fakeEvent.stopped) {
  handleEvent('Middle', fakeEvent);
}

if (!fakeEvent.stopped) {
  handleEvent('Outer', fakeEvent);
}

console.log("\\n=== Event Delegation Demo ===");
// Simulating delegation
const items = [
  { id: 1, name: 'Item 1' },
  { id: 2, name: 'Item 2' },
  { id: 3, name: 'Item 3' }
];

function handleListClick(itemId) {
  const item = items.find(i => i.id === itemId);
  console.log(\`Clicked: \${item.name}\`);
}

// Simulate clicking each item
items.forEach(item => handleListClick(item.id));`}
      />

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Common Patterns & Use Cases</h3>
        <div className="bg-card border border-border rounded-lg p-6 space-y-4">
          <div>
            <strong>Event Delegation for Dynamic Content:</strong>
            <CodeBlock code={`// Handle clicks on items that don't exist yet
document.getElementById('list').addEventListener('click', (e) => {
  if (e.target.matches('.delete-btn')) {
    e.target.closest('.item').remove();
  }
});`} />
          </div>
          <div>
            <strong>Stop Propagation for Modals:</strong>
            <CodeBlock code={`modal.addEventListener('click', (e) => {
  e.stopPropagation(); // Click inside modal
});
overlay.addEventListener('click', () => {
  closeModal(); // Click outside modal
});`} />
          </div>
          <div>
            <strong>Prevent Default for Forms:</strong>
            <CodeBlock code={`form.addEventListener('submit', (e) => {
  e.preventDefault(); // Don't reload page
  handleFormSubmit(new FormData(form));
});`} />
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Best Practices</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>Use event delegation</strong> for lists and dynamic content</li>
          <li><strong>Don't overuse stopPropagation()</strong> - it can break other code</li>
          <li><strong>Use capturing rarely</strong> - bubbling is the standard pattern</li>
          <li><strong>Check event.target</strong> in delegated handlers</li>
          <li><strong>Remember:</strong> not all events bubble (focus, blur, load)</li>
          <li>Use once: {`{ once: true }`} for one-time listeners</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Event Propagation Flow</h3>
        <div className="bg-card border border-border rounded-lg p-6">
          <pre className="text-sm">
{`Window
  ↓ (capture)
Document
  ↓ (capture)
<html>
  ↓ (capture)
<body>
  ↓ (capture)
<div>
  ↓ (capture)
<button> ← TARGET (event fired here)
  ↑ (bubble)
<div>
  ↑ (bubble)
<body>
  ↑ (bubble)
<html>
  ↑ (bubble)
Document
  ↑ (bubble)
Window`}
          </pre>
        </div>
      </section>
    </div>
  );
};
