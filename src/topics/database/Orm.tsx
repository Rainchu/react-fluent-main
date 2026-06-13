import { CodeBlock } from "@/components/CodeBlock";

export const OrmContent = () => (
  <div className="space-y-6">
    <section>
      <h2 className="text-2xl font-semibold mb-3">ORM (Object-Relational Mapping)</h2>
      <p className="text-muted-foreground mb-4">
        An ORM is a technique that lets you interact with your database using objects instead 
        of writing raw SQL. It maps database tables to classes and rows to objects, providing 
        a more intuitive way to work with data in your programming language.
      </p>
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">ORM vs Raw SQL</h3>
      <CodeBlock language="javascript" code={`// Raw SQL
const result = await db.query(
  'SELECT * FROM users WHERE email = $1 AND status = $2',
  ['john@example.com', 'active']
);

// With ORM (Prisma example)
const user = await prisma.user.findFirst({
  where: {
    email: 'john@example.com',
    status: 'active'
  }
});

// ORM provides type safety and autocompletion!`} />
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">Popular JavaScript ORMs</h3>
      <CodeBlock language="javascript" code={`// 1. PRISMA - Modern, type-safe ORM
// schema.prisma
/*
model User {
  id        String   @id @default(uuid())
  email     String   @unique
  posts     Post[]
  createdAt DateTime @default(now())
}
*/

const users = await prisma.user.findMany({
  include: { posts: true }  // Eager loading relations
});

// 2. DRIZZLE - Lightweight, SQL-like syntax
import { eq } from 'drizzle-orm';

const users = await db
  .select()
  .from(usersTable)
  .where(eq(usersTable.status, 'active'));

// 3. TYPEORM - Decorator-based
@Entity()
class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;
  
  @Column({ unique: true })
  email: string;
}

const user = await userRepository.findOneBy({ email: 'test@example.com' });`} />
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">Common ORM Operations</h3>
      <CodeBlock language="javascript" code={`// CRUD Operations with Prisma

// CREATE
const newUser = await prisma.user.create({
  data: {
    email: 'new@example.com',
    name: 'John Doe',
    posts: {
      create: [{ title: 'First Post' }]  // Create related records
    }
  }
});

// READ
const user = await prisma.user.findUnique({
  where: { id: userId },
  include: { posts: true }
});

// UPDATE
const updated = await prisma.user.update({
  where: { id: userId },
  data: { name: 'Jane Doe' }
});

// DELETE
await prisma.user.delete({
  where: { id: userId }
});

// Complex queries
const results = await prisma.user.findMany({
  where: {
    OR: [
      { email: { contains: '@gmail.com' } },
      { posts: { some: { published: true } } }
    ]
  },
  orderBy: { createdAt: 'desc' },
  take: 10,
  skip: 0
});`} />
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">Pros and Cons</h3>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-card border border-border rounded-lg p-4">
          <h4 className="font-semibold text-green-500 mb-2">✓ Advantages</h4>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• Type safety and autocompletion</li>
            <li>• Less boilerplate code</li>
            <li>• Database-agnostic (switch DBs easily)</li>
            <li>• Built-in protection against SQL injection</li>
            <li>• Automatic migrations</li>
          </ul>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <h4 className="font-semibold text-red-500 mb-2">✗ Disadvantages</h4>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• Performance overhead</li>
            <li>• Learning curve</li>
            <li>• Complex queries can be harder</li>
            <li>• Less control over generated SQL</li>
            <li>• N+1 query problems if not careful</li>
          </ul>
        </div>
      </div>
    </section>
  </div>
);
