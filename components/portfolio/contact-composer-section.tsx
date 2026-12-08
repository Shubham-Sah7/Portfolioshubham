"use client"

import * as React from "react"
import {
  ArrowUpRight,
  Calendar,
  Check,
  CheckCircle2,
  ChevronUp,
  FileText,
  Mail,
} from "lucide-react"

import {
  CopyNotice,
  SectionReveal,
  useCopyEmail,
} from "@/components/portfolio/editorial-primitives"
import { ResumeModal } from "@/components/portfolio/resume-modal"
import { playInterfaceSound } from "@/lib/interface-sounds"
import { PROFILE } from "@/lib/portfolio-data"

function XMarkIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-[13px]" fill="none" aria-hidden="true">
      <path
        d="M3 21L10.548 13.452M21 3L13.452 10.548M13.452 10.548L8 3H3L10.548 13.452M13.452 10.548L21 21H16L10.548 13.452"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.6"
      />
    </svg>
  )
}

function GitHubMarkIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-[13px]" fill="none" aria-hidden="true">
      <path
        d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.6"
      />
      <path
        d="M9 18c-4.51 2-5-2-7-2"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.6"
      />
    </svg>
  )
}

function LinkedInMarkIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-[13px]" fill="none" aria-hidden="true">
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="4"
        stroke="currentColor"
        strokeWidth="1.55"
      />
      <path
        d="M7.5 10.5v6M7.5 7.5v.01M11.5 16.5v-6m0 2.5a2.5 2.5 0 0 1 5 0v3.5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.55"
      />
    </svg>
  )
}

function BehanceMarkIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-[13px]" fill="none" aria-hidden="true">
      <rect
        x="2.5"
        y="4.5"
        width="19"
        height="15"
        rx="3.5"
        stroke="currentColor"
        strokeWidth="1.55"
      />
      <path
        d="M6.5 9.5h3a1.5 1.5 0 0 1 0 3h-3v-3Zm0 3h3.2a1.6 1.6 0 0 1 0 3.2H6.5V12.5Zm8.2-2.8h3.4m-3.6 3.8h4a2 2 0 1 0-4 0Zm0 0a2 2 0 0 0 3.5 1.3"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.4"
      />
    </svg>
  )
}

function InstagramMarkIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-[13px]" fill="none" aria-hidden="true">
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.55"
      />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.55" />
      <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" />
    </svg>
  )
}

export function ContactComposerSection() {
  const { copied, copy } = useCopyEmail(PROFILE.email)
  const [message, setMessage] = React.useState("")
  const [replyTo, setReplyTo] = React.useState("")
  const [submitting, setSubmitting] = React.useState(false)
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null)
  const [sentInfo, setSentInfo] = React.useState<{
    gmailUrl: string
    mailtoUrl: string
    mode: "delivered" | "fallback"
    statusNote: string
  } | null>(null)
  const [resumeOpen, setResumeOpen] = React.useState(false)

  const textareaRef = React.useRef<HTMLTextAreaElement>(null)

  const autoResize = React.useCallback(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = "auto"
    el.style.height = `${Math.min(Math.max(el.scrollHeight, 44), 140)}px`
  }, [])

  React.useEffect(() => {
    autoResize()
  }, [message, autoResize])

  const hasText = message.trim().length > 0

  const handleBookCallPrefill = () => {
    playInterfaceSound("tick")
    setSentInfo(null)
    setErrorMsg(null)
    setMessage((prev) =>
      prev.trim().length > 0
        ? prev
        : "Hi Shubham, would love to schedule a quick 15-min call to discuss "
    )
    requestAnimationFrame(() => {
      const el = textareaRef.current
      if (!el) return
      el.focus()
      const len = el.value.length
      el.setSelectionRange(len, len)
    })
  }

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault()
    if (!hasText || submitting) return

    const trimmedMessage = message.trim()
    const trimmedReplyTo = replyTo.trim()

    setSubmitting(true)
    setErrorMsg(null)

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmedMessage,
          replyTo: trimmedReplyTo,
        }),
      })
      const data = (await res.json()) as {
        ok?: boolean
        delivered?: boolean
        error?: string
        to?: string
        relayUrl?: string
        gmailUrl?: string
        mailtoUrl?: string
      }

      if (!res.ok || !data.ok) {
        setErrorMsg(data.error ?? "Unable to send note right now.")
        playInterfaceSound("droplet")
        return
      }

      const recipientEmail = data.to ?? PROFILE.email
      const subject = trimmedReplyTo
        ? `Portfolio message from ${trimmedReplyTo}`
        : "New message from shubhamsah.com"
      const bodyWithReply = trimmedReplyTo
        ? `${trimmedMessage}\n\nReply to: ${trimmedReplyTo}`
        : trimmedMessage
      const fallbackGmailUrl =
        data.gmailUrl ??
        `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(recipientEmail)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyWithReply)}`
      const fallbackMailtoUrl =
        data.mailtoUrl ??
        `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyWithReply)}`

      if (data.delivered) {
        playInterfaceSound("success")
        setSentInfo({
          gmailUrl: fallbackGmailUrl,
          mailtoUrl: fallbackMailtoUrl,
          mode: "delivered",
          statusNote: `Delivered directly to ${recipientEmail}.`,
        })
        setMessage("")
        setReplyTo("")
        return
      }

      let relayDelivered = false
      let relayHint = ""
      if (data.relayUrl) {
        try {
          const relayRes = await fetch(data.relayUrl, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({
              name: trimmedReplyTo || "Portfolio Visitor",
              email: trimmedReplyTo || recipientEmail,
              _replyto: trimmedReplyTo || undefined,
              message: trimmedMessage,
              _subject: subject,
              _template: "table",
              _captcha: "false",
            }),
          })
          const relayData = (await relayRes.json().catch(() => null)) as {
            success?: boolean | string
            message?: string
          } | null

          relayDelivered =
            relayRes.ok &&
            (relayData?.success === true || relayData?.success === "true")
          if (!relayDelivered && typeof relayData?.message === "string") {
            relayHint = relayData.message
          }
        } catch {
          relayDelivered = false
        }
      }

      if (relayDelivered) {
        playInterfaceSound("success")
        setSentInfo({
          gmailUrl: fallbackGmailUrl,
          mailtoUrl: fallbackMailtoUrl,
          mode: "delivered",
          statusNote: `Delivered directly to ${recipientEmail}.`,
        })
        setMessage("")
        setReplyTo("")
      } else {
        playInterfaceSound("droplet")
        const needsActivation = /activat/i.test(relayHint)
        const noteText = needsActivation
          ? `One-time FormSubmit activation sent to ${recipientEmail} — open it once, or send now via Gmail:`
          : `Auto-relay unavailable without server key — send directly to ${recipientEmail} via Gmail:`
        setSentInfo({
          gmailUrl: fallbackGmailUrl,
          mailtoUrl: fallbackMailtoUrl,
          mode: "fallback",
          statusNote: noteText,
        })
      }
    } catch {
      setErrorMsg("Network error. Try copying email directly above.")
      playInterfaceSound("droplet")
    } finally {
      setSubmitting(false)
    }
  }

  const socialIcons = [
    {
      label: "X",
      href: PROFILE.socials.twitter.href,
      icon: <XMarkIcon />,
    },
    {
      label: "GitHub",
      href: PROFILE.socials.github.href,
      icon: <GitHubMarkIcon />,
    },
    {
      label: "LinkedIn",
      href: PROFILE.socials.linkedin.href,
      icon: <LinkedInMarkIcon />,
    },
    {
      label: "Behance",
      href: PROFILE.socials.behance.href,
      icon: <BehanceMarkIcon />,
    },
    {
      label: "Instagram",
      href: PROFILE.socials.instagram.href,
      icon: <InstagramMarkIcon />,
    },
  ]

  return (
    <SectionReveal
      id="contact"
      className="mx-auto w-full max-w-[632px] px-6 pt-14 sm:pt-16"
    >
      {/* Nested chat-composer card matching saadb.me */}
      <form
        onSubmit={handleSubmit}
        className="flex flex-col rounded-[14px] border border-border/80 bg-foreground/[0.025] transition-colors duration-200 focus-within:border-foreground/25"
      >
        {/* Top utility bar: socials left, Email / Book a call / CV right */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2">
          <div className="flex items-center gap-0.5">
            {socialIcons.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                aria-label={item.label}
                title={item.label}
                className="flex items-center justify-center rounded-[6px] p-1.5 text-muted-foreground transition-colors duration-150 hover:bg-foreground/[0.06] hover:text-foreground"
              >
                {item.icon}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              data-sound-custom
              onClick={copy}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-[6px] px-2 py-1 text-[12px] text-muted-foreground transition-colors duration-150 hover:bg-foreground/[0.05] hover:text-foreground active:scale-[0.97]"
            >
              {copied ? (
                <Check className="size-3 text-emerald-500" />
              ) : (
                <Mail className="size-3 opacity-80" />
              )}
              <span>{copied ? "Copied" : "Email"}</span>
            </button>

            <button
              type="button"
              data-sound-custom
              onClick={handleBookCallPrefill}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-[6px] px-2 py-1 text-[12px] text-muted-foreground transition-colors duration-150 hover:bg-foreground/[0.05] hover:text-foreground active:scale-[0.97]"
            >
              <Calendar className="size-3 opacity-80" />
              <span>Book a call</span>
            </button>

            <button
              type="button"
              data-sound-custom
              onClick={() => {
                playInterfaceSound("chime")
                setResumeOpen(true)
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-[6px] px-2 py-1 text-[12px] text-muted-foreground transition-colors duration-150 hover:bg-foreground/[0.05] hover:text-foreground active:scale-[0.97]"
            >
              <FileText className="size-3 opacity-80" />
              <span>CV</span>
            </button>
          </div>
        </div>

        {/* Inner elevated composer surface */}
        <div className="mx-1.5 mb-1.5 rounded-[10px] border border-border/75 bg-card/85 px-3.5 pb-2.5 pt-3 transition-colors duration-200 focus-within:border-foreground/25">
          {sentInfo ? (
            <div className="flex flex-wrap items-center justify-between gap-3 py-1.5">
              <div className="flex items-center gap-2 text-[13px] text-foreground">
                {sentInfo.mode === "delivered" ? (
                  <CheckCircle2 className="size-4 shrink-0 text-emerald-500" />
                ) : (
                  <Mail className="size-4 shrink-0 text-amber-500" />
                )}
                <span>{sentInfo.statusNote}</span>
              </div>
              <div className="flex flex-wrap items-center gap-3 font-mono text-[11px]">
                <a
                  href={sentInfo.gmailUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={
                    sentInfo.mode === "fallback"
                      ? "inline-flex items-center gap-1 rounded-md border border-border/80 bg-background/70 px-2.5 py-1 text-foreground transition-colors hover:border-foreground/30 hover:bg-background"
                      : "inline-flex items-center gap-1 text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
                  }
                >
                  <span>
                    {sentInfo.mode === "fallback" ? "Send via Gmail" : "Open Gmail"}
                  </span>
                  <ArrowUpRight className="size-3" />
                </a>
                {sentInfo.mode === "fallback" ? (
                  <a
                    href={sentInfo.mailtoUrl}
                    className="inline-flex items-center gap-1 text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
                  >
                    <span>Mail app</span>
                    <ArrowUpRight className="size-3" />
                  </a>
                ) : null}
                <button
                  type="button"
                  onClick={() => {
                    setSentInfo(null)
                    requestAnimationFrame(() => textareaRef.current?.focus())
                  }}
                  className="cursor-pointer text-muted-foreground transition-colors hover:text-foreground"
                >
                  {sentInfo.mode === "fallback" ? "Edit note" : "New note"}
                </button>
              </div>
            </div>
          ) : (
            <>
              <textarea
                ref={textareaRef}
                rows={1}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value)
                  if (errorMsg) setErrorMsg(null)
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault()
                    handleSubmit()
                  }
                }}
                aria-label="Send Shubham a message"
                placeholder="A role, a project, an idea, or just a hello. Say what's on your mind."
                className="block w-full resize-none border-0 bg-transparent text-[13px] leading-[1.55] text-foreground placeholder:text-muted-foreground/55 focus:outline-none"
              />

              <div className="mt-2 flex items-center justify-between gap-3">
                <div className="min-w-0 flex-1">
                  {hasText ? (
                    <input
                      type="email"
                      value={replyTo}
                      onChange={(e) => {
                        setReplyTo(e.target.value)
                        if (errorMsg) setErrorMsg(null)
                      }}
                      aria-label="Your reply email address"
                      placeholder="your@email.com (optional for reply)"
                      className="w-full max-w-[260px] bg-transparent font-mono text-[11px] text-foreground placeholder:text-muted-foreground/55 focus:outline-none"
                    />
                  ) : null}
                  {errorMsg ? (
                    <p className="mt-1 font-mono text-[11px] text-destructive">
                      {errorMsg}
                    </p>
                  ) : null}
                </div>

                <button
                  type="submit"
                  data-sound-custom
                  disabled={!hasText || submitting}
                  aria-label="Send message"
                  className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-full bg-foreground text-background transition-[opacity,transform] duration-150 disabled:cursor-default disabled:opacity-20 enabled:hover:opacity-90 enabled:active:scale-95"
                >
                  <ChevronUp className="size-4 stroke-[2.2]" />
                </button>
              </div>
            </>
          )}
        </div>
      </form>

      <p className="mt-2.5 text-center text-[11.5px] text-muted-foreground/75">
        All queries go straight to my inbox.
      </p>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <CopyNotice visible={copied} email={PROFILE.email} />
    </SectionReveal>
  )
}
