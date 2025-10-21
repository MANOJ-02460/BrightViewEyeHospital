import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const MainComp = ({ items }) => {
  const [activeId, setActiveId] = useState(null);

  const toggleAccordion = (id) => {
    setActiveId(activeId === id ? null : id);
  };

  return (
    <div className="flex flex-col md:flex-col lg:flex-row items-start justify-center w-full max-w-7xl mx-auto p-6 gap-8">
      
      {/* Left Image Section */}
      <div className="w-full lg:w-1/2 flex justify-center">
        <img
          src="/faq.png"
          alt="Accordion Illustration"
          className="w-full h-auto rounded-lg object-cover shadow-lg"
        />
      </div>

      {/* Right Accordion Section */}
      <div className="w-full lg:w-1/2 space-y-4">
        <h2 className="text-3xl text-blue-900 font-semibold mb-4">
          Frequently Asked Questions
        </h2>

        {items.map((item) => (
          <div
            key={item.id}
            className="shadow-md rounded-lg overflow-hidden border border-gray-100 transition-all duration-300"
          >
            {/* Header */}
            <div
              onClick={() => toggleAccordion(item.id)}
              className="flex items-center justify-between cursor-pointer bg-gray-100 px-4 py-3 rounded-t-lg hover:bg-gray-200 transition-all duration-200"
            >
              <h3 className="text-[#000000E0] font-roboto text-lg font-medium">
                {item.question}
              </h3>
              {activeId === item.id ? (
                <FaChevronUp className="text-[#000000E0]" />
              ) : (
                <FaChevronDown className="text-[#000000E0]" />
              )}
            </div>

            {/* Animated Answer */}
            <AnimatePresence>
              {activeId === item.id && (
                <motion.div
                  key="content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden bg-gray-50 border-t border-gray-200"
                >
                  <p className="px-4 py-3 text-gray-800 font-roboto text-sm font-medium">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MainComp;
