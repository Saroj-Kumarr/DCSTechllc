import JobCard from "@/components/careers/JobCard";
import { jobs } from "@/constants";
import Image from "next/image";

const page = () => {
  return (
    <div className="relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        {/* Light blue hexagonal shape - left side */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-blue-200/70 rounded-full blur-2xl"></div>

        {/* Large light green circular shape - right side */}
        <div className="absolute top-32 right-16 w-96 h-96 bg-green-200/80 rounded-full blur-3xl"></div>

        {/* Additional smaller green accent - middle */}
        <div className="absolute top-96 left-1/3 w-48 h-48 bg-green-100/60 rounded-full blur-xl"></div>
      </div>

      <section className="relative h-96">
        <Image
          src="https://images.unsplash.com/photo-1672380135241-c024f7fbfa13?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Office workspace"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center z-10">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Join Our Team
            </h1>
            <p className="text-xl">Build the future with us</p>
          </div>
        </div>
      </section>
      <div className="min-h-screen bg-gray-50 py-12 relative">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Open Positions
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We&apos;re always looking for talented individuals to join our
              team. Explore our current openings and find your next career
              opportunity.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {jobs.map((job, idx) => (
              <JobCard key={idx} {...job} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
