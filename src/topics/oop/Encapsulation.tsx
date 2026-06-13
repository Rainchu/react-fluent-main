import { CodeBlock } from "@/components/CodeBlock";
import { InteractivePlayground } from "@/components/InteractivePlayground";

export const EncapsulationContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Encapsulation in JavaScript</h2>
        <p className="text-muted-foreground leading-relaxed">
          Encapsulation is the bundling of data (properties) and methods that operate on that data 
          into a single unit (class). It also involves hiding internal details and providing a public 
          interface for interaction.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Why Encapsulation?</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Data hiding: Protect internal state from external interference</li>
          <li>Controlled access: Provide getter/setter methods</li>
          <li>Flexibility: Change internal implementation without affecting external code</li>
          <li>Security: Prevent direct manipulation of sensitive data</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Private Fields with #</h3>
        <CodeBlock
          code={`class BankAccount {
  // Private fields (can't be accessed outside the class)
  #balance = 0;
  #accountNumber;

  constructor(accountNumber, initialBalance) {
    this.#accountNumber = accountNumber;
    this.#balance = initialBalance;
  }

  // Public method to access private data
  getBalance() {
    return this.#balance;
  }

  // Public method with validation
  deposit(amount) {
    if (amount > 0) {
      this.#balance += amount;
      console.log(\`Deposited $\${amount}\`);
    } else {
      console.log('Invalid deposit amount');
    }
  }

  withdraw(amount) {
    if (amount > 0 && amount <= this.#balance) {
      this.#balance -= amount;
      console.log(\`Withdrew $\${amount}\`);
    } else {
      console.log('Invalid withdrawal or insufficient funds');
    }
  }
}

const account = new BankAccount('123456', 1000);

console.log(account.getBalance());  // 1000
account.deposit(500);               // Deposited $500
account.withdraw(200);              // Withdrew $200
console.log(account.getBalance());  // 1300

// ❌ Can't access private fields directly
console.log(account.#balance);      // SyntaxError
account.#balance = 999999;          // SyntaxError`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Getters and Setters</h3>
        <CodeBlock
          code={`class User {
  #email;
  #age;

  constructor(email, age) {
    this.#email = email;
    this.#age = age;
  }

  // Getter - read-only access
  get email() {
    return this.#email;
  }

  // Getter with computed value
  get age() {
    return this.#age;
  }

  // Setter with validation
  set age(value) {
    if (value >= 0 && value <= 150) {
      this.#age = value;
    } else {
      console.log('Invalid age');
    }
  }

  // Getter that returns masked email
  get maskedEmail() {
    const [name, domain] = this.#email.split('@');
    return \`\${name[0]}***@\${domain}\`;
  }
}

const user = new User('alice@example.com', 25);

// Using getters (no parentheses needed)
console.log(user.email);        // alice@example.com
console.log(user.maskedEmail);  // a***@example.com
console.log(user.age);          // 25

// Using setters (looks like property assignment)
user.age = 30;                  // ✅ Valid
console.log(user.age);          // 30

user.age = -5;                  // Invalid age
user.age = 200;                 // Invalid age

// ❌ Can't set email (no setter defined)
user.email = 'new@example.com'; // Does nothing`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Real-World Example: Shopping Cart</h3>
        <CodeBlock
          code={`class ShoppingCart {
  #items = [];
  #discount = 0;

  addItem(product, quantity) {
    this.#items.push({ product, quantity });
    console.log(\`Added \${quantity}x \${product.name}\`);
  }

  removeItem(productName) {
    const index = this.#items.findIndex(item => item.product.name === productName);
    if (index > -1) {
      this.#items.splice(index, 1);
      console.log(\`Removed \${productName}\`);
    }
  }

  // Private method
  #calculateSubtotal() {
    return this.#items.reduce((total, item) => {
      return total + (item.product.price * item.quantity);
    }, 0);
  }

  applyDiscount(percent) {
    if (percent >= 0 && percent <= 100) {
      this.#discount = percent;
      console.log(\`Applied \${percent}% discount\`);
    }
  }

  getTotal() {
    const subtotal = this.#calculateSubtotal();
    const discountAmount = subtotal * (this.#discount / 100);
    return subtotal - discountAmount;
  }

  getItems() {
    // Return copy to prevent external modification
    return [...this.#items];
  }
}

const cart = new ShoppingCart();

cart.addItem({ name: 'Laptop', price: 1000 }, 1);
cart.addItem({ name: 'Mouse', price: 25 }, 2);

console.log('Total:', cart.getTotal());  // 1050

cart.applyDiscount(10);
console.log('Total with discount:', cart.getTotal());  // 945

// ❌ Can't access private data directly
console.log(cart.#items);           // SyntaxError
cart.#calculateSubtotal();          // SyntaxError`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Protected Data Pattern (Convention)</h3>
        <CodeBlock
          code={`class Employee {
  constructor(name, salary) {
    this.name = name;
    this._salary = salary;  // Convention: _ means "protected"
  }

  // Public method to access protected data
  getSalary() {
    return this._salary;
  }

  // Public method to modify protected data
  raiseSalary(percent) {
    if (percent > 0 && percent <= 50) {
      this._salary *= (1 + percent / 100);
      console.log(\`Salary raised by \${percent}%\`);
    }
  }
}

const emp = new Employee('John', 50000);
console.log(emp.getSalary());  // 50000

emp.raiseSalary(10);
console.log(emp.getSalary());  // 55000

// ⚠️ Can still access _salary (convention only)
console.log(emp._salary);      // 55000 (works but shouldn't be used)`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Temperature Converter with Validation</h3>
        <CodeBlock
          code={`class Temperature {
  #celsius;

  constructor(celsius) {
    this.celsius = celsius;
  }

  get celsius() {
    return this.#celsius;
  }

  set celsius(value) {
    if (value < -273.15) {
      throw new Error('Temperature below absolute zero!');
    }
    this.#celsius = value;
  }

  get fahrenheit() {
    return (this.#celsius * 9/5) + 32;
  }

  set fahrenheit(value) {
    this.celsius = (value - 32) * 5/9;
  }

  get kelvin() {
    return this.#celsius + 273.15;
  }

  set kelvin(value) {
    this.celsius = value - 273.15;
  }
}

const temp = new Temperature(25);

console.log(temp.celsius);     // 25
console.log(temp.fahrenheit);  // 77
console.log(temp.kelvin);      // 298.15

temp.fahrenheit = 100;
console.log(temp.celsius);     // 37.78

temp.kelvin = 300;
console.log(temp.celsius);     // 26.85

// ❌ Invalid temperature
try {
  temp.celsius = -300;
} catch (error) {
  console.log(error.message);  // Temperature below absolute zero!
}`}
        />
      </section>

      <InteractivePlayground
        initialCode={`// Try encapsulation yourself!
class Counter {
  #count = 0;
  #step = 1;

  constructor(initialCount = 0, step = 1) {
    this.#count = initialCount;
    this.#step = step;
  }

  increment() {
    this.#count += this.#step;
    console.log('Count:', this.#count);
  }

  decrement() {
    this.#count -= this.#step;
    console.log('Count:', this.#count);
  }

  reset() {
    this.#count = 0;
    console.log('Counter reset to 0');
  }

  get value() {
    return this.#count;
  }

  set step(newStep) {
    if (newStep > 0) {
      this.#step = newStep;
    }
  }
}

const counter = new Counter(0, 5);

counter.increment();  // 5
counter.increment();  // 10
counter.decrement();  // 5

counter.step = 2;
counter.increment();  // 7

console.log('Final value:', counter.value);

// Try accessing private fields (will fail)
// console.log(counter.#count);`}
      />

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Key Takeaways</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Encapsulation bundles data and methods together</li>
          <li>Use # prefix for truly private fields in JavaScript</li>
          <li>Getters and setters provide controlled access</li>
          <li>Protects data integrity through validation</li>
          <li>Allows changing internal implementation safely</li>
        </ul>
      </section>
    </div>
  );
};
