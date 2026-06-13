import { CodeBlock } from "@/components/CodeBlock";

export const SuspenseContent = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">What is Suspense?</h2>
        <p className="text-muted-foreground leading-relaxed">
          Suspense is a React component that lets you display a fallback UI while waiting for 
          child components to load. It works with lazy-loaded components and, in future versions, 
          with data fetching.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Basic Syntax</h3>
        <CodeBlock
          code={`import { Suspense, lazy } from 'react';

const LazyComponent = lazy(() => import('./Component'));

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LazyComponent />
    </Suspense>
  );
}`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">With Multiple Components</h3>
        <CodeBlock
          code={`import { Suspense, lazy } from 'react';

const Header = lazy(() => import('./Header'));
const Sidebar = lazy(() => import('./Sidebar'));
const Content = lazy(() => import('./Content'));

function App() {
  return (
    <div>
      {/* All components share the same loading state */}
      <Suspense fallback={<div>Loading page...</div>}>
        <Header />
        <Sidebar />
        <Content />
      </Suspense>
    </div>
  );
}

// With separate loading states
function AppWithSeparateLoading() {
  return (
    <div>
      <Suspense fallback={<div>Loading header...</div>}>
        <Header />
      </Suspense>
      
      <Suspense fallback={<div>Loading sidebar...</div>}>
        <Sidebar />
      </Suspense>
      
      <Suspense fallback={<div>Loading content...</div>}>
        <Content />
      </Suspense>
    </div>
  );
}`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Custom Fallback Components</h3>
        <CodeBlock
          code={`// Simple spinner
function LoadingSpinner() {
  return (
    <div className="spinner-container">
      <div className="spinner"></div>
    </div>
  );
}

// Skeleton loader
function SkeletonLoader() {
  return (
    <div className="skeleton">
      <div className="skeleton-header"></div>
      <div className="skeleton-content"></div>
      <div className="skeleton-footer"></div>
    </div>
  );
}

// Progress indicator
function LoadingProgress() {
  return (
    <div className="loading-progress">
      <div className="progress-bar"></div>
      <p>Loading your content...</p>
    </div>
  );
}

// Usage
<Suspense fallback={<SkeletonLoader />}>
  <UserProfile />
</Suspense>`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Nested Suspense Boundaries</h3>
        <CodeBlock
          code={`const ProfilePage = lazy(() => import('./ProfilePage'));
const ProfileDetails = lazy(() => import('./ProfileDetails'));
const ProfilePosts = lazy(() => import('./ProfilePosts'));

function App() {
  return (
    <div>
      {/* Outer Suspense for entire page */}
      <Suspense fallback={<PageLoader />}>
        <ProfilePage>
          
          {/* Inner Suspense for specific sections */}
          <Suspense fallback={<div>Loading details...</div>}>
            <ProfileDetails />
          </Suspense>

          <Suspense fallback={<div>Loading posts...</div>}>
            <ProfilePosts />
          </Suspense>
          
        </ProfilePage>
      </Suspense>
    </div>
  );
}

// Benefits:
// - More granular loading states
// - Better user experience
// - Show content progressively`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Suspense with React Router</h3>
        <CodeBlock
          code={`import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));

function LoadingPage() {
  return (
    <div className="page-loader">
      <h2>Loading page...</h2>
      <div className="spinner"></div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        <Suspense fallback={<LoadingPage />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </Suspense>
      </div>
    </BrowserRouter>
  );
}`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Transition API with Suspense</h3>
        <CodeBlock
          code={`import { Suspense, useState, useTransition } from 'react';

function App() {
  const [tab, setTab] = useState('home');
  const [isPending, startTransition] = useTransition();

  const handleTabChange = (newTab) => {
    startTransition(() => {
      setTab(newTab);
    });
  };

  return (
    <div>
      <div className="tabs">
        <button 
          onClick={() => handleTabChange('home')}
          disabled={isPending}
        >
          Home
        </button>
        <button 
          onClick={() => handleTabChange('profile')}
          disabled={isPending}
        >
          Profile {isPending && '⏳'}
        </button>
      </div>

      <Suspense fallback={<div>Loading tab...</div>}>
        {tab === 'home' && <HomeTab />}
        {tab === 'profile' && <ProfileTab />}
      </Suspense>
    </div>
  );
}

// Benefits:
// - Shows current content while loading new content
// - Better UX than showing loader immediately
// - User can still interact with current tab`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Error Handling with Suspense</h3>
        <CodeBlock
          code={`import { Suspense, Component } from 'react';

class ErrorBoundary extends Component {
  state = { hasError: false, error: null };

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-container">
          <h2>Something went wrong</h2>
          <p>{this.state.error.message}</p>
          <button onClick={() => window.location.reload()}>
            Reload Page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

// Usage
function App() {
  return (
    <ErrorBoundary>
      <Suspense fallback={<LoadingSpinner />}>
        <LazyComponent />
      </Suspense>
    </ErrorBoundary>
  );
}`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Best Practices</h3>
        <CodeBlock
          code={`// 1. Provide meaningful fallbacks
<Suspense fallback={<SkeletonUI />}>
  <Content />
</Suspense>

// 2. Use nested boundaries for granular loading
<Suspense fallback={<PageLoader />}>
  <Header />
  <Suspense fallback={<ContentLoader />}>
    <Content />
  </Suspense>
</Suspense>

// 3. Wrap with Error Boundaries
<ErrorBoundary>
  <Suspense fallback={<Loading />}>
    <Component />
  </Suspense>
</ErrorBoundary>

// 4. Don't overuse - avoid too many suspense boundaries
// ❌ Bad - too many boundaries
<Suspense fallback={<div>1</div>}>
  <Suspense fallback={<div>2</div>}>
    <Suspense fallback={<div>3</div>}>
      <Component />
    </Suspense>
  </Suspense>
</Suspense>

// 5. Keep fallbacks simple and fast
// ❌ Bad - complex fallback
<Suspense fallback={<HeavyAnimatedComponent />}>

// ✅ Good - simple fallback
<Suspense fallback={<div>Loading...</div>}>`}
        />
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-semibold">Key Takeaways</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Suspense shows fallback UI during component loading</li>
          <li>Must wrap lazy-loaded components</li>
          <li>Can nest boundaries for granular loading</li>
          <li>Always use with Error Boundaries</li>
          <li>Improves perceived performance</li>
        </ul>
      </section>
    </div>
  );
};
