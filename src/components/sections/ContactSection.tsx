import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import ContactForm from "@/components/forms/ContactForm"
import { Mail, Phone, MapPin, Instagram, Linkedin, Github, ArrowRight } from "lucide-react"
import { motion } from "framer-motion"

const contactInfo = {
  name: "Alex Morgan",
  title: "Graphic Designer",
  email: "alex.morgan.design@gmail.com",
  phone: "+1 (555) 234-5678",
  address: "745 Artistry Lane, Brooklyn, NY 11201",
  socials: [
    {
      platform: "Instagram",
      icon: Instagram,
      url: "https://instagram.com/alexmorgan.design",
      handle: "@alexmorgan.design"
    },
    {
      platform: "LinkedIn",
      icon: Linkedin,
      url: "https://linkedin.com/in/alexmorgandesign",
      handle: "/in/alexmorgandesign"
    },
    {
      platform: "GitHub",
      icon: Github,
      url: "https://github.com/alexmorgandesign",
      handle: "/alexmorgandesign"
    }
  ],
  mapEmbedUrl: "https://www.openstreetmap.org/export/embed.html?bbox=-74.00457000732423%2C40.69398438012969%2C-73.96476745605469%2C40.704390985191914&layer=mapnik"
}

const infoMotion = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  transition: { delay: 0.08, duration: 0.85, type: "spring" }
}

const ContactSection = () => {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative py-24 sm:py-28 md:py-32 bg-gradient-to-br from-slate-800 to-blue-900 overflow-hidden"
    >
      <motion.div
        initial={{ opacity: 0, y: 64 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, type: "spring" }}
        viewport={{ once: true }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-y-12 gap-x-10 items-start relative z-10">
          {/* Left - Contact Info & Map */}
          <div className="flex flex-col gap-8">
            {/* Contact Card */}
            <motion.div
              {...infoMotion}
              className="backdrop-blur-xl bg-white/5 border border-white/10 dark:shadow-blue-500/10 dark:shadow-2xl shadow-2xl 
                rounded-3xl overflow-hidden"
            >
              <Card className="bg-transparent border-none shadow-none">
                <CardHeader className="pb-2">
                  <Badge
                    className="mb-3 px-3 py-1 bg-blue-900/80 dark:text-white/90 text-sm border-0 shadow shadow-blue-900/30"
                  >
                    Let&apos;s connect
                  </Badge>
                  <CardTitle
                    id="contact-title"
                    className="text-3xl lg:text-4xl font-extrabold text-white tracking-tight"
                  >
                    Contact <span className="text-blue-400">Alex</span>
                  </CardTitle>
                  <div className="mt-1 text-gray-300 font-medium text-base tracking-wide">
                    Currently available for freelance projects & collaborations.
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Mail size={22} className="text-blue-400 shrink-0" aria-hidden />
                    <a
                      href={`mailto:${contactInfo.email}`}
                      className="text-white hover:text-blue-300 transition-colors focus:outline-none text-base underline underline-offset-4"
                    >
                      {contactInfo.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone size={22} className="text-blue-400 shrink-0" aria-hidden />
                    <a
                      href={`tel:${contactInfo.phone}`}
                      className="text-white hover:text-blue-300 transition-colors focus:outline-none text-base underline underline-offset-4"
                    >
                      {contactInfo.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin size={22} className="text-blue-400 shrink-0" aria-hidden />
                    <span className="text-white text-base">{contactInfo.address}</span>
                  </div>
                  <Separator className="bg-slate-400/30 my-4"/>
                  <div>
                    <div className="text-slate-300 text-sm mb-2 font-semibold uppercase tracking-wide">
                      Social Profiles
                    </div>
                    <div className="flex items-center gap-5">
                      {contactInfo.socials.map(({ platform, icon: Icon, url, handle }) => (
                        <a
                          key={platform}
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 group"
                          aria-label={platform}
                        >
                          <span
                            className="rounded-xl shadow-lg p-2 bg-blue-700/80 group-hover:bg-blue-400/80 transition"
                          >
                            <Icon size={19} className="text-white group-hover:text-slate-900 transition" />
                          </span>
                          <span className="sr-only">{handle}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
            {/* mini map - hidden on mobile */}
            <motion.div
              {...infoMotion}
              className="rounded-3xl overflow-hidden shadow-2xl shadow-blue-900/20 border border-blue-500/10 mt-4 hidden md:block"
            >
              <div className="w-full aspect-[16/8] bg-gradient-to-br from-slate-950 to-blue-950">
                <iframe
                  src={contactInfo.mapEmbedUrl}
                  title="Studio location map"
                  aria-label="Artistic loft location map in Brooklyn, New York"
                  loading="lazy"
                  className="w-full h-full border-0 rounded-3xl"
                  style={{ minHeight: 224 }}
                ></iframe>
              </div>
            </motion.div>
            {/* mobile link below contact form only */}
          </div>
          {/* Right - Contact Form */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 70 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.05, duration: 0.6, type: "spring" }}
              viewport={{ once: true }}
              className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-2 shadow-xl shadow-blue-800/20"
            >
              <Card className="bg-transparent border-0 shadow-none">
                <CardHeader>
                  <CardTitle className="text-2xl sm:text-3xl font-bold text-white tracking-tight leading-tight">
                    <span className="text-blue-400">Get in touch</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ContactForm />
                </CardContent>
              </Card>
            </motion.div>
            {/* Map link (mobile) */}
            <a
              href={`https://www.openstreetmap.org/#map=16/40.6981/-73.9848`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex md:hidden w-full max-w-sm items-center justify-center gap-2 text-blue-300 hover:text-blue-400 underline underline-offset-2 text-base font-medium transition"
              aria-label="Open location in Maps"
            >
              <MapPin size={18} aria-hidden />
              Studio location: Brooklyn, NY <ArrowRight size={16} aria-hidden />
            </a>
          </div>
        </div>
      </motion.div>
      {/* Decorative: Glass bubbles */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -z-10 left-0 top-0 w-[220px] h-[220px] rounded-[50%] blur-3xl bg-blue-600/20 opacity-60"
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.8 }}
        transition={{ duration: 1.8, delay: 0.2 }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -z-10 bottom-10 right-10 w-[160px] h-[160px] rounded-full blur-2xl bg-violet-500/20 opacity-50"
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.6 }}
        transition={{ duration: 2.5, delay: 0.35 }}
      />
    </section>
  )
}

export default ContactSection