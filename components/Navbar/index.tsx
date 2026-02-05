"use client";
import gsap from "gsap/all";
import React, { useEffect, useRef, useState } from "react";
import ContactFormModal from "../ContactFormModal"; // Import the ContactFormModal component
import Button from "../Button";
import { BackArrowIcon } from "../Icons";
import Link from "next/link";
import { useAnimationContext } from "@/context/AnimationContext";
import { MusicBtn } from "../MusicBtn";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false); // State for modal
  const navRef = useRef<HTMLDivElement>(null);
  const navbarRef = useRef<HTMLDivElement>(null);
  const { isAnimationBlocked } = useAnimationContext();

  useEffect(() => {
    if (isModalOpen) {
      document.body.classList.add("no-scroll");
    } else {
      document.body.classList.remove("no-scroll");
    }

    return () => {
      document.body.classList.remove("no-scroll");
    };
  }, [isModalOpen]);

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("click", handleCloseNavbar);
    } else {
      document.removeEventListener("click", handleCloseNavbar);
    }

    // Cleanup the event listener when component unmounts or isOpen changes
    return () => {
      document.removeEventListener("click", handleCloseNavbar);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isAnimationBlocked) {
      gsap.fromTo(
        navRef.current,
        { y: -100 },
        { y: 0, duration: 1.5, opacity: 1 }
      );
    }
  }, [isAnimationBlocked]);

  useEffect(() => {
    // Initial positioning when navbar is off-screen
    if (navbarRef.current) {
      navbarRef.current.style.transform = "translateX(-100%)";
    }

    if (isOpen) {
      gsap.to(navbarRef.current, { duration: 0.5, x: 0, ease: "power2.out" });
    } else {
      gsap.to(navbarRef.current, {
        duration: 0.5,
        x: 0,
        ease: "power2.in",
      });
    }
  }, [isOpen]);

  const handleCloseNavbar = () => {
    gsap.to(navbarRef.current, {
      duration: 0.5,
      x: "-100%",
      ease: "power2.in",
      onComplete: () => {
        setIsOpen(false);
      },
    });
  };

  // Function to scroll to a section smoothly
  const scrollToSection = (sectionId: string) => {
    const section = document.querySelector(sectionId);
    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <nav
      ref={navRef}
      className="bg-background sticky top-0 z-50"
      style={{ opacity: 0, transform: "translateY(80px)" }}
    >
      <div className="relative">
        <div className="md:p-6 p-4 container mx-auto flex justify-between items-center">
          <div>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="focus:outline-none"
            >
              <div className="w-10 h-10">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g id="SVGRepo_bgCarrier" strokeWidth={0} />
                  <g
                    id="SVGRepo_tracerCarrier"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <g id="SVGRepo_iconCarrier">
                    <path
                      d="M4 10H20M4 14H20"
                      stroke="#000000"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                </svg>
              </div>
            </button>
            {isOpen && (
              <div
                ref={navbarRef}
                className="absolute left-0 top-0 font-serif w-3/4 md:w-1/2 lg:w-1/2 h-screen py-10 px-5 bg-white rounded-md shadow-lg text-3xl space-y-10 z-999"
              >
                <button className="text-2xl" onClick={handleCloseNavbar}>
                  <BackArrowIcon className="w-10 h-10" />
                </button>
                <div className="text-center flex flex-col gap-10 h-full">
                  {NavbarData.map((item, idx) => (
                    <Link
                      key={idx}
                      className="block px-4 py-2 text-xl md:text-3xl lg:text-4xl text-gray-800 hover:bg-gray-200"
                      href={item.link}
                      onClick={() => {
                        handleCloseNavbar();
                        scrollToSection(item.link); // Call scrollToSection on click
                      }}
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
          <div className="flex items-center justify-center gap-8">
            <div>
              <Button
                onClick={() => setIsModalOpen(true)}
                link="#"
                label="Contact Us"
              />
            </div>
            <div>
              <MusicBtn />
            </div>
          </div>
        </div>
      </div>
      <hr className="border-gray-300" />
      {isModalOpen && (
        <ContactFormModal onClose={() => setIsModalOpen(false)} />
      )}
    </nav>
  );
};

export default Navbar;

const NavbarData = [
  {
    title: "Home",
    link: "#home",
  },
  {
    title: "Artish Gallery",
    link: "#artist-gallery",
  },
  {
    title: "Upcoming Events",
    link: "#events",
  },
  {
    title: "About Us",
    link: "#about-us",
  },
  {
    title: "Our Founder",
    link: "#our-founder",
  },
  {
    title: "Services",
    link: "#services",
  },
];
