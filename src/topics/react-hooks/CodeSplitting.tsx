import { CodeBlock } from "@/components/CodeBlock";

export const CodeSplittingContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">What is Code Splitting?</h2>
        <p className="text-muted-foreground leading-relaxed">
          Code splitting is a technique that splits your application bundle into smaller chunks 
          that can be loaded on demand. This improves initial load time by only loading the code 
          needed for the current page.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Why Code Splitting?</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Reduces initial bundle size</li>
          <li>Faster initial page load</li>
          <li>Better performance on slow networks</li>
          <li>Load code only when needed</li>
          <li>Improved user experience</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Dynamic Import with React.lazy</h3>
        <CodeBlock
          code={`import React, { lazy, Suspense } from 'react';

// ❌ Regular import - loaded immediately
import HeavyComponent from './HeavyComponent';

// ✅ Lazy import - loaded on demand
const HeavyComponent = lazy(() => import('./HeavyComponent'));

function App() {
  return (
    <div>
      <h1>My App</h1>
      
      {/* Suspense provides fallback UI while loading */}
      <Suspense fallback={<div>Loading...</div>}>
        <HeavyComponent />
      </Suspense>
    </div>
  );
}`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Route-Based Code Splitting</h3>
        <CodeBlock
          code={`import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Lazy load route components
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Profile = lazy(() => import('./pages/Profile'));

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div>Loading page...</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Custom Loading Component</h3>
        <CodeBlock
          code={`import { lazy, Suspense } from 'react';

// Loading spinner component
function LoadingSpinner() {
  return (
    <div className="loading-container">
      <div className="spinner"></div>
      <p>Loading component...</p>
    </div>
  );
}

// Error boundary for lazy loading errors
class ErrorBoundary extends React.Component {
  state = { hasError: false };

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <div>Failed to load component. Please refresh.</div>;
    }
    return this.props.children;
  }
}

const HeavyComponent = lazy(() => import('./HeavyComponent'));

function App() {
  return (
    <ErrorBoundary>
      <Suspense fallback={<LoadingSpinner />}>
        <HeavyComponent />
      </Suspense>
    </ErrorBoundary>
  );
}`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Conditional Code Splitting</h3>
        <CodeBlock
          code={`import { lazy, Suspense, useState } from 'react';

function Dashboard() {
  const [showChart, setShowChart] = useState(false);

  // Only import chart when needed
  const Chart = lazy(() => import('./Chart'));

  return (
    <div>
      <h1>Dashboard</h1>
      
      <button onClick={() => setShowChart(true)}>
        Show Chart
      </button>

      {showChart && (
        <Suspense fallback={<div>Loading chart...</div>}>
          <Chart />
        </Suspense>
      )}
    </div>
  );
}

// Modal example
function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const Modal = lazy(() => import('./Modal'));

  return (
    <>
      <button onClick={() => setIsModalOpen(true)}>
        Open Modal
      </button>

      {isModalOpen && (
        <Suspense fallback={null}>
          <Modal onClose={() => setIsModalOpen(false)} />
        </Suspense>
      )}
    </>
  );
}`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Named Exports with Lazy Loading</h3>
        <CodeBlock
          code={`// If component uses named export
// Component.jsx
export const MyComponent = () => <div>Hello</div>;

// App.jsx - need to handle named exports
const MyComponent = lazy(() => 
  import('./Component').then(module => ({
    default: module.MyComponent
  }))
);

// Multiple named exports
const { ComponentA, ComponentB } = lazy(() =>
  import('./Components').then(module => ({
    default: {
      ComponentA: module.ComponentA,
      ComponentB: module.ComponentB
    }
  }))
);`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Preloading Components</h3>
        <CodeBlock
          code={`// Preload component on hover or intent
function Navigation() {
  const [Dashboard, setDashboard] = useState(null);

  const preloadDashboard = () => {
    // Start loading before user clicks
    import('./Dashboard').then(module => {
      setDashboard(() => module.default);
    });
  };

  return (
    <nav>
      <Link 
        to="/dashboard"
        onMouseEnter={preloadDashboard}
      >
        Dashboard
      </Link>
    </nav>
  );
}

// Using webpack's magic comments
const Dashboard = lazy(() => 
  import(
    /* webpackChunkName: "dashboard" */
    /* webpackPrefetch: true */
    './Dashboard'
  )
);`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Best Practices</h3>
        <CodeBlock
          code={`// 1. Split at route level
const Routes = () => (
  <Suspense fallback={<PageLoader />}>
    <Route path="/" element={lazy(() => import('./Home'))} />
  </Suspense>
);

// 2. Split large libraries
const HeavyLib = lazy(() => import('heavy-library'));

// 3. Don't split too much
// ❌ Bad - too granular
const Button = lazy(() => import('./Button'));
const Icon = lazy(() => import('./Icon'));

// ✅ Good - split at page/feature level
const UserDashboard = lazy(() => import('./UserDashboard'));

// 4. Handle loading states
<Suspense fallback={<Skeleton />}>
  <AsyncComponent />
</Suspense>

// 5. Use error boundaries
<ErrorBoundary>
  <Suspense fallback={<Loading />}>
    <LazyComponent />
  </Suspense>
</ErrorBoundary>`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Key Takeaways</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Use React.lazy() for dynamic imports</li>
          <li>Always wrap lazy components with Suspense</li>
          <li>Split at route level for best results</li>
          <li>Provide meaningful loading fallbacks</li>
          <li>Use error boundaries to handle failures</li>
        </ul>
      </section>
    </div>
  );
};
