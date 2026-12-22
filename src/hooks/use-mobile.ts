import * as React from "react"

const MOBILE_BREAKPOINT = 768

/**
 * Subscribe to the viewport's mobile/non-mobile state via `useSyncExternalStore`.
 *
 * This avoids the `setState-in-effect` pattern that triggers cascading renders
 * (and is flagged by React 19 / Next.js 16's `react-hooks/set-state-in-effect`
 * rule). The server snapshot is `false` so initial server-rendered markup is
 * consistent with the desktop layout; hydration swaps in the live value.
 */
function subscribe(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {}
  const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
  mql.addEventListener("change", callback)
  return () => mql.removeEventListener("change", callback)
}

function getClientSnapshot(): boolean {
  if (typeof window === "undefined") return false
  return window.innerWidth < MOBILE_BREAKPOINT
}

function getServerSnapshot(): boolean {
  return false
}

export function useIsMobile(): boolean {
  return React.useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot,
  )
}
