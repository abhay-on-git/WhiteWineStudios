"use client";
import React, { useEffect } from "react";
import { gsap } from "gsap";
import LoadingAnimation from "@/LoadingAnimation.json";
import { useAnimationContext } from "@/context/AnimationContext";
import dynamic from "next/dynamic";

const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

const Loader = () => { 
  const { setIsAnimationBlocked } = useAnimationContext();

  useEffect(() => {
    document.documentElement.style.position = "fixed";
    document.documentElement.style.top = "0";
    document.documentElement.style.left = "0";
    document.documentElement.style.width = "100%";
    document.documentElement.style.height = "100%";
    document.documentElement.style.overflow = "hidden";

    const navbar = document.querySelector("nav");
    if (navbar) navbar.classList.add("hidden");

    const timeout = setTimeout(() => {
      gsap.to(".loader-container", {
        height: "0",
        duration: 1,
        ease: "power3.out",
        onComplete: () => {
          document.documentElement.style.position = "static";
          document.documentElement.style.overflow = "auto";
          setIsAnimationBlocked(false);
          if (navbar) navbar.classList.remove("hidden");
        },
      });
    }, 2000);

    return () => {
      clearTimeout(timeout);
      document.documentElement.style.position = "static";
      document.documentElement.style.overflow = "auto";
    };
  }, [setIsAnimationBlocked]);

  return (
    <div className="loader-container h-screen fixed top-0 left-0 w-full bg-white z-50 overflow-hidden transition-all duration-500">
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 transition-opacity duration-500">
        <Lottie animationData={LoadingAnimation} loop={true} />
      </div>
    </div>
  );
};

export default Loader;
