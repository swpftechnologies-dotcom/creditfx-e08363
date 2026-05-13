"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { 
  Store, 
  CreditCard, 
  Headphones, 
  Wifi,
  Monitor,
  Smartphone,
  Globe,
  Zap
} from "lucide-react"

const services = [
  {
    icon: Store,
    title: "Retail Technology",
    description: "Modern POS systems and inventory management solutions for businesses of all sizes.",
  },
  {
    icon: CreditCard,
    title: "Payment Solutions",
    description: "Secure, seamless payment processing integrated with local and international providers.",
  },
  {
    icon: Headphones,
    title: "24/7 Support Center",
    description: "Round-the-clock technical support and customer service excellence.",
  },
  {
    icon: Wifi,
    title: "Connectivity Solutions",
    description: "Enterprise-grade internet and networking infrastructure for businesses.",
  },
  {
    icon: Monitor,
    title: "Digital Signage",
    description: "Smart display systems for advertising, information, and engagement.",
  },
  {
    icon: Smartphone,
    title: "Mobile Solutions",
    description: "Custom mobile applications and USSD services for wider reach.",
  },
]

const stats = [
  { value: "99.9%", label: "Uptime" },
  { value: "< 2s", label: "Response Time" },
  { value: "24/7", label: "Support" },
  { value: "100+", label: "Integrations" },
]

export function CommunicationsHubSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="communications-hub" className="py-24 md:py-32 relative overflow-hidden" ref={ref}>
      <div className="container mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-sm font-medium text-emerald-light uppercase tracking-widest mb-4 block">
            AMGT Communications Hub
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold mb-6 text-balance">
            Digital Infrastructure
            <br />
            <span className="text-gradient">& Business Solutions</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Comprehensive retail technology, payment processing, and communication 
            infrastructure powering businesses across Africa.
          </p>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16"
        >
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="text-center p-4 glass rounded-xl"
            >
              <div className="text-2xl md:text-3xl font-heading font-bold text-emerald-light mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Main content */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left - Hub visualization */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-1"
          >
            <div className="glass-strong rounded-3xl p-8 h-full relative overflow-hidden">
              {/* Background pattern */}
              <div className="absolute inset-0 cyber-grid opacity-30" />
              
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-emerald/20 flex items-center justify-center mb-6">
                  <Globe className="w-8 h-8 text-emerald-light" />
                </div>
                
                <h3 className="font-heading font-bold text-xl mb-4">
                  Connected Infrastructure
                </h3>
                
                <p className="text-muted-foreground mb-8">
                  A unified platform connecting retail operations, payment systems, 
                  and customer communications into one seamless ecosystem.
                </p>

                {/* Visual representation */}
                <div className="relative h-48">
                  {/* Central hub */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="w-16 h-16 rounded-full bg-emerald/20 flex items-center justify-center"
                    >
                      <Zap className="w-8 h-8 text-emerald-light" />
                    </motion.div>
                  </div>

                  {/* Orbiting nodes */}
                  {[0, 60, 120, 180, 240, 300].map((angle, i) => (
                    <motion.div
                      key={angle}
                      initial={{ opacity: 0 }}
                      animate={isInView ? { opacity: 1 } : {}}
                      transition={{ delay: 0.5 + i * 0.1 }}
                      className="absolute w-8 h-8 rounded-full bg-lime/20 flex items-center justify-center"
                      style={{
                        top: `${50 + 40 * Math.sin((angle * Math.PI) / 180)}%`,
                        left: `${50 + 40 * Math.cos((angle * Math.PI) / 180)}%`,
                        transform: 'translate(-50%, -50%)',
                      }}
                    >
                      <div className="w-2 h-2 rounded-full bg-lime" />
                    </motion.div>
                  ))}

                  {/* Connection lines */}
                  <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
                    {[0, 60, 120, 180, 240, 300].map((angle, i) => (
                      <motion.line
                        key={angle}
                        x1="50"
                        y1="50"
                        x2={50 + 35 * Math.cos((angle * Math.PI) / 180)}
                        y2={50 + 35 * Math.sin((angle * Math.PI) / 180)}
                        stroke="url(#hub-gradient)"
                        strokeWidth="0.5"
                        initial={{ pathLength: 0 }}
                        animate={isInView ? { pathLength: 1 } : {}}
                        transition={{ duration: 0.8, delay: 0.6 + i * 0.1 }}
                      />
                    ))}
                    <defs>
                      <linearGradient id="hub-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#059669" stopOpacity="0.5" />
                        <stop offset="100%" stopColor="#84cc16" stopOpacity="0.5" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right - Services grid */}
          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                className="group"
              >
                <div className="h-full p-6 glass rounded-2xl hover:bg-white/10 transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-emerald/10 flex items-center justify-center mb-4 group-hover:bg-emerald/20 transition-colors">
                    <service.icon className="w-6 h-6 text-emerald-light" />
                  </div>
                  <h3 className="font-heading font-semibold mb-2 group-hover:text-lime transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 glass text-foreground font-heading font-semibold rounded-full hover:bg-white/10 transition-all duration-300"
          >
            Learn About Business Solutions
            <Globe className="w-4 h-4" />
          </a>
        </motion.div>
      </div>

      {/* Background */}
      <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none" />
    </section>
  )
}
