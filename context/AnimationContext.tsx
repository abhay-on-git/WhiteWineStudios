"use client";
import React, { createContext, useContext, useState } from "react";

interface AnimationContextType {
  isAnimationBlocked: boolean;
  setIsAnimationBlocked: (value: boolean) => void;
}

const AnimationContext = createContext<AnimationContextType | undefined>(
  undefined
);

export const useAnimationContext = (): AnimationContextType => {
  const context = useContext(AnimationContext);
  if (!context) {
    throw new Error(
      "useAnimationContext must be used within an AnimationProvider"
    );
  }
  return context;
};

export const AnimationProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [isAnimationBlocked, setIsAnimationBlocked] = useState(true);

  return (
    <AnimationContext.Provider
      value={{ isAnimationBlocked, setIsAnimationBlocked }}
    >
      {children}
    </AnimationContext.Provider>
  );
};
