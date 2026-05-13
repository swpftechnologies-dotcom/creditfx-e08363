"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Mail, MapPin, Phone, Send, MessageCircle, Globe, ArrowUpRight } from "lucide-react"

const contactInfo = [
  {
    icon: Mail,
    label: "Email Us",
    value: "hello@amgt.tech",
    href: "mailto:hello@amgt.tech",
  },
  {
    icon: Phone,
    label: "Call Us",
    value: "+234 XXX XXX XXXX",
    href: "tel:+234XXXXXXXXXX",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Lagos, Nigeria",
    href: "#",
  },
  {
    icon: Globe,
    label: "Website",
    value: "amgt.tech",
    href: "https://amgt.tech",
  },
]

const projectTypes = [
  "AI Development",
  "Web/App Engineering",
  "Cybersecurity",
  "UI/UX Design",
  "Cloud Infrastructure",
  "AgroTech",
  "Business Solutions",
  "Other",
]

const socialLinks = [
  { label: "Twitter", icon: "X", href: "#" },
  { label: "LinkedIn", icon: "Li", href: "#" },
  { label: "Instagram", icon: "Ig", href: "#" },
  { label: "GitHub", icon: "Gh", href: "#" },
]

export function ContactSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    projectType: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
    setFormState({ name: "", email: "", projectType: "", message: "" })
    
    setTimeout(() => setIsSubmitted(false), 5000)
  }

  return (
    <section id="contact" className="py-24 md:py-32 relative overflow-hidden" ref={ref}>
      <div className="container mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-sm font-medium text-lime uppercase tracking-widest mb-4 block">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold mb-6 text-balance">
            Let&apos;s Build Something
            <br />
            <span className="text-gradient">Extraordinary Together</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Ready to transform your vision into reality? Reach out and let&apos;s 
            discuss how AMGT can help you achieve your goals.
          </p>
        </motion.div>

        {/* Split-screen layout */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto">
          {/* Left side - Contact info and visuals */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Map visualization placeholder */}
            <div className="glass-strong rounded-3xl p-6 relative overflow-hidden h-64 lg:h-80">
              <div className="absolute inset-0 cyber-grid opacity-20" />
              
              {/* Stylized map visual */}
              <div className="relative h-full flex items-center justify-center">
                <div className="relative">
                  {/* Africa shape abstraction */}
                  <svg 
                    viewBox="0 0 200 200" 
                    className="w-48 h-48 opacity-30"
                  >
                    <defs>
                      <linearGradient id="africa-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#059669" />
                        <stop offset="100%" stopColor="#84cc16" />
                      </linearGradient>
                    </defs>
                    <ellipse cx="100" cy="90" rx="50" ry="60" fill="url(#africa-gradient)" opacity="0.3" />
                    <ellipse cx="100" cy="130" rx="35" ry="50" fill="url(#africa-gradient)" opacity="0.3" />
                  </svg>
                  
                  {/* Location pin */}
                  <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute top-1/3 left-1/2 -translate-x-1/2"
                  >
                    <div className="relative">
                      <div className="w-4 h-4 rounded-full bg-lime animate-ping absolute" />
                      <div className="w-4 h-4 rounded-full bg-lime relative z-10" />
                    </div>
                  </motion.div>
                </div>
                
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-sm text-muted-foreground">
                    Headquartered in <span className="text-lime font-medium">Lagos, Nigeria</span>
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Serving clients globally
                  </p>
                </div>
              </div>
            </div>

            {/* Contact cards */}
            <div className="grid grid-cols-2 gap-4">
              {contactInfo.map((item, index) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  className="flex flex-col p-4 glass rounded-xl hover:bg-white/10 transition-all duration-300 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-emerald/20 flex items-center justify-center mb-3 group-hover:bg-lime/20 transition-colors">
                    <item.icon className="w-5 h-5 text-lime" />
                  </div>
                  <span className="text-xs text-muted-foreground">{item.label}</span>
                  <span className="text-sm font-medium group-hover:text-lime transition-colors truncate">
                    {item.value}
                  </span>
                </motion.a>
              ))}
            </div>

            {/* WhatsApp CTA */}
            <motion.a
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 }}
              href="https://wa.me/234XXXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 p-4 bg-emerald text-white font-heading font-semibold rounded-xl hover:bg-emerald-light transition-all duration-300 glow-emerald"
            >
              <MessageCircle className="w-5 h-5" />
              Chat on WhatsApp
              <ArrowUpRight className="w-4 h-4" />
            </motion.a>

            {/* Social links */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">Follow us:</span>
              <div className="flex gap-2">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className="w-10 h-10 rounded-lg glass flex items-center justify-center text-muted-foreground hover:text-lime hover:bg-white/10 transition-all duration-300"
                  >
                    <span className="sr-only">{social.label}</span>
                    <span className="text-xs font-bold">{social.icon}</span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right side - Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <form onSubmit={handleSubmit} className="glass-strong rounded-3xl p-8">
              <h3 className="font-heading font-semibold text-xl mb-6">
                Send us a message
              </h3>
              
              <div className="grid sm:grid-cols-2 gap-5 mb-5">
                <div>
                  <label className="block text-sm font-medium mb-2">Name</label>
                  <input
                    type="text"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    required
                    placeholder="Your name"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-lime/50 focus:bg-white/10 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    required
                    placeholder="you@example.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-lime/50 focus:bg-white/10 transition-all"
                  />
                </div>
              </div>

              <div className="mb-5">
                <label className="block text-sm font-medium mb-2">Project Type</label>
                <select
                  value={formState.projectType}
                  onChange={(e) => setFormState({ ...formState, projectType: e.target.value })}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-lime/50 focus:bg-white/10 transition-all appearance-none cursor-pointer"
                >
                  <option value="" disabled>
                    Select project type
                  </option>
                  {projectTypes.map((type) => (
                    <option key={type} value={type} className="bg-background text-foreground">
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">Message</label>
                <textarea
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  required
                  rows={5}
                  placeholder="Tell us about your project..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-lime/50 focus:bg-white/10 transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-lime text-accent-foreground font-heading font-semibold rounded-xl hover:bg-lime-glow transition-all duration-300 glow-lime flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-accent-foreground/30 border-t-accent-foreground rounded-full animate-spin" />
                    Sending...
                  </>
                ) : isSubmitted ? (
                  <>
                    Message Sent Successfully!
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>

              {isSubmitted && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center text-sm text-emerald-light mt-4"
                >
                  Thank you! We&apos;ll get back to you soon.
                </motion.p>
              )}
            </form>
          </motion.div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-emerald/30 to-transparent" />
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-emerald/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-72 h-72 bg-lime/5 rounded-full blur-[150px] pointer-events-none" />
    </section>
  )
}
