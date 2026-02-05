import React from "react";
import Image from "next/image";
import {
  FaceBookIcon,
  InstagramIcon,
  TwitterIcon,
  YoutubeIcon,
} from "@/components/Icons";

const Footer: React.FC = () => {
  return (
    <footer className="bg-background text-black py-6">
      <div className="max-w-[90vmax] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          {/* Brand Section */}
          <div className="flex items-center justify-center">
            {/* <h2 className="text-4xl font-serif font-bold text-black">
              WhiteWine Studio
            </h2> */}
            <Image
              src="/logo.png"
              alt="Facebook"
              width={300}
              height={300}
              //   className="mt-16 "
            />
            {/* <p className="mt-2 text-gray-600 italic">
              Crafting timeless art through music and creativity.
            </p> */}
          </div>

          {/* Quick Links */}
          <div className="flex flex-col items-center justify-center">
            {/* <h3 className="text-lg font-semibold mb-4 text-black">
              Quick Links
            </h3> */}
            <div>
              <ul className="space-y-2">
                <li>
                  <a href="#home" className="hover:text-gray-600 transition">
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    className="hover:text-gray-600 transition"
                  >
                    Services
                  </a>
                </li>
                {/* <li>
                  <a href="#contact" className="hover:text-gray-600 transition">
                    
                  </a>
                </li> */}
                <li>
                  <a href="#about-us" className="hover:text-gray-600 transition">
                    About Us
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Social Media */}
          <div className="flex flex-col items-center justify-center">
            <h3 className="text-lg font-semibold mb-4 text-black">Follow Us</h3>
            <div className="flex justify-center md:justify-start space-x-6">
              <a
                href="#"
                className="hover:scale-110 transition"
                aria-label="Facebook"
              >
                <FaceBookIcon />
              </a>
              <a
                href="https://www.instagram.com/whitewinestudios/"
                className="hover:scale-110 transition"
                aria-label="Instagram"
                target="_blank"
              >
                <InstagramIcon />
              </a>
              <a
                href="#"
                className="hover:scale-110 transition"
                aria-label="Twitter"
              >
                <TwitterIcon />
              </a>
              <a
                href="#"
                className="hover:scale-110 transition"
                aria-label="YouTube"
              >
                <YoutubeIcon />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col border-t-[0.2px] md:flex-row justify-between items-center text-gray-600 text-lg">
          <div className="pt-10 flex lg:flex-row flex-col items-center justify-between w-full">
            <p>
              &copy; {new Date().getFullYear()} WhiteWine Studio. All rights
              reserved.
            </p>
            <p className="mt-4 md:mt-0">
              Designed with ❤️ by{" "}
              <a
                href="#"
                className="text-black hover:underline hover:text-gray-600"
              >
                WhiteWine Team
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
