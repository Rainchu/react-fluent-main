import { CodeBlock } from "@/components/CodeBlock";

export const StrictModeContent = () => {
  return (
    <div className="space-y-6">
      <section>
        <h2 className="text-2xl font-semibold mb-4">What is Strict Mode?</h2>
        <p className="text-muted-foreground mb-4">
          Strict mode is a way to opt into a restricted variant of JavaScript. It helps catch common 
          coding mistakes and "unsafe" actions like accessing the global object. It makes debugging 
          easier by converting silent errors into throw errors.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Enabling Strict Mode</h2>
        <CodeBlock
          code={`// Strict mode for entire script
'use strict';

function myFunction() {
  // All code here runs in strict mode
}

// Strict mode for a function only
function strictFunction() {
  'use strict';
  // Only this function is in strict mode
}

function normalFunction() {
  // This function is NOT in strict mode
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">What Strict Mode Prevents</h2>
        <CodeBlock
          code={`'use strict';

// 1. Cannot use undeclared variables
x = 10; // ReferenceError: x is not defined
let x;  // Must declare first

// 2. Cannot delete variables, functions, or arguments
let y = 10;
delete y; // SyntaxError

function test() {}
delete test; // SyntaxError

// 3. Cannot duplicate parameter names
function sum(a, a, c) { // SyntaxError
  return a + a + c;
}

// 4. Octal literals not allowed
const num = 010; // SyntaxError

// 5. Cannot write to read-only properties
const obj = {};
Object.defineProperty(obj, 'x', { value: 42, writable: false });
obj.x = 9; // TypeError

// 6. Cannot delete non-configurable properties
delete Object.prototype; // TypeError`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Strict Mode and 'this'</h2>
        <CodeBlock
          code={`'use strict';

// In strict mode, 'this' is undefined in functions
function showThis() {
  console.log(this); // undefined (in strict mode)
}
showThis();

// Without strict mode, 'this' would be the global object
// (window in browsers, global in Node.js)

// Method calls still work normally
const obj = {
  name: 'Alice',
  greet: function() {
    console.log(this.name); // 'Alice' - works fine
  }
};
obj.greet();`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Reserved Keywords</h2>
        <CodeBlock
          code={`'use strict';

// These words cannot be used as variable names in strict mode
// let implements = 1;  // SyntaxError
// let interface = 2;   // SyntaxError
// let package = 3;     // SyntaxError
// let private = 4;     // SyntaxError
// let protected = 5;   // SyntaxError
// let public = 6;      // SyntaxError
// let static = 7;      // SyntaxError
// let yield = 8;       // SyntaxError

// These are reserved for future JavaScript versions`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Comparing Normal vs Strict Mode</h2>
        <CodeBlock
          code={`// Without strict mode (sloppy mode)
function sloppyMode() {
  undeclaredVar = 10;     // Creates global variable (bad!)
  console.log(undeclaredVar); // 10
  
  NaN = 'Not a number';   // Silently fails
  console.log(NaN);       // Still NaN
}

// With strict mode
function strictMode() {
  'use strict';
  undeclaredVar = 10;     // ReferenceError!
  
  NaN = 'Not a number';   // TypeError!
}

// Example: Silent error becomes thrown error
const obj = { get x() { return 17; } };

// Without strict mode
obj.x = 5; // Silently fails, obj.x is still 17

// With strict mode
'use strict';
const obj2 = { get x() { return 17; } };
obj2.x = 5; // TypeError: Cannot set property`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Benefits of Strict Mode</h2>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>Catches common mistakes:</strong> Variables must be declared</li>
          <li><strong>Prevents accidents:</strong> Cannot accidentally create global variables</li>
          <li><strong>Makes code more secure:</strong> Restricted access to certain features</li>
          <li><strong>Better performance:</strong> Enables JavaScript engines to optimize better</li>
          <li><strong>Future-proof:</strong> Prevents use of future reserved keywords</li>
          <li><strong>Easier debugging:</strong> Silent failures become thrown errors</li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Modern JavaScript and Strict Mode</h2>
        <p className="text-muted-foreground mb-4">
          ES6 modules and classes automatically run in strict mode, so you don't need to write 
          'use strict' at the top of module files or inside classes.
        </p>
        <CodeBlock
          code={`// ES6 modules are automatically strict
// No need for 'use strict'
export function myFunction() {
  // Already in strict mode
  x = 10; // ReferenceError
}

// Classes are automatically strict
class MyClass {
  constructor() {
    // Already in strict mode
    y = 20; // ReferenceError
  }
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Key Takeaways</h2>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Always use strict mode for safer code</li>
          <li>Enable with 'use strict' at top of file or function</li>
          <li>ES6 modules and classes are automatically strict</li>
          <li>Prevents silent errors and bad practices</li>
          <li>Makes debugging easier by throwing errors early</li>
        </ul>
      </section>
    </div>
  );
};
