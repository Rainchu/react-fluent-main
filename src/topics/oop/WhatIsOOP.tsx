import { CodeBlock } from "@/components/CodeBlock";

export const WhatIsOOPContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">What is OOP?</h2>
        <p className="text-muted-foreground leading-relaxed">
          Object-Oriented Programming (OOP) is a programming paradigm based on the concept of "objects" 
          which contain data (properties) and code (methods). OOP focuses on organizing code into reusable 
          structures that model real-world entities.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Four Pillars of OOP</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>Encapsulation:</strong> Bundling data and methods that work on that data</li>
          <li><strong>Abstraction:</strong> Hiding complex implementation details</li>
          <li><strong>Inheritance:</strong> Creating new classes from existing ones</li>
          <li><strong>Polymorphism:</strong> Same method name, different implementations</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Simple Example</h3>
        <CodeBlock
          code={`// Object-oriented approach
class Dog {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  bark() {
    console.log(\`\${this.name} says Woof!\`);
  }

  getAge() {
    return \`\${this.name} is \${this.age} years old\`;
  }
}

// Create objects (instances)
const myDog = new Dog('Buddy', 3);
const yourDog = new Dog('Max', 5);

myDog.bark();           // Buddy says Woof!
console.log(myDog.getAge());  // Buddy is 3 years old
yourDog.bark();         // Max says Woof!`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Procedural vs Object-Oriented</h3>
        <CodeBlock
          code={`// Procedural Programming
let userName = 'Alice';
let userAge = 25;
let userEmail = 'alice@example.com';

function greetUser() {
  console.log('Hello, ' + userName);
}

function getUserInfo() {
  return userName + ' is ' + userAge + ' years old';
}

// Object-Oriented Programming
class User {
  constructor(name, age, email) {
    this.name = name;
    this.age = age;
    this.email = email;
  }

  greet() {
    console.log(\`Hello, \${this.name}\`);
  }

  getInfo() {
    return \`\${this.name} is \${this.age} years old\`;
  }
}

const user = new User('Alice', 25, 'alice@example.com');
user.greet();
console.log(user.getInfo());`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Real-World Example: Bank Account</h3>
        <CodeBlock
          code={`class BankAccount {
  constructor(accountNumber, ownerName, balance = 0) {
    this.accountNumber = accountNumber;
    this.ownerName = ownerName;
    this.balance = balance;
  }

  deposit(amount) {
    if (amount > 0) {
      this.balance += amount;
      console.log(\`Deposited $\${amount}. New balance: $\${this.balance}\`);
    } else {
      console.log('Invalid deposit amount');
    }
  }

  withdraw(amount) {
    if (amount > 0 && amount <= this.balance) {
      this.balance -= amount;
      console.log(\`Withdrew $\${amount}. New balance: $\${this.balance}\`);
    } else {
      console.log('Invalid withdrawal amount or insufficient funds');
    }
  }

  getBalance() {
    return \`Account \${this.accountNumber} balance: $\${this.balance}\`;
  }
}

// Using the BankAccount class
const myAccount = new BankAccount('1234567890', 'John Doe', 1000);

myAccount.deposit(500);    // Deposited $500. New balance: $1500
myAccount.withdraw(200);   // Withdrew $200. New balance: $1300
console.log(myAccount.getBalance()); // Account 1234567890 balance: $1300`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Benefits of OOP</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>Reusability:</strong> Use same code multiple times</li>
          <li><strong>Modularity:</strong> Code is organized in separate units</li>
          <li><strong>Maintainability:</strong> Easier to update and debug</li>
          <li><strong>Flexibility:</strong> Easy to add new features</li>
          <li><strong>Security:</strong> Data hiding through encapsulation</li>
          <li><strong>Real-world modeling:</strong> Maps to real-world entities</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">When to Use OOP?</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Building large-scale applications</li>
          <li>Modeling real-world entities (users, products, etc.)</li>
          <li>When code reusability is important</li>
          <li>Working in teams on the same codebase</li>
          <li>Applications that need to scale and evolve</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Key Takeaways</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>OOP organizes code around objects</li>
          <li>Objects contain data (properties) and behavior (methods)</li>
          <li>Four pillars: Encapsulation, Abstraction, Inheritance, Polymorphism</li>
          <li>Makes code more reusable and maintainable</li>
          <li>JavaScript supports OOP through classes and objects</li>
        </ul>
      </section>
    </div>
  );
};
