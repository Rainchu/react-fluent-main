import { CodeBlock } from "@/components/CodeBlock";
import { InteractivePlayground } from "@/components/InteractivePlayground";

export const TemplateLiteralsContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">What are Template Literals?</h2>
        <p className="text-muted-foreground leading-relaxed">
          Template literals are string literals that allow embedded expressions and multi-line strings.
          They use backticks (`) instead of quotes and provide a cleaner syntax for string interpolation.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Basic Syntax</h3>
        <CodeBlock
          code={`// Old way with concatenation
const name = "Alice";
const greeting = "Hello, " + name + "!";

// Modern way with template literals
const greetingModern = \`Hello, \${name}!\`;

console.log(greeting);        // "Hello, Alice!"
console.log(greetingModern);  // "Hello, Alice!"`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Multi-line Strings</h3>
        <CodeBlock
          code={`// Old way (messy)
const oldPoem = "Roses are red,\\n" +
                "Violets are blue,\\n" +
                "JavaScript is awesome,\\n" +
                "And so are you!";

// Modern way (clean)
const modernPoem = \`Roses are red,
Violets are blue,
JavaScript is awesome,
And so are you!\`;

console.log(modernPoem);`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Expressions in Template Literals</h3>
        <CodeBlock
          code={`const a = 5;
const b = 10;

// You can use any expression inside \${}
console.log(\`Sum: \${a + b}\`);              // "Sum: 15"
console.log(\`Product: \${a * b}\`);          // "Product: 50"
console.log(\`Is a > b? \${a > b}\`);         // "Is a > b? false"

// Even function calls
const shout = (text) => text.toUpperCase();
console.log(\`Message: \${shout('hello')}\`); // "Message: HELLO"`}
        />
      </section>

      <InteractivePlayground
        initialCode={`// Try template literals yourself!
const firstName = "John";
const lastName = "Doe";
const age = 25;

const introduction = \`My name is \${firstName} \${lastName} and I am \${age} years old.\`;
console.log(introduction);

// Try creating a multi-line message
const message = \`This is line 1
This is line 2
This is line 3\`;
console.log(message);

// Try using expressions
const x = 10;
const y = 20;
console.log(\`The sum of \${x} and \${y} is \${x + y}\`);`}
      />

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Key Takeaways</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Use backticks (`) for template literals, not quotes</li>
          <li>Embed expressions with ${`\${expression}`}</li>
          <li>Multi-line strings work naturally without escape characters</li>
          <li>Any valid JavaScript expression can go inside ${`\${}`}</li>
          <li>Much cleaner and more readable than string concatenation</li>
        </ul>
      </section>
    </div>
  );
};
