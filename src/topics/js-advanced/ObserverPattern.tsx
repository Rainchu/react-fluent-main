import { CodeBlock } from "@/components/CodeBlock";
import { InteractivePlayground } from "@/components/InteractivePlayground";

export const ObserverPatternContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">What is the Observer Pattern?</h2>
        <p className="text-muted-foreground leading-relaxed">
          The Observer Pattern is a design pattern where an object (called the subject) maintains a list 
          of its dependents (called observers) and notifies them automatically of any state changes. 
          It's also known as the Publish-Subscribe pattern.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Basic Implementation</h3>
        <CodeBlock
          code={`// Subject (Observable)
class Subject {
  constructor() {
    this.observers = [];
  }
  
  // Subscribe
  subscribe(observer) {
    this.observers.push(observer);
  }
  
  // Unsubscribe
  unsubscribe(observer) {
    this.observers = this.observers.filter(obs => obs !== observer);
  }
  
  // Notify all observers
  notify(data) {
    this.observers.forEach(observer => observer.update(data));
  }
}

// Observer
class Observer {
  constructor(name) {
    this.name = name;
  }
  
  update(data) {
    console.log(\`\${this.name} received: \${data}\`);
  }
}

// Usage
const subject = new Subject();

const observer1 = new Observer('Observer 1');
const observer2 = new Observer('Observer 2');

subject.subscribe(observer1);
subject.subscribe(observer2);

subject.notify('Hello!');
// Observer 1 received: Hello!
// Observer 2 received: Hello!

subject.unsubscribe(observer1);
subject.notify('Goodbye!');
// Observer 2 received: Goodbye!`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Real-World Example: News Publisher</h3>
        <CodeBlock
          code={`class NewsPublisher {
  constructor() {
    this.subscribers = [];
    this.latestNews = null;
  }
  
  subscribe(subscriber) {
    this.subscribers.push(subscriber);
    console.log(\`\${subscriber.name} subscribed\`);
  }
  
  unsubscribe(subscriber) {
    this.subscribers = this.subscribers.filter(sub => sub !== subscriber);
    console.log(\`\${subscriber.name} unsubscribed\`);
  }
  
  publishNews(news) {
    this.latestNews = news;
    this.notifySubscribers();
  }
  
  notifySubscribers() {
    this.subscribers.forEach(subscriber => {
      subscriber.receiveNews(this.latestNews);
    });
  }
}

class NewsSubscriber {
  constructor(name) {
    this.name = name;
  }
  
  receiveNews(news) {
    console.log(\`\${this.name} received: "\${news}"\`);
  }
}

// Usage
const publisher = new NewsPublisher();

const alice = new NewsSubscriber('Alice');
const bob = new NewsSubscriber('Bob');
const charlie = new NewsSubscriber('Charlie');

publisher.subscribe(alice);
publisher.subscribe(bob);
publisher.subscribe(charlie);

publisher.publishNews('Breaking: JavaScript is awesome!');
// Alice received: "Breaking: JavaScript is awesome!"
// Bob received: "Breaking: JavaScript is awesome!"
// Charlie received: "Breaking: JavaScript is awesome!"

publisher.unsubscribe(bob);

publisher.publishNews('Update: New ES2024 features released!');
// Alice received: "Update: New ES2024 features released!"
// Charlie received: "Update: New ES2024 features released!"`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Event-Based Observer Pattern</h3>
        <CodeBlock
          code={`class EventEmitter {
  constructor() {
    this.events = {};
  }
  
  on(event, callback) {
    if (!this.events[event]) {
      this.events[event] = [];
    }
    this.events[event].push(callback);
  }
  
  off(event, callback) {
    if (this.events[event]) {
      this.events[event] = this.events[event].filter(cb => cb !== callback);
    }
  }
  
  emit(event, data) {
    if (this.events[event]) {
      this.events[event].forEach(callback => callback(data));
    }
  }
  
  once(event, callback) {
    const onceWrapper = (data) => {
      callback(data);
      this.off(event, onceWrapper);
    };
    this.on(event, onceWrapper);
  }
}

// Usage
const emitter = new EventEmitter();

// Subscribe to events
emitter.on('login', (user) => {
  console.log(\`\${user} logged in\`);
});

emitter.on('login', (user) => {
  console.log(\`Welcome, \${user}!\`);
});

emitter.on('logout', (user) => {
  console.log(\`\${user} logged out\`);
});

// Emit events
emitter.emit('login', 'Alice');
// Alice logged in
// Welcome, Alice!

emitter.emit('logout', 'Alice');
// Alice logged out

// Once - fires only once
emitter.once('init', () => {
  console.log('App initialized');
});

emitter.emit('init'); // App initialized
emitter.emit('init'); // (nothing happens)`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Practical Example: Shopping Cart</h3>
        <CodeBlock
          code={`class ShoppingCart {
  constructor() {
    this.items = [];
    this.observers = [];
  }
  
  subscribe(observer) {
    this.observers.push(observer);
  }
  
  addItem(item) {
    this.items.push(item);
    this.notify({ type: 'add', item, cart: this.items });
  }
  
  removeItem(itemId) {
    this.items = this.items.filter(item => item.id !== itemId);
    this.notify({ type: 'remove', itemId, cart: this.items });
  }
  
  notify(data) {
    this.observers.forEach(observer => observer.update(data));
  }
  
  getTotal() {
    return this.items.reduce((sum, item) => sum + item.price, 0);
  }
}

// Observers
const cartSummary = {
  update(data) {
    console.log(\`Cart Summary: \${data.cart.length} items\`);
  }
};

const totalPrice = {
  update(data) {
    const total = data.cart.reduce((sum, item) => sum + item.price, 0);
    console.log(\`Total: $\${total}\`);
  }
};

const analytics = {
  update(data) {
    console.log(\`Analytics: \${data.type} event tracked\`);
  }
};

// Usage
const cart = new ShoppingCart();

cart.subscribe(cartSummary);
cart.subscribe(totalPrice);
cart.subscribe(analytics);

cart.addItem({ id: 1, name: 'Laptop', price: 999 });
// Cart Summary: 1 items
// Total: $999
// Analytics: add event tracked

cart.addItem({ id: 2, name: 'Mouse', price: 29 });
// Cart Summary: 2 items
// Total: $1028
// Analytics: add event tracked

cart.removeItem(2);
// Cart Summary: 1 items
// Total: $999
// Analytics: remove event tracked`}
        />
      </section>

      <InteractivePlayground
        initialCode={`// Try the Observer Pattern!
class WeatherStation {
  constructor() {
    this.observers = [];
    this.temperature = 0;
  }
  
  subscribe(observer) {
    this.observers.push(observer);
  }
  
  setTemperature(temp) {
    console.log(\`Temperature changed to \${temp}°C\`);
    this.temperature = temp;
    this.notify();
  }
  
  notify() {
    this.observers.forEach(observer => {
      observer.update(this.temperature);
    });
  }
}

const phoneDisplay = {
  update(temp) {
    console.log(\`📱 Phone: \${temp}°C\`);
  }
};

const tvDisplay = {
  update(temp) {
    console.log(\`📺 TV: \${temp}°C\`);
  }
};

const station = new WeatherStation();
station.subscribe(phoneDisplay);
station.subscribe(tvDisplay);

station.setTemperature(25);
station.setTemperature(30);`}
      />

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Key Takeaways</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Defines one-to-many dependency between objects</li>
          <li>Subject notifies all observers of state changes</li>
          <li>Observers subscribe/unsubscribe dynamically</li>
          <li>Used in event systems, state management, UI updates</li>
          <li>Core pattern in reactive programming</li>
        </ul>
      </section>
    </div>
  );
};
