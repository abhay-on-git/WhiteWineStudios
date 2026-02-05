"use client";
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

export const Carousel: React.FC<{ items: CarouselItem[] }> = ({ items }) => {
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const carousel = carouselRef.current;

    if (carousel) {
      const parent = carousel.parentElement;

      // Animate cards on initial load
      gsap.from(carousel.children, {
        opacity: 0,
        y: 50,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
      });

      // ScrollTrigger to sync with user scroll
      gsap.to(carousel.children, {
        x: () => `-${carousel.scrollWidth - carousel.clientWidth}px`,
        ease: "none",
        scrollTrigger: {
          trigger: parent,
          start: "top top",
          end: "500% bottom",
          scrub: true, // Sync with user scroll
          pin: true,
          // markers:true,
          anticipatePin: 1,
        },
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div className="relative w-full h-screen bg-[#f2f0fc] pt-6 lg:pt-40 overflow-hidden">
      <div
        className="flex w-full overflow-x-scroll scrollbar-hide py-3 scroll-smooth"
        ref={carouselRef}
      >
        <div className="flex flex-row justify-start gap-4 px-4 mx-auto">
          {items.map((item, index) => (
            <div
              key={index}
              className="rounded-3xl bg-gray-100 dark:bg-neutral-900 h-[85vmax] w-[56vmax] md:h-[40rem] md:w-96 overflow-hidden flex flex-col items-start justify-start relative"
            >
              <div className="absolute h-full top-0 inset-x-0 bg-gradient-to-b from-black/50 via-transparent to-transparent z-30 pointer-events-none" />
              <div className="relative z-40 p-8">
                <p className="text-white text-sm md:text-base font-medium">
                  {item.category}
                </p>
                <p className="text-white text-xl md:text-3xl font-semibold max-w-xs mt-2">
                  {item.title}
                </p>
              </div>
              <Image
                src={item.src}
                alt={item.title}
                fill
                className="object-cover absolute z-10 inset-0"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
