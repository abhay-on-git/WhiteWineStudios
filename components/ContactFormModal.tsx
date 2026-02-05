"use client";
import gsap from "gsap/all";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import ReactDOM from "react-dom";
import Button from "./Button";

const ContactFormModal: React.FC<ContactFormModalProps> = ({ onClose }) => {
  const divRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  useEffect(() => {
    gsap.fromTo(
      divRef.current,
      {
        y: 100,
        scale: 0.8,
        opacity: 0,
      },
      {
        y: 0,
        scale: 1,
        opacity: 1,
        duration: 0.7,
        ease: "power3.out",
      }
    );
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form Data:", formData);
    onClose();
  };

  if (typeof document === "undefined") return null;

  return ReactDOM.createPortal(
    <div className="fixed inset-0 backdrop-blur-sm bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-auto">
      <div
        ref={divRef}
        className="bg-white rounded-lg shadow-lg w-full container mx-auto p-6 max-h-full overflow-auto my-10"
      >
        <div className="flex justify-end items-center border-b pb-3">
          <button
            onClick={onClose}
            className="text-gray-600 hover:text-gray-900 focus:outline-none"
            aria-label="Close Modal"
          >
            ✕
          </button>
        </div>
        <div className="flex flex-col md:flex-row gap-10">
          <div className="flex-1 flex items-center justify-center">
            <Image
              src={"/image/contact-left-image.png"}
              alt="Film Studio Reel"
              height={1000}
              width={1000}
            />
          </div>
          <div className="flex-1">
            <form onSubmit={handleSubmit} className="space-y-6">
              <h2 className="text-2xl font-semibold text-gray-800 text-center">
                Contact Us
              </h2>
              <p className="text-sm text-gray-600 text-center">
                We&apos;d love to hear from you. Please fill out the form below.
              </p>

              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700"
                >
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="mt-2 block w-full rounded-lg border border-gray-300 shadow-sm focus:ring-red-500 focus:border-red-500 sm:text-sm p-2"
                  placeholder="Your Name"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="mt-2 block w-full rounded-lg border border-gray-300 shadow-sm focus:ring-red-500 focus:border-red-500 sm:text-sm p-2"
                  placeholder="you@example.com"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-gray-700"
                >
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="mt-2 block w-full rounded-lg border border-gray-300 shadow-sm focus:ring-red-500 focus:border-red-500 sm:text-sm p-2"
                  placeholder="+123456789"
                />
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm font-medium text-gray-700"
                >
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="mt-2 block w-full rounded-lg border border-gray-300 shadow-sm focus:ring-red-500 focus:border-red-500 sm:text-sm p-2"
                  placeholder="Subject"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-700"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="mt-2 block w-full rounded-lg border border-gray-300 shadow-sm focus:ring-red-500 focus:border-red-500 sm:text-sm p-2"
                  placeholder="Write your message..."
                  required
                />
              </div>

              <div className="flex  items-center space-x-4 mt-6">
                <div onClick={handleSubmit} className=" rounded-full shadow-lg border-2 border-[#0000003c]">
                <Button link="" label="Submit" />
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default ContactFormModal;
