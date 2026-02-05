"use client";
import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import Lenis from "lenis";
import Image from "next/image";
import { Grid } from "@/components/Grid";
import { useGSAP } from "@gsap/react";
import ImagesReveal from "@/components/ImagesReveal";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

export const ArtistGallery: React.FC = () => {
  const ourArtistsRef = useRef<HTMLDivElement>(null);
  const projectTitle = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState<boolean>(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    const lenis = new Lenis();

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const title = projectTitle.current;
    const ourArtists = ourArtistsRef.current;

    gsap.to(".disc", {
      rotate: 360,
      duration: 20,
      repeat: -1,
      ease: "linear",
    });
    if (ourArtists) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ourArtists,
          start: "top top",
          end: () => (window.innerWidth >= 1024 ? "1100% top" : "500% top"),
          scrub: 1.5,
          pin: true,
        },
      });

      // tl.from(title, { y:10,opacity:0 , ease:'linear' },0); // Change background color
    }
    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  useGSAP(() => {
    // Select all elements with class "elem" and ".img"
    const elems = document.querySelectorAll(".elem");
    const images = document.querySelectorAll(".img");

    // Ensure there are elements to animate
    if (elems.length === 0 || images.length === 0) return;

    elems.forEach((elem, index) => {
      const image = images[index]; // Match image with corresponding element
      if (!image) return;

      const tl = gsap.timeline();
      const xTransform = gsap.utils.random(-100, 100);

      tl.set(
        image,
        {
          transformOrigin: `${xTransform < 0 ? "0%" : "100%"}`,
        },
        "start"
      )
        .to(
          image,
          {
            scale: 0,
            ease: "none",
            scrollTrigger: {
              trigger: image,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          },
          "start"
        )
        .to(
          elem,
          {
            xPercent: xTransform,
            ease: "Power4.easeInOut",
            scrollTrigger: {
              trigger: elem,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
          "start"
        );
    });
  });
  return (
    <>
      <div className="flex-col w-full min-h-screen p-4 bg-[#f2f0fc] ">
        <div className=" relative w-full h-[80vh] overflow-hidden">
          <Image
            src="/disk.png"
            width={500}
            height={500}
            alt="Picture of the author"
            className="disc absolute overflow-hidden bottom-[-71.7%] left-1/2 transform -translate-x-1/2 -translate-y-1/2"
          />
          {/* <div className="absolute rounded-full overflow-hidden bg-[#f2f0fc] bottom-[-6%] lg:bottom-[10%] left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <Image
              src="/logo.png"
              width={140}
              height={140}
              alt="Picture of the author"
            />
          </div> */}
        </div>
        <div className="h-screen  w-full ">
          <div ref={ourArtistsRef} className="w-full h-[40vh] bg-red-500">
            <div className="relative w-full h-[35vh] overflow-hidden ">
              <Image
                src="/disk.png"
                width={500}
                height={500}
                alt="Picture of the author"
                className="disc absolute top-[8%] left-1/2 transform -translate-x-1/2 -translate-y-1/2"
              />
              <div className="absolute rounded-full overflow-hidden bg-[#f2f0fc] bottom-[0%] lg:bottom-[68%] left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <Image
                  src="/logo.png"
                  width={140}
                  height={140}
                  alt="Picture of the author"
                />
              </div>
            </div>
            <div
              ref={projectTitle}
              className="w-full font-scotchDisplay uppercase mix-blend-diffrence z-50 absolute bottom-[-10%]"
            >
              <h1 className="text-5xl lg:text-8xl text-center ">
                Our Artists
              </h1>
            </div>
          </div>
        </div>
      </div>
      {isMobile ? <ImagesReveal /> : <Grid />}
    </>
  );
};
