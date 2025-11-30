"use client"

import type React from "react"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight, Youtube, BookOpen, Github, Database, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border/50 bg-card/50 backdrop-blur-sm mb-8"
        >
          <Sparkles className="w-4 h-4 text-accent" />
          <span className="text-sm text-muted-foreground">&quot;The Google for Developers&quot; — Joining 500+ early users</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight mb-6"
        >
          <span className="bg-linear-to-b from-foreground to-muted-foreground bg-clip-text text-transparent">
            Stop Tab Switching.
          </span>
          <br />
          <span className="bg-linear-to-r from-accent via-chart-2 to-accent bg-clip-text text-transparent">
            Start Building.
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
        >
          The unified search engine for developers. Search YouTube, GitHub, Google Scholar, and Kaggle in one keystroke.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 px-8" asChild>
            <Link href="#waitlist">
              Join Waitlist & Get 50% Off
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" className="border-border/50 hover:bg-card/50 bg-transparent" asChild>
            <Link href="#how-it-works">See How It Works</Link>
          </Button>
        </motion.div>

        {/* Source Icons */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="relative max-w-3xl mx-auto"
        >
          {/* Central Search Bar */}
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute inset-0 bg-linear-to-r from-accent/50 via-chart-2/50 to-accent/50 rounded-2xl blur-xl opacity-50 animate-pulse-glow" />
            <div className="relative bg-card border border-border/50 rounded-2xl p-4 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-linear-to-br from-accent to-chart-2 flex items-center justify-center">
                  <Search className="w-5 h-5 text-primary-foreground" />
                </div>
                <div className="flex-1">
                  <div
                    className="h-3 w-48 bg-muted-foreground/20 rounded animate-shimmer"
                    style={{
                      backgroundImage: "linear-gradient(90deg, transparent, oklch(0.98 0 0 / 0.1), transparent)",
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Connected Sources */}
          <div className="flex items-center justify-center gap-6 sm:gap-12 mt-8">
            <SourceIcon icon={Youtube} label="YouTube" color="from-red-500 to-red-600" delay={0.5} />
            <SourceIcon icon={BookOpen} label="Scholar" color="from-blue-500 to-blue-600" delay={0.6} />
            <SourceIcon icon={Github} label="GitHub" color="from-gray-400 to-gray-500" delay={0.7} />
            <SourceIcon icon={Database} label="Kaggle" color="from-cyan-500 to-cyan-600" delay={0.8} />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function SourceIcon({
  icon: Icon,
  label,
  color,
  delay,
}: {
  icon: React.ElementType
  label: string
  color: string
  delay: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="flex flex-col items-center gap-2 group"
    >
      <div
        className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-linear-to-br ${color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}
      >
        <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
      </div>
      <span className="text-xs text-muted-foreground">{label}</span>
    </motion.div>
  )
}

function Search({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  )
}
