import React from "react";

type JobCardProps = {
  title?: string;
  location?: string;
  responsibilities?: string;
  skills?: string;
  apply?: string;
};

export default function JobCard({
  title = "Data Warehousing Specialists",
  location = "Fuquay Varina, North Carolina",
  responsibilities = "Work using XML, MQ Ques, SDLC, SQL, Teradata, Gaia Kafka, Hive, PIG, Oracle, Mainframe, ETL, Abinitio, AWS.",
  skills = "Masters with 1-year Exp. Comp. salary, Travel/Relocation within USA possible.",
  apply = "Please mail resume to Ref: 201 E Academy St, Fuquay Varina, North Carolina, 27526",
}: JobCardProps) {
  return (
    <div className="max-w-2xl mx-auto bg-white border-2 border-teal-300 rounded-xl p-4 md:p-8 shadow-sm">
      {/* Title */}
      <h1 className="text-2xl font-bold text-gray-800 text-center mb-2">
        {title}
      </h1>

      {/* Location */}
      <p className="font-semibold text-[#1B4082] text-center mb-6">
        {location}
      </p>

      {/* Responsibilities Section */}
      <div className="mb-4">
        <h2 className="text-xl font-bold text-[#1B4082] text-center mb-3">
          RESPONSIBILITIES
        </h2>
        <p className="text-gray-700 text-center leading-relaxed">
          {responsibilities}
        </p>
      </div>

      {/* Required Skills Section */}
      <div className="mb-4">
        <h2 className="text-xl font-bold text-[#1B4082] text-center mb-3">
          REQUIRED SKILLS/EXPERIENCE
        </h2>
        <p className="text-gray-700 text-center leading-relaxed">{skills}</p>
      </div>

      {/* To Apply Section */}
      <div className="mb-6">
        <h2 className="text-xl font-bold text-[#1B4082] text-center mb-3">
          TO APPLY
        </h2>
        <p className="text-gray-700 text-center leading-relaxed">{apply}</p>
      </div>

      {/* Apply Button */}
      <div className="text-center">
        <button className="bg-[#306FB6] hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-full transition-colors duration-200 inline-flex items-center gap-2">
          APPLY NOW
          <span className="text-xl">→</span>
        </button>
      </div>
    </div>
  );
}
