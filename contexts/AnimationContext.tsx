
import React, { createContext, useContext } from 'react';

// Extend Document interface to include startViewTransition
declare global {
  interface Document {
    startViewTransition?: (callback: () => void) => void;
  }
}

interface AnimationContextType {
  startViewTransition: (callback: () => void, event?: React.MouseEvent) => void;
}

const AnimationContext = createContext<AnimationContextType | undefined>(undefined);

export const AnimationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const startViewTransition = (callback: () => void) => {
    if (document.startViewTransition) {
      document.startViewTransition(callback);
    } else {
      callback();
    }
  };

  return (
    <AnimationContext.Provider value={{ startViewTransition }}>
      {children}
    </AnimationContext.Provider>
  );
};

export const useViewTransition = () => {
  const context = useContext(AnimationContext);
  if (!context) {
    // Fallback if used outside provider
    return { startViewTransition: (cb: () => void) => cb() };
  }
  return context;
};
