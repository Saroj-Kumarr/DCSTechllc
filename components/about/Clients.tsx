"use client";

export default function Clients() {
  const companyLogos = [
    { name: "Microsoft", color: "007ACC" },
    { name: "Google", color: "4285F4" },
    { name: "Amazon", color: "FF5722" },
    { name: "LinkedIn", color: "0A66C2" },
    { name: "Meta", color: "1877F2" },
    { name: "Netflix", color: "FF6B6B" },
    { name: "Spotify", color: "00C851" },
    { name: "Apple", color: "FF9500" },
  ];

  return (
    <section className="bg-gray-100 py-16 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-blue-900 mb-12">Our Clients</h2>

        <div className="relative">
          <div className="flex space-x-8 animate-infinite-scroll">
            {/* First set */}
            {companyLogos.map((company, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-40 h-20 flex items-center justify-center bg-white rounded-lg shadow-sm"
              >
                <div
                  className="w-32 h-16 flex items-center justify-center text-white font-bold text-sm rounded"
                  style={{ backgroundColor: `#${company.color}` }}
                >
                  {company.name}
                </div>
              </div>
            ))}
            {/* Duplicate set for seamless loop */}
            {companyLogos.map((company, index) => (
              <div
                key={`dup-${index}`}
                className="flex-shrink-0 w-40 h-20 flex items-center justify-center bg-white rounded-lg shadow-sm border"
              >
                <div
                  className="w-32 h-16 flex items-center justify-center text-white font-bold text-sm rounded"
                  style={{ backgroundColor: `#${company.color}` }}
                >
                  {company.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes infinite-scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        .animate-infinite-scroll {
          animation: infinite-scroll 25s linear infinite;
        }

        .animate-infinite-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
