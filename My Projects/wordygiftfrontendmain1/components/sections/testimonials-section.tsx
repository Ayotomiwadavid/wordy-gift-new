"use client"

import { motion } from "framer-motion"

const testimonials = [
  {
    name: "Sarah M.",
    role: "Gift Giver",
    content:
      "My best friend loved it! She was so surprised to get personalized messages every month. It's such a thoughtful gift.",
    avatar: "👩",
  },
  {
    name: "James L.",
    role: "Gift Recipient",
    content:
      "I wasn't expecting much, but these messages genuinely made my year better. They felt so personal and meaningful.",
    avatar: "👨",
  },
  {
    name: "Emma T.",
    role: "Gift Giver",
    content:
      "For £5, this is incredible value. My sister still talks about the messages she received. Highly recommend!",
    avatar: "👩‍🦰",
  },
  {
    name: "Alex K.",
    role: "Gift Recipient",
    content:
      "The AI really understood my personality. Each message felt like it was written by someone who knows me well.",
    avatar: "👨‍💼",
  },
]

export default function TestimonialsSection() {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Loved by Thousands</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">See what people are saying about WordyGift</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-blue-50 to-magenta-50 rounded-2xl p-8 border border-blue-100 hover:shadow-lg transition-all"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="text-4xl">{testimonial.avatar}</div>
                <div>
                  <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>

              <p className="text-gray-700 leading-relaxed italic">"{testimonial.content}"</p>

              <div className="flex gap-1 mt-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">
                    ⭐
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
