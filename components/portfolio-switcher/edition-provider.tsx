"use client"

import * as React from "react"
import { usePathname, useRouter } from "next/navigation"

export type PortfolioEdition = "classic" | "studio"

const STORAGE_KEY = "shubham-portfolio-edition"

function persistEdition(next: PortfolioEdition) {
  try {
    window.localStorage.setItem(STORAGE_KEY, next)
  } catch {
    // Ignore storage access errors in private contexts
  }
  try {
    document.cookie = `${STORAGE_KEY}=${next}; path=/; max-age=31536000; SameSite=Lax`
  } catch {
    // Ignore restricted cookie contexts
  }
}

function readCookieEdition(): PortfolioEdition | null {
  try {
    const match = document.cookie
      .split("; ")
      .find((entry) => entry.startsWith(`${STORAGE_KEY}=`))
    const val = match?.split("=")[1]
    return val === "studio" || val === "classic" ? val : null
  } catch {
    return null
  }
}

interface PortfolioEditionContextValue {
  /** User's selected edition ("classic" | "studio") */
  edition: PortfolioEdition
  /** Effective edition taking route-specific pages like /sandbox into account */
  effectiveEdition: PortfolioEdition
  /** Brief visual transition flag while shifting between editions */
  isTransitioning: boolean
  /** True after client storage sync */
  isHydrated: boolean
  switchEdition: (next: PortfolioEdition) => void
}

const PortfolioEditionContext = React.createContext<PortfolioEditionContextValue>({
  edition: "classic",
  effectiveEdition: "classic",
  isTransitioning: false,
  isHydrated: false,
  switchEdition: () => {},
})

function isStudioOnlyRoute(pathname: string | null): boolean {
  return pathname?.startsWith("/sandbox") ?? false
}

function isClassicOnlyRoute(pathname: string | null): boolean {
  if (!pathname) return false
  return (
    pathname === "/about" ||
    (pathname.startsWith("/works/") &&
      pathname !== "/works/vity" &&
      pathname !== "/works/zumlo") ||
    pathname.startsWith("/lab") ||
    pathname.startsWith("/proposals") ||
    pathname.startsWith("/unplugged") ||
    pathname === "/v1" ||
    pathname === "/v2"
  )
}

export function PortfolioEditionProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const router = useRouter()

  const [edition, setEdition] = React.useState<PortfolioEdition>("classic")
  const [isHydrated, setIsHydrated] = React.useState(false)
  const [isTransitioning, setIsTransitioning] = React.useState(false)
  const transitionTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)

  // Hydrate edition from localStorage/cookie and clean legacy ?edition= query params from URL
  React.useEffect(() => {
    try {
      const url = new URL(window.location.href)
      const queryEdition =
        url.searchParams.get("edition") || url.searchParams.get("portfolio")

      if (queryEdition === "studio" || queryEdition === "classic") {
        setEdition(queryEdition)
        persistEdition(queryEdition)
        url.searchParams.delete("edition")
        url.searchParams.delete("portfolio")
        window.history.replaceState({}, "", url.pathname + url.search + url.hash)
      } else if (isStudioOnlyRoute(pathname)) {
        setEdition("studio")
        persistEdition("studio")
      } else {
        const saved =
          (window.localStorage.getItem(STORAGE_KEY) as PortfolioEdition | null) ||
          readCookieEdition()
        if (saved === "studio" || saved === "classic") {
          setEdition(saved)
          persistEdition(saved)
        }
      }
    } catch {
      // Ignore storage access errors in private contexts
    } finally {
      setIsHydrated(true)
    }
  }, [pathname])

  const effectiveEdition: PortfolioEdition = React.useMemo(() => {
    if (isStudioOnlyRoute(pathname)) return "studio"
    if (isClassicOnlyRoute(pathname)) return "classic"
    return edition
  }, [edition, pathname])

  // Synchronize <html data-portfolio="..."> attribute for scoped tokens & styles
  React.useEffect(() => {
    document.documentElement.dataset.portfolio = effectiveEdition
  }, [effectiveEdition])

  React.useEffect(() => {
    return () => {
      if (transitionTimerRef.current) {
        clearTimeout(transitionTimerRef.current)
      }
    }
  }, [])

  const switchEdition = React.useCallback(
    (next: PortfolioEdition) => {
      if (
        next === effectiveEdition &&
        (pathname === "/" ||
          pathname === "/works/vity" ||
          pathname === "/works/zumlo")
      ) {
        return
      }

      if (transitionTimerRef.current) {
        clearTimeout(transitionTimerRef.current)
      }

      setIsTransitioning(true)
      persistEdition(next)

      transitionTimerRef.current = setTimeout(() => {
        setEdition(next)

        // Switch editions cleanly without adding ?edition= query parameters
        if (
          (next === "classic" && isStudioOnlyRoute(pathname)) ||
          (next === "studio" && isClassicOnlyRoute(pathname))
        ) {
          router.push("/")
        } else if (pathname === "/") {
          const url = new URL(window.location.href)
          url.searchParams.delete("edition")
          url.searchParams.delete("portfolio")
          url.hash = ""
          window.history.replaceState({}, "", url.pathname + url.search)
          window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior })
        } else if (pathname === "/works/vity" || pathname === "/works/zumlo") {
          window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior })
        }

        // Clear transition overlay once React renders the target edition
        requestAnimationFrame(() => {
          setTimeout(() => setIsTransitioning(false), 120)
        })
      }, 140)
    },
    [effectiveEdition, pathname, router]
  )

  return (
    <PortfolioEditionContext.Provider
      value={{
        edition,
        effectiveEdition,
        isTransitioning,
        isHydrated,
        switchEdition,
      }}
    >
      {children}

      {/* Editorial curtain pulse when shifting between Classic and Studio editions */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-[10060] transition-opacity duration-200 ${
          isTransitioning ? "opacity-100" : "opacity-0"
        } ${
          effectiveEdition === "studio"
            ? "bg-background/80 backdrop-blur-[3px]"
            : "bg-[#FEFBF4]/80 backdrop-blur-[3px]"
        }`}
      />
    </PortfolioEditionContext.Provider>
  )
}

export function usePortfolioEdition() {
  return React.useContext(PortfolioEditionContext)
}
