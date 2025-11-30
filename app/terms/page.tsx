import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <Link href="/">
          <Button variant="ghost" className="mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </Link>

        <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>
        <p className="text-muted-foreground mb-8">Last updated: November 30, 2025</p>

        <div className="prose prose-invert max-w-none space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4">1. Acceptance of Terms</h2>
            <p className="text-muted-foreground">
              By accessing and using StudySearch, you accept and agree to be bound by the terms and provision
              of this agreement. If you do not agree to these terms, please do not use our service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">2. Waitlist Registration</h2>
            <p className="text-muted-foreground">
              By joining our waitlist, you agree to receive emails from us regarding product updates, launch
              announcements, and promotional offers. You can unsubscribe at any time.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">3. Referral Program</h2>
            <p className="text-muted-foreground">Our referral program is subject to the following terms:</p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>Refer 5 valid users to earn 1 year of Pro for free</li>
              <li>Referrals must be genuine and not spam or fake accounts</li>
              <li>We reserve the right to disqualify fraudulent referrals</li>
              <li>Rewards are granted upon service launch</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">4. Founder Discount</h2>
            <p className="text-muted-foreground">
              The FOUNDER50 code provides 50% off for life and is valid for waitlist members who sign up
              before launch. This offer is non-transferable and subject to verification.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">5. Service Availability</h2>
            <p className="text-muted-foreground">
              StudySearch is currently in development. We make no guarantees about launch dates or feature
              availability. Service details are subject to change.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">6. Intellectual Property</h2>
            <p className="text-muted-foreground">
              All content, features, and functionality of StudySearch are owned by us and are protected by
              international copyright, trademark, and other intellectual property laws.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">7. Limitation of Liability</h2>
            <p className="text-muted-foreground">
              StudySearch is provided "as is" without warranties of any kind. We are not liable for any
              damages arising from the use of our service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">8. Changes to Terms</h2>
            <p className="text-muted-foreground">
              We reserve the right to modify these terms at any time. Continued use of our service after
              changes constitutes acceptance of the new terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">9. Contact</h2>
            <p className="text-muted-foreground">
              For questions about these Terms of Service, contact us at{" "}
              <a href="mailto:msnithin84@gmail.com" className="text-accent hover:underline">
                msnithin84@gmail.com
              </a>
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
