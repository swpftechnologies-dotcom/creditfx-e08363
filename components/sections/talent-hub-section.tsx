"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { 
  Users, 
  Rocket, 
  Award, 
  Lightbulb,
  Code2,
  GraduationCap,
  Handshake,
  ArrowRight
} from "lucide-react"

const skills = [
  { name: "AI/ML", level: 95 },
  { name: "Full-Stack Dev", level: 90 },
  { name: "Cybersecurity", level: 88 },
  { name: "Cloud & DevOps", level: 85 },
  { name: "UI/UX Design", level: 92 },
  { name: "Data Science", level: 87 },
]

const communityStats = [
  { value: "10", label: "Team Members", icon: Users },
  { value: "5+", label: "Active Projects", icon: Rocket },
  { value: "4", label: "Ecosystem Brands", icon: Lightbulb },
  { value: "Growing", label: "Community", icon: Award },
]

const opportunities = [
  {
    title: "Innovation Fellowship",
    description: "12-month program for exceptional African tech talent to build groundbreaking solutions.",
    type: "Fellowship",
    icon: GraduationCap,
  },
  {
    title: "Developer Residency",
    description: "Intensive hands-on experience working alongside our senior engineering teams.",
    type: "Program",
    icon: Code2,
  },
  {
    title: "Partner Program",
    description: "Collaborate with AMGT on cutting-edge projects and access our technology ecosystem.",
    type: "Partnership",
    icon: Handshake,
  },
]

export function TalentHubSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="talent-hub" className="py-24 md:py-32 relative overflow-hidden" ref={ref}>
      <div className="container mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-sm font-medium text-lime uppercase tracking-widest mb-4 block">
            Talent Hub
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold mb-6 text-balance">
            Building Africa&apos;s
            <br />
            <span className="text-gradient">Tech Talent Pipeline</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Empowering the next generation of African innovators through mentorship, 
            collaboration, and real-world technology experiences.
          </p>
        </motion.div>

        {/* Community stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {communityStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              className="text-center p-6 glass rounded-2xl group hover:bg-white/10 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-lime/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-lime/20 transition-colors">
                <stat.icon className="w-6 h-6 text-lime" />
              </div>
              <div className="text-3xl font-heading font-bold text-gradient mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left - Skills & Innovation */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="glass-strong rounded-3xl p-8">
              <h3 className="font-heading font-semibold text-xl mb-6 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald/20 flex items-center justify-center">
                  <Code2 className="w-5 h-5 text-emerald-light" />
                </div>
                Ecosystem Skill Badges
              </h3>
              
              <div className="space-y-5">
                {skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">{skill.name}</span>
                      <span className="text-sm text-lime">{skill.level}%</span>
                    </div>
                    <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 1, delay: 0.6 + index * 0.1 }}
                        className="h-full bg-gradient-to-r from-emerald to-lime rounded-full"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Collaboration graphic */}
              <div className="mt-8 p-6 glass rounded-2xl">
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex -space-x-2">
                    {[1,2,3,4,5].map((i) => (
                      <div
                        key={i}
                        className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald/40 to-lime/40 border-2 border-background flex items-center justify-center text-xs font-bold"
                      >
                        {String.fromCharCode(64 + i)}
                      </div>
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">Join us!</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Join a thriving community of innovators, developers, designers, 
                  and entrepreneurs shaping Africa&apos;s tech future.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right - Opportunities */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="space-y-4"
          >
            <h3 className="font-heading font-semibold text-xl mb-6">
              Join Our Programs
            </h3>
            
            {opportunities.map((opp, index) => (
              <motion.div
                key={opp.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                className="group"
              >
                <a 
                  href="#contact"
                  className="flex gap-4 p-6 glass rounded-2xl hover:bg-white/10 transition-all duration-300"
                >
                  <div className="w-14 h-14 rounded-xl bg-emerald/10 flex items-center justify-center shrink-0 group-hover:bg-lime/20 transition-colors">
                    <opp.icon className="w-7 h-7 text-lime" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-heading font-semibold group-hover:text-lime transition-colors">
                        {opp.title}
                      </h4>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-lime/10 text-lime">
                        {opp.type}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {opp.description}
                    </p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-lime group-hover:translate-x-1 transition-all self-center" />
                </a>
              </motion.div>
            ))}

            {/* Apply CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.9 }}
              className="pt-4"
            >
              <a
                href="#contact"
                className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-lime text-accent-foreground font-heading font-semibold rounded-full hover:bg-lime-glow transition-all duration-300 glow-lime"
              >
                Apply to Talent Hub
                <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-lime/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald/5 rounded-full blur-[150px] pointer-events-none" />
    </section>
  )
}
