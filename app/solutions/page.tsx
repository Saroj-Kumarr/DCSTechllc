import ServicesSection from "@/components/services/Services";
import SolutionsSection from "@/components/solutions/Soutions";
import Image from "next/image";
import React from "react";

const page = () => {
  return (
    <div className="">
      {" "}
      {/* Account for fixed header */}
      {/* Hero Section */}
      <section className="relative h-96">
        <Image
          src="https://images.unsplash.com/photo-1713946598698-0fe798465d4f?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Office workspace"
          fill
          className="object-cover"
          priority
        />

        {/* Hero Content */}
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center z-10">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">Contact Us</h1>
          </div>
        </div>
      </section>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        {/* Mobile: Image first, Desktop: Image first (order-1) */}
        <div className="w-full md:w-1/2 md:order-1 mt-0 md:mt-8">
          <img
            src="https://images.unsplash.com/photo-1485988412941-77a35537dae4?q=80&w=1196&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Laptop and notebook"
            className="shadow-lg object-cover w-full h-[300px] md:h-[450px]"
          />
        </div>

        {/* Mobile: Content second, Desktop: Content second (order-2) */}
        <div className="w-full md:w-1/2 px-4 pt-6 md:px-8 md:pt-8 md:pl-40 order-1 md:order-2">
          <h2 className="text-[#1B4082] font-bold text-xl md:text-2xl mb-2">
            Keep Your Business On The Cutting Edge
          </h2>

          <p className="mb-6 md:mb-4 md:max-w-md leading-6 md:leading-8 text-gray-900">
            We bring value to our clients by leveraging our experience to offer
            innovative solutions and approaches our competitors often overlook.
            Our clients appreciate the responsiveness, attention to detail and
            expertise we bring to each technical challenge.
          </p>

          <button className="bg-[#306FB6] text-white rounded-4xl py-2 px-6 hover:bg-[#306FB6] transition mb-8 md:mb-0">
            Get In Touch
          </button>
        </div>
      </div>
      <div>
        <SolutionsSection />
      </div>
    </div>
  );
};

export default page;
