"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

const locations = [
  { name: "Lagos", region: "West Africa", x: 48, y: 52, primary: true },
  { name: "Nairobi", region: "East Africa", x: 58, y: 54, primary: false },
  { name: "Cairo", region: "North Africa", x: 55, y: 40, primary: false },
  { name: "London", region: "Europe", x: 47, y: 32, primary: false },
  { name: "Dubai", region: "Middle East", x: 62, y: 42, primary: false },
  { name: "New York", region: "North America", x: 26, y: 36, primary: false },
]

export function GlobalNetworkSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="py-24 md:py-32 relative overflow-hidden" ref={ref}>
      <div className="container mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-sm font-medium text-lime uppercase tracking-widest mb-4 block">
            Global Reach
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold mb-6 text-balance">
            Africa to the World
            <br />
            <span className="text-gradient">Connected Innovation</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Headquartered in Nigeria, our network extends across continents, 
            bringing African innovation to global markets.
          </p>
        </motion.div>

        {/* World map visualization */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative max-w-5xl mx-auto"
        >
          <div className="aspect-[2/1] relative">
            {/* Map background - simplified world outline */}
            <svg
              viewBox="0 0 100 50"
              className="w-full h-full"
              preserveAspectRatio="xMidYMid meet"
            >
              {/* Grid lines */}
              <defs>
                <pattern id="grid" width="5" height="5" patternUnits="userSpaceOnUse">
                  <path
                    d="M 5 0 L 0 0 0 5"
                    fill="none"
                    stroke="oklch(0.55 0.15 155)"
                    strokeWidth="0.05"
                    opacity="0.3"
                  />
                </pattern>
              </defs>
              <rect width="100" height="50" fill="url(#grid)" />

              {/* Simplified continent outlines */}
              {/* Africa */}
              <motion.ellipse
                cx="52"
                cy="48"
                rx="10"
                ry="12"
                fill="none"
                stroke="oklch(0.55 0.15 155)"
                strokeWidth="0.3"
                initial={{ pathLength: 0 }}
                animate={isInView ? { pathLength: 1 } : {}}
                transition={{ duration: 2 }}
              />
              
              {/* Europe */}
              <motion.ellipse
                cx="50"
                cy="30"
                rx="8"
                ry="6"
                fill="none"
                stroke="oklch(0.55 0.15 155)"
                strokeWidth="0.2"
                opacity="0.5"
                initial={{ pathLength: 0 }}
                animate={isInView ? { pathLength: 1 } : {}}
                transition={{ duration: 2, delay: 0.2 }}
              />

              {/* North America */}
              <motion.ellipse
                cx="22"
                cy="30"
                rx="12"
                ry="10"
                fill="none"
                stroke="oklch(0.55 0.15 155)"
                strokeWidth="0.2"
                opacity="0.5"
                initial={{ pathLength: 0 }}
                animate={isInView ? { pathLength: 1 } : {}}
                transition={{ duration: 2, delay: 0.3 }}
              />

              {/* Asia */}
              <motion.ellipse
                cx="72"
                cy="32"
                rx="15"
                ry="12"
                fill="none"
                stroke="oklch(0.55 0.15 155)"
                strokeWidth="0.2"
                opacity="0.5"
                initial={{ pathLength: 0 }}
                animate={isInView ? { pathLength: 1 } : {}}
                transition={{ duration: 2, delay: 0.4 }}
              />

              {/* Connection lines from Lagos */}
              {locations.filter(l => !l.primary).map((location, i) => (
                <motion.line
                  key={location.name}
                  x1={48}
                  y1={52}
                  x2={location.x}
                  y2={location.y}
                  stroke="url(#connection-gradient)"
                  strokeWidth="0.15"
                  strokeDasharray="1 1"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={isInView ? { pathLength: 1, opacity: 0.6 } : {}}
                  transition={{ duration: 1.5, delay: 1 + i * 0.2 }}
                />
              ))}

              <defs>
                <linearGradient id="connection-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="oklch(0.55 0.15 155)" />
                  <stop offset="100%" stopColor="oklch(0.8 0.25 125)" />
                </linearGradient>
              </defs>

              {/* Location nodes */}
              {locations.map((location, i) => (
                <motion.g key={location.name}>
                  {/* Pulse ring for primary location */}
                  {location.primary && (
                    <motion.circle
                      cx={location.x}
                      cy={location.y}
                      r="2"
                      fill="none"
                      stroke="oklch(0.8 0.25 125)"
                      strokeWidth="0.1"
                      initial={{ scale: 0, opacity: 1 }}
                      animate={isInView ? { scale: 3, opacity: 0 } : {}}
                      transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
                    />
                  )}
                  <motion.circle
                    cx={location.x}
                    cy={location.y}
                    r={location.primary ? 1.5 : 0.8}
                    fill={location.primary ? "oklch(0.8 0.25 125)" : "oklch(0.55 0.15 155)"}
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ duration: 0.4, delay: 1.5 + i * 0.1 }}
                  />
                </motion.g>
              ))}
            </svg>

            {/* Location labels */}
            {locations.map((location, i) => (
              <motion.div
                key={location.name}
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 2 + i * 0.1 }}
                className="absolute text-xs"
                style={{
                  left: `${location.x}%`,
                  top: `${location.y}%`,
                  transform: "translate(-50%, -150%)",
                }}
              >
                <div className={`px-2 py-1 rounded-md glass text-center ${
                  location.primary ? "border border-lime/30" : ""
                }`}>
                  <div className={`font-semibold ${location.primary ? "text-lime" : ""}`}>
                    {location.name}
                  </div>
                  <div className="text-[10px] text-muted-foreground">
                    {location.region}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
        >
          {[
            { value: "6+", label: "Global Regions" },
            { value: "20+", label: "Countries Served" },
            { value: "100+", label: "Global Clients" },
            { value: "24/7", label: "Global Support" },
          ].map((stat, i) => (
            <div key={stat.label} className="text-center p-4 glass rounded-xl">
              <div className="text-2xl font-heading font-bold text-gradient mb-1">{stat.value}</div>
              <div className="text-xs text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
