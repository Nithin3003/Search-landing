"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { CheckCircle, Loader2 } from "lucide-react"

interface SurveyModalProps {
  isOpen: boolean
  onClose: () => void
  email: string
}

export function SurveyModal({ isOpen, onClose, email }: SurveyModalProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [answers, setAnswers] = useState({
    mostUsedPlatform: "",
    biggestChallenge: "",
    willingToPay: "",
  })

  const questions = [
    {
      id: "mostUsedPlatform",
      question: "Which platform do you use most for learning?",
      options: ["YouTube", "GitHub", "Google Scholar", "Kaggle", "Other"],
    },
    {
      id: "biggestChallenge",
      question: "What's the hardest part about researching a new topic?",
      options: [
        "Finding quality content",
        "Too many tabs/sources",
        "Time consuming",
        "Organizing information",
        "Finding related code/datasets",
      ],
    },
    {
      id: "willingToPay",
      question: "Would you pay ₹48/month ($4.99) if it saved you 2+ hours a week?",
      options: ["Yes, definitely", "Maybe, need to try first", "No, too expensive", "I'd pay more"],
    },
  ]

  const handleAnswer = (answer: string) => {
    const currentQuestion = questions[currentStep]
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: answer }))

    if (currentStep < questions.length - 1) {
      setTimeout(() => setCurrentStep(currentStep + 1), 300)
    } else {
      // Submit survey
      submitSurvey(answer)
    }
  }

  const submitSurvey = async (finalAnswer: string) => {
    setIsSubmitting(true)
    const finalAnswers = { ...answers, [questions[currentStep].id]: finalAnswer }

    try {
      await fetch("/api/survey", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, ...finalAnswers }),
      })

      setTimeout(() => {
        onClose()
      }, 2000)
    } catch (error) {
      console.error("Survey submission error:", error)
      setTimeout(() => {
        onClose()
      }, 2000)
    }
  }

  if (!isOpen) return null

  const currentQuestion = questions[currentStep]

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg bg-card border border-border rounded-2xl p-8 shadow-2xl"
          >
            {isSubmitting ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center py-8"
              >
                <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mb-4">
                  <CheckCircle className="w-8 h-8 text-green-500" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Thank you! 🎉</h3>
                <p className="text-muted-foreground text-center">Your feedback helps us build something amazing.</p>
              </motion.div>
            ) : (
              <>
                {/* Progress Bar */}
                <div className="flex gap-2 mb-6">
                  {questions.map((_, index) => (
                    <div
                      key={index}
                      className={`h-1.5 flex-1 rounded-full transition-colors ${
                        index <= currentStep ? "bg-accent" : "bg-muted"
                      }`}
                    />
                  ))}
                </div>

                {/* Question */}
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <h3 className="text-xl font-semibold mb-2">
                    Question {currentStep + 1} of {questions.length}
                  </h3>
                  <p className="text-lg mb-6">{currentQuestion.question}</p>

                  {/* Options */}
                  <div className="space-y-3">
                    {currentQuestion.options.map((option) => (
                      <Button
                        key={option}
                        onClick={() => handleAnswer(option)}
                        variant="outline"
                        className="w-full justify-start text-left h-auto py-4 hover:bg-accent/10 hover:border-accent transition-all"
                      >
                        {option}
                      </Button>
                    ))}
                  </div>
                </motion.div>

                {/* Skip Button */}
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 text-muted-foreground hover:text-foreground text-sm"
                >
                  Skip →
                </button>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
