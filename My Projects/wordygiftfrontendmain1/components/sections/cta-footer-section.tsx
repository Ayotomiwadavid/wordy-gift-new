"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

export default function CTAFooterSection() {
  return (
    <section className="py-20 px-4 bg-gradient-to-r from-magenta-600 via-magenta-500 to-sky-500 relative overflow-hidden">
      {/* Animated background elements */}
      <motion.div
        className="absolute top-0 right-0 w-96 h-96 bg-white opacity-10 rounded-full blur-3xl"
        animate={{ x: [0, 50, 0], y: [0, -50, 0] }}
        transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY }}
      />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Make Someone Smile All Year Round</h2>

          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            Give a gift that keeps on giving. For just £5, create 12 months of joy and meaningful moments.
          </p>

          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              size="lg"
              className="bg-white text-magenta-600 hover:bg-gray-100 rounded-full px-10 py-7 text-lg font-bold shadow-xl hover:shadow-2xl transition-all"
            >
              Get Started for £5
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
