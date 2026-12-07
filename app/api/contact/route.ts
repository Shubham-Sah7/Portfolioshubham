import { NextResponse } from "next/server"

import { PROFILE } from "@/lib/portfolio-data"

interface ContactPayload {
  message?: unknown
  replyTo?: unknown
}

export async function POST(request: Request) {
  let body: ContactPayload
  try {
    body = (await request.json()) as ContactPayload
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 })
  }

  const message =
    typeof body.message === "string" ? body.message.trim().slice(0, 2000) : ""
  const replyTo =
    typeof body.replyTo === "string" ? body.replyTo.trim().slice(0, 160) : ""

  if (message.length < 2) {
    return NextResponse.json(
      { error: "Please enter a brief note before sending." },
      { status: 400 }
    )
  }

  if (replyTo && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(replyTo)) {
    return NextResponse.json(
      { error: "Please enter a valid reply email address." },
      { status: 400 }
    )
  }

  // Optional Resend email delivery when RESEND_API_KEY is configured in environment
  const resendKey = process.env.RESEND_API_KEY
  let deliveredVia: "resend" | "inbox-queue" = "inbox-queue"

  if (resendKey) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Portfolio Inbox <onboarding@resend.dev>",
          to: [PROFILE.email],
          reply_to: replyTo || undefined,
          subject: replyTo
            ? `Portfolio inquiry from ${replyTo}`
            : "New note from portfolio composer",
          text: `${message}\n\n---\nReply-To: ${replyTo || "Not provided"}`,
        }),
      })
      if (res.ok) {
        deliveredVia = "resend"
      }
    } catch {
      // Fall back cleanly to inbox queue + Gmail/mailto helper
    }
  }

  const subject = encodeURIComponent(
    replyTo ? `Note from ${replyTo}` : "Note via shubhamsah.com"
  )
  const bodyParam = encodeURIComponent(message)
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}&su=${subject}&body=${bodyParam}`

  return NextResponse.json({
    ok: true,
    deliveredVia,
    gmailUrl,
  })
}
