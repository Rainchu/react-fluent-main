import { CodeBlock } from "@/components/CodeBlock";

export const SPAContent = () => {
  return (
    <div className="space-y-6">
      <section>
        <h2 className="text-2xl font-semibold mb-4">What is a Single Page Application (SPA)?</h2>
        <p className="text-muted-foreground mb-4">
          A Single Page Application (SPA) is a web application that loads a single HTML page and dynamically 
          updates content as the user interacts with the app. Instead of loading entire new pages from the 
          server, SPAs rewrite the current page with new data, providing a more fluid user experience.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Traditional Multi-Page App vs SPA</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <h3 className="text-lg font-semibold mb-2">Traditional Multi-Page App</h3>
            <CodeBlock
              code={`// User clicks link
User clicks "About" link
↓
Browser sends request to server
↓
Server generates full HTML page
↓
Browser receives and loads new page
↓
Page refresh occurs
↓
All assets reload (CSS, JS, images)

// Disadvantages:
- Slower navigation
- Full page reloads
- More server requests
- Assets reload every time`}
            />
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-2">Single Page Application</h3>
            <CodeBlock
              code={`// User clicks link
User clicks "About" link
↓
JavaScript intercepts click
↓
Fetch only needed data (JSON)
↓
Update DOM with new content
↓
No page refresh
↓
Assets stay loaded

// Advantages:
- Fast navigation
- Smooth transitions
- Less server load
- Better user experience`}
            />
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">How SPAs Work</h2>
        <CodeBlock
          code={`// 1. Initial Load
// Browser loads index.html with React app
<!DOCTYPE html>
<html>
  <head>
    <title>My SPA</title>
  </head>
  <body>
    <div id="root"></div>
    <script src="bundle.js"></script>
  </body>
</html>

// 2. React takes control
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(<App />, document.getElementById('root'));

// 3. Navigation without page reload
import { BrowserRouter, Route, Link } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

// Clicking links updates URL and component
// WITHOUT page refresh!`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">SPA Lifecycle</h2>
        <CodeBlock
          code={`// 1. Initial Load
Browser requests www.myapp.com
↓
Server returns index.html + JavaScript bundle
↓
JavaScript loads and React initializes
↓
React renders initial view

// 2. Navigation
User clicks internal link
↓
React Router intercepts click
↓
Updates browser URL (using History API)
↓
React renders new component
↓
DOM updates (no page reload)

// 3. Data Fetching
Component needs data
↓
JavaScript makes API call (AJAX/Fetch)
↓
Receives JSON data
↓
React updates component with data
↓
DOM updates with new content

// Example
function UserProfile() {
  const [user, setUser] = useState(null);
  
  useEffect(() => {
    // Fetch user data without page reload
    fetch('/api/user/123')
      .then(res => res.json())
      .then(data => setUser(data));
  }, []);
  
  return <div>{user?.name}</div>;
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Advantages of SPAs</h2>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>Fast and Responsive:</strong> No full page reloads, instant navigation</li>
          <li><strong>Better UX:</strong> Smooth transitions and animations</li>
          <li><strong>Reduced Server Load:</strong> Only data is transferred, not full HTML</li>
          <li><strong>Offline Capabilities:</strong> Can work with cached data</li>
          <li><strong>Mobile-Like Experience:</strong> Feels like a native app</li>
          <li><strong>Easier to Debug:</strong> Single codebase, modern dev tools</li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Disadvantages of SPAs</h2>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>SEO Challenges:</strong> Initial HTML is often empty (can be solved with SSR)</li>
          <li><strong>Initial Load Time:</strong> Large JavaScript bundle to download</li>
          <li><strong>Browser History:</strong> Requires careful management of browser back/forward</li>
          <li><strong>Memory Leaks:</strong> Long-running app needs careful cleanup</li>
          <li><strong>JavaScript Required:</strong> Won't work without JavaScript enabled</li>
          <li><strong>Security:</strong> More attack surface on client-side</li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Popular SPA Frameworks</h2>
        <CodeBlock
          code={`// React
import { BrowserRouter } from 'react-router-dom';
function App() {
  return <BrowserRouter>...</BrowserRouter>;
}

// Vue
import { createRouter } from 'vue-router';
const router = createRouter({...});

// Angular
import { RouterModule } from '@angular/router';
@NgModule({
  imports: [RouterModule.forRoot(routes)]
})

// Svelte
import { Router } from 'svelte-routing';
<Router>...</Router>`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Real-World SPA Examples</h2>
        <p className="text-muted-foreground mb-4">
          Popular applications built as SPAs:
        </p>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>Gmail:</strong> Email client with no page reloads</li>
          <li><strong>Facebook:</strong> News feed updates dynamically</li>
          <li><strong>Netflix:</strong> Browse and watch content seamlessly</li>
          <li><strong>Twitter:</strong> Infinite scroll and instant updates</li>
          <li><strong>Google Maps:</strong> Pan and zoom without reloading</li>
          <li><strong>Trello:</strong> Drag-and-drop board management</li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Key Takeaways</h2>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>SPA loads once, updates content dynamically</li>
          <li>No full page reloads during navigation</li>
          <li>Provides smooth, app-like user experience</li>
          <li>React is perfect for building SPAs</li>
          <li>Uses client-side routing (React Router)</li>
          <li>Fetches data via APIs without page refresh</li>
        </ul>
      </section>
    </div>
  );
};
