"use client"

import { motion } from "framer-motion"
import { Check, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

const plans = [
  {
    name: "Free",
    price: "₹0",
    period: "forever",
    description: "Test the platform risk-free",
    badge: "Try First",
    features: [
      "GitHub code search only",
      "10 searches per day",
      "Preview locked features",
      "No credit card required"
    ],
    cta: "Start Free",
    popular: false,
    highlight: "YouTube, Papers & Datasets Locked",
  },
  {
    name: "Student",
    price: "₹59",
    period: "/month",
    description: "Perfect for students and learners",
    badge: "Most Popular",
    features: [
      "100 searches per month",
      "All 4 sources unlocked",
      "YouTube + GitHub + Scholar + Kaggle",
      "Ad-free experience",
      "Cancel anytime"
    ],
    cta: "Get Started",
    popular: true,
    highlight: "₹2 per day • Flexible billing",
  },
  {
    name: "Credit Pack",
    price: "₹200",
    period: "one-time",
    description: "Pay once, use forever",
    badge: "Best Value",
    features: [
      "500 search credits",
      "No expiration date",
      "All 4 sources unlocked",
      "One-time payment via UPI",
      "Perfect for exam preparation",
      "50% founder discount"
    ],
    cta: "Buy Credits",
    popular: false,
    highlight: "₹0.40 per search • Pay once, own forever",
  },
]

export function PricingSection() {
  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">Simple, Transparent Pricing</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Choose the plan that fits your needs. No hidden fees.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative"
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                  <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-linear-to-r from-accent to-chart-2 text-primary-foreground text-xs font-medium">
                    <Sparkles className="w-3 h-3" />
                    {plan.badge}
                  </div>
                </div>
              )}

              <div
                className={`relative h-full bg-card/50 backdrop-blur-sm rounded-2xl p-6 border ${
                  plan.popular ? "border-accent/50 shadow-lg shadow-accent/20" : "border-border/50"
                }`}
              >
                {plan.popular && (
                  <div className="absolute inset-0 bg-linear-to-br from-accent/10 to-chart-2/10 rounded-2xl" />
                )}

                <div className="relative">
                  <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
                  <div className="flex items-baseline gap-1 mb-2">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className="text-muted-foreground">{plan.period}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-6">{plan.description}</p>

                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm">
                        <Check className="w-4 h-4 text-accent shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {plan.highlight && (
                    <div className="mb-4 px-3 py-2 rounded-lg bg-accent/10 border border-accent/20">
                      <p className="text-xs text-accent font-medium text-center">{plan.highlight}</p>
                    </div>
                  )}

                  <Button
                    className={`w-full ${
                      plan.popular
                        ? "bg-linear-to-r from-accent to-chart-2 text-primary-foreground hover:opacity-90"
                        : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                    }`}
                  >
                    {plan.cta}
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center text-muted-foreground mt-8"
        >
          All payment methods accepted • 100% Secure • Trusted by 500+ students
        </motion.p>
      </div>
    </section>
  )
}
