import React from 'react';
import { CodeBlock } from '@/components/CodeBlock';

export const ScrumFrameworkContent = () => {
  return (
    <div className="space-y-6">
      <section>
        <h2 className="text-2xl font-bold text-foreground mb-4">Scrum Framework</h2>
        <p className="text-muted-foreground leading-relaxed">
          <strong>Scrum</strong> is the most popular Agile framework for managing and completing complex projects. 
          It uses fixed-length iterations called sprints, typically 2-4 weeks, with defined roles, events, 
          and artifacts to deliver potentially shippable product increments.
        </p>
      </section>

      <section>
        <h3 className="text-xl font-semibold text-foreground mb-3">Scrum Roles</h3>
        <div className="grid gap-4">
          <div className="bg-muted/50 p-4 rounded-lg">
            <h4 className="font-semibold text-foreground mb-2">🎯 Product Owner</h4>
            <ul className="text-muted-foreground text-sm space-y-1">
              <li>• Defines and prioritizes the product backlog</li>
              <li>• Represents stakeholders and customers</li>
              <li>• Decides what features to build and in what order</li>
              <li>• Accepts or rejects completed work</li>
            </ul>
          </div>
          
          <div className="bg-muted/50 p-4 rounded-lg">
            <h4 className="font-semibold text-foreground mb-2">🛡️ Scrum Master</h4>
            <ul className="text-muted-foreground text-sm space-y-1">
              <li>• Facilitates Scrum ceremonies</li>
              <li>• Removes impediments/blockers for the team</li>
              <li>• Coaches the team on Scrum practices</li>
              <li>• Protects the team from external distractions</li>
            </ul>
          </div>
          
          <div className="bg-muted/50 p-4 rounded-lg">
            <h4 className="font-semibold text-foreground mb-2">👥 Development Team</h4>
            <ul className="text-muted-foreground text-sm space-y-1">
              <li>• Cross-functional team (developers, designers, QA)</li>
              <li>• Self-organizing—decides how to accomplish work</li>
              <li>• Typically 5-9 members</li>
              <li>• Collectively responsible for delivering increments</li>
            </ul>
          </div>
        </div>
      </section>

      <section>
        <h3 className="text-xl font-semibold text-foreground mb-3">Scrum Artifacts</h3>
        <div className="space-y-3">
          <div className="border-l-4 border-primary pl-4">
            <p className="text-foreground font-medium">Product Backlog</p>
            <p className="text-muted-foreground text-sm">Ordered list of everything needed in the product. Managed by Product Owner.</p>
          </div>
          <div className="border-l-4 border-primary pl-4">
            <p className="text-foreground font-medium">Sprint Backlog</p>
            <p className="text-muted-foreground text-sm">Items selected for the sprint plus plan for delivering them.</p>
          </div>
          <div className="border-l-4 border-primary pl-4">
            <p className="text-foreground font-medium">Product Increment</p>
            <p className="text-muted-foreground text-sm">Sum of all completed backlog items—must be in usable condition.</p>
          </div>
        </div>
      </section>

      <section>
        <h3 className="text-xl font-semibold text-foreground mb-3">Scrum Events (Ceremonies)</h3>
        <CodeBlock 
          language="text"
          code={`Sprint (Container Event)
├── Sprint Planning (2-4 hours)
│   └── What can be delivered? How will it be achieved?
│
├── Daily Scrum (15 minutes)
│   ├── What did I do yesterday?
│   ├── What will I do today?
│   └── Any blockers?
│
├── Sprint Review (1-2 hours)
│   └── Demo completed work to stakeholders
│
└── Sprint Retrospective (1-2 hours)
    ├── What went well?
    ├── What could be improved?
    └── Action items for next sprint`}
        />
      </section>

      <section>
        <h3 className="text-xl font-semibold text-foreground mb-3">Common Interview Questions</h3>
        
        <div className="space-y-4">
          <div className="bg-muted/30 p-4 rounded-lg">
            <p className="font-medium text-foreground mb-2">Q: What is the difference between Product Owner and Scrum Master?</p>
            <p className="text-muted-foreground text-sm">
              <strong>Answer:</strong> Product Owner focuses on WHAT to build (priorities, requirements, value). 
              Scrum Master focuses on HOW the team works (process, removing blockers, coaching). 
              They serve different purposes and should not be the same person.
            </p>
          </div>

          <div className="bg-muted/30 p-4 rounded-lg">
            <p className="font-medium text-foreground mb-2">Q: What happens if a sprint goal cannot be met?</p>
            <p className="text-muted-foreground text-sm">
              <strong>Answer:</strong> The team should communicate early with the Product Owner. 
              Scope can be negotiated, but the sprint end date stays fixed. 
              Unfinished items return to the Product Backlog for re-prioritization.
            </p>
          </div>

          <div className="bg-muted/30 p-4 rounded-lg">
            <p className="font-medium text-foreground mb-2">Q: What is the Definition of Done (DoD)?</p>
            <p className="text-muted-foreground text-sm">
              <strong>Answer:</strong> A shared understanding of what "complete" means for a product increment. 
              It typically includes: code reviewed, tests written, documentation updated, deployed to staging, 
              and acceptance criteria met.
            </p>
          </div>

          <div className="bg-muted/30 p-4 rounded-lg">
            <p className="font-medium text-foreground mb-2">Q: What is velocity in Scrum?</p>
            <p className="text-muted-foreground text-sm">
              <strong>Answer:</strong> Velocity is the average amount of work (measured in story points) 
              a team completes per sprint. It helps with sprint planning and predicting delivery timelines.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h3 className="text-xl font-semibold text-foreground mb-3">Sprint Cycle Overview</h3>
        <div className="bg-primary/10 p-4 rounded-lg">
          <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
            <li><strong>Sprint Planning:</strong> Team selects items from Product Backlog</li>
            <li><strong>Sprint Execution:</strong> Team works on selected items (daily standups)</li>
            <li><strong>Sprint Review:</strong> Demo completed work, get feedback</li>
            <li><strong>Sprint Retrospective:</strong> Reflect and improve process</li>
            <li><strong>Repeat:</strong> Start next sprint with updated priorities</li>
          </ol>
        </div>
      </section>

      <section>
        <h3 className="text-xl font-semibold text-foreground mb-3">Key Takeaways</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Scrum has 3 roles: Product Owner, Scrum Master, Development Team</li>
          <li>Sprints are fixed-length (1-4 weeks) with a clear goal</li>
          <li>Daily standups keep the team aligned and unblock issues</li>
          <li>Retrospectives drive continuous improvement</li>
          <li>The team delivers potentially shippable increments each sprint</li>
        </ul>
      </section>
    </div>
  );
};