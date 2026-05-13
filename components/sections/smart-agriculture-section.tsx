"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { 
  Droplets, 
  Plane, 
  Cloud, 
  PawPrint, 
  BarChart3, 
  Target,
  Thermometer,
  Wifi
} from "lucide-react"

const agroFeatures = [
  {
    icon: Droplets,
    title: "Smart Irrigation",
    description: "AI-powered water management systems that optimize irrigation based on soil moisture, weather forecasts, and crop requirements.",
    stats: "40% Water Saved",
    color: "emerald",
  },
  {
    icon: Plane,
    title: "Drone Farming",
    description: "Autonomous drone fleets for crop monitoring, precision spraying, and aerial data collection across vast farmlands.",
    stats: "500+ Hectares",
    color: "lime",
  },
  {
    icon: Cloud,
    title: "Climate Intelligence",
    description: "Real-time weather analytics and predictive modeling for informed agricultural decision-making.",
    stats: "95% Accuracy",
    color: "emerald",
  },
  {
    icon: PawPrint,
    title: "Livestock Technology",
    description: "IoT-enabled health monitoring and tracking systems for optimal livestock management and welfare.",
    stats: "24/7 Monitoring",
    color: "lime",
  },
  {
    icon: BarChart3,
    title: "AI Crop Analytics",
    description: "Machine learning algorithms that analyze crop health, predict yields, and detect diseases early.",
    stats: "42% Yield Increase",
    color: "emerald",
  },
  {
    icon: Target,
    title: "Precision Agriculture",
    description: "GPS-guided systems for precise planting, fertilization, and harvesting operations.",
    stats: "30% Cost Reduction",
    color: "lime",
  },
]

export function SmartAgricultureSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="smart-agriculture" className="py-24 md:py-32 relative overflow-hidden" ref={ref}>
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
          <span className="text-sm font-medium text-emerald-light uppercase tracking-widest mb-4 block">
            AgroTech Innovation
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold mb-6 text-balance">
            Smart Agriculture
            <br />
            <span className="text-gradient">For Africa&apos;s Future</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Revolutionizing farming through cutting-edge technology, IoT sensors, 
            AI analytics, and precision agriculture systems.
          </p>
        </motion.div>

        {/* Main visualization */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {/* Left column - Dashboard preview */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-1"
          >
            <div className="glass-strong rounded-3xl p-6 h-full">
              <h3 className="font-heading font-semibold mb-4 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-light animate-pulse" />
                Live Farm Dashboard
              </h3>
              
              {/* Mini dashboard */}
              <div className="space-y-4">
                <div className="glass rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Soil Moisture</span>
                    <Droplets className="w-4 h-4 text-emerald-light" />
                  </div>
                  <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={isInView ? { width: "72%" } : {}}
                      transition={{ duration: 1.5, delay: 0.5 }}
                      className="h-full bg-gradient-to-r from-emerald to-emerald-light rounded-full"
                    />
                  </div>
                  <p className="text-right text-sm font-medium text-emerald-light mt-1">72%</p>
                </div>
                
                <div className="glass rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Temperature</span>
                    <Thermometer className="w-4 h-4 text-lime" />
                  </div>
                  <p className="text-2xl font-heading font-bold text-lime">28°C</p>
                  <p className="text-xs text-muted-foreground">Optimal range</p>
                </div>
                
                <div className="glass rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">IoT Sensors</span>
                    <Wifi className="w-4 h-4 text-emerald-light" />
                  </div>
                  <div className="flex gap-1">
                    {[1,2,3,4,5].map((i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0 }}
                        animate={isInView ? { opacity: 1 } : {}}
                        transition={{ delay: 0.8 + i * 0.1 }}
                        className="w-8 h-8 rounded-lg bg-emerald/20 flex items-center justify-center"
                      >
                        <div className="w-2 h-2 rounded-full bg-emerald-light animate-pulse" />
                      </motion.div>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">5 active sensors</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right column - Features grid */}
          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4">
            {agroFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                className="group"
              >
                <div className="h-full p-6 glass rounded-2xl hover:bg-white/10 transition-all duration-500">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 ${
                      feature.color === "lime" 
                        ? "bg-lime/20 group-hover:bg-lime/30" 
                        : "bg-emerald/20 group-hover:bg-emerald/30"
                    }`}>
                      <feature.icon className={`w-6 h-6 ${
                        feature.color === "lime" ? "text-lime" : "text-emerald-light"
                      }`} />
                    </div>
                    <span className={`text-xs font-medium px-3 py-1 rounded-full ${
                      feature.color === "lime" 
                        ? "bg-lime/10 text-lime" 
                        : "bg-emerald/10 text-emerald-light"
                    }`}>
                      {feature.stats}
                    </span>
                  </div>

                  {/* Content */}
                  <h3 className="font-heading font-semibold mb-2 group-hover:text-lime transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-emerald text-white font-heading font-semibold rounded-full hover:bg-emerald-light transition-all duration-300 glow-emerald"
          >
            Explore AgroTech Solutions
            <Target className="w-4 h-4" />
          </a>
        </motion.div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-1/4 left-0 w-64 h-64 bg-emerald/5 rounded-full blur-[128px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-64 h-64 bg-lime/5 rounded-full blur-[128px] pointer-events-none" />
    </section>
  )
}
