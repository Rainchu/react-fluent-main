import React from 'react';
import { CodeBlock } from '@/components/CodeBlock';

export const WhatIsAgileContent = () => {
  return (
    <div className="space-y-6">
      <section>
        <h2 className="text-2xl font-bold text-foreground mb-4">What is Agile?</h2>
        <p className="text-muted-foreground leading-relaxed">
          <strong>Agile</strong> is a project management and software development approach that focuses on 
          iterative development, collaboration, and flexibility. It emphasizes delivering working software 
          in short cycles (sprints) and adapting to changing requirements throughout the project lifecycle.
        </p>
      </section>

      <section>
        <h3 className="text-xl font-semibold text-foreground mb-3">The Agile Manifesto (4 Core Values)</h3>
        <div className="bg-muted/50 p-4 rounded-lg space-y-3">
          <div className="border-l-4 border-primary pl-4">
            <p className="text-foreground font-medium">1. Individuals and interactions</p>
            <p className="text-muted-foreground text-sm">over processes and tools</p>
          </div>
          <div className="border-l-4 border-primary pl-4">
            <p className="text-foreground font-medium">2. Working software</p>
            <p className="text-muted-foreground text-sm">over comprehensive documentation</p>
          </div>
          <div className="border-l-4 border-primary pl-4">
            <p className="text-foreground font-medium">3. Customer collaboration</p>
            <p className="text-muted-foreground text-sm">over contract negotiation</p>
          </div>
          <div className="border-l-4 border-primary pl-4">
            <p className="text-foreground font-medium">4. Responding to change</p>
            <p className="text-muted-foreground text-sm">over following a plan</p>
          </div>
        </div>
      </section>

      <section>
        <h3 className="text-xl font-semibold text-foreground mb-3">12 Agile Principles</h3>
        <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
          <li>Customer satisfaction through early and continuous delivery</li>
          <li>Welcome changing requirements, even late in development</li>
          <li>Deliver working software frequently (weeks rather than months)</li>
          <li>Business and developers must work together daily</li>
          <li>Build projects around motivated individuals</li>
          <li>Face-to-face conversation is the most effective communication</li>
          <li>Working software is the primary measure of progress</li>
          <li>Sustainable development pace</li>
          <li>Continuous attention to technical excellence</li>
          <li>Simplicity—maximizing work not done</li>
          <li>Self-organizing teams</li>
          <li>Regular reflection and adaptation</li>
        </ol>
      </section>

      <section>
        <h3 className="text-xl font-semibold text-foreground mb-3">Common Interview Questions</h3>
        
        <div className="space-y-4">
          <div className="bg-muted/30 p-4 rounded-lg">
            <p className="font-medium text-foreground mb-2">Q: What is Agile methodology?</p>
            <p className="text-muted-foreground text-sm">
              <strong>Answer:</strong> Agile is an iterative approach to project management and software 
              development that helps teams deliver value faster. Instead of betting everything on a "big bang" 
              launch, an agile team delivers work in small, consumable increments.
            </p>
          </div>

          <div className="bg-muted/30 p-4 rounded-lg">
            <p className="font-medium text-foreground mb-2">Q: What are the benefits of Agile?</p>
            <p className="text-muted-foreground text-sm">
              <strong>Answer:</strong> Faster delivery, better quality, improved customer satisfaction, 
              increased flexibility to change, better team collaboration, reduced risk through incremental 
              delivery, and continuous improvement.
            </p>
          </div>

          <div className="bg-muted/30 p-4 rounded-lg">
            <p className="font-medium text-foreground mb-2">Q: What is a Sprint?</p>
            <p className="text-muted-foreground text-sm">
              <strong>Answer:</strong> A Sprint is a short, time-boxed period (usually 1-4 weeks) when a 
              team works to complete a set amount of work. At the end of each sprint, the team should have 
              a potentially shippable product increment.
            </p>
          </div>

          <div className="bg-muted/30 p-4 rounded-lg">
            <p className="font-medium text-foreground mb-2">Q: What is a User Story?</p>
            <p className="text-muted-foreground text-sm">
              <strong>Answer:</strong> A user story is a short, simple description of a feature told from 
              the perspective of the user. Format: "As a [user type], I want [feature] so that [benefit]."
            </p>
          </div>
        </div>
      </section>

      <section>
        <h3 className="text-xl font-semibold text-foreground mb-3">User Story Example</h3>
        <CodeBlock 
          language="text"
          code={`User Story Format:
"As a [user type], I want [feature] so that [benefit]"

Example:
"As a customer, I want to filter products by price 
so that I can find items within my budget."

Acceptance Criteria:
- Price range slider is visible on product listing page
- Filter updates results in real-time
- Reset button clears the filter
- Selected range persists during pagination`}
        />
      </section>

      <section>
        <h3 className="text-xl font-semibold text-foreground mb-3">Agile Ceremonies</h3>
        <div className="grid gap-3">
          <div className="bg-primary/10 p-3 rounded-lg">
            <p className="font-medium text-foreground">Sprint Planning</p>
            <p className="text-muted-foreground text-sm">Team decides what work to complete in the upcoming sprint</p>
          </div>
          <div className="bg-primary/10 p-3 rounded-lg">
            <p className="font-medium text-foreground">Daily Standup (Daily Scrum)</p>
            <p className="text-muted-foreground text-sm">15-minute daily meeting to sync and identify blockers</p>
          </div>
          <div className="bg-primary/10 p-3 rounded-lg">
            <p className="font-medium text-foreground">Sprint Review</p>
            <p className="text-muted-foreground text-sm">Demo completed work to stakeholders at sprint end</p>
          </div>
          <div className="bg-primary/10 p-3 rounded-lg">
            <p className="font-medium text-foreground">Sprint Retrospective</p>
            <p className="text-muted-foreground text-sm">Team reflects on what went well and what to improve</p>
          </div>
        </div>
      </section>

      <section>
        <h3 className="text-xl font-semibold text-foreground mb-3">Key Takeaways</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Agile prioritizes working software and customer collaboration</li>
          <li>Development happens in short iterations (sprints)</li>
          <li>Teams are self-organizing and cross-functional</li>
          <li>Change is embraced, not resisted</li>
          <li>Continuous feedback and improvement are essential</li>
        </ul>
      </section>
    </div>
  );
};