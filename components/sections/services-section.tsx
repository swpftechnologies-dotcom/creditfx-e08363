"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import {
  Brain,
  Code2,
  Shield,
  Palette,
  Cloud,
  Sprout,
  Settings,
  Sparkles,
  ArrowRight,
} from "lucide-react"

const services = [
  {
    icon: Brain,
    title: "AI Development",
    description:
      "Custom AI solutions including machine learning models, natural language processing, computer vision, and predictive analytics systems.",
    gradient: "from-emerald to-emerald-light",
    features: ["Machine Learning", "NLP", "Computer Vision"],
  },
  {
    icon: Code2,
    title: "Web & App Engineering",
    description:
      "Full-stack development of scalable web applications, mobile apps, and enterprise software using modern architectures.",
    gradient: "from-emerald-light to-lime",
    features: ["React/Next.js", "Mobile Apps", "APIs"],
  },
  {
    icon: Shield,
    title: "Cybersecurity Solutions",
    description:
      "Comprehensive security audits, penetration testing, threat intelligence, and secure infrastructure design.",
    gradient: "from-lime to-emerald",
    features: ["Pen Testing", "Security Audits", "Threat Intel"],
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description:
      "Human-centered design for digital products, including research, wireframing, prototyping, and design systems.",
    gradient: "from-emerald to-lime",
    features: ["User Research", "Prototyping", "Design Systems"],
  },
  {
    icon: Cloud,
    title: "Cloud Infrastructure",
    description:
      "Cloud architecture, DevOps automation, serverless solutions, and infrastructure optimization across major providers.",
    gradient: "from-lime to-emerald-light",
    features: ["AWS/GCP", "DevOps", "Serverless"],
  },
  {
    icon: Sprout,
    title: "AgroTech Systems",
    description:
      "Smart agriculture solutions including IoT sensors, crop monitoring, supply chain tracking, and precision farming.",
    gradient: "from-emerald-light to-emerald",
    features: ["IoT Sensors", "Crop Monitoring", "Supply Chain"],
  },
  {
    icon: Settings,
    title: "Automation & Data",
    description:
      "Business process automation, data pipelines, analytics dashboards, and intelligent workflow systems.",
    gradient: "from-emerald to-emerald-light",
    features: ["Data Pipelines", "Analytics", "Workflows"],
  },
  {
    icon: Sparkles,
    title: "Branding & Identity",
    description:
      "Strategic brand development, visual identity systems, digital marketing, and creative direction for tech ventures.",
    gradient: "from-emerald-light to-lime",
    features: ["Brand Strategy", "Visual Identity", "Marketing"],
  },
]

export function ServicesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="services" className="py-24 md:py-32 relative" ref={ref}>
      <div className="container mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-sm font-medium text-lime uppercase tracking-widest mb-4 block">
            Our Services
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold mb-6 text-balance">
            Comprehensive Technology
            <br />
            <span className="text-gradient">Solutions & Services</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            From AI development to agricultural technology, we deliver end-to-end 
            solutions that drive innovation and create lasting impact.
          </p>
        </motion.div>

        {/* Services grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group relative"
            >
              <div className="h-full p-6 glass rounded-2xl hover:bg-white/10 transition-all duration-500 cursor-pointer flex flex-col">
                {/* Gradient border on hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-xl from-emerald/20 to-lime/20" />
                
                {/* Icon */}
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="w-7 h-7 text-background" />
                </div>

                {/* Content */}
                <h3 className="text-lg font-heading font-semibold mb-3 group-hover:text-lime transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
                  {service.description}
                </p>

                {/* Feature tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {service.features.map((feature) => (
                    <span
                      key={feature}
                      className="text-[10px] px-2 py-1 rounded-full bg-white/5 text-muted-foreground"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Hover arrow */}
                <div className="flex items-center gap-2 text-sm text-lime opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  <span>Learn more</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 glass text-foreground font-heading font-semibold rounded-full hover:bg-white/10 transition-all duration-300 group"
          >
            Discuss Your Project
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>

      {/* Background elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald/5 rounded-full blur-[128px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-lime/5 rounded-full blur-[128px] pointer-events-none" />
      
      {/* Agro-tech overlay pattern */}
      <div className="absolute inset-0 african-pattern opacity-10 pointer-events-none" />
    </section>
  )
}
