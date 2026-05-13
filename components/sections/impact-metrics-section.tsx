"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useEffect, useState } from "react"
import { Users, Rocket, Building2, Cpu } from "lucide-react"

const impactMetrics = [
  {
    icon: Users,
    value: 10,
    suffix: "",
    label: "Team Members",
    description: "Dedicated innovators building Africa's tech future",
    color: "emerald",
  },
  {
    icon: Rocket,
    value: 5,
    suffix: "+",
    label: "Active Projects",
    description: "Technology projects currently in development",
    color: "lime",
  },
  {
    icon: Building2,
    value: 4,
    suffix: "",
    label: "Ecosystem Brands",
    description: "Companies within the AMGT ecosystem",
    color: "emerald",
  },
  {
    icon: Cpu,
    value: 3,
    suffix: "+",
    label: "Years Building",
    description: "Years of continuous innovation and growth",
    color: "lime",
  },
]

function AnimatedCounter({ 
  value, 
  suffix, 
  isInView 
}: { 
  value: number
  suffix: string
  isInView: boolean 
}) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isInView) return
    
    const duration = 2500
    const steps = 80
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

  const formatNumber = (num: number) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(num >= 10000 ? 0 : 1) + 'K'
    }
    return num.toString()
  }

  return (
    <span>
      {formatNumber(count)}{suffix}
    </span>
  )
}

export function ImpactMetricsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="py-24 md:py-32 relative overflow-hidden" ref={ref}>
      {/* Background pattern */}
      <div className="absolute inset-0 african-pattern opacity-20" />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-sm font-medium text-lime uppercase tracking-widest mb-4 block">
            Our Impact
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold mb-6 text-balance">
            Measuring Success
            <br />
            <span className="text-gradient">Through Impact</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Real numbers that reflect our commitment to transforming lives 
            and building sustainable technology ecosystems across Africa.
          </p>
        </motion.div>

        {/* Metrics grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {impactMetrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.15 }}
              className="group"
            >
              <div className="h-full p-8 glass-strong rounded-3xl text-center hover:bg-white/10 transition-all duration-500 relative overflow-hidden">
                {/* Glow effect */}
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
                  metric.color === "lime" ? "bg-lime/5" : "bg-emerald/5"
                }`} />
                
                <div className="relative z-10">
                  {/* Icon */}
                  <div className={`w-16 h-16 rounded-2xl mx-auto mb-6 flex items-center justify-center transition-all duration-300 group-hover:scale-110 ${
                    metric.color === "lime" 
                      ? "bg-lime/10 group-hover:bg-lime/20" 
                      : "bg-emerald/10 group-hover:bg-emerald/20"
                  }`}>
                    <metric.icon className={`w-8 h-8 ${
                      metric.color === "lime" ? "text-lime" : "text-emerald-light"
                    }`} />
                  </div>

                  {/* Counter */}
                  <div className={`text-4xl md:text-5xl font-heading font-bold mb-2 ${
                    metric.color === "lime" ? "text-lime" : "text-emerald-light"
                  }`}>
                    <AnimatedCounter 
                      value={metric.value} 
                      suffix={metric.suffix}
                      isInView={isInView}
                    />
                  </div>

                  {/* Label */}
                  <h3 className="font-heading font-semibold text-lg mb-2">
                    {metric.label}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground">
                    {metric.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <p className="text-xl md:text-2xl font-heading font-medium text-muted-foreground max-w-3xl mx-auto text-balance">
            Every metric represents a story of <span className="text-emerald-light">transformation</span>, 
            {" "}a step toward <span className="text-lime">digital empowerment</span>, 
            {" "}and proof that <span className="text-foreground">African innovation</span> is reshaping the world.
          </p>
        </motion.div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-lime/5 rounded-full blur-[150px] pointer-events-none" />
    </section>
  )
}
