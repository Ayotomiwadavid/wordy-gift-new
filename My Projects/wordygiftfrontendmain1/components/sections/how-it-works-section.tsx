"use client"

import { motion } from "framer-motion"

const steps = [
  {
    number: "1",
    title: "You Buy the Gift",
    description: "Choose a recipient and purchase WordyGift for just £5. That's it!",
    icon: "🎁",
    color: "from-magenta-100 to-magenta-50",
  },
  {
    number: "2",
    title: "We Customize It",
    description: "Tell us about the recipient. Our AI learns their personality and preferences.",
    icon: "✨",
    color: "from-sky-100 to-sky-50",
  },
  {
    number: "3",
    title: "They Receive Monthly Surprises",
    description: "For 12 months, they get personalized messages that brighten their day.",
    icon: "💝",
    color: "from-purple-100 to-purple-50",
  },
]

export default function HowItWorksSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-white to-blue-50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">How It Works</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Three simple steps to create a gift that lasts all year
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {steps.map((step, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className={`bg-gradient-to-br ${step.color} rounded-3xl p-8 relative overflow-hidden group hover:shadow-xl transition-all duration-300`}
            >
              {/* Background accent */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-300" />

              <div className="relative z-10">
                <div className="text-6xl mb-4">{step.icon}</div>

                <div className="inline-block bg-white rounded-full w-12 h-12 flex items-center justify-center mb-6 font-bold text-lg text-gray-900">
                  {step.number}
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-3">{step.title}</h3>

                <p className="text-gray-700 leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Connection line for desktop */}
        <div className="hidden md:flex justify-between items-center mt-8 px-8">
          <div className="flex-1 h-1 bg-gradient-to-r from-magenta-300 to-sky-300 rounded-full" />
          <div className="flex-1 h-1 bg-gradient-to-r from-sky-300 to-purple-300 rounded-full" />
        </div>
      </div>
    </section>
  )
}
