"use client";
import gsap, { ScrollTrigger } from "gsap/all";
import Image from "next/image";
import React, { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const imageData = [
  { src: "https://whitewinestudios.com/wp-content/uploads/2020/10/diptiiii-1.jpg", caption: "Img 1" },
  { src: "https://whitewinestudios.com/wp-content/uploads/2020/10/Aish-Yash-Edit-1000x1250.jpg", caption: "Img 2" },
  { src: "https://whitewinestudios.com/wp-content/uploads/2020/10/Shreya-k-4.jpg", caption: "Img 3" },
  { src: "https://whitewinestudios.com/wp-content/uploads/2020/10/3_Lakshya-Bhatnagar.jpg", caption: "Img 4" },
];

const ImagesReveal = () => {
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    rowRefs.current.forEach((row, index) => {
      if (row) {
        const fromClipPath =
          index % 2 === 0
            ? "polygon(100% 0%, 100% 0%, 100% 0%, 100% 0%)"
            : "polygon(0% 0%, 0% 0%, 0% 0%, 0% 0%, 0% 0%, 0% 0%)";

        const toClipPath =
          index % 2 === 0
            ? "polygon(100% 0%, 100% 100%, 0% 100%, 0% 0%)"
            : "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)";

        // Ensure the starting state is applied immediately
        gsap.set(row, {
          opacity: 0,
          clipPath: fromClipPath,
        });

        // Reveal animation
        gsap.fromTo(
          row,
          {
            opacity: 0,
            clipPath: fromClipPath,
          },
          {
            opacity: 1,
            clipPath: toClipPath,
            scrollTrigger: {
              trigger: row,
              start: "top 90%", // Reveal starts as row enters near the bottom
              end: "center 50%", // Ends at the middle of the viewport
              scrub: true,
              toggleActions: "play none none none",
            },
          }
        );

        // Unreveal animation (linked to the next row)
        const nextRow = rowRefs.current[index + 1];
        if (nextRow) {
          gsap.fromTo(
            row,
            {
              opacity: 1,
              clipPath: toClipPath,
            },
            {
              opacity: 0,
              clipPath: fromClipPath,
              scrollTrigger: {
                trigger: nextRow,
                start: "top 90%", // Start unrevealing as next row starts revealing
                end: "center 50%", // Complete unreveal as next row reaches center
                scrub: true,
                toggleActions: "play none none none",
              },
            }
          );
        }
      }
    });
  }, []);

  return (
    <div className="container mx-auto w-full px-4 mb-32">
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

export default ImagesReveal;
