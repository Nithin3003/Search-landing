"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { ArrowRight, Loader2, CheckCircle, Mail, Share2, Copy, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { submitWaitlist } from "@/app/actions/waitlist"
import { SurveyModal } from "./survey-modal"

export function WaitlistSection() {
  const [email, setEmail] = useState("")
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [message, setMessage] = useState("")
  const [referralCode, setReferralCode] = useState("")
  const [copied, setCopied] = useState(false)
  const [referredBy, setReferredBy] = useState<string | null>(null)
  const [showSurvey, setShowSurvey] = useState(false)
  const [submittedEmail, setSubmittedEmail] = useState("")

  useEffect(() => {
    // Check URL for referral code
    const params = new URLSearchParams(window.location.search)
    const ref = params.get("ref")
    if (ref) {
      setReferredBy(ref)
    }
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!email) return

    setStatus("loading")

    try {
      const result = await submitWaitlist(email, referredBy || undefined)

      if (result.success) {
        setStatus("success")
        setMessage(result.message)
        setReferralCode(result.referralCode || "")
        setSubmittedEmail(email)
        setEmail("")
        
        // Track conversion
        if (typeof window !== "undefined" && (window as any).gtag) {
          (window as any).gtag("event", "signup", {
            event_category: "engagement",
            event_label: referredBy ? "referral_signup" : "direct_signup",
          })
        }
        
        // Show survey after 1 second
        if (!result.alreadyExists) {
          setTimeout(() => {
            setShowSurvey(true)
          }, 1000)
        }
      } else {
        setStatus("error")
        setMessage(result.message)
      }
    } catch {
      setStatus("error")
      setMessage("Something went wrong. Please try again.")
    }
  }

  const getReferralLink = () => {
    const baseUrl = typeof window !== "undefined" ? window.location.origin : ""
    return `${baseUrl}?ref=${referralCode}`
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(getReferralLink())
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const shareReferral = async () => {
    const referralLink = getReferralLink()
    const shareText = `Join me on StudySearch! Use my referral code ${referralCode} to sign up. ${referralLink}`

    if (navigator.share) {
      try {
        await navigator.share({
          title: "Join StudySearch",
          text: shareText,
          url: referralLink,
        })
      } catch (err) {
        copyToClipboard()
      }
    } else {
      copyToClipboard()
    }
  }

  return (
    <section id="waitlist" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative"
        >
          {/* Glow Effect */}
          <div className="absolute inset-0 bg-linear-to-r from-accent/30 via-chart-2/30 to-accent/30 rounded-3xl blur-2xl opacity-50" />

          <div className="relative bg-card/50 border border-accent/30 rounded-3xl p-8 sm:p-12 backdrop-blur-sm text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-linear-to-br from-accent to-chart-2 mb-6">
              <Mail className="w-8 h-8 text-primary-foreground" />
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">Join 500+ Developers Building Faster</h2>
            <p className="text-muted-foreground text-lg mb-2 max-w-xl mx-auto">
              Get early access + <strong>50% off for life</strong> with code <span className="text-accent font-mono font-bold">FOUNDER50</span>
            </p>
            <p className="text-sm text-muted-foreground mb-8">Get early access and exclusive benefits.</p>

            {referredBy && status !== "success" && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 p-4 bg-accent/10 border border-accent/20 rounded-lg"
              >
                <p className="text-sm text-accent font-medium">
                  🎉 You were referred by a friend! Join now and help them earn Pro for free!
                </p>
              </motion.div>
            )}

            {status === "success" ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center gap-6"
              >
                <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center">
                  <CheckCircle className="w-8 h-8 text-green-500" />
                </div>
                <p className="text-lg font-medium text-green-500">{message}</p>
                <p className="text-muted-foreground">We&apos;ll be in touch soon!</p>

                {/* Referral Share Section */}
                <div className="w-full max-w-md mt-6 p-6 bg-linear-to-br from-accent/20 to-chart-2/20 border border-accent/30 rounded-xl">
                  <div className="flex items-center justify-center gap-2 mb-4">
                    <Share2 className="w-5 h-5 text-accent" />
                    <h3 className="text-lg font-semibold">Get Pro FREE for 1 Year!</h3>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">
                    Refer 5 friends and unlock Pro for an entire year, absolutely free!
                  </p>

                  <div className="bg-background/50 border border-border/50 rounded-lg p-4 mb-4">
                    <p className="text-xs text-muted-foreground mb-2">Your Referral Code:</p>
                    <p className="text-2xl font-bold tracking-wider text-accent mb-3">{referralCode}</p>
                    <p className="text-xs text-muted-foreground break-all">{getReferralLink()}</p>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      onClick={copyToClipboard}
                      variant="outline"
                      className="flex-1"
                      size="lg"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 mr-2" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 mr-2" />
                          Copy Link
                        </>
                      )}
                    </Button>
                    <Button
                      onClick={shareReferral}
                      className="flex-1 bg-linear-to-r from-accent to-chart-2"
                      size="lg"
                    >
                      <Share2 className="w-4 h-4 mr-2" />
                      Share
                    </Button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-12 bg-background/50 border-border/50 focus:border-accent"
                  disabled={status === "loading"}
                />
                <Button
                  type="submit"
                  size="lg"
                  disabled={status === "loading"}
                  className="bg-linear-to-r from-accent to-chart-2 text-primary-foreground hover:opacity-90 shrink-0"
                >
                  {status === "loading" ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <>
                      Get Early Access
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </>
                  )}
                </Button>
              </form>
            )}

            {status === "error" && <p className="text-destructive text-sm mt-4">{message}</p>}

            <p className="text-xs text-muted-foreground mt-6">Free account • 10 searches/day • Cancel anytime</p>
          </div>
        </motion.div>
      </div>

      {/* Survey Modal */}
      <SurveyModal isOpen={showSurvey} onClose={() => setShowSurvey(false)} email={submittedEmail} />
    </section>
  )
}
