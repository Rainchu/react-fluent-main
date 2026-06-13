import { CodeBlock } from "@/components/CodeBlock";
import { InteractivePlayground } from "@/components/InteractivePlayground";

export const ClassesObjectsContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Classes and Objects in JavaScript</h2>
        <p className="text-muted-foreground leading-relaxed">
          A class is a blueprint for creating objects. An object is an instance of a class containing 
          actual data. Think of a class as a cookie cutter and objects as the cookies made from it.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Creating a Class</h3>
        <CodeBlock
          code={`// Class definition
class Person {
  constructor(name, age) {
    // Properties
    this.name = name;
    this.age = age;
  }

  // Methods
  greet() {
    console.log(\`Hello, my name is \${this.name}\`);
  }

  getAge() {
    return this.age;
  }
}

// Creating objects (instances) from the class
const person1 = new Person('Alice', 25);
const person2 = new Person('Bob', 30);

person1.greet();  // Hello, my name is Alice
person2.greet();  // Hello, my name is Bob

console.log(person1.getAge());  // 25
console.log(person2.getAge());  // 30`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Class vs Object</h3>
        <CodeBlock
          code={`// Class = Blueprint (Cookie Cutter)
class Car {
  constructor(brand, model, year) {
    this.brand = brand;
    this.model = model;
    this.year = year;
  }

  start() {
    console.log(\`\${this.brand} \${this.model} is starting...\`);
  }
}

// Objects = Instances (Actual Cookies)
const car1 = new Car('Toyota', 'Camry', 2022);
const car2 = new Car('Honda', 'Accord', 2023);
const car3 = new Car('Tesla', 'Model 3', 2024);

// Each object has its own data
console.log(car1.brand);  // Toyota
console.log(car2.brand);  // Honda
console.log(car3.brand);  // Tesla

car1.start();  // Toyota Camry is starting...
car2.start();  // Honda Accord is starting...`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Constructor Method</h3>
        <CodeBlock
          code={`class Product {
  // Constructor is called when creating a new object
  constructor(name, price, stock) {
    console.log('Creating new product...');
    this.name = name;
    this.price = price;
    this.stock = stock;
  }

  displayInfo() {
    return \`\${this.name}: $\${this.price} (Stock: \${this.stock})\`;
  }
}

// Constructor is automatically called
const laptop = new Product('Laptop', 999, 10);
// Output: Creating new product...

console.log(laptop.displayInfo());
// Output: Laptop: $999 (Stock: 10)

// Default parameters in constructor
class User {
  constructor(name, role = 'user', isActive = true) {
    this.name = name;
    this.role = role;
    this.isActive = isActive;
  }
}

const user1 = new User('Alice');
console.log(user1.role);     // user (default)
console.log(user1.isActive); // true (default)

const user2 = new User('Bob', 'admin', false);
console.log(user2.role);     // admin
console.log(user2.isActive); // false`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Instance Methods vs Properties</h3>
        <CodeBlock
          code={`class Rectangle {
  constructor(width, height) {
    // Properties (data)
    this.width = width;
    this.height = height;
  }

  // Instance method (behavior)
  getArea() {
    return this.width * this.height;
  }

  // Another instance method
  getPerimeter() {
    return 2 * (this.width + this.height);
  }

  // Method that modifies properties
  resize(newWidth, newHeight) {
    this.width = newWidth;
    this.height = newHeight;
  }
}

const rect = new Rectangle(10, 5);

// Accessing properties
console.log(rect.width);   // 10
console.log(rect.height);  // 5

// Calling methods
console.log(rect.getArea());       // 50
console.log(rect.getPerimeter());  // 30

// Modifying through method
rect.resize(20, 10);
console.log(rect.getArea());       // 200`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Multiple Objects from Same Class</h3>
        <CodeBlock
          code={`class Student {
  constructor(name, grade) {
    this.name = name;
    this.grade = grade;
  }

  study(subject) {
    console.log(\`\${this.name} is studying \${subject}\`);
  }

  getGrade() {
    return \`\${this.name}'s grade: \${this.grade}\`;
  }
}

// Create multiple students
const students = [
  new Student('Alice', 'A'),
  new Student('Bob', 'B'),
  new Student('Charlie', 'A'),
  new Student('Diana', 'C')
];

// Each student is independent
students.forEach(student => {
  console.log(student.getGrade());
  student.study('Math');
});

// Output:
// Alice's grade: A
// Alice is studying Math
// Bob's grade: B
// Bob is studying Math
// ...`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Object Literal vs Class</h3>
        <CodeBlock
          code={`// Object Literal - One-time object
const person = {
  name: 'Alice',
  age: 25,
  greet: function() {
    console.log(\`Hi, I'm \${this.name}\`);
  }
};

person.greet();  // Hi, I'm Alice

// Class - Reusable blueprint
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  greet() {
    console.log(\`Hi, I'm \${this.name}\`);
  }
}

// Create multiple persons easily
const person1 = new Person('Alice', 25);
const person2 = new Person('Bob', 30);
const person3 = new Person('Charlie', 35);

person1.greet();  // Hi, I'm Alice
person2.greet();  // Hi, I'm Bob
person3.greet();  // Hi, I'm Charlie`}
        />
      </section>

      <InteractivePlayground
        initialCode={`// Create your own class!
class Book {
  constructor(title, author, pages) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.currentPage = 0;
  }

  read(numPages) {
    this.currentPage += numPages;
    if (this.currentPage > this.pages) {
      this.currentPage = this.pages;
    }
    console.log(\`Reading... Current page: \${this.currentPage}\`);
  }

  getProgress() {
    const percent = (this.currentPage / this.pages * 100).toFixed(0);
    return \`\${percent}% complete\`;
  }
}

// Create book objects
const book1 = new Book('JavaScript Guide', 'John Doe', 300);
const book2 = new Book('React Basics', 'Jane Smith', 200);

book1.read(50);
console.log(book1.getProgress());

book2.read(100);
console.log(book2.getProgress());

// Try creating your own class!`}
      />

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Key Takeaways</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Class is a blueprint, object is an instance</li>
          <li>Use 'new' keyword to create objects from classes</li>
          <li>Constructor initializes object properties</li>
          <li>Methods define object behavior</li>
          <li>Each object has its own independent data</li>
        </ul>
      </section>
    </div>
  );
};
