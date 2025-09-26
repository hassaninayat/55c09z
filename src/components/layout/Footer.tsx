import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Mail, Phone, Instagram, Linkedin, Github } from "lucide-react"
import { Link } from "react-router-dom"

const company = {
  name: "Ava Rubén Portfolios",
  tagline: "Graphic Design that Connects.",
  description:
    "Ava Rubén is a multidisciplinary graphic designer specializing in branding, visual identity, and digital experiences. Passionate about transforming concepts into captivating visual stories.",
  year: 2025,
}

const contact = {
  email: "hello@avaruben.design",
  phone: "+1 (347) 555–2087",
  address: "Brooklyn, NY, USA",
}

const socialLinks = [
  {
    title: "Instagram",
    icon: Instagram,
    url: "https://instagram.com/avaruben.design",
    handle: "@avaruben.design",
  },
  {
    title: "LinkedIn",
    icon: Linkedin,
    url: "https://linkedin.com/in/avaruben",
    handle: "Ava Rubén",
  },
  {
    title: "GitHub",
    icon: Github,
    url: "https://github.com/avaruben-design",
    handle: "avaruben-design",
  },
]

function Footer() {
  return (
    <footer
      className="relative mt-14 lg:mt-24 px-4 md:px-8 pt-12 pb-6 bg-gradient-to-r from-slate-800 via-blue-900 to-slate-900 text-slate-100"
      aria-labelledby="footer-heading"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-14 md:gap-4 items-stretch justify-between">
        {/* Branding / Description */}
        <div className="flex-1 min-w-60">
          <Link to="/" aria-label={company.name + " homepage"}>
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-blue-600 to-blue-400 rounded-lg p-2 shadow-2xl">
                <svg
                  width={38}
                  height={38}
                  viewBox="0 0 40 40"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  role="img"
                  aria-label="Ava Rubén logo"
                >
                  <rect width={40} height={40} rx={12} fill="url(#grad)" />
                  <path
                    d="M24 11L16 29M9.5 24.5L17.8 14M30.5 24.5L22.25 14"
                    stroke="#fff"
                    strokeWidth={2.2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <defs>
                    <linearGradient id="grad" x1="0" y1="0" x2="44" y2="44" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#1e40af" />
                      <stop offset="1" stopColor="#38bdf8" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <span className="font-extrabold text-lg tracking-widest text-blue-200 uppercase">
                {company.name}
              </span>
            </div>
          </Link>
          <div className="mt-4 text-blue-100 font-medium max-w-xs opacity-80 leading-relaxed text-sm">
            {company.description}
          </div>
          <div className="mt-3">
            <span className="inline-block rounded-full border border-blue-200/30 bg-white/5 backdrop-blur px-3 py-1 text-xs text-blue-200 font-bold tracking-wide uppercase shadow shadow-blue-900/10">
              {company.tagline}
            </span>
          </div>
        </div>
        {/* Contact Info */}
        <nav
          className="flex-1 min-w-52 flex flex-col gap-2 text-blue-100"
          aria-label="Footer Contact Information"
        >
          <h2 className="font-semibold text-base tracking-widest text-blue-200 mb-3 uppercase">
            Contact
          </h2>
          <div className="flex items-center gap-2 mt-2">
            <Mail className="text-blue-300" size={18} aria-hidden="true" />
            <a
              className="hover:underline hover:text-blue-200 transition-colors focus-visible:outline-blue-600"
              href={`mailto:${contact.email}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Email Ava"
            >
              {contact.email}
            </a>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="text-blue-300" size={18} aria-hidden="true" />
            <a
              className="hover:underline hover:text-blue-200 transition-colors focus-visible:outline-blue-600"
              href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`}
              aria-label="Phone Ava"
            >
              {contact.phone}
            </a>
          </div>
          <div className="flex items-center gap-2">
            <svg
              aria-hidden="true"
              width={18}
              height={18}
              fill="none"
              viewBox="0 0 24 24"
              className="text-blue-300"
            >
              <path
                d="M21 10.2a8.84 8.84 0 0 1-9 8.8a8.84 8.84 0 0 1-9-8.8V8.5L12 3l9 5.5v1.7z"
                stroke="currentColor"
                strokeWidth={1.6}
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </svg>
            <span className="text-slate-100">{contact.address}</span>
          </div>
        </nav>
        {/* Social Links */}
        <div className="flex-1 min-w-48 flex flex-col gap-3">
          <h2 className="font-semibold text-base tracking-widest text-blue-200 mb-3 uppercase">
            Social
          </h2>
          <ul className="flex flex-col gap-3">
            {socialLinks.map((social) => (
              <li key={social.title}>
                <a
                  href={social.url}
                  className="group flex items-center gap-3 text-blue-100 font-medium hover:text-blue-200 focus-visible:outline-blue-600 transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow on ${social.title}: ${social.handle}`}
                >
                  <social.icon className="w-5 h-5 text-blue-400 group-hover:text-blue-200 transition-colors" aria-hidden="true" />
                  <span>
                    {social.handle}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3">
            <Button
              asChild
              variant="secondary"
              className="bg-gradient-to-r from-blue-800 to-blue-500 text-slate-100 border-none shadow-lg hover:from-blue-700 hover:to-blue-400 focus-visible:outline-blue-500 rounded-lg transition-all py-2 px-5 text-sm font-semibold"
            >
              <a
                href="mailto:hello@avaruben.design"
                aria-label="Get In Touch"
              >
                Get In Touch
              </a>
            </Button>
          </div>
        </div>
      </div>
      <Separator className="w-full my-8 border-blue-900/70" />
      <div className="flex flex-col md:flex-row gap-3 md:gap-0 items-center justify-between max-w-7xl mx-auto px-2 text-xs text-blue-300">
        <span>
          © {company.year} {company.name}. All rights reserved.
        </span>
        <span>
          Designed &amp; coded with <span aria-label="heart" className="text-blue-400 font-bold">♥</span> by Ava Rubén
        </span>
      </div>
    </footer>
  )
}
export default Footer