import React from "react";
import {
  FaCheckCircle,
  FaClock,
  FaLaptopCode,
  FaPalette,
  FaRecycle,
} from "react-icons/fa";

export default function About() {
  const solutions = [
    "Staffing",
    "Talent Management",
    "Jobs Marketplace",
    "Payroll Solutions",
    "Statement Of Work",
    "Near-Shore Staffing",
  ];

  return (
    <div className="">
      {/* First Row */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        {/* Mobile: Image first */}
        <div className="w-full md:w-1/2 md:order-2">
          <img
            src="https://images.unsplash.com/photo-1522071901873-411886a10004?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="People collaborating"
            className="shadow-lg object-cover w-full h-[300px] md:h-[500px]"
          />
        </div>
        {/* Mobile: Content second */}
        <div className="w-full md:w-1/2 px-4 pt-6 md:px-8 md:pt-8 md:pl-40 md:order-1">
          <h2 className="text-[#1B4082] font-bold text-2xl md:text-xl lg:text-4xl mb-2">
            Build A Career. And A Future.
          </h2>
          <h4 className="text-[#306FB6] leading-6 text-lg md:text-xl font-bold mb-2 uppercase tracking-wide">
            Find contract, project-based and direct IT placement job
            opportunities with Stem Sol LLC.
          </h4>
          <p className="mb-8 md:mb-12 md:max-w-md leading-6 md:leading-8 text-gray-900">
            As one of the most creative staffing agencies in the tech industry,
            we leverage innovative recruiting methodologies and screening
            methods to ensure you&apos;re in the right place. We also place a
            high priority on your physical and mental wellbeing and professional
            development.
          </p>
          <button className="bg-[#306FB6] text-white rounded-4xl py-2 px-6 hover:bg-[#306FB6] transition">
            Get In Touch
          </button>
        </div>
      </div>

      {/* Second Row */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mt-8 md:mt-0">
        {/* Mobile: Image first */}
        <div className="w-full md:w-1/2">
          <img
            src="https://images.unsplash.com/photo-1485988412941-77a35537dae4?q=80&w=1196&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Laptop and notebook"
            className="shadow-lg object-cover w-full h-[300px] md:h-[500px]"
          />
        </div>
        {/* Mobile: Content second */}
        <div className="w-full md:w-1/2 px-4 pt-6 md:px-8 md:pt-8 md:pl-40">
          <h2 className="text-[#1B4082] font-bold text-2xl md:text-xl lg:text-4xl mb-2">
            Add To Your Tech Team
          </h2>
          <h4 className="text-[#306FB6] leading-6 text-lg md:text-xl font-bold mb-2 uppercase tracking-wide">
            STEM SOL OFFERS A VARIETY OF TECHNICAL STAFFING AND WORKFORCE
            MANAGEMENT OPTIONS TO COMPANIES ACROSS THE COUNTRY.
          </h4>
          <p className="mb-4 md:max-w-md leading-6 md:leading-8 text-gray-900">
            We recruit local talent from our Carrollton, TX location as well as
            provide offshore and near-shore options.
          </p>
          <div className="mb-4">
            <h3 className="text-[#306FB6] font-bold text-lg mb-3">
              SOLUTIONS INCLUDE:
            </h3>
            <ul className="space-y-1">
              {solutions.map((solution) => (
                <li
                  key={solution}
                  className="flex text-sm items-center text-gray-900"
                >
                  <FaCheckCircle className="text-[#306FB6] mr-2 w-4 h-4 flex-shrink-0" />
                  {solution}
                </li>
              ))}
            </ul>
          </div>
          <button className="bg-[#306FB6] text-white rounded-4xl py-2 px-6 hover:bg-[#306FB6] transition mb-8 md:mb-0">
            Get In Touch
          </button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row">
        {/* Left side with background image and overlay */}
        <div className="w-full md:w-1/2 relative h-64 md:h-96">
          <img
            src="https://images.unsplash.com/photo-1515378960530-7c0da6231fb1?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Workspace background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50 bg-opacity-80 flex flex-col justify-center px-4 md:px-8 lg:px-20 text-white h-full z-10">
            <h2 className="font-bold text-xl md:text-2xl lg:text-4xl mb-4">
              Committed To Keep People Healthy & Safe
            </h2>
            <p className="mb-6 md:mb-8 text-sm md:text-base md:max-w-md">
              It&apos;s the culture that drives our success in IT solutions,
              staffing services and careers.
            </p>
            <button className="bg-[#1B4082] px-6 py-2 rounded-full w-max hover:bg-blue-700 transition text-sm md:text-base">
              GET IN TOUCH
            </button>
          </div>
        </div>

        {/* Right side with blue background and list */}
        <div className="w-full md:w-1/2 bg-[#1B4082] text-white p-6 md:p-12 md:pl-40 flex flex-col justify-center">
          <h3 className="font-bold text-lg md:text-xl mb-4 md:mb-6">
            We Follow Best Practices
          </h3>
          <ul className="space-y-4 md:space-y-6">
            <li className="flex items-center gap-4">
              <FaRecycle className="w-5 h-5 md:w-6 md:h-6 flex-shrink-0" />
              <span className="font-semibold text-sm md:text-base">
                Sustainability
              </span>
            </li>
            <li className="flex items-center gap-4">
              <FaClock className="w-5 h-5 md:w-6 md:h-6 flex-shrink-0" />
              <span className="font-semibold text-sm md:text-base">
                Project On Time
              </span>
            </li>
            <li className="flex items-center gap-4">
              <FaLaptopCode className="w-5 h-5 md:w-6 md:h-6 flex-shrink-0" />
              <span className="font-semibold text-sm md:text-base">
                Modern Technology
              </span>
            </li>
            <li className="flex items-center gap-4">
              <FaPalette className="w-5 h-5 md:w-6 md:h-6 flex-shrink-0" />
              <span className="font-semibold text-sm md:text-base">
                Latest Designs
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
