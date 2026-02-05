"use client";
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const HighlightOnScroll: React.FC<HighlightOnScrollProps> = ({
  paragraph,
  defaultColor = "rgb(156 163 175)",
  revealColor = "black",
  width = "0",
  start = "",
  end = "",
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (containerRef.current) {
      const paragraphElement = containerRef.current.querySelector("p");
      if (paragraphElement) {
        const words = paragraph.split(" ");
        paragraphElement.innerHTML = words
          .map(
            (word) =>
              `<span class="inline-block" style="opacity: 0.3; color: ${defaultColor}">${word}</span>`
          )
          .join(" ");

        const spans = paragraphElement.querySelectorAll("span");

        gsap.fromTo(
          spans,
          { opacity: 0.3, color: defaultColor },
          {
            opacity: 1,
            color: revealColor,
            stagger: 0.1,
            scrollTrigger: {
              trigger: containerRef.current, // Set the trigger to the current container
              start: start || "top 80%", // Adjust starting point if needed
              end: end || "bottom 20%", // Adjust ending point if needed
              scrub: true,
              pinSpacing: false,
              invalidateOnRefresh: true,
              // markers: true,  // For debugging scroll trigger
            },
          }
        );
      }
    }
  }, [paragraph, defaultColor, revealColor, start, end]);

  return (
    <div
      ref={containerRef}
      style={{ width }}
      className={`space-y-6 font-sans text-3xl relative w-full text-left`}
    >
      <p className="leading-2 lg:text-3xl text-xl">{paragraph}</p>
    </div>
  );
};

export default HighlightOnScroll;
