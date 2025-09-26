import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Star, Star as StarIcon } from "lucide-react"
import { useRef } from "react"

type Testimonial = {
  name: string
  role: string
  company?: string
  photo: string
  rating: number // 1-5
  testimonial: string
}

const testimonials: Testimonial[] = [
  {
    name: "Anita Joyce",
    role: "Marketing Lead",
    company: "PixelWorx Agency",
    photo: "https://randomuser.me/api/portraits/women/32.jpg",
    rating: 5,
    testimonial:
      "Working with them was, hands down, the best design experience I’ve had. Every revision felt like a thoughtful collaboration, and the results always went above and beyond what we imagined. Highly recommended for elevating brand presence.",
  },
  {
    name: "Samuel Brandt",
    role: "Small Business Owner",
    company: "Riverstone Interiors",
    photo: "https://randomuser.me/api/portraits/men/11.jpg",
    rating: 5,
    testimonial:
      "I needed a standout identity for my renovating business, and I’m so glad I chose this designer. Clean layouts, creative direction, and a true grasp of brand personality. Loved the dedication to craft and clarity at every stage.",
  },
  {
    name: "Nina Roux",
    role: "Senior Art Director",
    company: "Bauhaus Studio",
    photo: "https://randomuser.me/api/portraits/women/44.jpg",
    rating: 4,
    testimonial:
      "A wonderful visual storyteller who took our art magazine redesign to stunning results. Their portfolio fitted perfectly with our style: minimalist, bold, and purposeful. Strong communication throughout.",
  },
  {
    name: "James Knowles",
    role: "Startup Founder",
    company: "CedarApp",
    photo: "https://randomuser.me/api/portraits/men/22.jpg",
    rating: 5,
    testimonial:
      "They pay attention to the small details and deliver creative, professional work—quickly. Impressed by the consuming understanding of UI/UX trends. The assets arrived optimized and ready to launch.",
  },
  {
    name: "Vivian Stern",
    role: "Editor",
    company: "Coastal Journey Magazine",
    photo: "https://randomuser.me/api/portraits/women/29.jpg",
    rating: 5,
    testimonial:
      "An absolute pleasure from moodboarding, to palette refinement, to stunning final print assets. Provided valuable insight and clever narrative through design. Their aesthetic sense is top-notch.",
  },
]

function getInitials(name: string) {
  const names = name.trim().split(" ")
  if (names.length === 1) return names[0][0]
  return names[0][0] + names[names.length - 1][0]
}

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1" aria-label={`${rating} out of 5 stars`}>
      {[...Array(5)].map((_, i) =>
        i < rating ? (
          <StarIcon
            key={i}
            className="w-4 h-4 text-blue-600 dark:text-blue-400 fill-blue-600 dark:fill-blue-400 transition-transform group-hover:scale-110"
            aria-hidden="true"
            strokeWidth={1.5}
            fill="currentColor"
          />
        ) : (
          <StarIcon
            key={i}
            className="w-4 h-4 text-blue-200 dark:text-blue-800 fill-blue-100 dark:fill-blue-900"
            aria-hidden="true"
            strokeWidth={1.2}
            fill="none"
          />
        )
      )}
    </div>
  )
}

const TestimonialsSection = () => {
  const listRef = useRef<HTMLDivElement>(null)

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative py-20 md:py-28 bg-gradient-to-b from-white via-blue-50 to-blue-100 dark:from-slate-900 dark:via-blue-950/70 dark:to-slate-900 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2
            id="testimonials-heading"
            className="text-3xl md:text-4xl font-extrabold tracking-tight text-blue-900 dark:text-white"
          >
            What <span className="text-blue-600 dark:text-blue-400">Clients Say</span>
          </h2>
          <p className="max-w-2xl mx-auto mt-4 text-lg text-blue-700/80 dark:text-blue-300/70">
            Real stories, real impact—discover why creators, brands, and visionaries trust our design journey.
          </p>
        </div>

        <div
          className="flex flex-col md:flex-row gap-8 md:gap-6 justify-center"
          ref={listRef}
          role="list"
        >
          {testimonials.map((t, idx) => (
            <Card
              key={t.name}
              as="blockquote"
              tabIndex={0}
              aria-label={`Testimonial from ${t.name}`}
              className="
                group relative flex-1 md:max-w-xs
                bg-white/80 dark:bg-slate-900/60
                border border-blue-100 dark:border-blue-800 shadow-xl shadow-blue-300/10
                backdrop-blur-lg
                rounded-2xl
                px-6 pt-10 pb-7
                flex flex-col
                hover:shadow-2xl hover:scale-[1.03]
                transition-all duration-300
                focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500
              "
            >
              <div className="absolute -top-10 left-1/2 -translate-x-1/2">
                <Avatar className="w-16 h-16 border-4 border-white dark:border-slate-800 shadow-lg shadow-blue-500/15 bg-blue-100 dark:bg-blue-950/80">
                  <AvatarImage src={t.photo} alt={`${t.name} photo`} />
                  <AvatarFallback>{getInitials(t.name)}</AvatarFallback>
                </Avatar>
              </div>
              <CardContent className="flex flex-col justify-between flex-1 mt-7 px-0">
                <Stars rating={t.rating} />
                <p className="mt-4 font-medium text-slate-900 dark:text-slate-200 text-[1.04rem] leading-relaxed">
                  “{t.testimonial}”
                </p>
                <div className="mt-7 flex flex-col gap-1 items-start">
                  <span className="font-semibold text-blue-800 dark:text-blue-200">{t.name}</span>
                  <span className="text-xs text-blue-700/60 dark:text-blue-300/70 font-medium">
                    {t.role}{t.company ? <>, {t.company}</> : null}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <div className="
          hidden md:block absolute top-[5%] left-16 w-24 h-24 rounded-full blur-2xl opacity-30 bg-blue-300 dark:bg-blue-700" />
        <div className="
          hidden md:block absolute bottom-[8%] right-32 w-40 h-24 blur-[72px] rounded-3xl opacity-25 bg-blue-200 dark:bg-blue-900"/>
      </div>
    </section>
  )
}

export default TestimonialsSection