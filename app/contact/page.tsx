"use client";
import { useState, ChangeEvent, FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function ContactContent() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[500px]">
        <Image
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop&ixlib=rb-4.1.0"
          alt="Office workspace"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center z-10">
          <h1 className="text-4xl md:text-6xl font-bold text-white">
            Contact Us
          </h1>
        </div>
      </section>

      {/* Main Section */}
      <section className="bg-gray-100 py-8  md:py-16">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          {/* 🔹 Top Section Intro */}
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-blue-900 mb-4">
              We&apos;d Love to Hear From You
            </h2>
            <p className="text-gray-600">
              Whether you&apos;re interested in working with us, have a
              question, or just want to say hello— our team is here to help.
              Reach out using the form or our contact details below.
            </p>
          </div>

          {/* Contact Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
            {/* Left Column - Enquire Now Form */}
            <div className="bg-white p-4 md:p-8 rounded-lg shadow-md flex flex-col">
              <h3 className="text-2xl font-bold text-blue-900 mb-4">
                Enquire Now
              </h3>
              <p className="text-gray-600 mb-6">
                Have questions? Send us a message and we’ll respond shortly.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4 flex-grow">
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  required
                />
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                />
                <textarea
                  name="message"
                  placeholder="Message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  required
                ></textarea>

                <button
                  type="submit"
                  className="bg-[#1B4082] text-white px-8 py-3 rounded-md hover:bg-blue-700 transition font-semibold"
                >
                  SEND MESSAGE
                </button>
              </form>
            </div>

            {/* Right Column - Contact Details */}
            <div className="bg-white p-8 rounded-lg shadow-md flex flex-col">
              <h3 className="text-2xl font-bold text-blue-900 mb-4">
                Contact Details
              </h3>
              <p className="text-gray-600 mb-6">
                Get in touch with us through the details below or fill out the
                form.
              </p>

              <div className="space-y-6 flex-grow">
                <div>
                  <h4 className="font-semibold text-blue-900">📍 Address</h4>
                  <p className="text-gray-700">
                    201 E Academy St, Fuquay Varina,
                    <br /> North Carolina, 27526
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-blue-900">📞 Phone</h4>
                  <Link
                    href="tel:+19104038482"
                    className="text-gray-700 hover:text-blue-600 transition"
                  >
                    +1 910-403-8482
                  </Link>
                </div>
                <div>
                  <h4 className="font-semibold text-blue-900">✉️ Email</h4>
                  <Link
                    href="mailto:dj@stemsolllc.com"
                    className="text-gray-700 hover:text-blue-600 transition"
                  >
                    dj@stemsolllc.com
                  </Link>
                </div>
                <div>
                  <h4 className="font-semibold text-blue-900">
                    ⏰ Business Hours
                  </h4>
                  <p className="text-gray-700">
                    Mon - Fri: 9:00 AM – 6:00 PM <br />
                    Sat: 10:00 AM – 4:00 PM <br />
                    Sunday: Closed
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-blue-900 mb-2">
                    🌐 Follow Us
                  </h4>
                  <div className="flex space-x-2">
                    <Link
                      href="https://facebook.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-[#3b5998] text-white px-3 py-1 text-xs rounded hover:bg-opacity-80 transition"
                    >
                      Facebook
                    </Link>
                    <Link
                      href="https://twitter.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-[#1da1f2] text-white px-3 py-1 text-xs rounded hover:bg-opacity-80 transition"
                    >
                      Twitter
                    </Link>
                    <Link
                      href="https://youtube.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-[#ff0000] text-white px-3 py-1 text-xs rounded hover:bg-opacity-80 transition"
                    >
                      YouTube
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 🔹 Bottom Section - Map or Extra Info */}
          <div className="mt-16 grid grid-cols-1 gap-4 md:gap-8">
            {/* Map */}
            <div className="w-full h-64 rounded-lg overflow-hidden shadow-md">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3212.7782053942585!2d-78.80002188472767!3d35.583710280217845!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89acf69c88ebc2cf%3A0x7c3d097e3a72a7b!2sFuquay-Varina%2C%20NC!5e0!3m2!1sen!2sus!4v1692721058994!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
