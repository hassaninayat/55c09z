import { Button } from "@/components/ui/button"
import { useNavigate } from "react-router-dom"
import { motion } from "framer-motion"

const headline = "Creating Everyday Visual Impact"
const subheadline =
  "Hi, I'm Alex Rivera — a multidisciplinary graphic designer building remarkable brand experiences with a minimalist, sophisticated touch."
const ctaPrimary = "View Portfolio"
const ctaSecondary = "Contact Me"

const backgroundGradient =
  "bg-gradient-to-br from-blue-900 via-slate-900 to-blue-800 dark:from-slate-950 dark:via-blue-950 dark:to-slate-900"

const HeroSection = () => {
  const navigate = useNavigate()

  return (
    <section
      className={`relative overflow-hidden w-full min-h-[72vh] flex items-center justify-center ${backgroundGradient}`}
      aria-label="Hero"
      style={{
        backgroundImage:
          "url(https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=80)",
        backgroundBlendMode: "overlay",
        backgroundPosition: "center",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="absolute z-0 inset-0 bg-blue-950/60 dark:bg-blue-950/70 backdrop-blur-[2px]" />
      <div className="relative z-10 px-6 sm:px-10 py-20 flex flex-col items-center max-w-4xl w-full text-center">
        <motion.h1
          className="text-[clamp(2rem,9vw,3.6rem)] font-extrabold leading-[1.07] tracking-tight text-white drop-shadow-xl mb-6"
          initial={{ opacity: 0, y: 48 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          {headline}
        </motion.h1>
        <motion.p
          className="text-lg sm:text-xl md:text-2xl font-medium text-blue-100/90 dark:text-blue-200/80 mb-10 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.9, ease: "easeOut" }}
        >
          {subheadline}
        </motion.p>
        <motion.div
          className="flex flex-col sm:flex-row items-center mx-auto gap-4 justify-center"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.40, duration: 0.7, ease: "easeOut" }}
        >
          <Button
            size="lg"
            className="rounded-full px-8 py-5 text-lg bg-blue-700 hover:bg-blue-600 focus-visible:ring-blue-400 transition-all duration-200 shadow-2xl shadow-blue-600/20 dark:bg-blue-800 dark:hover:bg-blue-700 dark:focus-visible:ring-blue-400"
            onClick={() => navigate("/portfolio")}
            aria-label="View Portfolio"
          >
            {ctaPrimary}
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="rounded-full px-8 py-5 text-lg border-blue-200/30 bg-white/10 backdrop-blur-md text-white/90 hover:bg-blue-100/10 hover:text-blue-100 focus-visible:ring-blue-200 transition-all duration-200 border-2 shadow-xl shadow-black/10 dark:border-blue-200/40"
            onClick={() => navigate("/contact")}
            aria-label="Contact Me"
          >
            {ctaSecondary}
          </Button>
        </motion.div>
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-20"
      >
        <svg
          className="absolute top-[-100px] left-[-240px] w-[600px] h-[600px] opacity-30 -z-1 blur-2xl hidden md:block"
          viewBox="0 0 700 700"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient
              id="hero-burst"
              cx="50%"
              cy="50%"
              r="60%"
              fx="60%"
              fy="35%"
              gradientTransform="rotate(20)"
            >
              <stop stopColor="#113CFC" stopOpacity="0.6" />
              <stop offset="0.3" stopColor="#38bdf8" stopOpacity="0.2" />
              <stop offset="1" stopColor="#0ea5e9" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="350" cy="350" r="350" fill="url(#hero-burst)" />
        </svg>
      </div>
    </section>
  )
}

export default HeroSection