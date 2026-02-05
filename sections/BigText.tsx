"use client";
import React, { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import HighlightOnScroll from "@/components/HighlightOnScroll";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

export const BigText = () => {
  const superstarRef = useRef<HTMLDivElement>(null);
  const upperDivRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768); // Update isMobile based on window width
    };

    handleResize(); // Initial check
    window.addEventListener("resize", handleResize); // Listen for resize events

    return () => {
      window.removeEventListener("resize", handleResize); // Cleanup on unmount
    };
  }, []);

  useEffect(() => {
    const superstar = superstarRef.current;
    const upperDiv = upperDivRef.current;
    const superstarParent = superstar?.parentElement;

    if (superstar && superstarParent) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: superstarParent,
          start: "top top",
          end: "400% top",
          pin: true,
          // markers: true,
          scrub: 1,
        },
      });

      // Add the animations to the timeline
      tl.to(superstar, {
        scale: isMobile ? 18 : 12,
        y: isMobile ? -20 : 0,
        ease: "linear",
        top: 0,
      })
        .to(upperDiv, {
          width: "100%",
          height: "100vh",
          ease: "linear",
        })
        .to(
          superstar,
          {
            scale: isMobile ? 20 : 12,
            ease: "linear",
          },
          "<" // Align this animation with the start of the previous one
        )
        .to(
          ".superstarPage",
          {
            backgroundColor: "#000",
            // ease: "power2.in",
          },
          "<" // Align this animation with the start of the previous one
        )
        .from(
          ".upcomingEvent",
          {
            delay: 0.1,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
          },
          "<"
        );
      let lastUpdateTime = 0;
      const THROTTLE_INTERVAL = 3000;

      const updateScrollTrigger = () => {
        const currentTime = Date.now();

        // Only update if enough time has passed
        if (currentTime - lastUpdateTime > THROTTLE_INTERVAL) {
          const triggerPosition = superstarParent.getBoundingClientRect().top;

          // If the element is not at the top, update the ScrollTrigger start position
          if (triggerPosition > 0) {
            // Refresh the ScrollTrigger to apply changes smoothly
            ScrollTrigger.refresh();
          }

          // Update the last time we updated
          lastUpdateTime = currentTime;
        }
      };

      // Attach the update to the scroll event, throttled to optimize performance
      window.addEventListener("scroll", updateScrollTrigger, { passive: true });

      return () => {
        window.removeEventListener("scroll", updateScrollTrigger); // Clean up the event listener
      };
    }
  }, []);

  return (
    <div id="events" className=" overflow-hidden">
      <div className="superstarPage relative w-full h-screen bg-background flex flex-col items-center justify-center">
        <div
          ref={upperDivRef}
          className="h-screen w-0 overflow-hidden bg-black z-50 fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 "
        >
          <div className="upcomingEvent w-full flex items-center justify-between h-[50vh] lg:p-16 p-4 mt-20 md:mt-10 ">
            <h1 className="text-5xl lg:text-8xl text-nowrap text-white">
              Dream, Create, <br />
              Inspire
            </h1>
            <div className="lg:h-56 lg:w-96 md:w-56 hidden md:flex items-center overflow-hidden rounded-lg">
              <Image
                src="/logo.png"
                alt="founder"
                width={600}
                height={600}
                className="transition-transform scale-110 duration-500 ease-in-out group-hover:scale-105"
              />
            </div>
          </div>
          <div className="w-full h-[50vh] lg:pt-24 lg:p-16 p-4">
            <HighlightOnScroll
              paragraph="Step into a world where sophistication meets creativity—immerse yourself in an experience that celebrates the artistry of white wine, crafted for those who appreciate the finer things in life."
              defaultColor="#9f9595"
              revealColor="#fff"
              width={isMobile ? "45vmax" : "60vmax"}
              start="top 80%" // Adjust starting point if needed
              end="bottom 20%" // Adjust ending point if needed
            />
          </div>
        </div>
        <h1 className="text2xl lg:text-3xl uppercase font-semibold bg-gradient-to-tr from-gray-900 via-black to-gray-700 bg-clip-text text-transparent">
          Think
        </h1>
        <h1
          ref={superstarRef}
          className="superstar lg:pl-2 pl-1 text-[8vmax] uppercase font-bold leading-none bg-gradient-to-t from-black via-gray-900 to-gray-800 bg-clip-text text-transparent"
        >
          Big
        </h1>
        <h1 className="text2xl text-nowrap py-2 lg:text-3xl uppercase font-semibold bg-gradient-to-t from-black via-gray-900 to-gray-800 bg-clip-text text-transparent">
          YOU ARE THE
        </h1>
        <h1 className="superstar text-nowrap text-[5.5vmax] lg:text-[8vmax] uppercase font-bold leading-none bg-gradient-to-t from-black via-gray-900 to-gray-800 bg-clip-text text-transparent">
          NEXT SUPERSTAR
        </h1>
        {/* </div> */}
      </div>
    </div>
  );
};
