import { CodeBlock } from "@/components/CodeBlock";

export const WhatIsSupabaseContent = () => (
  <div className="space-y-6">
    <section>
      <h2 className="text-2xl font-semibold mb-3">What is Supabase?</h2>
      <p className="text-muted-foreground mb-4">
        Supabase is an open-source Firebase alternative built on PostgreSQL. It provides a complete 
        backend-as-a-service with database, authentication, real-time subscriptions, edge functions, 
        and storage out of the box.
      </p>
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">Supabase Features</h3>
      <div className="grid md:grid-cols-2 gap-4 mb-4">
        <div className="bg-card border border-border rounded-lg p-4">
          <h4 className="font-semibold text-primary mb-2">PostgreSQL Database</h4>
          <p className="text-sm text-muted-foreground">
            Full PostgreSQL with Row Level Security, triggers, and functions.
          </p>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <h4 className="font-semibold text-primary mb-2">Authentication</h4>
          <p className="text-sm text-muted-foreground">
            Built-in auth with email, OAuth providers, magic links, and more.
          </p>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <h4 className="font-semibold text-primary mb-2">Real-time</h4>
          <p className="text-sm text-muted-foreground">
            Subscribe to database changes in real-time via WebSockets.
          </p>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <h4 className="font-semibold text-primary mb-2">Storage</h4>
          <p className="text-sm text-muted-foreground">
            File storage with CDN and image transformations.
          </p>
        </div>
      </div>
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">Basic Supabase Queries</h3>
      <CodeBlock language="javascript" code={`import { createClient } from '@supabase/supabase-js';

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// SELECT - Fetch data
const { data, error } = await supabase
  .from('users')
  .select('*')
  .eq('status', 'active');

// INSERT - Create data
const { data, error } = await supabase
  .from('users')
  .insert({ email: 'user@example.com', name: 'John' })
  .select()
  .single();

// UPDATE - Modify data
const { data, error } = await supabase
  .from('users')
  .update({ name: 'Jane' })
  .eq('id', userId);

// DELETE - Remove data
const { error } = await supabase
  .from('users')
  .delete()
  .eq('id', userId);`} />
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">Row Level Security (RLS)</h3>
      <p className="text-muted-foreground mb-3">
        RLS allows you to define security policies at the database level, ensuring users can only 
        access their own data.
      </p>
      <CodeBlock language="sql" code={`-- Enable RLS on a table
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;

-- Policy: Users can only view their own posts
CREATE POLICY "Users can view own posts"
ON posts FOR SELECT
USING (auth.uid() = user_id);

-- Policy: Users can insert their own posts
CREATE POLICY "Users can create posts"
ON posts FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- Policy: Users can update their own posts
CREATE POLICY "Users can update own posts"
ON posts FOR UPDATE
USING (auth.uid() = user_id);

-- Policy: Users can delete their own posts
CREATE POLICY "Users can delete own posts"
ON posts FOR DELETE
USING (auth.uid() = user_id);`} />
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">Real-time Subscriptions</h3>
      <CodeBlock language="javascript" code={`// Subscribe to all changes on a table
const channel = supabase
  .channel('posts-changes')
  .on(
    'postgres_changes',
    { event: '*', schema: 'public', table: 'posts' },
    (payload) => {
      console.log('Change received:', payload);
      // payload.eventType: 'INSERT' | 'UPDATE' | 'DELETE'
      // payload.new: new row data
      // payload.old: old row data (for UPDATE/DELETE)
    }
  )
  .subscribe();

// Unsubscribe when done
supabase.removeChannel(channel);

// Subscribe to specific user's posts
const channel = supabase
  .channel('user-posts')
  .on(
    'postgres_changes',
    { 
      event: 'INSERT', 
      schema: 'public', 
      table: 'posts',
      filter: \`user_id=eq.\${userId}\`
    },
    handleNewPost
  )
  .subscribe();`} />
    </section>

    <section>
      <h3 className="text-xl font-semibold mb-3">Common Interview Questions</h3>
      <div className="space-y-4">
        <div className="bg-card border border-border rounded-lg p-4">
          <h4 className="font-semibold mb-2">Q: What is Row Level Security (RLS)?</h4>
          <p className="text-sm text-muted-foreground">
            RLS is a PostgreSQL feature that allows you to restrict which rows a user can access 
            at the database level. Policies define rules like "users can only see their own data." 
            This is more secure than filtering in application code.
          </p>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <h4 className="font-semibold mb-2">Q: How does Supabase handle authentication?</h4>
          <p className="text-sm text-muted-foreground">
            Supabase provides built-in authentication with multiple providers (email/password, 
            OAuth, magic links). It uses JWTs and the auth.uid() function in RLS policies to 
            identify the current user.
          </p>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <h4 className="font-semibold mb-2">Q: What are Edge Functions in Supabase?</h4>
          <p className="text-sm text-muted-foreground">
            Edge Functions are serverless functions written in TypeScript/JavaScript that run on 
            Deno. They're useful for custom business logic, third-party API integrations, and 
            webhooks that can't be handled by database functions alone.
          </p>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <h4 className="font-semibold mb-2">Q: Difference between anon key and service_role key?</h4>
          <p className="text-sm text-muted-foreground">
            The anon key is safe to use in client-side code and respects RLS policies. The 
            service_role key bypasses RLS entirely and should only be used in secure server 
            environments - never expose it in client code.
          </p>
        </div>
      </div>
    </section>
  </div>
);
