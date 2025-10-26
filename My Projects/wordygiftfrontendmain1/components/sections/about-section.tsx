"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

export default function AboutSection() {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left side - Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative h-96 bg-gradient-to-br from-sky-100 to-magenta-100 rounded-3xl flex items-center justify-center overflow-hidden"
          >
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY }}
              className="text-7xl"
            >
              💌
            </motion.div>
          </motion.div>

          {/* Right side - Text */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Meet WordyGift – The Gift That <span className="text-magenta-600">Keeps On Giving</span>
            </h2>

            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              WordyGift combines the power of AI with genuine human emotion. Each month, your recipient receives a
              personalized message crafted specifically for them—thoughtful, unique, and delivered straight to their
              inbox.
            </p>

            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              No more generic gifts. No more forgotten birthdays. Just 12 months of meaningful moments that show you
              care.
            </p>

            <Button
              variant="outline"
              size="lg"
              className="border-2 border-magenta-600 text-magenta-600 hover:bg-magenta-50 rounded-full px-8 py-6 font-semibold bg-transparent"
            >
              Discover More
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
