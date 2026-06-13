import React from 'react';
import { CodeBlock } from '@/components/CodeBlock';

export const AgileVsWaterfallContent = () => {
  return (
    <div className="space-y-6">
      <section>
        <h2 className="text-2xl font-bold text-foreground mb-4">Agile vs Waterfall</h2>
        <p className="text-muted-foreground leading-relaxed">
          <strong>Waterfall</strong> and <strong>Agile</strong> are two fundamentally different approaches 
          to software development. Waterfall follows a linear, sequential process while Agile embraces 
          iterative development with continuous feedback and adaptation.
        </p>
      </section>

      <section>
        <h3 className="text-xl font-semibold text-foreground mb-3">Quick Comparison</h3>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-muted/50">
                <th className="border border-border p-3 text-left text-foreground">Aspect</th>
                <th className="border border-border p-3 text-left text-foreground">Waterfall</th>
                <th className="border border-border p-3 text-left text-foreground">Agile</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              <tr>
                <td className="border border-border p-3 font-medium">Approach</td>
                <td className="border border-border p-3">Linear, sequential</td>
                <td className="border border-border p-3">Iterative, incremental</td>
              </tr>
              <tr>
                <td className="border border-border p-3 font-medium">Requirements</td>
                <td className="border border-border p-3">Fixed upfront</td>
                <td className="border border-border p-3">Evolving throughout</td>
              </tr>
              <tr>
                <td className="border border-border p-3 font-medium">Delivery</td>
                <td className="border border-border p-3">At project end</td>
                <td className="border border-border p-3">Continuous (every sprint)</td>
              </tr>
              <tr>
                <td className="border border-border p-3 font-medium">Customer Involvement</td>
                <td className="border border-border p-3">Beginning and end</td>
                <td className="border border-border p-3">Throughout project</td>
              </tr>
              <tr>
                <td className="border border-border p-3 font-medium">Testing</td>
                <td className="border border-border p-3">After development</td>
                <td className="border border-border p-3">Continuous</td>
              </tr>
              <tr>
                <td className="border border-border p-3 font-medium">Change</td>
                <td className="border border-border p-3">Difficult and costly</td>
                <td className="border border-border p-3">Expected and welcomed</td>
              </tr>
              <tr>
                <td className="border border-border p-3 font-medium">Risk</td>
                <td className="border border-border p-3">Discovered late</td>
                <td className="border border-border p-3">Identified early</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h3 className="text-xl font-semibold text-foreground mb-3">Waterfall Phases</h3>
        <CodeBlock 
          language="text"
          code={`Waterfall Model (Sequential)
────────────────────────────

1. Requirements    ──────────────────────►
   (Gather all requirements upfront)
   
2. Design          ──────────────────────►
   (System and software design)
   
3. Implementation  ──────────────────────►
   (Coding and unit testing)
   
4. Testing         ──────────────────────►
   (System and integration testing)
   
5. Deployment      ──────────────────────►
   (Release to production)
   
6. Maintenance     ──────────────────────►
   (Bug fixes and updates)

⚠️ Each phase must complete before next begins
⚠️ Going back to previous phase is difficult`}
        />
      </section>

      <section>
        <h3 className="text-xl font-semibold text-foreground mb-3">Agile Iterations</h3>
        <CodeBlock 
          language="text"
          code={`Agile Model (Iterative)
───────────────────────

Sprint 1          Sprint 2          Sprint 3
┌─────────┐      ┌─────────┐      ┌─────────┐
│ Plan    │      │ Plan    │      │ Plan    │
│ Design  │  ►   │ Design  │  ►   │ Design  │  ► ...
│ Build   │      │ Build   │      │ Build   │
│ Test    │      │ Test    │      │ Test    │
│ Review  │      │ Review  │      │ Review  │
└─────────┘      └─────────┘      └─────────┘
     ▼                ▼                ▼
  Increment       Increment       Increment

✅ Deliver working software each sprint
✅ Adapt based on feedback
✅ Customer sees progress continuously`}
        />
      </section>

      <section>
        <h3 className="text-xl font-semibold text-foreground mb-3">Common Interview Questions</h3>
        
        <div className="space-y-4">
          <div className="bg-muted/30 p-4 rounded-lg">
            <p className="font-medium text-foreground mb-2">Q: When would you use Waterfall over Agile?</p>
            <p className="text-muted-foreground text-sm">
              <strong>Answer:</strong> Use Waterfall when: requirements are fixed and well-understood, 
              project is small with clear scope, regulatory compliance requires extensive documentation, 
              or client prefers seeing complete product at once (e.g., construction, manufacturing).
            </p>
          </div>

          <div className="bg-muted/30 p-4 rounded-lg">
            <p className="font-medium text-foreground mb-2">Q: When is Agile the better choice?</p>
            <p className="text-muted-foreground text-sm">
              <strong>Answer:</strong> Use Agile when: requirements may change, customer wants early 
              and frequent deliveries, project is complex with uncertainty, team needs flexibility, 
              or fast time-to-market is important.
            </p>
          </div>

          <div className="bg-muted/30 p-4 rounded-lg">
            <p className="font-medium text-foreground mb-2">Q: What are the disadvantages of Waterfall?</p>
            <p className="text-muted-foreground text-sm">
              <strong>Answer:</strong> Late testing discovers bugs late, difficult to accommodate changes, 
              customer sees product only at the end, high risk of building wrong product, 
              no working software until final phase.
            </p>
          </div>

          <div className="bg-muted/30 p-4 rounded-lg">
            <p className="font-medium text-foreground mb-2">Q: What are the challenges of Agile?</p>
            <p className="text-muted-foreground text-sm">
              <strong>Answer:</strong> Requires active customer involvement, scope creep if not managed, 
              less predictable timelines, may lack comprehensive documentation, 
              team needs to be skilled in Agile practices.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h3 className="text-xl font-semibold text-foreground mb-3">Pros and Cons</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-muted/50 p-4 rounded-lg">
            <h4 className="font-semibold text-foreground mb-3">Waterfall</h4>
            <div className="space-y-2 text-sm">
              <p className="text-green-600 dark:text-green-400">✓ Clear structure and milestones</p>
              <p className="text-green-600 dark:text-green-400">✓ Extensive documentation</p>
              <p className="text-green-600 dark:text-green-400">✓ Easy to measure progress</p>
              <p className="text-red-600 dark:text-red-400">✗ Inflexible to changes</p>
              <p className="text-red-600 dark:text-red-400">✗ Late delivery and testing</p>
              <p className="text-red-600 dark:text-red-400">✗ High risk of failure</p>
            </div>
          </div>
          
          <div className="bg-muted/50 p-4 rounded-lg">
            <h4 className="font-semibold text-foreground mb-3">Agile</h4>
            <div className="space-y-2 text-sm">
              <p className="text-green-600 dark:text-green-400">✓ Flexible and adaptive</p>
              <p className="text-green-600 dark:text-green-400">✓ Early and continuous delivery</p>
              <p className="text-green-600 dark:text-green-400">✓ Better risk management</p>
              <p className="text-red-600 dark:text-red-400">✗ Less predictable</p>
              <p className="text-red-600 dark:text-red-400">✗ Requires skilled team</p>
              <p className="text-red-600 dark:text-red-400">✗ Scope can expand</p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <h3 className="text-xl font-semibold text-foreground mb-3">Key Takeaways</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Waterfall is linear; Agile is iterative</li>
          <li>Choose based on project requirements and constraints</li>
          <li>Agile handles uncertainty better; Waterfall suits fixed requirements</li>
          <li>Most modern software teams prefer Agile for its flexibility</li>
          <li>Some projects use hybrid approaches combining both methodologies</li>
        </ul>
      </section>
    </div>
  );
};