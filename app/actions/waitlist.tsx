"use server"

import { Resend } from "resend"
import clientPromise from "@/lib/mongodb"
import crypto from "crypto"

const resend = new Resend(process.env.RESEND_API_KEY)

function generateReferralCode(): string {
  return crypto.randomBytes(6).toString("hex").toUpperCase()
}

export async function submitWaitlist(email: string, referredBy?: string) {
  try {
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return { success: false, message: "Please enter a valid email address." }
    }

    const client = await clientPromise
    const db = client.db("Studeysearch")
    const waitlistCollection = db.collection("waitlist")

    // Check if email already exists
    const existingUser = await waitlistCollection.findOne({ email })
    if (existingUser) {
      return {
        success: true,
        message: "You're already on the list!",
        referralCode: existingUser.referralCode,
        alreadyExists: true,
      }
    }

    // Generate unique referral code
    const referralCode = generateReferralCode()

    // Prepare user data
    const userData: any = {
      email,
      referralCode,
      referredBy: referredBy || null,
      referralCount: 0,
      referrals: [],
      createdAt: new Date(),
      eligible: false,
    }

    // If referred by someone, update referrer's data
    if (referredBy) {
      const referrer = await waitlistCollection.findOne({
        referralCode: referredBy,
      })

      if (referrer) {
        await waitlistCollection.updateOne(
          { referralCode: referredBy },
          {
            $inc: { referralCount: 1 },
            $push: { referrals: email },
          }
        )

        // Check if referrer now has 5+ referrals for Pro year
        const updatedReferrer = await waitlistCollection.findOne({
          referralCode: referredBy,
        })
        if (updatedReferrer && updatedReferrer.referralCount >= 5) {
          await waitlistCollection.updateOne(
            { referralCode: referredBy },
            { $set: { eligible: true } }
          )
        }

        userData.referrerEmail = referrer.email
      }
    }

    // Insert new user
    await waitlistCollection.insertOne(userData)

    const adminEmail = "msnithin84@gmail.com"

    // Send admin notification
    await resend.emails.send({
      from: "StudySearch <onboarding@resend.dev>",
      to: adminEmail,
      subject: referredBy
        ? "New StudySearch Referral Signup!"
        : "New StudySearch Waitlist Signup!",
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #8b5cf6;">${referredBy ? "New Referral" : "New Waitlist"} Signup</h2>
          <p>Someone just joined the StudySearch waitlist:</p>
          <div style="background: #f3f4f6; padding: 16px; border-radius: 8px; margin: 16px 0;">
            <strong>Email:</strong> ${email}<br/>
            <strong>Referral Code:</strong> ${referralCode}<br/>
            ${referredBy ? `<strong>Referred By:</strong> ${referredBy} (${userData.referrerEmail || "Unknown"})<br/>` : ""}
          </div>
          <p style="color: #6b7280; font-size: 14px;">
            Submitted at: ${new Date().toLocaleString()}
          </p>
        </div>
      `,
    })

    // Send user confirmation
    await resend.emails.send({
      from: "StudySearch <onboarding@resend.dev>",
      to: email,
      subject: "Welcome to StudySearch Waitlist!",
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #8b5cf6;">You're on the list!</h2>
          <p>Thanks for joining the StudySearch waitlist. We're excited to have you!</p>
          <p>You'll be among the first to know when we launch. Get ready to:</p>
          <ul>
            <li>Search YouTube, GitHub, Scholar & Kaggle in one place</li>
            <li>Save hours of research time</li>
            <li>Get AI-powered recommendations</li>
          </ul>
          
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 24px; border-radius: 12px; margin: 24px 0; color: white;">
            <h3 style="margin: 0 0 12px 0; color: white;">🎁 Get Pro for FREE (1 Year)!</h3>
            <p style="margin: 0 0 16px 0; opacity: 0.95;">Refer 5 friends and unlock a full year of StudySearch Pro absolutely free!</p>
            <div style="background: rgba(255,255,255,0.2); padding: 12px; border-radius: 8px; margin: 16px 0;">
              <p style="margin: 0 0 8px 0; font-size: 12px; opacity: 0.9;">Your unique referral code:</p>
              <p style="margin: 0; font-size: 24px; font-weight: bold; letter-spacing: 2px;">${referralCode}</p>
            </div>
            <p style="margin: 16px 0 0 0; font-size: 14px; opacity: 0.9;">Share your referral link:<br/>
            <a href="${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}?ref=${referralCode}" style="color: white; text-decoration: underline;">
              ${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}?ref=${referralCode}
            </a>
            </p>
          </div>

          <p style="color: #6b7280;">- The StudySearch Team</p>
        </div>
      `,
    })

    return {
      success: true,
      message: "You're on the list! Check your email for confirmation.",
      referralCode,
      alreadyExists: false,
    }
  } catch (error) {
    console.error("Waitlist submission error:", error)
    return {
      success: false,
      message: "Something went wrong. Please try again.",
    }
  }
}
