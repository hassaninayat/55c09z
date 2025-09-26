import { useState } from "react"
import { Link, NavLink, useLocation } from "react-router-dom"
import { Menu, X, Paintbrush, Palette, Sparkles, Instagram, Linkedin, Github } from "lucide-react"
import { Button } from "@/components/ui/button"

const NAV_ITEMS = [
  { name: "Portfolio", path: "/#portfolio" },
  { name: "About", path: "/#about" },
  { name: "Services", path: "/#services" },
  { name: "Testimonials", path: "/#testimonials" },
  { name: "Blog", path: "/blog" },
  { name: "Contact", path: "/#contact" },
]

const SOCIALS = [
  { name: "Instagram", url: "https://instagram.com", icon: Instagram },
  { name: "LinkedIn", url: "https://linkedin.com", icon: Linkedin },
  { name: "Github", url: "https://github.com", icon: Github },
]

const LOGO = {
  src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=facearea&w=128&h=128&q=80",
  alt: "Elena Sanders Graphic Designer Logo",
  name: "Elena Sanders",
  tagline: "Graphic Designer",
}

function classNames(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ")
}

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  // Automatically close menu on new navigation
  // (You might want to improve behavior with router listener in production)
  const closeMobile = () => setMobileOpen(false)

  return (
    <header className={
      classNames(
        "sticky top-0 z-40 backdrop-blur-xl transition-colors supports-backdrop-blur:[backdrop-filter:blur(20px)]",
        "bg-gradient-to-b from-white/80 to-white/20 dark:from-slate-950/90 dark:to-blue-950/60",
        "border-b border-blue-900/10 dark:border-blue-900/30 shadow-md shadow-blue-400/5"
      )
    }
      aria-label="Main site header"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 py-0 flex items-center justify-between min-h-20 transition-all">
        <div className="flex flex-row items-center gap-4">
          <Link to="/" aria-label="Go to homepage" className="flex items-center gap-3 group">
            <span
              className="
                rounded-full bg-gradient-to-br from-blue-400 to-blue-700 dark:from-blue-700 dark:to-blue-600 
                p-[2.5px] shadow-lg transition-shadow
                group-hover:shadow-blue-400/80
              "
            >
              <img
                src={LOGO.src}
                alt={LOGO.alt}
                className="block rounded-full w-10 h-10 object-cover border-2 border-white dark:border-neutral-800 shadow-inner"
                draggable={false}
              />
            </span>
            <span className="flex flex-col">
              <span className="text-base sm:text-lg md:text-xl font-bold tracking-tight text-slate-900 dark:text-white leading-5 sm:leading-6">
                {LOGO.name}
              </span>
              <span className="text-xs md:text-sm font-medium text-blue-700 dark:text-blue-300/[.85] tracking-wide uppercase">
                {LOGO.tagline}
              </span>
            </span>
          </Link>
        </div>
        {/* Desktop Navigation */}
        <nav
          aria-label="Main site navigation"
          className="hidden md:flex flex-1 items-center flex-row justify-center gap-2 lg:gap-6"
        >
          {NAV_ITEMS.map(({ name, path }) => {
            // On hash hrefs, detect properly from location.hash for active
            const isActive =
              path === "/"
                ? location.pathname === "/"
                : path.startsWith("/#")
                ? location.hash === path.replace("/#", "#")
                : location.pathname.startsWith(path)
            return (
              <NavLink
                key={name}
                to={path}
                onClick={closeMobile}
                aria-current={isActive ? "page" : undefined}
                className={classNames(
                  "group px-4 py-2 font-medium rounded-full transition",
                  "text-slate-800 dark:text-slate-200 hover:text-blue-700 dark:hover:text-blue-300",
                  "hover:bg-blue-50/60 dark:hover:bg-blue-900/25",
                  isActive &&
                    "text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/80 font-semibold shadow"
                )}
              >
                {name}
              </NavLink>
            )
          })}
        </nav>
        {/* CTA + Socials */}
        <div className="hidden md:flex flex-row items-center gap-3">
          <div className="flex flex-row gap-1.5 pr-2">
            {SOCIALS.map(({ url, icon: Icon, name }) => (
              <a
                key={name}
                href={url}
                title={name}
                rel="noopener noreferrer"
                target="_blank"
                className="group px-2 py-2 rounded-full focus-visible:outline-2 focus-visible:outline-blue-500 transition bg-transparent hover:bg-blue-100 dark:hover:bg-blue-800/60"
                aria-label={`Go to ${name}`}
              >
                <Icon
                  size={20}
                  className="text-blue-700 dark:text-blue-300 group-hover:text-blue-950 dark:group-hover:text-blue-100 transition-colors"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
          <Button asChild size="sm" className="bg-blue-700/90 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 font-semibold px-6 text-white dark:text-white shadow-[0_2px_16px_-1px_rgba(56,182,255,0.09)] border-0 rounded-full transition">
            <Link to="/#contact" aria-label="Hire me">
              <Sparkles className="inline-block mr-2 -mt-0.5" size={18} />
              Hire Me
            </Link>
          </Button>
        </div>
        {/* Mobile Hamburger */}
        <div className="md:hidden flex items-center">
          <button
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            title={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((o) => !o)}
            className={classNames(
              "inline-flex items-center justify-center p-2 rounded-full", 
              "focus-visible:outline-2 focus-visible:outline-blue-600",
              "transition bg-white/70 dark:bg-blue-950/80 shadow hover:bg-blue-50 dark:hover:bg-blue-950"
            )}
          >
            {mobileOpen ? <X size={28} className="text-blue-800 dark:text-blue-200" /> : <Menu size={28} className="text-blue-700 dark:text-blue-300" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={classNames(
          "md:hidden",
          "fixed left-0 top-0 w-full h-full bg-gradient-to-br from-white via-blue-50/80 to-blue-100/80 dark:from-slate-950 dark:via-blue-950/90 dark:to-blue-950/95",
          "backdrop-blur-2xl transition-all duration-300 ease-in-out z-50",
          mobileOpen ? "translate-x-0 opacity-100" : "-translate-y-8 opacity-0 pointer-events-none",
          "pt-6 pb-8 flex flex-col"
        )}
        style={{ transitionProperty: "opacity, transform" }}
        role="menu"
        aria-label="Site menu"
        tabIndex={mobileOpen ? 0 : -1}
        aria-hidden={!mobileOpen}
      >
        <div className="px-6 pb-8 flex flex-col h-full">
          <div className="flex items-center justify-between mb-8">
            <Link to="/" className="flex items-center gap-3" tabIndex={mobileOpen ? 0 : -1} onClick={closeMobile}>
              <Palette className="text-blue-700 dark:text-blue-300" size={28} />
              <span className="text-xl font-bold text-blue-900 dark:text-blue-200 tracking-tight">{LOGO.name}</span>
            </Link>
            <button
              aria-label="Close menu"
              onClick={() => setMobileOpen(false)}
              tabIndex={mobileOpen ? 0 : -1}
              className="p-2 rounded-full focus-visible:outline-2 focus-visible:outline-blue-500 transition bg-white/90 dark:bg-blue-900 hover:bg-blue-100 dark:hover:bg-blue-800"
              type="button"
            >
              <X size={26} className="text-blue-700 dark:text-blue-200" />
            </button>
          </div>
          <nav className="flex flex-col gap-2" aria-label="Main menu mobile">
            {NAV_ITEMS.map(({ name, path }) => {
              const isActive =
                path === "/"
                  ? location.pathname === "/"
                  : path.startsWith("/#")
                  ? location.hash === path.replace("/#", "#")
                  : location.pathname.startsWith(path)
              return (
                <NavLink
                  key={name}
                  to={path}
                  tabIndex={mobileOpen ? 0 : -1}
                  onClick={closeMobile}
                  aria-current={isActive ? "page" : undefined}
                  className={classNames(
                    "w-full px-4 py-3 rounded-xl font-semibold text-lg tracking-wide",
                    "text-blue-900 dark:text-blue-100 transition bg-transparent hover:bg-blue-100 focus:bg-blue-50 dark:hover:bg-blue-950/50 dark:focus:bg-blue-900/40",
                    isActive && "bg-blue-200/70 dark:bg-blue-900/90 text-blue-900 dark:text-blue-200"
                  )}
                >
                  {name}
                </NavLink>
              )
            })}
          </nav>
          <div className="mt-auto pt-8">
            <Button asChild size="lg" className="w-full bg-blue-700 hover:bg-blue-800 dark:bg-blue-700/80 dark:hover:bg-blue-900 border-0 rounded-full text-white font-bold text-base tracking-tight shadow-lg">
              <Link to="/#contact" onClick={closeMobile} aria-label="Hire me (mobile)">
                <Sparkles className="mr-2" size={20} /> Hire Me
              </Link>
            </Button>
            <div className="flex flex-row justify-center gap-2 mt-7">
              {SOCIALS.map(({ url, icon: Icon, name }) => (
                <a
                  key={name}
                  href={url}
                  title={name}
                  rel="noopener noreferrer"
                  target="_blank"
                  tabIndex={mobileOpen ? 0 : -1}
                  className="p-2 rounded-full bg-white/60 dark:bg-blue-950 ring-1 ring-blue-100 dark:ring-blue-800 hover:bg-blue-100 hover:scale-105 focus-visible:outline-2 focus-visible:outline-blue-600 transition"
                  aria-label={`Go to ${name} (mobile)`
                  }
                >
                  <Icon
                    size={20}
                    className="text-blue-600 dark:text-blue-300"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
            <div className="text-xs text-center mt-6 text-blue-900/60 dark:text-blue-100/75">
              <Paintbrush className="inline-block mr-1 -mt-0.5" size={13} />
              Designed with ♥ by Elena Sanders
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header