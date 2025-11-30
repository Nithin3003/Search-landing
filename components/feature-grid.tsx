"use client"

import { motion } from "framer-motion"
import { Youtube, BookOpen, Github, Database, Sparkles } from "lucide-react"

const features = [
  {
    icon: Youtube,
    title: "Curated Tutorials",
    description: "Access thousands of video tutorials from YouTube, filtered for quality.",
    color: "from-red-500/20 to-red-600/20",
    iconColor: "text-red-500",
    borderColor: "border-red-500/20",
  },
  {
    icon: BookOpen,
    title: "Research Papers",
    description: "Search academic papers from Google Scholar and arxiv instantly.",
    color: "from-blue-500/20 to-blue-600/20",
    iconColor: "text-blue-500",
    borderColor: "border-blue-500/20",
  },
  {
    icon: Github,
    title: "Source Code",
    description: "Find relevant GitHub repositories and code examples.",
    color: "from-gray-400/20 to-gray-500/20",
    iconColor: "text-gray-400",
    borderColor: "border-gray-400/20",
  },
  {
    icon: Database,
    title: "Datasets",
    description: "Discover Kaggle datasets perfect for your ML projects.",
    color: "from-cyan-500/20 to-cyan-600/20",
    iconColor: "text-cyan-500",
    borderColor: "border-cyan-500/20",
  },
]

export function FeatureGrid() {
  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">0 Tabs. 4 Sources. 10x Faster.</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            No more Cmd+T spamming. Video, Code, Papers, and Datasets side-by-side.
          </p>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${feature.color} rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity`}
              />
              <div
                className={`relative bg-card/50 border ${feature.borderColor} rounded-2xl p-6 backdrop-blur-sm h-full hover:border-opacity-50 transition-colors`}
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4`}
                >
                  <feature.icon className={`w-6 h-6 ${feature.iconColor}`} />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* AI Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-accent/20 via-chart-2/20 to-accent/20 rounded-2xl" />
          <div className="relative border border-accent/30 rounded-2xl p-6 sm:p-8 backdrop-blur-sm">
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-accent to-chart-2 flex items-center justify-center shrink-0">
                <Sparkles className="w-7 h-7 text-primary-foreground" />
              </div>
              <div className="text-center sm:text-left">
                <h3 className="text-xl font-semibold mb-1">Premium AI Recommendations</h3>
                <p className="text-muted-foreground">
                  Get personalized, intelligent results that understand your learning goals.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
