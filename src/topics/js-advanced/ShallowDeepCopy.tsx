import { CodeBlock } from "@/components/CodeBlock";
import { InteractivePlayground } from "@/components/InteractivePlayground";

export const ShallowDeepCopyContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Shallow Copy vs Deep Copy</h2>
        <p className="text-muted-foreground leading-relaxed">
          Understanding the difference between shallow and deep copying is crucial when working with 
          objects and arrays. A shallow copy copies references, while a deep copy creates entirely new objects.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">The Problem: Reference Types</h3>
        <CodeBlock
          code={`// Primitive values are copied by value
let a = 5;
let b = a;
b = 10;
console.log(a); // 5 (unchanged)
console.log(b); // 10

// Objects are copied by reference
const obj1 = { name: 'Alice' };
const obj2 = obj1; // Reference copy!
obj2.name = 'Bob';
console.log(obj1.name); // 'Bob' (changed!)
console.log(obj2.name); // 'Bob'`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Shallow Copy</h3>
        <CodeBlock
          code={`// Shallow copy methods
const original = {
  name: 'Alice',
  age: 25,
  hobbies: ['reading', 'gaming']
};

const copy1 = { ...original };
copy1.name = 'Bob';
console.log(original.name); // 'Alice' (unchanged)

// Problem: Nested objects are still references!
copy1.hobbies.push('coding');
console.log(original.hobbies); // ['reading', 'gaming', 'coding'] (changed!)`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Deep Copy</h3>
        <CodeBlock
          code={`const original = {
  name: 'Alice',
  address: { city: 'New York' }
};

// Deep copy with JSON
const deepCopy = JSON.parse(JSON.stringify(original));
deepCopy.address.city = 'Boston';
console.log(original.address.city); // 'New York' (unchanged!)

// Modern way: structuredClone()
const deepCopy2 = structuredClone(original);`}
        />
      </section>

      <InteractivePlayground
        initialCode={`const person = {
  name: 'Alice',
  address: { city: 'NYC' }
};

// Shallow copy
const shallow = { ...person };
shallow.address.city = 'LA';
console.log('Original:', person.address.city);

// Deep copy
const deep = JSON.parse(JSON.stringify(person));
deep.address.city = 'Miami';
console.log('Original:', person.address.city);`}
      />

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Key Takeaways</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Shallow copy: copies first level only</li>
          <li>Deep copy: creates completely independent copy</li>
          <li>Use spread or Object.assign() for shallow copy</li>
          <li>Use structuredClone() or JSON for deep copy</li>
        </ul>
      </section>
    </div>
  );
};
