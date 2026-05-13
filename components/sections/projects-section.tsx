"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { ExternalLink, ArrowUpRight } from "lucide-react"

const projects = [
  {
    title: "AI Intelligence Dashboard",
    category: "Artificial Intelligence",
    description:
      "A comprehensive AI-powered analytics dashboard providing real-time insights, predictive modeling, and intelligent decision support for enterprise clients.",
    tags: ["Machine Learning", "Analytics", "Real-time"],
    gradient: "from-emerald via-emerald-light to-lime",
    featured: true,
  },
  {
    title: "Smart Agro Monitoring",
    category: "AgroTech",
    description:
      "IoT-enabled agricultural monitoring system with satellite imagery integration, soil analysis, and automated irrigation controls.",
    tags: ["IoT", "Agriculture", "Automation"],
    gradient: "from-lime via-emerald to-emerald-light",
    featured: false,
  },
  {
    title: "Cyber Intelligence Platform",
    category: "Cybersecurity",
    description:
      "Advanced threat detection and response platform using AI to identify vulnerabilities and protect critical infrastructure.",
    tags: ["Security", "AI", "Threat Detection"],
    gradient: "from-emerald-light via-lime to-emerald",
    featured: false,
  },
  {
    title: "Credit Intelligence App",
    category: "FinTech",
    description:
      "AI-driven credit scoring and financial health monitoring application helping users improve their financial standing.",
    tags: ["FinTech", "Credit", "Mobile"],
    gradient: "from-lime via-emerald-light to-emerald",
    featured: false,
  },
  {
    title: "OTC Digital Experience",
    category: "Fashion Tech",
    description:
      "Immersive digital brand experience for Only The Chosen fashion label featuring AR try-ons and personalized styling.",
    tags: ["Fashion", "AR", "E-commerce"],
    gradient: "from-emerald via-lime to-emerald-light",
    featured: false,
  },
]

export function ProjectsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="projects" className="py-24 md:py-32 relative" ref={ref}>
      <div className="container mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16"
        >
          <div>
            <span className="text-sm font-medium text-lime uppercase tracking-widest mb-4 block">
              Featured Projects
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-balance">
              Transformative Solutions
              <br />
              <span className="text-gradient">In Action</span>
            </h2>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-lime transition-colors"
          >
            <span>View all projects</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </motion.div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group relative ${
                project.featured ? "md:col-span-2 lg:col-span-2" : ""
              }`}
            >
              <div className="h-full glass rounded-2xl overflow-hidden hover:bg-white/10 transition-all duration-500">
                {/* Project visual placeholder */}
                <div className={`h-48 ${project.featured ? "md:h-64" : ""} bg-gradient-to-br ${project.gradient} opacity-20 relative overflow-hidden`}>
                  {/* Animated grid pattern */}
                  <div className="absolute inset-0 cyber-grid opacity-30" />
                  
                  {/* Floating elements */}
                  <motion.div
                    className="absolute top-1/4 left-1/4 w-16 h-16 rounded-lg border border-white/20"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  />
                  <motion.div
                    className="absolute bottom-1/4 right-1/4 w-12 h-12 rounded-full border border-white/20"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  />
                  
                  {/* Category badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1.5 glass text-xs font-medium rounded-full">
                      {project.category}
                    </span>
                  </div>
                  
                  {/* External link */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-xl flex items-center justify-center">
                      <ExternalLink className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-heading font-bold mb-3 group-hover:text-lime transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 line-clamp-2">
                    {project.description}
                  </p>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 bg-white/5 text-xs text-muted-foreground rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
