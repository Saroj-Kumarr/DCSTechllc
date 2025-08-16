import React from "react";

const Hero = () => {
  return (
    <div className="relative h-[500px] md:min-h-screen flex items-center justify-center">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')`,
        }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-7xl mx-auto">
        <h1 className="text-3xl md:text-[44px] font-bold mb-2 leading-tight tracking-wide">
          BE INNOVATIVE. FAIL FAST. ADAPT TO TECHNOLOGY.
        </h1>
        <p className="text-lg md:text-xl font-medium text-gray-200 max-w-3xl mx-auto">
          It&apos;s the culture that drives our success in IT solutions,
          staffing services and careers.
        </p>
      </div>
    </div>
  );
};

export default Hero;
