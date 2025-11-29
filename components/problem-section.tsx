"use client"

import type React from "react"

import { motion } from "framer-motion"
import { X, Check, Clock, Layers, Zap, Target } from "lucide-react"

export function ProblemSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">Tired of This?</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Stop wasting time switching between platforms. Start finding answers.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* The Old Way */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative group"
          >
            <div className="absolute inset-0 bg-destructive/10 rounded-2xl blur-xl opacity-50" />
            <div className="relative bg-card/50 border border-destructive/30 rounded-2xl p-6 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-destructive/20 flex items-center justify-center">
                  <X className="w-5 h-5 text-destructive" />
                </div>
                <h3 className="text-xl font-semibold">The Old Way</h3>
              </div>
              <ul className="space-y-4">
                <ProblemItem text="Opening YouTube for videos" />
                <ProblemItem text="Switching to Google Scholar for papers" />
                <ProblemItem text="Going to GitHub for code samples" />
                <ProblemItem text="Checking Kaggle for datasets" />
                <ProblemItem text="Losing 30 minutes just finding resources" />
              </ul>
            </div>
          </motion.div>

          {/* The Solution */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative group"
          >
            <div className="absolute inset-0 bg-accent/20 rounded-2xl blur-xl opacity-50" />
            <div className="relative bg-card/50 border border-accent/30 rounded-2xl p-6 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
                  <Check className="w-5 h-5 text-accent" />
                </div>
                <h3 className="text-xl font-semibold">The Unified Way</h3>
              </div>
              <ul className="space-y-4">
                <SolutionItem icon={Target} text="One Search Bar" />
                <SolutionItem icon={Zap} text="Instant Results" />
                <SolutionItem icon={Layers} text="All Sources Combined" />
                <SolutionItem icon={Clock} text="Save Hours Every Week" />
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function ProblemItem({ text }: { text: string }) {
  return (
    <li className="flex items-center gap-3 text-muted-foreground">
      <X className="w-4 h-4 text-destructive shrink-0" />
      <span>{text}</span>
    </li>
  )
}

function SolutionItem({ icon: Icon, text }: { icon: React.ElementType; text: string }) {
  return (
    <li className="flex items-center gap-3 text-foreground">
      <div className="w-6 h-6 rounded-md bg-accent/20 flex items-center justify-center shrink-0">
        <Icon className="w-3.5 h-3.5 text-accent" />
      </div>
      <span>{text}</span>
    </li>
  )
}
