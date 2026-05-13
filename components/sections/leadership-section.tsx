"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Quote, Linkedin, Twitter, ArrowUpRight } from "lucide-react"

const leadership = [
  {
    name: "CEO & Founder",
    title: "Visionary Leader",
    role: "Chief Executive Officer",
    image: null, // Placeholder for actual image
    initials: "CEO",
    bio: "A visionary entrepreneur dedicated to building Africa's technological future through innovation, integrity, and impact-driven solutions.",
    quote: "We're not just building technology—we're engineering Africa's digital destiny. Every line of code, every system we create, is a step toward empowering communities and transforming lives.",
    socials: {
      linkedin: "#",
      twitter: "#",
    },
  },
]

const coreValues = [
  { title: "Innovation First", description: "Pushing boundaries with cutting-edge solutions" },
  { title: "African Excellence", description: "Showcasing world-class talent from Africa" },
  { title: "Integrity Always", description: "Building trust through transparent practices" },
  { title: "Impact Driven", description: "Creating technology that transforms lives" },
]

export function LeadershipSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="leadership" className="py-24 md:py-32 relative overflow-hidden" ref={ref}>
      <div className="container mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-sm font-medium text-[#D4AF37] uppercase tracking-widest mb-4 block">
            Leadership
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold mb-6 text-balance">
            Visionary Leadership
            <br />
            <span className="text-gradient-gold">Driving Innovation</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Meet the leadership team steering AMGT towards becoming Africa&apos;s 
            premier technology ecosystem.
          </p>
        </motion.div>

        {/* Founder spotlight */}
        {leadership.map((leader, index) => (
          <motion.div
            key={leader.name}
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-5xl mx-auto mb-16"
          >
            <div className="grid lg:grid-cols-5 gap-8 items-center">
              {/* Image/Avatar column */}
              <div className="lg:col-span-2">
                <div className="relative aspect-[4/5] max-w-sm mx-auto">
                  {/* Decorative frame */}
                  <div className="absolute inset-0 rounded-3xl border-2 border-[#D4AF37]/30 transform rotate-3" />
                  <div className="absolute inset-0 rounded-3xl border-2 border-emerald/30 transform -rotate-3" />
                  
                  {/* Main card */}
                  <div className="relative h-full glass-strong rounded-3xl overflow-hidden">
                    {/* Gradient background */}
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald/20 via-transparent to-[#D4AF37]/20" />
                    
                    {/* Placeholder avatar */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-32 h-32 rounded-full bg-gradient-to-br from-emerald to-lime flex items-center justify-center">
                        <span className="text-4xl font-heading font-bold text-background">
                          {leader.initials}
                        </span>
                      </div>
                    </div>

                    {/* Bottom info bar */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background/90 to-transparent">
                      <h3 className="font-heading font-bold text-xl mb-1">{leader.name}</h3>
                      <p className="text-sm text-[#D4AF37]">{leader.role}</p>
                    </div>
                  </div>

                  {/* Social links */}
                  <div className="absolute -right-4 top-1/2 -translate-y-1/2 flex flex-col gap-2">
                    <a
                      href={leader.socials.linkedin}
                      className="w-10 h-10 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-[#D4AF37] hover:bg-white/10 transition-all"
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                    <a
                      href={leader.socials.twitter}
                      className="w-10 h-10 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-[#D4AF37] hover:bg-white/10 transition-all"
                    >
                      <Twitter className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Content column */}
              <div className="lg:col-span-3 space-y-6">
                <div className="glass-gold rounded-2xl p-8">
                  <Quote className="w-10 h-10 text-[#D4AF37] mb-4" />
                  <blockquote className="text-xl md:text-2xl font-heading font-medium leading-relaxed mb-4 text-balance">
                    &ldquo;{leader.quote}&rdquo;
                  </blockquote>
                  <cite className="text-sm text-muted-foreground not-italic">
                    — {leader.name}, {leader.role}
                  </cite>
                </div>

                <p className="text-muted-foreground leading-relaxed">
                  {leader.bio}
                </p>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-[#D4AF37] hover:text-[#F4D57E] transition-colors font-medium"
                >
                  Connect with Leadership
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        ))}

        {/* Core values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="text-center font-heading font-semibold text-xl mb-8">
            Our Core Values
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {coreValues.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                className="text-center p-6 glass rounded-2xl hover:bg-white/10 transition-all duration-300 group"
              >
                <div className="w-3 h-3 rounded-full bg-gradient-to-r from-emerald to-[#D4AF37] mx-auto mb-4" />
                <h4 className="font-heading font-semibold mb-2 group-hover:text-[#D4AF37] transition-colors">
                  {value.title}
                </h4>
                <p className="text-sm text-muted-foreground">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-1/3 right-0 w-72 h-72 bg-[#D4AF37]/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/3 left-0 w-72 h-72 bg-emerald/5 rounded-full blur-[150px] pointer-events-none" />
    </section>
  )
}
