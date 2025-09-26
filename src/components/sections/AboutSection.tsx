import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Sparkles, Brush, Palette, Star, Users } from "lucide-react"

const COMPANY_DESCRIPTION =
  "Hello, I’m Morgan Rivers, an award-winning graphic designer specializing in branding, interfaces, and creative visuals. I blend clean minimalist aesthetics with modern design trends, working with global clients and startups to help brands visually stand out. My philosophy: purposeful simplicity leaves room for meaningful impact."

const MISSION_STATEMENT =
  "My mission is to craft intelligent, elegant graphic design that tells your brand story with clarity and purpose. I believe beautiful design should inspire action and build lasting connections."

const VALUES = [
  {
    icon: <Sparkles className="w-5 h-5 text-blue-700 dark:text-blue-400" aria-hidden />,
    title: "Creativity",
    description: "Endlessly exploring new boundaries and visual territories."
  },
  {
    icon: <Palette className="w-5 h-5 text-accent-700 dark:text-blue-300" aria-hidden />,
    title: "Craftsmanship",
    description: "Sweating the details—committed to the finest execution for every project."
  },
  {
    icon: <Brush className="w-5 h-5 text-secondary-600 dark:text-blue-300" aria-hidden />,
    title: "Integrity",
    description: "Designing honestly: purpose and authenticity guide my process."
  },
  {
    icon: <Users className="w-5 h-5 text-blue-400 dark:text-blue-500" aria-hidden />,
    title: "Collaboration",
    description: "Building transformative results through strong client relationships."
  }
]

const TEAM = [
  {
    name: "Morgan Rivers",
    role: "Founder + Lead Designer",
    image:
      "https://randomuser.me/api/portraits/men/32.jpg",
    description: "Minimalist dreamer. Latte enthusiast. Balancing logotype perfection with a playground of ideas—Morgan brings vision, discipline, & a spark of fun to every brief.",
    social: [
      { href: "#", label: "LinkedIn" },
      { href: "#", label: "Behance" }
    ]
  },
  {
    name: "Taylor Lee",
    role: "Brand Strategist",
    image:
      "https://randomuser.me/api/portraits/women/68.jpg",
    description: "Passionate about telling stories through brands. Taylor turns research and vision into meaningful strategies that elevate every visual touchpoint.",
    social: [
      { href: "#", label: "LinkedIn" }
    ]
  }
]

function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="w-full bg-gradient-to-br from-slate-800 via-blue-900 to-blue-950 dark:from-slate-900 dark:to-blue-900 py-20 lg:py-24 px-0 relative z-10"
    >
      <div className="mx-auto max-w-5xl w-full px-4 sm:px-6 lg:px-8 flex flex-col gap-16">
        {/* HEADER */}
        <div className="mb-2 flex flex-col gap-3 items-start">
          <Badge
            className="mb-2 px-3 py-1.5 bg-blue-600/10 text-blue-700 dark:text-blue-300 tracking-wide text-xs font-medium"
            aria-label="About badge"
          >
            About Me
          </Badge>
          <h2
            id="about-heading"
            className="text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white tracking-tight leading-tight"
          >
            Meaningful Design—<span className="text-blue-700 dark:text-blue-400">Minimal. Modern. Memorable.</span>
          </h2>
          <p className="max-w-2xl mt-2 text-lg text-slate-600 dark:text-slate-300">
            {COMPANY_DESCRIPTION}
          </p>
        </div>

        {/* MISSION & VALUES */}
        <div className="flex flex-col xl:flex-row gap-10 items-stretch relative">
          {/* Mission */}
          <Card className="bg-white/50 dark:bg-blue-950/60 shadow-2xl backdrop-blur-xl ring-1 ring-slate-200/30 dark:ring-blue-800/10 w-full xl:w-1/2 flex flex-col lg:justify-center border border-white/10">
            <CardHeader>
              <CardTitle className="text-2xl font-semibold text-slate-900 dark:text-white flex gap-2 items-center">
                <Star className="w-6 h-6 text-blue-500 dark:text-accent-400" aria-hidden /> Design Mission
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-base font-medium text-slate-700 dark:text-slate-200 mb-4">
                "{MISSION_STATEMENT}"
              </p>
              <div className="flex flex-wrap gap-2 mt-2">
                <Badge className="rounded px-2 py-1 bg-blue-700/90 text-white text-xs tracking-wider uppercase">Brand Purpose</Badge>
                <Badge className="rounded px-2 py-1 bg-blue-300/80 dark:bg-blue-400/60 text-blue-800 dark:text-blue-950 text-xs uppercase">Clarity</Badge>
                <Badge className="rounded px-2 py-1 bg-transparent border border-accent-400 text-accent-500 dark:text-accent-200 text-xs uppercase">
                  Visual Storytelling
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Values */}
          <div className="w-full xl:w-1/2 flex flex-col gap-6 justify-between">
            <Card className="bg-white/40 dark:bg-blue-950/40 border border-white/10 shadow-xl backdrop-blur-lg ring-1 ring-slate-200/20 dark:ring-blue-800/5">
              <CardHeader>
                <CardTitle className="text-xl font-semibold text-slate-900 dark:text-white flex gap-2 items-center">
                  <Sparkles className="w-5 h-5 text-blue-600 dark:text-blue-400" aria-hidden /> Values
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-5 mt-2">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {VALUES.map((v, i) => (
                    <div key={i} className="flex gap-3 items-start">
                      <span
                        className="flex-shrink-0 inline-flex items-center justify-center h-9 w-9 rounded-full bg-blue-50 dark:bg-blue-900 border-2 border-blue-200 dark:border-blue-700 shadow-inner"
                        aria-hidden
                      >
                        {v.icon}
                      </span>
                      <div>
                        <span className="font-semibold text-slate-900 dark:text-blue-200 text-base">{v.title}</span>
                        <p className="text-sm text-slate-600 dark:text-slate-300">{v.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* TEAM HIGHLIGHTS */}
        <div className="mt-10">
          <h3 className="text-2xl sm:text-3xl font-semibold text-slate-800 dark:text-white flex items-center gap-2 mb-4">
            <Users className="w-6 h-6 text-blue-700 dark:text-blue-400" aria-hidden />
            Meet the Makers
          </h3>
          <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8">
            {TEAM.map((member, idx) => (
              <Card
                key={member.name + idx}
                className="bg-white/70 dark:bg-slate-950/30 border border-white/10 shadow-lg hover:shadow-blue-800/30 transition-shadow duration-300"
              >
                <CardHeader className="flex flex-row items-center gap-4 pb-0">
                  <Avatar className="h-16 w-16 rounded-full border-2 border-blue-700/70 dark:border-blue-400/80 shadow-md">
                    <AvatarImage src={member.image} alt={member.name} />
                    <AvatarFallback className="uppercase text-base">
                      {member.name
                        .split(" ")
                        .map(w => w[0])
                        .slice(0, 2)
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col gap-1">
                    <span className="text-lg font-bold text-slate-900 dark:text-white">{member.name}</span>
                    <span className="text-sm font-semibold text-blue-700 dark:text-accent-300">
                      {member.role}
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="pt-2 pb-4">
                  <p className="mb-2 text-slate-700 dark:text-slate-300 text-[16px] leading-snug">{member.description}</p>
                  <div className="flex flex-row gap-2 mt-3">
                    {member.social.map(link => (
                      <a
                        key={link.label}
                        href={link.href}
                        className="text-xs font-medium text-blue-700 dark:text-accent-200 underline hover:text-blue-900 dark:hover:text-accent-100 focus-visible:ring-2 ring-offset-2 ring-blue-400 dark:ring-accent-200 rounded-sm transition"
                        rel="noopener noreferrer"
                        aria-label={link.label}
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection