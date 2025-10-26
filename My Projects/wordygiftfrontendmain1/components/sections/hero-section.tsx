"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

export default function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-20 overflow-hidden">
      {/* Animated background elements */}
      <motion.div
        className="absolute top-20 right-10 w-72 h-72 bg-gradient-to-br from-magenta-200 to-magenta-100 rounded-full blur-3xl opacity-20"
        animate={{ y: [0, 30, 0] }}
        transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY }}
      />
      <motion.div
        className="absolute bottom-20 left-10 w-72 h-72 bg-gradient-to-br from-sky-200 to-sky-100 rounded-full blur-3xl opacity-20"
        animate={{ y: [0, -30, 0] }}
        transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY }}
      />

      <motion.div
        className="relative z-10 max-w-4xl mx-auto text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="mb-6">
          <span className="inline-block text-5xl">🎁</span>
        </motion.div>

        <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
          The Birthday Gift That{" "}
          <span className="bg-gradient-to-r from-magenta-600 to-magenta-500 bg-clip-text text-transparent">
            Lasts All Year!
          </span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-xl md:text-2xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed"
        >
          A one-time £5 gift that delivers monthly personalized AI messages crafted just for them.
        </motion.p>

        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            size="lg"
            className="bg-gradient-to-r from-magenta-600 to-magenta-500 hover:from-magenta-700 hover:to-magenta-600 text-white rounded-full px-8 py-6 text-lg font-semibold shadow-lg hover:shadow-xl transition-all"
          >
            Get Started
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="border-2 border-sky-400 text-sky-600 hover:bg-sky-50 rounded-full px-8 py-6 text-lg font-semibold bg-transparent"
          >
            Learn More
          </Button>
        </motion.div>

        {/* Hero image placeholder */}
        <motion.div variants={itemVariants} className="mt-16 relative h-80 md:h-96 flex items-center justify-center">
          <div className="relative w-full h-full flex items-center justify-center">
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-magenta-200 to-sky-200 rounded-3xl opacity-30 blur-2xl"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY }}
            />
            <motion.div
              className="relative z-10 text-center"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
            >
              <div className="text-8xl mb-4">🤖</div>
              <p className="text-gray-600 font-medium">AI-Powered Personalization</p>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
