"use client"

import Image from "next/image"
import { motion } from "framer-motion"

interface AMGTLogoProps {
  className?: string
  animated?: boolean
  width?: number
  height?: number
}

export function AMGTLogo({ 
  className = "h-10 w-10", 
  animated = false,
  width = 40,
  height = 40
}: AMGTLogoProps) {
  return (
    <motion.div
      className={className}
      initial={animated ? { opacity: 0, scale: 0.8 } : undefined}
      animate={animated ? { opacity: 1, scale: 1 } : undefined}
      transition={animated ? { duration: 0.5 } : undefined}
    >
      <Image
        src="/images/amgt-full-logo.png"
        alt="AMGT Logo"
        width={width}
        height={height}
        priority
        className="w-full h-full object-contain"
      />
    </motion.div>
  )
}
