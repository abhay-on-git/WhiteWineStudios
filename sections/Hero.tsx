"use client";
import gsap from "gsap";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { useAnimationContext } from "@/context/AnimationContext";

export const Hero = () => {
  const imagesContainerRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subHeadingRef = useRef<HTMLHeadingElement>(null);
  const { isAnimationBlocked } = useAnimationContext();

  // Create refs for each image
  const imageRefs = [
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
  ];

  useEffect(() => {
    if (!isAnimationBlocked) {
      const container = imagesContainerRef.current;

      if (container) {
        const timeline = gsap.timeline();

        timeline.fromTo(
          container.children,
          {
            y: 100,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            stagger: 0.3,
            ease: "power3.out",
          }
        );

        timeline
          .fromTo(
            headingRef.current,
            {
              opacity: 0,
              y: 50,
            },
            {
              opacity: 1,
              y: 0,
              duration: 1,
              ease: "power3.out",
            }
          )
          
      }
    }

    // GSAP Hover Effect for Images (scale the image itself)
    imageRefs.forEach((imageRef) => {
      const imageContainer = imageRef.current;
      const imageElement = imageContainer?.querySelector("img"); // Get the image inside the div

      if (imageElement) {
        imageElement.style.transform = "scale(1.10)"; // Default scale-up effect

        imageContainer?.addEventListener("mouseenter", () => {
          gsap.to(imageElement, {
            scale: 1, // Scale down to original size when hovered
            duration: 0.3,
            ease: "power3.in",
          });
        });

        imageContainer?.addEventListener("mouseleave", () => {
          gsap.to(imageElement, {
            scale: 1.1, // Scale back up when mouse leaves
            duration: 0.3,
            ease: "power3.out",
          });
        });
      }
    });

    return () => {
      // Clean up event listeners on unmount
      imageRefs.forEach((imageRef) => {
        const imageContainer = imageRef.current;
        const imageElement = imageContainer?.querySelector("img");

        if (imageElement) {
          imageContainer?.removeEventListener("mouseenter", () => {});
          imageContainer?.removeEventListener("mouseleave", () => {});
        }
      });
    };
  }, [imageRefs, isAnimationBlocked]);

  return (
    <section
      id="home"
      className="px-4 xl:px-0 bg-[#f2f0fc] h-[70vh] md:h-screen"
    >
      <div className="container mx-auto">
        <div
          ref={headingRef}
          className="w-full h-full flex items-center justify-center py-48 md:p-0"
          style={{ opacity: 0, transform: "translateY(80px)" }}
        >
          <Image src="/logo.png" alt="Facebook" width={1000} height={1000} />
        </div>

        <div className="hidden md:block h-[400px] lg:h-[400px] xl:h-[400px]">
          <div ref={imagesContainerRef} className="flex gap-5 items-end h-full">
            <div
              ref={imageRefs[0]}
              className="w-full h-[90%] rounded-t-full overflow-hidden"
              style={{ opacity: 0, transform: "translateY(100px)" }}
            >
              <Image
                src="/image/hero-section/image-1.jpg"
                alt="hero-image-1"
                layout="fill"
                objectFit="cover"
              />
            </div>
            <div
              ref={imageRefs[1]}
              className="w-full h-full rounded-t-full overflow-hidden"
              style={{ opacity: 0, transform: "translateY(100px)" }}
            >
              <Image
                src="/image/hero-section/image-2.jpg"
                alt="hero-image-2"
                layout="fill"
                objectFit="cover"
              />
            </div>
            <div
              ref={imageRefs[2]}
              className="w-full h-[90%] lg:h-full rounded-t-full overflow-hidden"
              style={{ opacity: 0, transform: "translateY(100px)" }}
            >
              <Image
                src="/image/hero-section/image-3.jpg"
                alt="hero-image-3"
                layout="fill"
                objectFit="cover"
              />
            </div>
            <div
              ref={imageRefs[3]}
              className="w-full h-[90%] hidden lg:block rounded-t-full overflow-hidden"
              style={{ opacity: 0, transform: "translateY(100px)" }}
            >
              <Image
                src="/image/hero-section/image-4.jpg"
                alt="hero-image-4"
                layout="fill"
                objectFit="cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
