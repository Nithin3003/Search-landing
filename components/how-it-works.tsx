"use client"

import { motion } from "framer-motion"
import { Search, Filter, Rocket, ArrowRight } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Type Your Topic",
    description: "Enter what you want to learn — Machine Learning, Web Dev, anything.",
    gradient: "from-blue-500 to-cyan-400",
  },
  {
    number: "02",
    icon: Filter,
    title: "Choose Your Source",
    description: "Select Videos, Papers, Code, or Datasets — or search all at once.",
    gradient: "from-violet-500 to-purple-400",
  },
  {
    number: "03",
    icon: Rocket,
    title: "Start Learning",
    description: "Click and access content directly. No more tab switching.",
    gradient: "from-emerald-500 to-teal-400",
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-6">
            Simple Process
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight mb-4 bg-gradient-to-b from-foreground to-foreground/70 bg-clip-text text-transparent">
            How It Works
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Three simple steps to 10x your research speed.
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute top-24 left-[15%] right-[15%] h-0.5 hidden lg:block">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/50 via-violet-500/50 to-emerald-500/50 blur-sm" />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/30 via-violet-500/30 to-emerald-500/30" />
          </div>

          <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="relative group"
              >
                {index < steps.length - 1 && (
                  <div className="absolute -right-4 top-24 z-10 hidden lg:block">
                    <motion.div
                      initial={{ opacity: 0, x: -5 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.2 + 0.3 }}
                    >
                      <ArrowRight className="w-5 h-5 text-muted-foreground/50" />
                    </motion.div>
                  </div>
                )}

                <div className="relative h-full">
                  {/* Glow effect on hover */}
                  <div
                    className={`absolute -inset-0.5 bg-gradient-to-r ${step.gradient} rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500`}
                  />

                  <div className="relative h-full bg-card/80 border border-border/50 rounded-2xl p-8 backdrop-blur-sm text-center transition-all duration-300 group-hover:border-border group-hover:bg-card/90">
                    <div className="relative inline-block mb-6">
                      <div
                        className={`absolute -inset-1 bg-gradient-to-r ${step.gradient} rounded-full opacity-30 blur-sm group-hover:opacity-50 transition-opacity`}
                      />
                      <div
                        className={`relative w-12 h-12 rounded-full bg-gradient-to-br ${step.gradient} flex items-center justify-center text-white font-bold text-sm shadow-lg`}
                      >
                        {step.number}
                      </div>
                    </div>

                    <div className="relative w-16 h-16 mx-auto mb-6">
                      <div
                        className={`absolute inset-0 bg-gradient-to-r ${step.gradient} rounded-xl opacity-10 group-hover:opacity-20 transition-opacity`}
                      />
                      <div className="absolute inset-0 rounded-xl border border-border/50 group-hover:border-border transition-colors" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <step.icon
                          className={`w-7 h-7 text-muted-foreground group-hover:text-foreground transition-colors`}
                        />
                      </div>
                    </div>

                    <h3 className="text-xl font-semibold mb-3 group-hover:text-foreground transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Video Demo Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-20"
        >
          <div className="text-center mb-10">
            <h3 className="text-2xl sm:text-3xl font-bold mb-4">See It In Action</h3>
            <p className="text-muted-foreground text-lg">Watch how StudySearch transforms your research workflow</p>
          </div>

          <div className="relative group max-w-4xl mx-auto">
            {/* Glow effect */}
            <div className="absolute -inset-1 bg-linear-to-r from-violet-500/50 via-purple-500/50 to-pink-500/50 rounded-2xl opacity-20 group-hover:opacity-40 blur-xl transition-opacity duration-500" />
            
            <div className="relative bg-card/80 border border-border/50 rounded-2xl p-2 backdrop-blur-sm overflow-hidden">
              <div className="relative aspect-video rounded-xl overflow-hidden bg-black/10">
                <video
                  className="absolute inset-0 w-full h-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                >
                  <source src="/video.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
