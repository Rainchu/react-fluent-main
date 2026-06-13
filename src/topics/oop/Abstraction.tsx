import { CodeBlock } from "@/components/CodeBlock";
import { InteractivePlayground } from "@/components/InteractivePlayground";

export const AbstractionContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Abstraction in JavaScript</h2>
        <p className="text-muted-foreground leading-relaxed">
          Abstraction is hiding complex implementation details and showing only the essential features. 
          It's like using a TV remote - you don't need to know how it works internally, just which 
          buttons to press.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Why Abstraction?</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Reduces complexity by hiding implementation details</li>
          <li>Shows only what's necessary to the outside world</li>
          <li>Makes code easier to use and understand</li>
          <li>Allows changing internal logic without affecting users</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Simple Abstraction Example</h3>
        <CodeBlock
          code={`// Without abstraction - user needs to know everything
class CoffeeComplex {
  grindBeans() {
    console.log('Grinding beans...');
  }

  boilWater() {
    console.log('Boiling water...');
  }

  brewCoffee() {
    console.log('Brewing coffee...');
  }

  addMilk() {
    console.log('Adding milk...');
  }

  addSugar() {
    console.log('Adding sugar...');
  }
}

const coffee1 = new CoffeeComplex();
// User must know all steps
coffee1.grindBeans();
coffee1.boilWater();
coffee1.brewCoffee();
coffee1.addMilk();
coffee1.addSugar();

// With abstraction - simple interface
class CoffeeMaker {
  #grindBeans() {
    console.log('Grinding beans...');
  }

  #boilWater() {
    console.log('Boiling water...');
  }

  #brewCoffee() {
    console.log('Brewing coffee...');
  }

  // Public method hides complexity
  makeCoffee(withMilk, withSugar) {
    console.log('Making your coffee...');
    this.#grindBeans();
    this.#boilWater();
    this.#brewCoffee();
    
    if (withMilk) {
      console.log('Adding milk...');
    }
    if (withSugar) {
      console.log('Adding sugar...');
    }
    
    console.log('Coffee ready! ☕');
  }
}

const coffee2 = new CoffeeMaker();
coffee2.makeCoffee(true, false);  // Easy!`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Real-World Example: Email Service</h3>
        <CodeBlock
          code={`class EmailService {
  #apiKey = 'secret-key-12345';
  #apiUrl = 'https://api.emailservice.com';

  // Private complex methods
  #validateEmail(email) {
    const regex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
    return regex.test(email);
  }

  #createEmailPayload(to, subject, body) {
    return {
      to,
      subject,
      body,
      timestamp: new Date().toISOString(),
      apiKey: this.#apiKey
    };
  }

  #sendToAPI(payload) {
    console.log('Connecting to email server...');
    console.log('Authenticating...');
    console.log('Sending email...');
    console.log('Email sent successfully!');
  }

  // Public simple interface
  sendEmail(to, subject, body) {
    if (!this.#validateEmail(to)) {
      console.log('Invalid email address');
      return false;
    }

    const payload = this.#createEmailPayload(to, subject, body);
    this.#sendToAPI(payload);
    return true;
  }
}

// User doesn't need to know internal complexity
const emailService = new EmailService();
emailService.sendEmail(
  'user@example.com',
  'Welcome!',
  'Thanks for signing up'
);

// User just calls one method, everything else is hidden`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Database Connection Example</h3>
        <CodeBlock
          code={`class Database {
  #connection = null;
  #host = 'localhost';
  #port = 5432;

  // Private methods - hidden complexity
  #establishConnection() {
    console.log(\`Connecting to \${this.#host}:\${this.#port}...\`);
    console.log('Authenticating credentials...');
    console.log('Connection established!');
    this.#connection = { connected: true };
  }

  #checkConnection() {
    if (!this.#connection || !this.#connection.connected) {
      this.#establishConnection();
    }
  }

  #executeQuery(sql) {
    console.log(\`Executing: \${sql}\`);
    return { success: true, data: [] };
  }

  #handleError(error) {
    console.error('Database error:', error);
    return { success: false, error };
  }

  // Public simple interface
  getUsers() {
    this.#checkConnection();
    return this.#executeQuery('SELECT * FROM users');
  }

  getUserById(id) {
    this.#checkConnection();
    return this.#executeQuery(\`SELECT * FROM users WHERE id = \${id}\`);
  }

  createUser(userData) {
    this.#checkConnection();
    return this.#executeQuery(\`INSERT INTO users VALUES (...)\`);
  }
}

// Simple usage - no need to know about connections, SQL, etc.
const db = new Database();
const users = db.getUsers();
const user = db.getUserById(5);
db.createUser({ name: 'Alice', email: 'alice@example.com' });`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Payment Processor Example</h3>
        <CodeBlock
          code={`class PaymentProcessor {
  #validateCard(cardNumber) {
    console.log('Validating card...');
    return cardNumber.length === 16;
  }

  #checkBalance(amount) {
    console.log('Checking balance...');
    return true;
  }

  #encryptData(data) {
    console.log('Encrypting payment data...');
    return 'encrypted_' + data;
  }

  #sendToPaymentGateway(encryptedData) {
    console.log('Sending to payment gateway...');
    console.log('Processing payment...');
    console.log('Payment approved!');
    return { success: true, transactionId: 'TXN12345' };
  }

  #logTransaction(result) {
    console.log('Logging transaction...');
  }

  #sendReceipt(email) {
    console.log(\`Sending receipt to \${email}\`);
  }

  // Public simple interface
  processPayment(amount, cardNumber, email) {
    console.log('\\n--- Processing Payment ---');
    
    if (!this.#validateCard(cardNumber)) {
      return { success: false, error: 'Invalid card' };
    }

    if (!this.#checkBalance(amount)) {
      return { success: false, error: 'Insufficient funds' };
    }

    const encrypted = this.#encryptData(cardNumber);
    const result = this.#sendToPaymentGateway(encrypted);
    this.#logTransaction(result);
    this.#sendReceipt(email);

    console.log('--- Payment Complete ---\\n');
    return result;
  }
}

// User just calls one method
const processor = new PaymentProcessor();
const result = processor.processPayment(
  100,
  '1234567812345678',
  'customer@example.com'
);

console.log('Transaction ID:', result.transactionId);`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">File Upload Manager</h3>
        <CodeBlock
          code={`class FileUploadManager {
  #maxSize = 5 * 1024 * 1024; // 5MB

  #validateFile(file) {
    if (file.size > this.#maxSize) {
      throw new Error('File too large');
    }
    const allowed = ['jpg', 'png', 'pdf'];
    const ext = file.name.split('.').pop();
    if (!allowed.includes(ext)) {
      throw new Error('File type not allowed');
    }
    return true;
  }

  #compressImage(file) {
    console.log('Compressing image...');
    return file;
  }

  #generateUniqueFilename(file) {
    const timestamp = Date.now();
    return \`\${timestamp}_\${file.name}\`;
  }

  #uploadToServer(file, filename) {
    console.log(\`Uploading to server as \${filename}...\`);
    return \`https://cdn.example.com/\${filename}\`;
  }

  #createThumbnail(url) {
    console.log('Creating thumbnail...');
    return url.replace('.jpg', '_thumb.jpg');
  }

  // Public simple interface
  upload(file) {
    try {
      console.log('\\n--- Uploading File ---');
      
      this.#validateFile(file);
      const compressed = this.#compressImage(file);
      const filename = this.#generateUniqueFilename(file);
      const url = this.#uploadToServer(compressed, filename);
      const thumbnail = this.#createThumbnail(url);

      console.log('--- Upload Complete ---\\n');
      
      return {
        success: true,
        url,
        thumbnail
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }
}

// Simple usage
const uploader = new FileUploadManager();
const result = uploader.upload({
  name: 'photo.jpg',
  size: 1024 * 1024 // 1MB
});

console.log('File URL:', result.url);
console.log('Thumbnail:', result.thumbnail);`}
        />
      </section>

      <InteractivePlayground
        initialCode={`// Try abstraction yourself!
class SmartHome {
  #lights = { living: false, bedroom: false };
  #temperature = 22;
  #security = false;

  #turnOnLight(room) {
    this.#lights[room] = true;
    console.log(\`\${room} light turned on\`);
  }

  #setTemp(temp) {
    this.#temperature = temp;
    console.log(\`Temperature set to \${temp}°C\`);
  }

  #armSecurity() {
    this.#security = true;
    console.log('Security armed');
  }

  // Public simple interface
  activateGoodMorningMode() {
    console.log('🌅 Good Morning Mode');
    this.#turnOnLight('bedroom');
    this.#turnOnLight('living');
    this.#setTemp(23);
    console.log('');
  }

  activateGoodNightMode() {
    console.log('🌙 Good Night Mode');
    this.#lights.living = false;
    this.#lights.bedroom = false;
    this.#setTemp(19);
    this.#armSecurity();
    console.log('All lights off');
    console.log('');
  }

  activateMovieMode() {
    console.log('🎬 Movie Mode');
    this.#lights.living = false;
    this.#setTemp(21);
    console.log('Living room dimmed');
    console.log('');
  }
}

const home = new SmartHome();
home.activateGoodMorningMode();
home.activateMovieMode();
home.activateGoodNightMode();`}
      />

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Key Takeaways</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Abstraction hides complex implementation details</li>
          <li>Provides simple public interface for users</li>
          <li>Uses private methods to hide complexity</li>
          <li>Makes code easier to use and maintain</li>
          <li>Focus on "what" not "how"</li>
        </ul>
      </section>
    </div>
  );
};
