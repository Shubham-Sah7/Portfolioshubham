import { NextResponse } from "next/server"

import { PROFILE } from "@/lib/portfolio-data"

interface ContactPayload {
  message?: unknown
  replyTo?: unknown
}

const TARGET_EMAIL = PROFILE.email // sahshubham953@gmail.com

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

  const subjectText = replyTo
    ? `Portfolio message from ${replyTo}`
    : "New message from shubhamsah.com"
  const formattedText = `${message}\n\n---\nFrom: ${replyTo || "Visitor (no reply email provided)"}\nTo: ${TARGET_EMAIL}`
  const diagnostics: string[] = []

  // 1. Primary server transport: Resend API
  const resendKey = process.env.RESEND_API_KEY?.trim()
  if (resendKey) {
    try {
      const fromAddress =
        process.env.CONTACT_FROM_EMAIL?.trim() ||
        "Portfolio Inbox <onboarding@resend.dev>"
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [TARGET_EMAIL],
          reply_to: replyTo || undefined,
          subject: subjectText,
          text: formattedText,
        }),
      })
      if (res.ok) {
        return NextResponse.json({
          ok: true,
          delivered: true,
          provider: "resend",
          to: TARGET_EMAIL,
        })
      }
      const errJson = (await res.json().catch(() => null)) as {
        message?: string
      } | null
      diagnostics.push(`Resend (${res.status}): ${errJson?.message || "request rejected"}`)
    } catch {
      diagnostics.push("Resend: network failure")
    }
  }

  // 2. Secondary server transport: Web3Forms API (key bound to sahshubham953@gmail.com)
  const web3Key = (
    process.env.WEB3FORMS_ACCESS_KEY ||
    process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY
  )?.trim()
  if (web3Key) {
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: web3Key,
          subject: subjectText,
          from_name: replyTo || "Portfolio Visitor",
          email: replyTo || TARGET_EMAIL,
          message,
        }),
      })
      const data = (await res.json().catch(() => null)) as {
        success?: boolean
        message?: string
      } | null
      if (res.ok && data?.success) {
        return NextResponse.json({
          ok: true,
          delivered: true,
          provider: "web3forms",
          to: TARGET_EMAIL,
        })
      }
      diagnostics.push(`Web3Forms (${res.status}): ${data?.message || "submission failed"}`)
    } catch {
      diagnostics.push("Web3Forms: network failure")
    }
  }

  // 3. Optional notification webhook (Slack / Discord / n8n / Make)
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim()
  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: `${subjectText}\n${formattedText}`,
          message,
          replyTo: replyTo || null,
          to: TARGET_EMAIL,
        }),
      })
      if (res.ok) {
        return NextResponse.json({
          ok: true,
          delivered: true,
          provider: "webhook",
          to: TARGET_EMAIL,
        })
      }
      diagnostics.push(`Webhook (${res.status}) failed`)
    } catch {
      diagnostics.push("Webhook: network failure")
    }
  }

  // 4. Fallback relay + direct compose URLs targeting sahshubham953@gmail.com
  const bodyWithReply = replyTo ? `${message}\n\nReply to: ${replyTo}` : message
  const subject = encodeURIComponent(subjectText)
  const bodyParam = encodeURIComponent(bodyWithReply)
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(TARGET_EMAIL)}&su=${subject}&body=${bodyParam}`
  const mailtoUrl = `mailto:${TARGET_EMAIL}?subject=${subject}&body=${bodyParam}`

  return NextResponse.json({
    ok: true,
    delivered: false,
    configured: Boolean(resendKey || web3Key || webhookUrl),
    provider: "browser-relay",
    to: TARGET_EMAIL,
    relayUrl: `https://formsubmit.co/ajax/${TARGET_EMAIL}`,
    gmailUrl,
    mailtoUrl,
    diagnostics,
  })
}
