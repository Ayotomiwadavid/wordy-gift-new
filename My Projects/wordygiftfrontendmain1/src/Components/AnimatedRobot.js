import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const Robot = () => {
  const [isWinking, setIsWinking] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsWinking(true);
      setTimeout(() => setIsWinking(false), 300); // Wink duration
    }, 4000); // Wink every 4 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center justify-center h-screen">
      <motion.div
        className="relative flex flex-col items-center bg-gray-800 p-6 rounded-lg shadow-lg"
      >
        {/* Head */}
        <motion.div
          className="w-32 h-32 bg-gray-600 rounded-full flex items-center justify-center relative"
          animate={{ rotate: [10, -10, 10] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Eyes */}
          <div className="absolute top-10 left-8 w-5 h-5 bg-white rounded-full" />
          <motion.div
            className={`absolute top-10 right-8 w-5 h-5 rounded-full ${isWinking ? "bg-gray-600" : "bg-white"}`}
          />
        </motion.div>
        {/* Body */}
        <div className="w-24 h-32 bg-gray-700 rounded-lg mt-4 flex justify-center items-center" />
      </motion.div>
    </div>
  );
};

export default Robot;
