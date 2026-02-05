"use client";
import gsap, { ScrollTrigger } from "gsap/all";
import Image from "next/image";
import React, { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const imageData = [
  { src: "/image/hero-section/image-1.jpg", caption: "Img 1" },
  { src: "/image/hero-section/image-2.jpg", caption: "Img 2" },
  { src: "/image/hero-section/image-3.jpg", caption: "Img 3" },
  { src: "/image/hero-section/image-4.jpg", caption: "Img 4" },
];

const ImagesRevealCopy = () => {
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    rowRefs.current.forEach((row, index) => {
      if (row) {
        const fromClipPath =
          index % 2 === 0
            ? "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)" // Top-left to bottom-left
            : "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)"; // Top-left to bottom-right

        const toClipPath = "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)"; // Fully visible

        gsap.fromTo(
          row,
          {
            clipPath: fromClipPath,
          },
          {
            clipPath: toClipPath,
            duration: 1.5,
            ease: "power2.out",
            scrollTrigger: {
              trigger: row,
              start: "top 20%",
              end: "bottom 80%",
              scrub: true,
            },
          }
        );
      }
    });
  }, []);

  return (
    <div className="container mx-auto w-full px-4 ">
      <div className="grid gap-4 md:gap-0">
        {imageData.map((image, index) => (
          <div
            key={index}
            className="grid grid-cols-1 md:grid-cols-2 items-center "
            ref={(el) => {
              rowRefs.current[index] = el;
            }}
          >
            {/* Image container */}
            <div
              className={`relative ${
                index % 2 === 0 ? "order-1" : "flex-1 order-2 w-full"
              } `}
            >
              <Image
                src={image.src}
                alt={image.caption}
                height={500}
                width={300}
                className="h-full w-full object-cover"
              />
              <p
                className={`absolute bottom-5 ${
                  index % 2 === 0 ? "left-5" : "right-5"
                } text-white text-lg`}
              >
                {image.caption}
              </p>
            </div>

            {/* Empty space is handled by grid layout */}
            <div
              className={`hidden md:block ${
                index % 2 === 0 ? "order-2 flex-1 w-full" : "order-1"
              }`}
            ></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ImagesRevealCopy;
