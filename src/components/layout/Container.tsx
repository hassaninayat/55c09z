import React, { ReactNode } from "react"

type ContainerProps = {
  children: ReactNode
  className?: string
}

/**
 * Responsive max-width container optimized for professional portfolio layouts.
 * - Navy & blue subtle border radiant on large screens
 * - Neutral white/gray background for best visual contrast
 * - Applies natural spacing and padding for all breakpoints
 * - Easily composable via className extension
 */
const Container = ({ children, className }: ContainerProps) => (
  <div
    className={`mx-auto w-full
      max-w-[95vw] 
      md:max-w-4xl 
      lg:max-w-6xl 
      xl:max-w-7xl
      2xl:max-w-screen-2xl
      px-4 sm:px-6 lg:px-8 
      py-0
      bg-white/90 dark:bg-slate-900/70
      shadow-md shadow-blue-500/5
      border border-slate-100 dark:border-slate-800
      rounded-[1.2rem] 
      transition-all duration-200
      backdrop-blur-lg
      ${className ? className : ""}
    `}
    tabIndex={-1}
    aria-label="Main Content Section Container"
  >
    {children}
  </div>
)

export default Container