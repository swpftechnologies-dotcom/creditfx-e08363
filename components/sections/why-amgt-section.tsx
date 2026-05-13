"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useEffect, useState } from "react"
import { Lightbulb, Globe2, Layers, Code, Paintbrush } from "lucide-react"

const stats = [
  { value: 50, suffix: "+", label: "Projects Delivered" },
  { value: 5, suffix: "+", label: "Ecosystem Brands" },
  { value: 99, suffix: "%", label: "Client Satisfaction" },
  { value: 24, suffix: "/7", label: "Support Available" },
]

const reasons = [
  {
    icon: Lightbulb,
    title: "Innovation-First Approach",
    description: "We leverage cutting-edge technologies and methodologies to solve complex challenges.",
  },
  {
    icon: Globe2,
    title: "African-Rooted Global Vision",
    description: "Building from Africa with solutions designed for worldwide scalability and impact.",
  },
  {
    icon: Layers,
    title: "Scalable Systems",
    description: "Architecture built for growth, from startup MVPs to enterprise-grade platforms.",
  },
  {
    icon: Code,
    title: "Modern Engineering Stack",
    description: "Best-in-class tools and frameworks ensuring performance, security, and maintainability.",
  },
  {
    icon: Paintbrush,
    title: "Design + Technology Fusion",
    description: "Where beautiful interfaces meet powerful functionality for exceptional user experiences.",
  },
]

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return
    
    const duration = 2000
    const steps = 60
    const increment = value / steps
    let current = 0

    const timer = setInterval(() => {
      current += increment
      if (current >= value) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [isInView, value])

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  )
}

export function WhyAMGTSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="py-24 md:py-32 relative" ref={ref}>
      <div className="container mx-auto px-6">
        {/* Stats banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="glass-strong rounded-3xl p-8 md:p-12 mb-20"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-gradient mb-2">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Why AMGT content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Heading */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span className="text-sm font-medium text-lime uppercase tracking-widest mb-4 block">
              Why Choose Us
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold mb-6 text-balance">
              Building the Future
              <br />
              <span className="text-gradient">With Purpose</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              At AMGT, we don&apos;t just build software—we engineer transformative 
              solutions that drive real impact. Our approach combines deep technical 
              expertise with a genuine understanding of the challenges facing 
              businesses and communities.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-lime text-accent-foreground font-medium rounded-full hover:bg-lime-glow transition-all duration-300 glow-lime"
            >
              Partner With Us
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>
          </motion.div>

          {/* Right - Reasons list */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-4"
          >
            {reasons.map((reason, index) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                className="flex gap-4 p-4 glass rounded-xl hover:bg-white/10 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-lg bg-emerald/20 flex items-center justify-center shrink-0 group-hover:bg-lime/20 transition-colors">
                  <reason.icon className="w-6 h-6 text-lime" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold mb-1 group-hover:text-lime transition-colors">
                    {reason.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {reason.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
