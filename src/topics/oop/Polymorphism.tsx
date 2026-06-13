import { CodeBlock } from "@/components/CodeBlock";
import { InteractivePlayground } from "@/components/InteractivePlayground";

export const PolymorphismContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Polymorphism in JavaScript</h2>
        <p className="text-muted-foreground leading-relaxed">
          Polymorphism means "many forms." It allows objects of different classes to be treated 
          as objects of a common parent class. The same method name can have different implementations 
          in different classes.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Method Overriding (Runtime Polymorphism)</h3>
        <CodeBlock
          code={`class Animal {
  makeSound() {
    console.log('Some generic animal sound');
  }
}

class Dog extends Animal {
  makeSound() {
    console.log('Woof! Woof!');
  }
}

class Cat extends Animal {
  makeSound() {
    console.log('Meow! Meow!');
  }
}

class Cow extends Animal {
  makeSound() {
    console.log('Moo! Moo!');
  }
}

// Same method name, different implementations
const animals = [
  new Dog(),
  new Cat(),
  new Cow(),
  new Animal()
];

// Polymorphism in action
animals.forEach(animal => {
  animal.makeSound();
});

// Output:
// Woof! Woof!
// Meow! Meow!
// Moo! Moo!
// Some generic animal sound`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Real-World Example: Payment System</h3>
        <CodeBlock
          code={`class PaymentMethod {
  processPayment(amount) {
    console.log(\`Processing $\${amount} payment\`);
  }
}

class CreditCard extends PaymentMethod {
  processPayment(amount) {
    console.log(\`Processing $\${amount} via Credit Card\`);
    console.log('Validating card number...');
    console.log('Payment approved!');
  }
}

class PayPal extends PaymentMethod {
  processPayment(amount) {
    console.log(\`Processing $\${amount} via PayPal\`);
    console.log('Redirecting to PayPal...');
    console.log('Payment completed!');
  }
}

class BankTransfer extends PaymentMethod {
  processPayment(amount) {
    console.log(\`Processing $\${amount} via Bank Transfer\`);
    console.log('Verifying bank details...');
    console.log('Transfer initiated!');
  }
}

// Function that works with any payment method
function checkout(paymentMethod, amount) {
  console.log('\\n--- Starting Checkout ---');
  paymentMethod.processPayment(amount);
  console.log('--- Checkout Complete ---\\n');
}

// Same function, different behavior
checkout(new CreditCard(), 100);
checkout(new PayPal(), 150);
checkout(new BankTransfer(), 200);`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Shape Area Calculator</h3>
        <CodeBlock
          code={`class Shape {
  calculateArea() {
    return 0;
  }

  display() {
    console.log(\`Area: \${this.calculateArea()}\`);
  }
}

class Circle extends Shape {
  constructor(radius) {
    super();
    this.radius = radius;
  }

  calculateArea() {
    return Math.PI * this.radius ** 2;
  }
}

class Rectangle extends Shape {
  constructor(width, height) {
    super();
    this.width = width;
    this.height = height;
  }

  calculateArea() {
    return this.width * this.height;
  }
}

class Triangle extends Shape {
  constructor(base, height) {
    super();
    this.base = base;
    this.height = height;
  }

  calculateArea() {
    return 0.5 * this.base * this.height;
  }
}

// Array of different shapes
const shapes = [
  new Circle(5),
  new Rectangle(10, 5),
  new Triangle(8, 6)
];

// Same method call, different results
shapes.forEach((shape, index) => {
  console.log(\`Shape \${index + 1}:\`);
  shape.display();
});

// Output:
// Shape 1: Area: 78.54
// Shape 2: Area: 50
// Shape 3: Area: 24`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Employee Salary System</h3>
        <CodeBlock
          code={`class Employee {
  constructor(name, baseSalary) {
    this.name = name;
    this.baseSalary = baseSalary;
  }

  calculateSalary() {
    return this.baseSalary;
  }

  displaySalary() {
    console.log(\`\${this.name}'s salary: $\${this.calculateSalary()}\`);
  }
}

class FullTimeEmployee extends Employee {
  constructor(name, baseSalary, benefits) {
    super(name, baseSalary);
    this.benefits = benefits;
  }

  calculateSalary() {
    return this.baseSalary + this.benefits;
  }
}

class PartTimeEmployee extends Employee {
  constructor(name, hourlyRate, hoursWorked) {
    super(name, 0);
    this.hourlyRate = hourlyRate;
    this.hoursWorked = hoursWorked;
  }

  calculateSalary() {
    return this.hourlyRate * this.hoursWorked;
  }
}

class Contractor extends Employee {
  constructor(name, projectFee, projectsCompleted) {
    super(name, 0);
    this.projectFee = projectFee;
    this.projectsCompleted = projectsCompleted;
  }

  calculateSalary() {
    return this.projectFee * this.projectsCompleted;
  }
}

// Process payroll for all employee types
const employees = [
  new FullTimeEmployee('Alice', 5000, 1000),
  new PartTimeEmployee('Bob', 25, 80),
  new Contractor('Charlie', 3000, 2)
];

console.log('=== Monthly Payroll ===');
employees.forEach(emp => emp.displaySalary());

// Output:
// Alice's salary: $6000
// Bob's salary: $2000
// Charlie's salary: $6000`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Notification System</h3>
        <CodeBlock
          code={`class Notification {
  send(message) {
    console.log(\`Sending: \${message}\`);
  }
}

class EmailNotification extends Notification {
  constructor(email) {
    super();
    this.email = email;
  }

  send(message) {
    console.log(\`📧 Sending Email to \${this.email}\`);
    console.log(\`   Message: \${message}\`);
  }
}

class SMSNotification extends Notification {
  constructor(phone) {
    super();
    this.phone = phone;
  }

  send(message) {
    console.log(\`📱 Sending SMS to \${this.phone}\`);
    console.log(\`   Message: \${message}\`);
  }
}

class PushNotification extends Notification {
  constructor(deviceId) {
    super();
    this.deviceId = deviceId;
  }

  send(message) {
    console.log(\`🔔 Sending Push to device \${this.deviceId}\`);
    console.log(\`   Message: \${message}\`);
  }
}

// Send same message through different channels
function notifyUser(notification, message) {
  notification.send(message);
  console.log('---');
}

const email = new EmailNotification('user@example.com');
const sms = new SMSNotification('+1234567890');
const push = new PushNotification('device-123');

notifyUser(email, 'Your order has shipped!');
notifyUser(sms, 'Your order has shipped!');
notifyUser(push, 'Your order has shipped!');`}
        />
      </section>

      <InteractivePlayground
        initialCode={`// Try polymorphism yourself!
class Vehicle {
  startEngine() {
    console.log('Starting engine...');
  }
}

class Car extends Vehicle {
  startEngine() {
    console.log('🚗 Car: Turn key, engine roars to life!');
  }
}

class Motorcycle extends Vehicle {
  startEngine() {
    console.log('🏍️  Motorcycle: Kick start, engine revs!');
  }
}

class ElectricCar extends Vehicle {
  startEngine() {
    console.log('⚡ Electric Car: Silent startup, ready to go!');
  }
}

// Test different vehicles
const vehicles = [
  new Car(),
  new Motorcycle(),
  new ElectricCar()
];

vehicles.forEach((vehicle, i) => {
  console.log(\`Vehicle \${i + 1}:\`);
  vehicle.startEngine();
  console.log('');
});

// Create your own polymorphic classes!`}
      />

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Key Takeaways</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Polymorphism means "many forms"</li>
          <li>Same method name, different implementations</li>
          <li>Achieved through method overriding</li>
          <li>Allows treating objects uniformly</li>
          <li>Makes code flexible and extensible</li>
        </ul>
      </section>
    </div>
  );
};
