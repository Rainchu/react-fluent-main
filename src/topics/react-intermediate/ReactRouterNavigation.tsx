import { CodeBlock } from "@/components/CodeBlock";

export const ReactRouterNavigationContent = () => {
  return (
    <div className="space-y-6">
      <section>
        <h2 className="text-2xl font-semibold mb-4">React Router Navigation</h2>
        <p className="text-muted-foreground mb-4">
          React Router enables navigation between different views in your single-page application without 
          full page reloads. It provides declarative routing and maintains browser history.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Basic Setup</h2>
        <CodeBlock
          code={`import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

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

function Home() {
  return <h1>Home Page</h1>;
}

function About() {
  return <h1>About Page</h1>;
}

function Contact() {
  return <h1>Contact Page</h1>;
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Navigation Methods</h2>
        <CodeBlock
          code={`import { Link, NavLink, useNavigate } from 'react-router-dom';

// 1. Link - Basic navigation
function Navigation() {
  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
    </nav>
  );
}

// 2. NavLink - With active styling
function Navigation() {
  return (
    <nav>
      <NavLink 
        to="/"
        className={({ isActive }) => isActive ? 'active' : ''}
      >
        Home
      </NavLink>
      <NavLink 
        to="/about"
        style={({ isActive }) => ({
          color: isActive ? 'red' : 'black'
        })}
      >
        About
      </NavLink>
    </nav>
  );
}

// 3. useNavigate - Programmatic navigation
function LoginForm() {
  const navigate = useNavigate();
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    await login();
    navigate('/dashboard'); // Navigate after login
  };
  
  return (
    <form onSubmit={handleSubmit}>
      {/* form fields */}
      <button type="submit">Login</button>
    </form>
  );
}

// 4. Navigate with state
function ProductList() {
  const navigate = useNavigate();
  
  const handleViewProduct = (product) => {
    navigate('/product', { state: { product } });
  };
  
  return (
    <div>
      {products.map(p => (
        <button onClick={() => handleViewProduct(p)}>
          View {p.name}
        </button>
      ))}
    </div>
  );
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Dynamic Routes and Parameters</h2>
        <CodeBlock
          code={`import { useParams, useSearchParams } from 'react-router-dom';

// Define routes with parameters
function App() {
  return (
    <Routes>
      <Route path="/user/:userId" element={<UserProfile />} />
      <Route path="/blog/:category/:postId" element={<BlogPost />} />
      <Route path="/search" element={<SearchResults />} />
    </Routes>
  );
}

// Access URL parameters
function UserProfile() {
  const { userId } = useParams();
  
  return <h1>User Profile: {userId}</h1>;
}

// Multiple parameters
function BlogPost() {
  const { category, postId } = useParams();
  
  return (
    <div>
      <h2>Category: {category}</h2>
      <h1>Post ID: {postId}</h1>
    </div>
  );
}

// Query parameters
function SearchResults() {
  const [searchParams, setSearchParams] = useSearchParams();
  
  const query = searchParams.get('q');
  const page = searchParams.get('page') || '1';
  
  const updateSearch = (newQuery) => {
    setSearchParams({ q: newQuery, page: '1' });
  };
  
  return (
    <div>
      <h1>Search Results for: {query}</h1>
      <p>Page: {page}</p>
      <input 
        onChange={(e) => updateSearch(e.target.value)}
        placeholder="Search"
      />
    </div>
  );
}

// Example URLs:
// /user/123 → userId = "123"
// /blog/tech/456 → category = "tech", postId = "456"
// /search?q=react&page=2 → query = "react", page = "2"`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Nested Routes</h2>
        <CodeBlock
          code={`function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="dashboard" element={<Dashboard />}>
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Route>
    </Routes>
  );
}

// Layout component with Outlet
import { Outlet } from 'react-router-dom';

function Layout() {
  return (
    <div>
      <header>Header</header>
      <nav>Navigation</nav>
      <main>
        <Outlet /> {/* Nested routes render here */}
      </main>
      <footer>Footer</footer>
    </div>
  );
}

function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>
      <aside>
        <Link to="profile">Profile</Link>
        <Link to="settings">Settings</Link>
      </aside>
      <div>
        <Outlet /> {/* Profile or Settings renders here */}
      </div>
    </div>
  );
}

// URLs:
// / → Layout + Home
// /about → Layout + About
// /dashboard → Layout + Dashboard
// /dashboard/profile → Layout + Dashboard + Profile`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Protected Routes</h2>
        <CodeBlock
          code={`import { Navigate } from 'react-router-dom';

// Protected Route component
function ProtectedRoute({ children }) {
  const isAuthenticated = useAuth(); // Your auth logic
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
}

// Usage
function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      
      <Route 
        path="/dashboard" 
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } 
      />
      
      <Route 
        path="/profile" 
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        } 
      />
    </Routes>
  );
}

// Alternative: Route wrapper
function PrivateRoutes() {
  const isAuthenticated = useAuth();
  
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" />;
}

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      
      <Route element={<PrivateRoutes />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">404 and Catch-All Routes</h2>
        <CodeBlock
          code={`function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      
      {/* 404 Not Found */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

function NotFound() {
  return (
    <div>
      <h1>404 - Page Not Found</h1>
      <Link to="/">Go Home</Link>
    </div>
  );
}

// Catch-all with redirect
function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Navigation with History</h2>
        <CodeBlock
          code={`import { useNavigate } from 'react-router-dom';

function Navigation() {
  const navigate = useNavigate();
  
  // Go to specific route
  const goToHome = () => navigate('/');
  
  // Go back
  const goBack = () => navigate(-1);
  
  // Go forward
  const goForward = () => navigate(1);
  
  // Replace current entry (no history)
  const replaceRoute = () => navigate('/new', { replace: true });
  
  // Navigate with state
  const goWithState = () => {
    navigate('/profile', { 
      state: { from: 'dashboard' },
      replace: false 
    });
  };
  
  return (
    <div>
      <button onClick={goToHome}>Home</button>
      <button onClick={goBack}>Back</button>
      <button onClick={goForward}>Forward</button>
    </div>
  );
}

// Access location state
import { useLocation } from 'react-router-dom';

function Profile() {
  const location = useLocation();
  const from = location.state?.from;
  
  return <div>Came from: {from}</div>;
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Key Takeaways</h2>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Use Link for declarative navigation</li>
          <li>Use useNavigate for programmatic navigation</li>
          <li>NavLink automatically applies active styling</li>
          <li>useParams accesses URL parameters</li>
          <li>useSearchParams handles query strings</li>
          <li>Outlet renders nested routes</li>
          <li>Protect routes with authentication checks</li>
          <li>Use * path for 404 pages</li>
        </ul>
      </section>
    </div>
  );
};
