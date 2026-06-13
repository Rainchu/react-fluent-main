import { CodeBlock } from "@/components/CodeBlock";
import { InteractivePlayground } from "@/components/InteractivePlayground";

export const WhatIsJavaScriptContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">What is JavaScript?</h2>
        <p className="text-muted-foreground leading-relaxed">
          JavaScript is a high-level, interpreted programming language that runs in web browsers and on servers.
          It's one of the core technologies of the web, alongside HTML and CSS, enabling interactive web pages
          and dynamic user experiences. JavaScript is single-threaded, dynamically typed, and supports both
          object-oriented and functional programming paradigms.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Key Features</h3>
        <CodeBlock
          code={`// 1. Dynamic Typing - variables can hold any type
let value = 42;           // number
value = "Hello";          // now it's a string
value = true;             // now it's a boolean

// 2. First-class Functions - functions are values
const greet = function(name) {
  return \`Hello, \${name}!\`;
};

// 3. Prototype-based Inheritance
const person = {
  greet: function() {
    return "Hello!";
  }
};

// 4. Event-driven and Asynchronous
setTimeout(() => {
  console.log("This runs after 1 second");
}, 1000);

console.log("This runs immediately");`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Where JavaScript Runs</h3>
        <CodeBlock
          code={`// 1. Browser (Client-side)
// - Manipulate DOM elements
document.getElementById('myButton').addEventListener('click', () => {
  alert('Button clicked!');
});

// 2. Server (Node.js)
// - Build APIs, handle requests
const http = require('http');
const server = http.createServer((req, res) => {
  res.end('Hello from server!');
});

// 3. Mobile Apps (React Native, Ionic)
// 4. Desktop Apps (Electron)
// 5. IoT Devices
// 6. Game Development`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Common Use Cases</h3>
        <CodeBlock
          code={`// Web Development
// - Dynamic content updates
const updateContent = () => {
  document.querySelector('#content').innerHTML = '<h1>Updated!</h1>';
};

// API Interaction
fetch('https://api.example.com/data')
  .then(response => response.json())
  .then(data => console.log(data));

// Form Validation
const validateEmail = (email) => {
  return email.includes('@') && email.includes('.');
};

// Animation and Effects
element.style.transform = 'translateX(100px)';
element.style.transition = 'all 0.3s ease';`}
        />
      </section>

      <InteractivePlayground
        initialCode={`// Try JavaScript yourself!
console.log("=== Variables ===");
let name = "JavaScript";
let year = 1995;
let isAwesome = true;
console.log(\`\${name} was created in \${year}\`);
console.log(\`Is it awesome? \${isAwesome}\`);

console.log("\\n=== Functions ===");
const add = (a, b) => a + b;
console.log(\`5 + 3 = \${add(5, 3)}\`);

console.log("\\n=== Arrays ===");
const languages = ['JavaScript', 'Python', 'Java'];
languages.forEach(lang => console.log(\`- \${lang}\`));

console.log("\\n=== Objects ===");
const developer = {
  name: "Alice",
  role: "Frontend Developer",
  skills: ["JS", "React", "CSS"]
};
console.log(developer);`}
      />

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Key Characteristics</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>Interpreted</strong> - No compilation step, runs directly in browser</li>
          <li><strong>Dynamically Typed</strong> - Variable types determined at runtime</li>
          <li><strong>Single-threaded</strong> - One operation at a time, but non-blocking</li>
          <li><strong>Event-driven</strong> - Responds to user actions and system events</li>
          <li><strong>Multi-paradigm</strong> - Supports OOP, functional, and imperative styles</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">JavaScript Ecosystem</h3>
        <div className="bg-card border border-border rounded-lg p-6 space-y-3">
          <div>
            <strong className="text-foreground">Libraries & Frameworks:</strong>
            <p className="text-muted-foreground">React, Vue, Angular, jQuery, D3.js</p>
          </div>
          <div>
            <strong className="text-foreground">Runtime Environments:</strong>
            <p className="text-muted-foreground">Node.js, Deno, Bun</p>
          </div>
          <div>
            <strong className="text-foreground">Build Tools:</strong>
            <p className="text-muted-foreground">Webpack, Vite, Rollup, Parcel</p>
          </div>
          <div>
            <strong className="text-foreground">Package Managers:</strong>
            <p className="text-muted-foreground">npm, yarn, pnpm</p>
          </div>
        </div>
      </section>
    </div>
  );
};
