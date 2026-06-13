import { CodeBlock } from "@/components/CodeBlock";
import { InteractivePlayground } from "@/components/InteractivePlayground";

export const InheritanceContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Inheritance in JavaScript</h2>
        <p className="text-muted-foreground leading-relaxed">
          Inheritance allows a class to inherit properties and methods from another class. 
          The child class (subclass) inherits from the parent class (superclass), promoting 
          code reuse and establishing relationships between classes.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Basic Inheritance with 'extends'</h3>
        <CodeBlock
          code={`// Parent class (Superclass)
class Animal {
  constructor(name) {
    this.name = name;
  }

  speak() {
    console.log(\`\${this.name} makes a sound\`);
  }

  eat() {
    console.log(\`\${this.name} is eating\`);
  }
}

// Child class (Subclass) inherits from Animal
class Dog extends Animal {
  bark() {
    console.log(\`\${this.name} barks: Woof! Woof!\`);
  }
}

// Dog has access to both its own and inherited methods
const dog = new Dog('Buddy');
dog.speak();  // Buddy makes a sound (inherited)
dog.eat();    // Buddy is eating (inherited)
dog.bark();   // Buddy barks: Woof! Woof! (own method)`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Using 'super' Keyword</h3>
        <CodeBlock
          code={`class Vehicle {
  constructor(brand, model) {
    this.brand = brand;
    this.model = model;
  }

  displayInfo() {
    return \`\${this.brand} \${this.model}\`;
  }
}

class Car extends Vehicle {
  constructor(brand, model, doors) {
    // Call parent constructor with super()
    super(brand, model);
    this.doors = doors;
  }

  displayFullInfo() {
    // Call parent method with super
    return \`\${super.displayInfo()} with \${this.doors} doors\`;
  }
}

const myCar = new Car('Toyota', 'Camry', 4);
console.log(myCar.displayInfo());      // Toyota Camry
console.log(myCar.displayFullInfo());  // Toyota Camry with 4 doors`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Method Overriding</h3>
        <CodeBlock
          code={`class Shape {
  constructor(name) {
    this.name = name;
  }

  getArea() {
    return 'Area calculation not implemented';
  }

  describe() {
    return \`This is a \${this.name}\`;
  }
}

class Circle extends Shape {
  constructor(radius) {
    super('Circle');
    this.radius = radius;
  }

  // Override parent's getArea method
  getArea() {
    return Math.PI * this.radius ** 2;
  }
}

class Rectangle extends Shape {
  constructor(width, height) {
    super('Rectangle');
    this.width = width;
    this.height = height;
  }

  // Override parent's getArea method
  getArea() {
    return this.width * this.height;
  }
}

const circle = new Circle(5);
console.log(circle.describe());  // This is a Circle
console.log(circle.getArea());   // 78.54 (overridden)

const rect = new Rectangle(10, 5);
console.log(rect.describe());    // This is a Rectangle
console.log(rect.getArea());     // 50 (overridden)`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Multi-Level Inheritance</h3>
        <CodeBlock
          code={`// Grandparent class
class LivingBeing {
  constructor(name) {
    this.name = name;
  }

  breathe() {
    console.log(\`\${this.name} is breathing\`);
  }
}

// Parent class
class Animal extends LivingBeing {
  constructor(name, species) {
    super(name);
    this.species = species;
  }

  move() {
    console.log(\`\${this.name} the \${this.species} is moving\`);
  }
}

// Child class
class Dog extends Animal {
  constructor(name, breed) {
    super(name, 'Dog');
    this.breed = breed;
  }

  bark() {
    console.log(\`\${this.name} (\${this.breed}) is barking\`);
  }
}

const myDog = new Dog('Max', 'Golden Retriever');

// Has access to all methods from the chain
myDog.breathe();  // Max is breathing (from LivingBeing)
myDog.move();     // Max the Dog is moving (from Animal)
myDog.bark();     // Max (Golden Retriever) is barking (from Dog)`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Real-World Example: Employee System</h3>
        <CodeBlock
          code={`class Employee {
  constructor(name, id, salary) {
    this.name = name;
    this.id = id;
    this.salary = salary;
  }

  getDetails() {
    return \`\${this.name} (ID: \${this.id})\`;
  }

  work() {
    console.log(\`\${this.name} is working\`);
  }
}

class Developer extends Employee {
  constructor(name, id, salary, programmingLanguages) {
    super(name, id, salary);
    this.programmingLanguages = programmingLanguages;
  }

  code() {
    console.log(\`\${this.name} is coding in \${this.programmingLanguages.join(', ')}\`);
  }

  work() {
    super.work();  // Call parent method
    this.code();   // Add child-specific behavior
  }
}

class Manager extends Employee {
  constructor(name, id, salary, teamSize) {
    super(name, id, salary);
    this.teamSize = teamSize;
  }

  manageTea() {
    console.log(\`\${this.name} is managing a team of \${this.teamSize}\`);
  }

  work() {
    super.work();
    this.manageTeam();
  }
}

const dev = new Developer('Alice', 101, 80000, ['JavaScript', 'Python']);
const mgr = new Manager('Bob', 102, 100000, 5);

console.log(dev.getDetails());  // Alice (ID: 101)
dev.work();
// Alice is working
// Alice is coding in JavaScript, Python

console.log(mgr.getDetails());  // Bob (ID: 102)
mgr.work();
// Bob is working
// Bob is managing a team of 5`}
        />
      </section>

      <InteractivePlayground
        initialCode={`// Try inheritance yourself!
class Appliance {
  constructor(brand, power) {
    this.brand = brand;
    this.power = power;
    this.isOn = false;
  }

  turnOn() {
    this.isOn = true;
    console.log(\`\${this.brand} is now ON\`);
  }

  turnOff() {
    this.isOn = false;
    console.log(\`\${this.brand} is now OFF\`);
  }
}

class WashingMachine extends Appliance {
  constructor(brand, power, capacity) {
    super(brand, power);
    this.capacity = capacity;
  }

  wash() {
    if (this.isOn) {
      console.log(\`Washing \${this.capacity}kg of clothes\`);
    } else {
      console.log('Please turn on the machine first');
    }
  }
}

const washer = new WashingMachine('Samsung', 2000, 7);
washer.wash();      // Please turn on first
washer.turnOn();    // Samsung is now ON
washer.wash();      // Washing 7kg of clothes

// Create your own inherited class!`}
      />

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Key Takeaways</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Inheritance allows class to extend another class</li>
          <li>Use 'extends' keyword for inheritance</li>
          <li>Use 'super' to call parent constructor and methods</li>
          <li>Child class can override parent methods</li>
          <li>Promotes code reuse and logical hierarchy</li>
        </ul>
      </section>
    </div>
  );
};
