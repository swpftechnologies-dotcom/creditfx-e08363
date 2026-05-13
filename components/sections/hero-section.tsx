"use client"

import { motion } from "framer-motion"
import { ArrowRight, ChevronDown, Cpu, Shield, Leaf, Code, Users, Satellite } from "lucide-react"
import { AMGTLogo } from "../amgt-logo"

const heroTags = [
  { label: "Agriculture", icon: Leaf, color: "emerald" },
  { label: "AI Systems", icon: Cpu, color: "lime" },
  { label: "Cybersecurity", icon: Shield, color: "emerald" },
  { label: "Software Engineering", icon: Code, color: "lime" },
  { label: "Youth Empowerment", icon: Users, color: "emerald" },
]

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Enhanced background elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-emerald/10 opacity-30" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-emerald/10 opacity-40" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-lime/10 opacity-50" />
        {/* African pattern overlay */}
        <div className="absolute inset-0 african-pattern opacity-30" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Split-screen layout */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[80vh]">
          {/* Left side - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 mb-8 glass rounded-full"
            >
              <span className="w-2 h-2 rounded-full bg-lime animate-pulse" />
              <span className="text-sm text-muted-foreground">
                Building the Future of African Technology
              </span>
            </motion.div>

            {/* Main heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-bold tracking-tight mb-6 text-balance"
            >
              <span className="text-foreground">Engineering Africa&apos;s</span>
              <br />
              <span className="text-gradient">Intelligent Future</span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg sm:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-10 text-balance"
            >
              AI systems, software engineering, cybersecurity, agro innovation, and 
              scalable digital ecosystems designed for global impact.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <a
                href="#ecosystem"
                className="group w-full sm:w-auto px-8 py-4 bg-lime text-accent-foreground font-heading font-semibold rounded-full hover:bg-lime-glow transition-all duration-300 glow-lime flex items-center justify-center gap-2"
              >
                Explore Ecosystem
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#contact"
                className="w-full sm:w-auto px-8 py-4 glass text-foreground font-heading font-semibold rounded-full hover:bg-white/10 transition-all duration-300 flex items-center justify-center gap-2"
              >
                Build With AMGT
              </a>
            </motion.div>

            {/* Animated tags */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-12 flex flex-wrap justify-center lg:justify-start gap-3"
            >
              {heroTags.map((tag, index) => (
                <motion.div
                  key={tag.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 cursor-default ${
                    tag.color === "lime" 
                      ? "bg-lime/10 text-lime border border-lime/20 hover:bg-lime/20" 
                      : "bg-emerald/10 text-emerald-light border border-emerald/20 hover:bg-emerald/20"
                  }`}
                >
                  <tag.icon className="w-4 h-4" />
                  {tag.label}
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right side - Futuristic visualization */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative hidden lg:block"
          >
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              {/* Central hub */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                  className="w-80 h-80 rounded-full border border-emerald/20"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
                  className="absolute w-60 h-60 rounded-full border border-lime/20"
                />
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                  className="absolute w-40 h-40 rounded-full border border-emerald/30"
                />
              </div>

              {/* Central logo */}
              <div className="absolute inset-0 flex items-center justify-center z-10">
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="relative"
                >
                  <div className="absolute inset-0 w-24 h-24 rounded-full bg-emerald/20 blur-2xl animate-glow-pulse" />
                  <div className="w-24 h-24 glass-strong rounded-full flex items-center justify-center">
                    <AMGTLogo className="w-14 h-14" />
                  </div>
                </motion.div>
              </div>

              {/* Floating elements - Smart Agriculture */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute top-0 right-8 p-4 glass-strong rounded-2xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald/20 flex items-center justify-center">
                    <Leaf className="w-5 h-5 text-emerald-light" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Smart Farming</p>
                    <p className="text-sm font-heading font-semibold text-emerald-light">+42% Yield</p>
                  </div>
                </div>
              </motion.div>

              {/* AI Dashboard element */}
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, delay: 0.5 }}
                className="absolute bottom-8 left-0 p-4 glass-strong rounded-2xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-lime/20 flex items-center justify-center">
                    <Cpu className="w-5 h-5 text-lime" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">AI Processing</p>
                    <p className="text-sm font-heading font-semibold text-lime">Real-time</p>
                  </div>
                </div>
              </motion.div>

              {/* Cybersecurity HUD element */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, delay: 1 }}
                className="absolute top-1/3 -left-4 p-4 glass-strong rounded-2xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald/20 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-emerald-light" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Security Status</p>
                    <p className="text-sm font-heading font-semibold text-emerald-light">Protected</p>
                  </div>
                </div>
              </motion.div>

              {/* Satellite/Drone element */}
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, delay: 1.5 }}
                className="absolute bottom-1/4 right-0 p-4 glass-strong rounded-2xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-lime/20 flex items-center justify-center">
                    <Satellite className="w-5 h-5 text-lime" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Drone Fleet</p>
                    <p className="text-sm font-heading font-semibold text-lime">12 Active</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-12 lg:mt-0 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12 glass-strong rounded-2xl p-6 lg:p-8"
        >
          {[
            { value: "5+", label: "Ecosystem Brands" },
            { value: "AI", label: "First Approach" },
            { value: "50+", label: "Projects Delivered" },
            { value: "Global", label: "Vision & Reach" },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.8 + index * 0.1 }}
              className="text-center"
            >
              <div className="text-2xl sm:text-3xl font-heading font-bold text-gradient mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.a
          href="#about"
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <ChevronDown className="w-5 h-5" />
        </motion.a>
      </motion.div>
    </section>
  )
}
