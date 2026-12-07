"use client"

import * as React from "react"
import { usePathname, useRouter } from "next/navigation"

export type PortfolioEdition = "classic" | "studio"

const STORAGE_KEY = "shubham-portfolio-edition"

interface PortfolioEditionContextValue {
  /** User's selected edition ("classic" | "studio") */
  edition: PortfolioEdition
  /** Effective edition taking route-specific pages like /sandbox into account */
  effectiveEdition: PortfolioEdition
  /** Brief visual transition flag while shifting between editions */
  isTransitioning: boolean
  /** True after client storage/query sync */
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
    (pathname.startsWith("/works/") && pathname !== "/works/vity") ||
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

  // Resolve initial edition from URL query param (?edition=studio) or localStorage
  React.useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search)
      const queryEdition = params.get("edition") || params.get("portfolio")
      if (queryEdition === "studio" || queryEdition === "classic") {
        setEdition(queryEdition)
        window.localStorage.setItem(STORAGE_KEY, queryEdition)
      } else if (isStudioOnlyRoute(pathname)) {
        setEdition("studio")
        window.localStorage.setItem(STORAGE_KEY, "studio")
      } else {
        const saved = window.localStorage.getItem(STORAGE_KEY)
        if (saved === "studio" || saved === "classic") {
          setEdition(saved)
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
      if (next === effectiveEdition && (pathname === "/" || pathname === "/works/vity")) {
        return
      }

      if (transitionTimerRef.current) {
        clearTimeout(transitionTimerRef.current)
      }

      setIsTransitioning(true)

      try {
        window.localStorage.setItem(STORAGE_KEY, next)
      } catch {
        // Ignore storage errors
      }

      transitionTimerRef.current = setTimeout(() => {
        setEdition(next)

        // If switching away from an edition-specific route, return cleanly to unified home
        if (next === "classic" && isStudioOnlyRoute(pathname)) {
          router.push("/")
        } else if (next === "studio" && isClassicOnlyRoute(pathname)) {
          router.push("/?edition=studio")
        } else if (pathname === "/") {
          const url = new URL(window.location.href)
          if (next === "studio") {
            url.searchParams.set("edition", "studio")
          } else {
            url.searchParams.delete("edition")
            url.searchParams.delete("portfolio")
          }
          url.hash = ""
          window.history.replaceState({}, "", url.pathname + url.search)
          window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior })
        } else if (pathname === "/works/vity") {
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
