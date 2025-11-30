import { NextRequest, NextResponse } from "next/server"
import clientPromise from "@/lib/mongodb"

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { email, mostUsedPlatform, biggestChallenge, willingToPay } = body

    const client = await clientPromise
    const db = client.db("Studeysearch")
    const surveyCollection = db.collection("surveys")

    // Store survey response
    await surveyCollection.insertOne({
      email,
      mostUsedPlatform,
      biggestChallenge,
      willingToPay,
      submittedAt: new Date(),
    })

    // Update waitlist record with survey completion
    const waitlistCollection = db.collection("waitlist")
    await waitlistCollection.updateOne({ email }, { $set: { surveyCompleted: true, surveyAnswers: body } })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Survey submission error:", error)
    return NextResponse.json({ success: false, error: "Failed to submit survey" }, { status: 500 })
  }
}
