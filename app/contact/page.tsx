import Link from "next/link"
import { ArrowLeft, Mail, Github, Linkedin, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <Link href="/">
          <Button variant="ghost" className="mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </Link>

        <h1 className="text-4xl font-bold mb-4">Get in Touch</h1>
        <p className="text-muted-foreground text-lg mb-12">
          Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as
          possible.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Methods */}
          <div className="space-y-6">
            <div className="bg-card/50 border border-border/50 rounded-xl p-6 backdrop-blur-sm">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-linear-to-br from-emerald-500/20 to-cyan-500/20 flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6 text-emerald-400" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Email</h3>
                  <p className="text-sm text-muted-foreground mb-2">
                    For general inquiries and support
                  </p>
                  <a
                    href="mailto:msnithin84@gmail.com"
                    className="text-accent hover:underline text-sm"
                  >
                    msnithin84@gmail.com
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-card/50 border border-border/50 rounded-xl p-6 backdrop-blur-sm">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-linear-to-br from-blue-500/20 to-indigo-500/20 flex items-center justify-center shrink-0">
                  <Linkedin className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">LinkedIn</h3>
                  <p className="text-sm text-muted-foreground mb-2">Connect with us professionally</p>
                  <a
                    href="https://www.linkedin.com/in/nithin-ms-365958256/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent hover:underline text-sm"
                  >
                    linkedin.com/in/nithin-ms-365958256
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-card/50 border border-border/50 rounded-xl p-6 backdrop-blur-sm">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-linear-to-br from-gray-500/20 to-gray-600/20 flex items-center justify-center shrink-0">
                  <Github className="w-6 h-6 text-gray-400" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">GitHub</h3>
                  <p className="text-sm text-muted-foreground mb-2">
                    Check out our code and contribute
                  </p>
                  <a
                    href="https://github.com/nithin3003"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent hover:underline text-sm"
                  >
                    github.com/nithin3003
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Contact Form Info */}
          <div className="bg-card/50 border border-border/50 rounded-xl p-8 backdrop-blur-sm">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-linear-to-br from-violet-500/20 to-purple-500/20 flex items-center justify-center shrink-0">
                <MessageSquare className="w-6 h-6 text-violet-400" />
              </div>
              <div>
                <h3 className="font-semibold mb-2">Quick Response</h3>
                <p className="text-sm text-muted-foreground">
                  We typically respond within 24 hours during business days.
                </p>
              </div>
            </div>

            <div className="space-y-4 mt-8">
              <div>
                <h4 className="font-medium mb-2">Founder Access</h4>
                <p className="text-sm text-muted-foreground">
                  Waitlist members: Reply to your welcome email to speak directly with the founder.
                </p>
              </div>

              <div>
                <h4 className="font-medium mb-2">Feedback & Suggestions</h4>
                <p className="text-sm text-muted-foreground">
                  Your input helps shape StudySearch. We read every message and take your feedback
                  seriously.
                </p>
              </div>

              <div>
                <h4 className="font-medium mb-2">Partnership Inquiries</h4>
                <p className="text-sm text-muted-foreground">
                  Interested in partnering? Email us with the subject line "Partnership" for priority
                  review.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <div className="bg-card/50 border border-border/50 rounded-xl p-6 backdrop-blur-sm">
              <h3 className="font-semibold mb-2">When will StudySearch launch?</h3>
              <p className="text-sm text-muted-foreground">
                We're launching soon! Waitlist members will be notified first with exclusive early access.
              </p>
            </div>

            <div className="bg-card/50 border border-border/50 rounded-xl p-6 backdrop-blur-sm">
              <h3 className="font-semibold mb-2">How does the referral program work?</h3>
              <p className="text-sm text-muted-foreground">
                Refer 5 friends to get 1 year of Pro for free. Your unique code is in your welcome email.
              </p>
            </div>

            <div className="bg-card/50 border border-border/50 rounded-xl p-6 backdrop-blur-sm">
              <h3 className="font-semibold mb-2">Is the FOUNDER50 code transferable?</h3>
              <p className="text-sm text-muted-foreground">
                No, the 50% off for life code is tied to your email and non-transferable.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
