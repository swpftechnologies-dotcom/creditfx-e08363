"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { MessageCircle, Sparkles, Send, Bot } from "lucide-react"

const sampleResponses = [
  "AMGT builds AI-powered systems, software solutions, and agricultural technology for businesses across Africa and globally.",
  "Our ecosystem includes AMGT Core, OTC fashion, CREDITREPAIR.NET2, SW4PF Technologies, and upcoming AI products.",
  "We offer AI development, web engineering, cybersecurity, UI/UX design, cloud infrastructure, and AgroTech solutions.",
  "Contact us through our website form, email at hello@amgt.tech, or connect via WhatsApp for immediate assistance.",
]

export function AIAssistantSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [messages, setMessages] = useState([
    { type: "bot", text: "Hello! I'm AMGT Intelligence. How can I help you learn about our ecosystem today?" },
  ])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)

  const handleSend = () => {
    if (!input.trim()) return

    setMessages((prev) => [...prev, { type: "user", text: input }])
    setInput("")
    setIsTyping(true)

    setTimeout(() => {
      setIsTyping(false)
      const randomResponse = sampleResponses[Math.floor(Math.random() * sampleResponses.length)]
      setMessages((prev) => [...prev, { type: "bot", text: randomResponse }])
    }, 1500)
  }

  return (
    <section className="py-24 md:py-32 relative" ref={ref}>
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald to-lime flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-background" />
              </div>
              <span className="text-sm font-medium text-lime uppercase tracking-widest">
                AMGT Intelligence
              </span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold mb-6 text-balance">
              Your AI-Powered
              <br />
              <span className="text-gradient">Technology Partner</span>
            </h2>
            
            <p className="text-lg text-muted-foreground mb-8">
              Experience the future of customer engagement with AMGT Intelligence—
              our AI assistant designed to help you navigate our ecosystem, understand 
              our services, and find the solutions you need.
            </p>

            <div className="flex flex-wrap gap-3">
              {["24/7 Availability", "Instant Responses", "Smart Recommendations"].map((feature) => (
                <span
                  key={feature}
                  className="px-4 py-2 glass rounded-full text-sm"
                >
                  {feature}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right - Chat interface */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="glass-strong rounded-3xl overflow-hidden">
              {/* Header */}
              <div className="p-4 border-b border-white/10 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald to-lime flex items-center justify-center">
                  <Bot className="w-5 h-5 text-background" />
                </div>
                <div>
                  <div className="font-heading font-semibold text-sm">AMGT Intelligence</div>
                  <div className="text-xs text-muted-foreground flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-lime animate-pulse" />
                    Online
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div className="h-80 overflow-y-auto p-4 space-y-4">
                {messages.map((message, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm ${
                        message.type === "user"
                          ? "bg-lime text-accent-foreground rounded-br-sm"
                          : "bg-white/10 rounded-bl-sm"
                      }`}
                    >
                      {message.text}
                    </div>
                  </motion.div>
                ))}
                
                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex justify-start"
                  >
                    <div className="bg-white/10 px-4 py-3 rounded-2xl rounded-bl-sm">
                      <div className="flex gap-1">
                        <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                        <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                        <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Input */}
              <div className="p-4 border-t border-white/10">
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSend()}
                    placeholder="Ask about AMGT..."
                    className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-lime/50 transition-colors"
                  />
                  <button
                    onClick={handleSend}
                    className="w-12 h-12 rounded-xl bg-lime text-accent-foreground flex items-center justify-center hover:bg-lime-glow transition-colors"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-lime/20 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-emerald/20 rounded-full blur-2xl pointer-events-none" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
