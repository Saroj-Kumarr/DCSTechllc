import { FaUserTie, FaPencilAlt, FaFileCode } from "react-icons/fa";

export default function ServicesSection() {
  return (
    <div className="bg-gray-100 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          {/* Careers */}
          <div>
            <div className="mx-auto w-20 h-20 flex items-center justify-center border-2 border-[#306FB6] rounded-full mb-4">
              <FaUserTie className="text-[#306FB6] w-8 h-8" />
            </div>
            <h3 className="text-[#1B4082] font-bold mb-2">CAREERS</h3>
            <p className="text-black mb-6">
              Contract, project-based and direct IT opportunities with Stem Sol,
              a global leader in professional employment services.
            </p>
            <button className="bg-[#306FB6] rounded-4xl text-white py-2 px-6 hover:bg-blue-700 transition">
              FIND WORK
            </button>
          </div>

          {/* Services */}
          <div>
            <div className="mx-auto w-20 h-20 flex items-center justify-center border-2 border-[#306FB6] rounded-full mb-4">
              <FaPencilAlt className="text-[#306FB6] w-8 h-8" />
            </div>
            <h3 className="text-[#1B4082] font-bold mb-2">SERVICES</h3>
            <p className="text-black mb-6">
              Our range of contract staffing services makes us a trusted
              resource for our global partners and makes us trustable.
            </p>
            <button className="bg-[#306FB6] rounded-4xl text-white py-2 px-6 hover:bg-blue-700 transition">
              CHOOSE SERVICES
            </button>
          </div>

          {/* Solutions */}
          <div>
            <div className="mx-auto w-20 h-20 flex items-center justify-center border-2 border-[#306FB6] rounded-full mb-4">
              <FaFileCode className="text-[#306FB6] w-8 h-8" />
            </div>
            <h3 className="text-[#1B4082] font-bold mb-2">SOLUTIONS</h3>
            <p className="text-black mb-6">
              Stem Sol&apos; solutions include talent management, jobs
              marketplace, payroll, statement of work, and near-shore staffing.
            </p>
            <button className="bg-[#306FB6] rounded-4xl text-white py-2 px-6 hover:bg-blue-700 transition">
              VIEW SOLUTIONS
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
8;
