"use client"

/**
 * Non-blocking loading indicator: a thin animated bar along the top of the viewport.
 * Replaces the old full-screen blurred Lottie overlay, which hid the page on every fetch.
 * `color` is accepted for backwards compatibility and ignored.
 */
const Loading = (_props: { color?: string }) => {
  return (
    <div role="progressbar" aria-label="Loading" className="fixed inset-x-0 top-0 z-[9999] h-0.5 overflow-hidden bg-accent-100">
      <div className="h-full w-1/3 animate-[loading-bar_1.1s_ease-in-out_infinite] bg-accent-600" />
      <style>{`@keyframes loading-bar { 0% { transform: translateX(-100%) } 100% { transform: translateX(300%) } }`}</style>
    </div>
  )
}

export default Loading
