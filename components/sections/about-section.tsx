"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Target, Globe, Zap, Users } from "lucide-react"

const values = [
  {
    icon: Target,
    title: "Vision-Driven",
    description: "Building systems that anticipate tomorrow's challenges and opportunities.",
  },
  {
    icon: Globe,
    title: "Global Impact",
    description: "African innovation designed for worldwide scalability and relevance.",
  },
  {
    icon: Zap,
    title: "Innovation First",
    description: "Leveraging cutting-edge technology to solve complex problems.",
  },
  {
    icon: Users,
    title: "Community Focus",
    description: "Empowering businesses, communities, and future generations.",
  },
]

export function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="py-24 md:py-32 relative" ref={ref}>
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left column - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <span className="text-sm font-medium text-lime uppercase tracking-widest mb-4 block">
              About AMGT
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold mb-6 text-balance">
              Pioneering Technology
              <br />
              <span className="text-gradient">From Africa to the World</span>
            </h2>
            <div className="space-y-4 text-muted-foreground text-lg">
              <p>
                AGROMETRICS GLOBAL TECHNOLOGY is a vision-driven innovation company 
                building intelligent systems for Africa and beyond. We combine the 
                power of artificial intelligence, software engineering, cybersecurity, 
                and agricultural technology to create transformative solutions.
              </p>
              <p>
                Our ecosystem spans multiple ventures and products, all united by a 
                common mission: to build intelligent systems that empower businesses, 
                communities, and future generations.
              </p>
            </div>

            {/* Mission statement */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8 p-6 glass rounded-2xl border-l-4 border-lime"
            >
              <p className="text-lg font-medium italic text-foreground">
                &ldquo;To build intelligent systems that empower businesses, communities, 
                and future generations.&rdquo;
              </p>
              <span className="text-sm text-muted-foreground mt-2 block">
                — Our Mission
              </span>
            </motion.div>
          </motion.div>

          {/* Right column - Values grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="grid sm:grid-cols-2 gap-6"
          >
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                className="p-6 glass rounded-2xl group hover:bg-white/10 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald/20 flex items-center justify-center mb-4 group-hover:bg-lime/20 transition-colors">
                  <value.icon className="w-6 h-6 text-lime" />
                </div>
                <h3 className="text-lg font-heading font-semibold mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-1/3 h-px bg-gradient-to-r from-transparent via-emerald/30 to-transparent" />
      <div className="absolute top-1/2 right-0 w-1/3 h-px bg-gradient-to-l from-transparent via-lime/30 to-transparent" />
    </section>
  )
}
