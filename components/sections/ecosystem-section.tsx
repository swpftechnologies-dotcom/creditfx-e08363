"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { AMGTLogo } from "../amgt-logo"
import { Cpu, ShoppingBag, CreditCard, Code, Radio, Brain } from "lucide-react"

const ecosystemBrands = [
  {
    name: "AMGT Core",
    description: "The central technology and innovation hub driving all ventures.",
    status: "Active",
    color: "emerald",
    icon: Cpu,
    position: { x: 0, y: -35 },
  },
  {
    name: "OTC",
    description: "Only The Chosen - Elite fashion and lifestyle brand.",
    status: "Active",
    color: "lime",
    icon: ShoppingBag,
    position: { x: 35, y: -15 },
  },
  {
    name: "CREDITREPAIR.NET2",
    description: "AI-powered credit intelligence and financial solutions.",
    status: "In Development",
    color: "gold",
    icon: CreditCard,
    position: { x: 35, y: 20 },
  },
  {
    name: "SW4PF Technologies",
    description: "Advanced software development and digital transformation.",
    status: "Active",
    color: "lime",
    icon: Code,
    position: { x: 0, y: 35 },
  },
  {
    name: "AMGT Communications",
    description: "Digital infrastructure, retail tech, and business solutions hub.",
    status: "Active",
    color: "emerald",
    icon: Radio,
    position: { x: -35, y: 20 },
  },
  {
    name: "Future AI Systems",
    description: "Next-generation AI tools and autonomous systems.",
    status: "Coming Soon",
    color: "lime",
    icon: Brain,
    position: { x: -35, y: -15 },
  },
]

export function EcosystemSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="ecosystem" className="py-24 md:py-32 relative overflow-hidden" ref={ref}>
      <div className="container mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <span className="text-sm font-medium text-lime uppercase tracking-widest mb-4 block">
            Our Ecosystem
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold mb-6 text-balance">
            A Network of
            <br />
            <span className="text-gradient">Connected Innovation</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            The AMGT ecosystem spans multiple ventures, each contributing to our 
            vision of building Africa&apos;s technological future.
          </p>
        </motion.div>

        {/* Ecosystem visualization - Desktop */}
        <div className="hidden lg:block relative max-w-4xl mx-auto h-[600px]">
          {/* SVG Connection lines */}
          <svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 800 600"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <linearGradient id="line-gradient-eco" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#059669" stopOpacity="0.6" />
                <stop offset="50%" stopColor="#84cc16" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#059669" stopOpacity="0.6" />
              </linearGradient>
              <filter id="glow-filter">
                <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>
            
            {/* Connection lines from center to nodes */}
            {ecosystemBrands.map((brand, index) => (
              <motion.line
                key={`line-${index}`}
                x1="400"
                y1="300"
                x2={400 + brand.position.x * 4}
                y2={300 + brand.position.y * 4}
                stroke="url(#line-gradient-eco)"
                strokeWidth="2"
                filter="url(#glow-filter)"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={isInView ? { pathLength: 1, opacity: 1 } : {}}
                transition={{ duration: 1, delay: 0.3 + index * 0.1 }}
              />
            ))}

            {/* Animated pulses along lines */}
            {ecosystemBrands.map((brand, index) => (
              <motion.circle
                key={`pulse-${index}`}
                r="4"
                fill="#84cc16"
                filter="url(#glow-filter)"
                initial={{ opacity: 0 }}
                animate={isInView ? {
                  opacity: [0, 1, 0],
                  cx: [400, 400 + brand.position.x * 4],
                  cy: [300, 300 + brand.position.y * 4],
                } : {}}
                transition={{
                  duration: 2,
                  delay: 1 + index * 0.3,
                  repeat: Infinity,
                  repeatDelay: 3,
                }}
              />
            ))}
          </svg>

          {/* Central hub */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
          >
            <div className="relative">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute inset-0 w-28 h-28 rounded-full bg-emerald/20 blur-2xl -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2"
              />
              <div className="w-28 h-28 rounded-full glass-strong flex items-center justify-center border-2 border-emerald/30">
                <AMGTLogo className="w-14 h-14" />
              </div>
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap">
                <span className="text-xs font-medium text-muted-foreground">AMGT Ecosystem</span>
              </div>
            </div>
          </motion.div>

          {/* Ecosystem nodes */}
          {ecosystemBrands.map((brand, index) => (
            <motion.div
              key={brand.name}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
              className="absolute group"
              style={{
                top: `calc(50% + ${brand.position.y}%)`,
                left: `calc(50% + ${brand.position.x}%)`,
                transform: 'translate(-50%, -50%)',
              }}
            >
              <div className="relative">
                {/* Glow effect */}
                <div className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl ${
                  brand.color === "lime" ? "bg-lime/20" : brand.color === "gold" ? "bg-[#D4AF37]/20" : "bg-emerald/20"
                }`} />
                
                {/* Card */}
                <div className="relative p-5 glass rounded-2xl hover:bg-white/10 transition-all duration-300 w-48">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${
                    brand.color === "lime" 
                      ? "bg-lime/20" 
                      : brand.color === "gold" 
                      ? "bg-[#D4AF37]/20" 
                      : "bg-emerald/20"
                  }`}>
                    <brand.icon className={`w-5 h-5 ${
                      brand.color === "lime" 
                        ? "text-lime" 
                        : brand.color === "gold" 
                        ? "text-[#D4AF37]" 
                        : "text-emerald-light"
                    }`} />
                  </div>
                  
                  <h3 className="text-sm font-heading font-semibold mb-1 group-hover:text-lime transition-colors">
                    {brand.name}
                  </h3>
                  <p className="text-xs text-muted-foreground mb-2 line-clamp-2">
                    {brand.description}
                  </p>
                  <span className={`inline-block text-[10px] px-2 py-0.5 rounded-full ${
                    brand.status === "Active"
                      ? "bg-emerald/20 text-emerald-light"
                      : brand.status === "In Development"
                      ? "bg-[#D4AF37]/20 text-[#D4AF37]"
                      : "bg-white/10 text-muted-foreground"
                  }`}>
                    {brand.status}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Ecosystem cards - Mobile/Tablet */}
        <div className="lg:hidden grid sm:grid-cols-2 gap-4">
          {/* Central AMGT Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="sm:col-span-2"
          >
            <div className="p-6 glass-strong rounded-2xl text-center">
              <div className="w-20 h-20 rounded-full glass flex items-center justify-center mx-auto mb-4">
                <AMGTLogo className="w-10 h-10" />
              </div>
              <h3 className="font-heading font-bold text-lg mb-2">AMGT Ecosystem</h3>
              <p className="text-sm text-muted-foreground">
                Central hub connecting all innovation ventures
              </p>
            </div>
          </motion.div>

          {ecosystemBrands.map((brand, index) => (
            <motion.div
              key={brand.name}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
              className="group"
            >
              <div className="h-full p-5 glass rounded-2xl hover:bg-white/10 transition-all duration-300">
                <div className="flex items-start gap-3 mb-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    brand.color === "lime" 
                      ? "bg-lime/20" 
                      : brand.color === "gold" 
                      ? "bg-[#D4AF37]/20" 
                      : "bg-emerald/20"
                  }`}>
                    <brand.icon className={`w-5 h-5 ${
                      brand.color === "lime" 
                        ? "text-lime" 
                        : brand.color === "gold" 
                        ? "text-[#D4AF37]" 
                        : "text-emerald-light"
                    }`} />
                  </div>
                  <div>
                    <h3 className="text-sm font-heading font-semibold group-hover:text-lime transition-colors">
                      {brand.name}
                    </h3>
                    <span className={`inline-block text-[10px] px-2 py-0.5 rounded-full ${
                      brand.status === "Active"
                        ? "bg-emerald/20 text-emerald-light"
                        : brand.status === "In Development"
                        ? "bg-[#D4AF37]/20 text-[#D4AF37]"
                        : "bg-white/10 text-muted-foreground"
                    }`}>
                      {brand.status}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">
                  {brand.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-emerald/5" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-lime/5" />
      </div>
    </section>
  )
}
