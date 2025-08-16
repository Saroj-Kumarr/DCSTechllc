"use client";
import { solutions } from "@/constants";
import { motion } from "framer-motion";

export default function SolutionsSection() {
  return (
    <section className="bg-[#F4FCFF] py-16 px-2">
      <div className="max-w-5xl mx-auto flex flex-col space-y-7 md:space-y-10">
        {solutions.map((solution, idx) => {
          const isEven = idx % 2 === 0;

          return (
            <motion.div
              key={solution.title}
              initial={{ opacity: 0, x: isEven ? -70 : 70 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className={`bg-white shadow p-8 flex flex-col md:flex-row ${
                isEven ? "md:flex-row-reverse" : ""
              } md:items-center md:justify-between`}
            >
              {/* Icon */}
              <div className="flex justify-center items-center mb-4 md:mb-0 md:w-1/4">
                <img
                  src={solution.icon}
                  alt={solution.title}
                  className="w-[100px] h-[100px] object-contain"
                />
              </div>
              {/* Content */}
              <div className="md:w-3/4">
                <div className="mb-2">
                  <h3 className="text-2xl font-bold text-[#1B4082] mb-2 flex items-center">
                    {solution.title}
                  </h3>
                  <div className="block w-14 h-[1px] bg-[#F0C44C]"></div>
                </div>
                <p className="text-gray-700 leading-8">
                  {solution.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
