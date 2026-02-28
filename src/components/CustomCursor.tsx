import React, { useState, useEffect } from 'react';

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [cursorVariant, setCursorVariant] = useState('default');

  useEffect(() => {
    const updatePosition = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    const handleMouseEnter = (e: Event) => {
      const target = e.target as HTMLElement;
      
      if (target.matches('button, a, .cursor-pointer, [role="button"]')) {
        setIsHovering(true);
        setCursorVariant('button');
      } else if (target.matches('input, textarea')) {
        setIsHovering(true);
        setCursorVariant('input');
      } else if (target.matches('h1, h2, h3, h4, h5, h6')) {
        setIsHovering(true);
        setCursorVariant('text');
      } else {
        setIsHovering(false);
        setCursorVariant('default');
      }
    };

    const handleMouseLeave = () => {
      setIsHovering(false);
      setCursorVariant('default');
    };

    // Add event listeners
    document.addEventListener('mousemove', updatePosition);
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mouseup', handleMouseUp);
    
    // Add hover detection for interactive elements
    const interactiveElements = document.querySelectorAll('button, a, input, textarea, h1, h2, h3, h4, h5, h6, .cursor-pointer, [role="button"]');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', handleMouseLeave);
    });

    return () => {
      document.removeEventListener('mousemove', updatePosition);
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseup', handleMouseUp);
      
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, []);

  const getCursorClasses = () => {
    let classes = 'fixed pointer-events-none z-[9999] transition-all duration-300 ease-out';
    
    switch (cursorVariant) {
      case 'button':
        return `${classes} w-12 h-12 -translate-x-6 -translate-y-6`;
      case 'input':
        return `${classes} w-8 h-8 -translate-x-4 -translate-y-4`;
      case 'text':
        return `${classes} w-16 h-16 -translate-x-8 -translate-y-8`;
      default:
        return `${classes} w-6 h-6 -translate-x-3 -translate-y-3`;
    }
  };

  const getCursorStyle = () => {
    const baseStyle = {
      left: `${position.x}px`,
      top: `${position.y}px`,
    };

    if (isClicking) {
      return {
        ...baseStyle,
        transform: 'translate(-50%, -50%) scale(0.8)',
      };
    }

    return baseStyle;
  };

  return (
    <>
      {/* Main cursor */}
      <div
        className={getCursorClasses()}
        style={getCursorStyle()}
      >
        {/* Outer ring */}
        <div className={`
          w-full h-full rounded-full border-2 transition-all duration-300 ease-out
          ${cursorVariant === 'button' 
            ? 'border-blue-400 bg-blue-400/10 backdrop-blur-sm' 
            : cursorVariant === 'input'
            ? 'border-cyan-400 bg-cyan-400/10 backdrop-blur-sm'
            : cursorVariant === 'text'
            ? 'border-purple-400 bg-purple-400/10 backdrop-blur-sm'
            : 'border-white/50 bg-white/5 backdrop-blur-sm'
          }
          ${isHovering ? 'scale-150' : 'scale-100'}
          ${isClicking ? 'scale-75' : ''}
        `}>
          {/* Inner dot */}
          <div className={`
            absolute top-1/2 left-1/2 w-2 h-2 -translate-x-1/2 -translate-y-1/2 
            rounded-full transition-all duration-200 ease-out
            ${cursorVariant === 'button' 
              ? 'bg-blue-400' 
              : cursorVariant === 'input'
              ? 'bg-cyan-400'
              : cursorVariant === 'text'
              ? 'bg-purple-400'
              : 'bg-white'
            }
            ${isHovering ? 'scale-0' : 'scale-100'}
          `} />
          
          {/* Hover effect */}
          {isHovering && (
            <div className={`
              absolute inset-0 rounded-full animate-ping
              ${cursorVariant === 'button' 
                ? 'bg-blue-400/30' 
                : cursorVariant === 'input'
                ? 'bg-cyan-400/30'
                : cursorVariant === 'text'
                ? 'bg-purple-400/30'
                : 'bg-white/20'
              }
            `} />
          )}
        </div>
      </div>

      {/* Trailing cursor */}
      <div
        className="fixed pointer-events-none z-[9998] w-1 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full transition-all duration-700 ease-out opacity-60"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: 'translate(-50%, -50%)',
          transitionDelay: '50ms',
        }}
      />
      
      {/* Second trailing cursor */}
      <div
        className="fixed pointer-events-none z-[9997] w-0.5 h-0.5 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full transition-all duration-1000 ease-out opacity-40"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: 'translate(-50%, -50%)',
          transitionDelay: '100ms',
        }}
      />
    </>
  );
};

export default CustomCursor;