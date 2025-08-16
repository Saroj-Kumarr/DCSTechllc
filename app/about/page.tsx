import Clients from "@/components/about/Clients";
import Image from "next/image";
import Link from "next/link";

export default function AboutContent() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[500px]">
        {" "}
        {/* mt-20 to account for fixed header */}
        <Image
          src="https://images.unsplash.com/photo-1522071901873-411886a10004?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Team collaboration"
          fill
          className="object-cover"
          priority
        />
        {/* Hero Content */}
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center z-10">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">About Us</h1>
            <p className="text-lg md:text-xl max-w-md mx-auto">
              We combine the best people, process and technology
            </p>
          </div>
        </div>
      </section>

      {/* How We Began Section */}
      <section className="bg-gray-100 py-8 md:py-16">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <h2 className="text-3xl text-center font-bold text-blue-900 mb-8">
            How We Began
          </h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            DCSTechllc was founded in 2015 by a group of high-tech entrepreneurs
            passionate about raising the bar for IT staffing standards. Stem Sol
            began as an information technology staffing firm and later developed
            to become a full-fledged IT services and solutions provider. Over
            the years, our creative employment agency has provided IT
            professional staffing services nationwide for corporate and public
            sector clients, including many Fortune 500 companies. 
          </p>
        </div>
      </section>

      {/* Global Staff Augmentation Section */}
      <section className="bg-white py-8 md:py-16">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <h2 className="text-3xl text-center font-bold text-blue-900 mb-8">
            Global Staff Augmentation Specialists
          </h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Stem Sol provides IT staffing services to more than 50 clients
            nationwide and internationally. Our award-winning team delivers
            including onsite, offsite, offshore and blended options. Each
            delivery model provides unique benefits and cost advantages. We
            maintain ISO 27001:2013 certifications that consistently deliver the
            highest quality IT services and consulting resources on time at
            competitive prices. It&apos;s part of our culture which makes it
            possible to exceed client expectations, delivering effective
            solutions to find just the right partners in your success.
          </p>
        </div>
      </section>

      {/* Our Mission Section */}
      <section className="relative h-96">
        <Image
          src="https://images.unsplash.com/photo-1560472355-536de3962603?q=80&w=2126&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Business handshake"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
          <div className="text-center text-white max-w-2xl mx-auto px-6">
            <h2 className="text-4xl font-bold mb-6">Our Mission</h2>
            <p className="text-lg leading-relaxed">
              TO CREATE BUSINESS PLAN, BUILD STRONG PARTNERSHIPS TO POWER YOUR
              SUCCESS
            </p>
          </div>
        </div>
      </section>

      {/* Our Clients Section */}
      <Clients />
    </div>
  );
}
