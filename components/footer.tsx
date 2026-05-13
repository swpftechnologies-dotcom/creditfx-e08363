"use client"

import { motion } from "framer-motion"
import { AMGTLogo } from "./amgt-logo"
import { ArrowUpRight, ArrowRight, Send } from "lucide-react"
import { useState } from "react"

const footerLinks = {
  company: [
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Ecosystem", href: "#ecosystem" },
    { label: "Projects", href: "#projects" },
    { label: "Careers", href: "#talent-hub" },
  ],
  ecosystem: [
    { label: "AMGT Core", href: "#ecosystem" },
    { label: "SW4PF Technologies", href: "#ecosystem" },
    { label: "OTC", href: "#ecosystem" },
    { label: "CREDITREPAIR.NET2", href: "#ecosystem" },
    { label: "Communications Hub", href: "#communications-hub" },
  ],
  resources: [
    { label: "Blog", href: "#" },
    { label: "Documentation", href: "#" },
    { label: "Case Studies", href: "#" },
    { label: "API", href: "#" },
  ],
  legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Cookie Policy", href: "#" },
  ],
}

const socialLinks = [
  { label: "Twitter", href: "#", icon: "X" },
  { label: "LinkedIn", href: "#", icon: "Li" },
  { label: "Instagram", href: "#", icon: "Ig" },
  { label: "GitHub", href: "#", icon: "Gh" },
]

export function Footer() {
  const [email, setEmail] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setIsSubmitted(true)
      setEmail("")
      setTimeout(() => setIsSubmitted(false), 3000)
    }
  }

  return (
    <footer className="relative pt-20 pb-8">
      {/* Top CTA section */}
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-strong rounded-3xl p-8 md:p-12 mb-16 relative overflow-hidden"
        >
          {/* Background pattern */}
          <div className="absolute inset-0 african-pattern opacity-10" />
          
          <div className="relative grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-heading font-bold mb-4 text-balance">
                Ready to transform your
                <br />
                <span className="text-gradient">digital future?</span>
              </h3>
              <p className="text-muted-foreground">
                Join the ecosystem shaping Africa&apos;s technological landscape.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 md:justify-end">
              <a
                href="#contact"
                className="px-6 py-3 bg-lime text-accent-foreground font-heading font-semibold rounded-full hover:bg-lime-glow transition-all duration-300 glow-lime text-center flex items-center justify-center gap-2"
              >
                Start a Project
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#ecosystem"
                className="px-6 py-3 glass text-foreground font-heading font-semibold rounded-full hover:bg-white/10 transition-all duration-300 text-center"
              >
                Explore Ecosystem
              </a>
            </div>
          </div>
        </motion.div>

        {/* Main footer content */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 mb-16">
          {/* Brand column */}
          <div className="col-span-2">
            <a href="#" className="flex items-center gap-3 mb-6 group">
              <AMGTLogo className="h-10 w-10 group-hover:scale-105 transition-transform" />
              <div>
                <span className="font-heading font-bold text-lg tracking-tight block">AMGT</span>
                <span className="text-[10px] text-muted-foreground tracking-wider uppercase">Global Technology</span>
              </div>
            </a>
            <p className="text-sm text-muted-foreground mb-6 max-w-xs">
              Engineering Africa&apos;s intelligent future through AI, software 
              engineering, and innovative digital ecosystems.
            </p>
            
            {/* Newsletter */}
            <div className="mb-6">
              <p className="text-sm font-medium mb-3">Stay Updated</p>
              <form onSubmit={handleSubmit} className="flex gap-2">
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-lime/50 transition-colors min-w-0"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-lime text-accent-foreground font-medium rounded-lg hover:bg-lime-glow transition-colors shrink-0"
                >
                  {isSubmitted ? "Joined!" : <Send className="w-4 h-4" />}
                </button>
              </form>
            </div>

            {/* Social links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-9 h-9 rounded-lg glass flex items-center justify-center text-muted-foreground hover:text-lime hover:bg-white/10 transition-all duration-300"
                >
                  <span className="sr-only">{social.label}</span>
                  <span className="text-xs font-bold">{social.icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Links columns */}
          <div>
            <h4 className="font-heading font-semibold mb-4 text-sm">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-lime transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold mb-4 text-sm">Ecosystem</h4>
            <ul className="space-y-3">
              {footerLinks.ecosystem.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-lime transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold mb-4 text-sm">Resources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-lime transition-colors flex items-center gap-1"
                  >
                    {link.label}
                    <ArrowUpRight className="w-3 h-3 opacity-50" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold mb-4 text-sm">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-lime transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground text-center md:text-left">
            &copy; {new Date().getFullYear()} AGROMETRICS GLOBAL TECHNOLOGY. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Designed & Built by</span>
            <span className="text-lime font-heading font-semibold">AMGT</span>
            <span className="text-xs">in Africa</span>
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-emerald/5 rounded-full blur-[200px] pointer-events-none" />
    </footer>
  )
}
