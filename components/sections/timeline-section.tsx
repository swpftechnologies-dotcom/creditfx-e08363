"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Rocket, TrendingUp, Brain, Handshake, Building2 } from "lucide-react"

const timelineItems = [
  {
    phase: "Phase 1",
    title: "Foundation",
    description: "Establishing AMGT as a technology innovation hub, building core team and infrastructure.",
    icon: Rocket,
    status: "completed",
  },
  {
    phase: "Phase 2",
    title: "Ecosystem Growth",
    description: "Launching key ecosystem brands including OTC, SW4PF Technologies, and initial AI products.",
    icon: TrendingUp,
    status: "completed",
  },
  {
    phase: "Phase 3",
    title: "AI Expansion",
    description: "Scaling AI capabilities, launching CREDITREPAIR.NET2, and advanced machine learning solutions.",
    icon: Brain,
    status: "current",
  },
  {
    phase: "Phase 4",
    title: "Global Partnerships",
    description: "Establishing strategic partnerships across Africa, Europe, and North America.",
    icon: Handshake,
    status: "upcoming",
  },
  {
    phase: "Phase 5",
    title: "Future Infrastructure",
    description: "Building smart city solutions, autonomous systems, and next-generation digital infrastructure.",
    icon: Building2,
    status: "upcoming",
  },
]

export function TimelineSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="timeline" className="py-24 md:py-32 relative overflow-hidden" ref={ref}>
      <div className="container mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <span className="text-sm font-medium text-lime uppercase tracking-widest mb-4 block">
            Our Roadmap
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold mb-6 text-balance">
            The Journey to
            <br />
            <span className="text-gradient">Global Impact</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            From foundation to future infrastructure, our roadmap charts the path 
            to becoming Africa&apos;s leading technology ecosystem.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-emerald via-lime to-emerald/20 md:-translate-x-1/2" />

          {/* Timeline items */}
          <div className="space-y-12">
            {timelineItems.map((item, index) => {
              const isLeft = index % 2 === 0

              return (
                <motion.div
                  key={item.phase}
                  initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className={`relative flex items-center gap-8 ${
                    isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Content card */}
                  <div className={`ml-12 md:ml-0 md:w-1/2 ${isLeft ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                    <div className={`glass rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 ${
                      item.status === "current" ? "border-lime/30" : ""
                    }`}>
                      <span className={`inline-block text-xs font-medium px-3 py-1 rounded-full mb-3 ${
                        item.status === "completed"
                          ? "bg-emerald/20 text-emerald-light"
                          : item.status === "current"
                          ? "bg-lime/20 text-lime"
                          : "bg-white/10 text-muted-foreground"
                      }`}>
                        {item.phase}
                      </span>
                      <h3 className="text-xl font-heading font-bold mb-2">{item.title}</h3>
                      <p className="text-muted-foreground text-sm">{item.description}</p>
                    </div>
                  </div>

                  {/* Center node */}
                  <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 flex items-center justify-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={isInView ? { scale: 1 } : {}}
                      transition={{ duration: 0.3, delay: index * 0.15 + 0.2 }}
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        item.status === "completed"
                          ? "bg-emerald"
                          : item.status === "current"
                          ? "bg-lime glow-lime"
                          : "bg-muted"
                      }`}
                    >
                      <item.icon className={`w-5 h-5 ${
                        item.status === "upcoming" ? "text-muted-foreground" : "text-background"
                      }`} />
                    </motion.div>
                  </div>

                  {/* Spacer for opposite side */}
                  <div className="hidden md:block md:w-1/2" />
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-1/4 -left-64 w-96 h-96 bg-emerald/5 rounded-full blur-[128px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-64 w-96 h-96 bg-lime/5 rounded-full blur-[128px] pointer-events-none" />
    </section>
  )
}
