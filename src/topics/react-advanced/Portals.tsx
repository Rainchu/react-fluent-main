import { CodeBlock } from "@/components/CodeBlock";

export const PortalsContent = () => {
  return (
    <div className="space-y-6">
      <section>
        <h2 className="text-2xl font-semibold mb-4">What are React Portals?</h2>
        <p className="text-muted-foreground mb-4">
          Portals provide a way to render children into a DOM node that exists outside the parent 
          component's DOM hierarchy. This is useful for modals, tooltips, dropdowns, and other UI 
          elements that need to visually break out of their container while maintaining React's 
          component structure.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Basic Portal Syntax</h2>
        <CodeBlock
          code={`import { createPortal } from 'react-dom';

function Modal({ children }) {
  // Render into a different DOM node
  return createPortal(
    children,
    document.getElementById('modal-root')
  );
}

// HTML structure
<body>
  <div id="root">
    {/* Your React app */}
  </div>
  <div id="modal-root">
    {/* Portals render here */}
  </div>
</body>

// Usage
function App() {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div>
      <button onClick={() => setIsOpen(true)}>
        Open Modal
      </button>
      {isOpen && (
        <Modal>
          <div className="modal-content">
            <h2>Modal Title</h2>
            <p>Modal content</p>
            <button onClick={() => setIsOpen(false)}>
              Close
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Why Use Portals?</h2>
        <CodeBlock
          code={`// Problem: Without portals, overflow:hidden breaks UI
function Parent() {
  return (
    <div style={{ overflow: 'hidden', height: '200px' }}>
      <Tooltip text="This gets cut off!" />
    </div>
  );
}

// Solution: Portal renders outside parent
function Tooltip({ text }) {
  return createPortal(
    <div className="tooltip">{text}</div>,
    document.body
  );
  // Now tooltip isn't constrained by parent's overflow
}

// Common use cases:
// - Modals (need to render on top of everything)
// - Tooltips (can't be clipped by parent)
// - Dropdowns (need to escape overflow: hidden)
// - Toast notifications (fixed position)
// - Context menus (absolute positioning)`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Complete Modal Example</h2>
        <CodeBlock
          code={`function Modal({ isOpen, onClose, children }) {
  if (!isOpen) return null;
  
  return createPortal(
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content" 
        onClick={(e) => e.stopPropagation()}
      >
        {children}
        <button onClick={onClose}>Close</button>
      </div>
    </div>,
    document.getElementById('modal-root')
  );
}

// CSS
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  background: white;
  padding: 2rem;
  border-radius: 8px;
  max-width: 500px;
  width: 90%;
}

// Usage
function App() {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <>
      <button onClick={() => setIsOpen(true)}>
        Open Modal
      </button>
      
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <h2>Confirm Action</h2>
        <p>Are you sure you want to continue?</p>
        <button onClick={() => {
          // Do something
          setIsOpen(false);
        }}>
          Confirm
        </button>
      </Modal>
    </>
  );
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Event Bubbling Through Portals</h2>
        <CodeBlock
          code={`// Even though portal renders elsewhere in DOM,
// events still bubble through React component tree
function Parent() {
  const handleClick = () => {
    console.log('Clicked in parent!');
  };
  
  return (
    <div onClick={handleClick}>
      <Child />
    </div>
  );
}

function Child() {
  return createPortal(
    <button>Click Me</button>,
    document.body
  );
  // Button is in document.body (DOM)
  // But clicks still bubble to Parent (React tree)
}

// This allows portals to integrate seamlessly
// with React's event system`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Portal with Focus Management</h2>
        <CodeBlock
          code={`import { useEffect, useRef } from 'react';

function Modal({ isOpen, onClose, children }) {
  const modalRef = useRef(null);
  
  useEffect(() => {
    if (!isOpen) return;
    
    // Save current focus
    const previousFocus = document.activeElement;
    
    // Focus modal
    modalRef.current?.focus();
    
    // Trap focus inside modal
    const handleTab = (e) => {
      if (e.key === 'Tab') {
        const focusableElements = modalRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        
        if (e.shiftKey && document.activeElement === firstElement) {
          lastElement.focus();
          e.preventDefault();
        } else if (!e.shiftKey && document.activeElement === lastElement) {
          firstElement.focus();
          e.preventDefault();
        }
      }
    };
    
    // Close on Escape
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    
    document.addEventListener('keydown', handleTab);
    document.addEventListener('keydown', handleEscape);
    
    return () => {
      document.removeEventListener('keydown', handleTab);
      document.removeEventListener('keydown', handleEscape);
      // Restore focus
      previousFocus?.focus();
    };
  }, [isOpen, onClose]);
  
  if (!isOpen) return null;
  
  return createPortal(
    <div 
      ref={modalRef} 
      className="modal" 
      role="dialog" 
      aria-modal="true"
      tabIndex={-1}
    >
      {children}
    </div>,
    document.getElementById('modal-root')
  );
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Portal for Tooltips</h2>
        <CodeBlock
          code={`function Tooltip({ targetRef, content }) {
  const [position, setPosition] = useState({ top: 0, left: 0 });
  
  useEffect(() => {
    if (!targetRef.current) return;
    
    const updatePosition = () => {
      const rect = targetRef.current.getBoundingClientRect();
      setPosition({
        top: rect.bottom + window.scrollY + 8,
        left: rect.left + window.scrollX + rect.width / 2,
      });
    };
    
    updatePosition();
    window.addEventListener('scroll', updatePosition);
    window.addEventListener('resize', updatePosition);
    
    return () => {
      window.removeEventListener('scroll', updatePosition);
      window.removeEventListener('resize', updatePosition);
    };
  }, [targetRef]);
  
  return createPortal(
    <div 
      className="tooltip" 
      style={{ 
        position: 'absolute',
        top: position.top,
        left: position.left,
        transform: 'translateX(-50%)',
      }}
    >
      {content}
    </div>,
    document.body
  );
}

// Usage
function Button() {
  const buttonRef = useRef(null);
  const [showTooltip, setShowTooltip] = useState(false);
  
  return (
    <>
      <button
        ref={buttonRef}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
      >
        Hover me
      </button>
      {showTooltip && (
        <Tooltip targetRef={buttonRef} content="Helpful tooltip!" />
      )}
    </>
  );
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Best Practices</h2>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>Accessibility:</strong> Always manage focus and keyboard navigation</li>
          <li><strong>Cleanup:</strong> Remove event listeners and restore focus on unmount</li>
          <li><strong>Z-Index:</strong> Ensure portal containers have appropriate z-index</li>
          <li><strong>Body Lock:</strong> Prevent body scroll when modal is open</li>
          <li><strong>Event Bubbling:</strong> Remember events bubble through React tree</li>
          <li><strong>Server Rendering:</strong> Check if DOM nodes exist before using portals</li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Common Use Cases</h2>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>Modals:</strong> Dialog boxes and overlays</li>
          <li><strong>Tooltips:</strong> Contextual help and information</li>
          <li><strong>Dropdowns:</strong> Menus that escape parent containers</li>
          <li><strong>Notifications:</strong> Toast messages and alerts</li>
          <li><strong>Context Menus:</strong> Right-click menus</li>
          <li><strong>Popovers:</strong> Additional content layers</li>
        </ul>
      </section>
    </div>
  );
};
