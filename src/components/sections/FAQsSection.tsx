import React, { useState, useMemo } from "react"
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, HelpCircle } from "lucide-react"

type FAQ = {
  id: string
  question: string
  answer: string
  category: string
}

const faqCategories = [
  "All",
  "Process",
  "Branding",
  "Web Design",
  "Pricing",
  "Working Together",
]

const faqs: FAQ[] = [
  {
    id: "1",
    question: "What services do you offer as a graphic designer?",
    answer:
      "I specialize in branding, logo design, social media graphics, web/UI graphics, packaging, marketing collateral, and illustration. Need something unique? Just ask.",
    category: "Branding",
  },
  {
    id: "2",
    question: "What is your design process?",
    answer:
      "We start with a discovery call to align on your vision. I then research, sketch initial concepts, present drafts for your feedback, and refine until we have a final design you love.",
    category: "Process",
  },
  {
    id: "3",
    question: "How long does a typical project take?",
    answer:
      "Most design projects take 1–3 weeks depending on complexity and your feedback pace. I'll provide a tailored timeline before we begin.",
    category: "Process",
  },
  {
    id: "4",
    question: "Can you design for both print and digital?",
    answer:
      "Absolutely! I deliver high-quality files for both. You’ll receive source files, ready-to-use exports, and print-ready versions if required.",
    category: "Web Design",
  },
  {
    id: "5",
    question: "What do you need from me to get started?",
    answer:
      "A clear project brief helps a lot! Brand guidelines, examples you like, inspirations, and any content or copy help me hit the ground running.",
    category: "Working Together",
  },
  {
    id: "6",
    question: "How are revisions handled?",
    answer:
      "All design packages include at least 2 rounds of revisions; additional revisions can be added if needed.",
    category: "Working Together",
  },
  {
    id: "7",
    question: "How much do your services cost?",
    answer:
      "I offer transparent project or hourly pricing, tailored on project scope. Logo packages start from $399, and website projects from $1299.",
    category: "Pricing",
  },
  {
    id: "8",
    question: "Do you offer retainers or ongoing design services?",
    answer:
      "Yes! If you need regular design support, I offer flexible monthly retainers for priority service and consistent branding.",
    category: "Working Together",
  },
  {
    id: "9",
    question: "What file formats will I receive?",
    answer:
      "You'll always receive layered source files (AI, PSD, Figma, etc.), print-ready exports (PDF, JPG, PNG) as appropriate.",
    category: "Branding",
  },
  {
    id: "10",
    question: "Can you update my existing branding or logo?",
    answer:
      "Of course! I’m experienced in modernizing existing brands and ensuring consistency across all your touchpoints.",
    category: "Branding",
  },
  {
    id: "11",
    question: "Will my website be responsive and accessible?",
    answer:
      "Yes. I design every website to look beautiful on all devices, and ensure WCAG accessibility for inclusivity.",
    category: "Web Design",
  },
  {
    id: "12",
    question: "What if I don’t like the initial drafts?",
    answer:
      "Client input is essential! We review your preferences and explore new options until you’re happy−design should feel like teamwork.",
    category: "Working Together",
  },
]

function normalize(str: string) {
  return str.toLocaleLowerCase().replace(/\s+/g, "")
}

const FAQsSection: React.FC = () => {
  const [search, setSearch] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string>("All")

  const visibleFaqs = useMemo(() => {
    let res = faqs

    if (selectedCategory !== "All") {
      res = res.filter((faq) => faq.category === selectedCategory)
    }
    if (search.trim()) {
      const nSearch = normalize(search)
      res = res.filter(
        (faq) =>
          faq.question.toLocaleLowerCase().includes(search.trim().toLocaleLowerCase()) ||
          faq.answer.toLocaleLowerCase().includes(search.trim().toLocaleLowerCase())
      )
    }
    return res
  }, [search, selectedCategory])

  return (
    <section
      className="py-20 bg-gradient-to-b from-blue-900 via-slate-900/90 to-slate-950 relative text-white"
      aria-labelledby="faqs-heading"
      tabIndex={-1}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-8">
        <header className="mb-12 text-center">
          <div className="flex items-center gap-2 justify-center pb-2">
            <HelpCircle className="h-7 w-7 text-blue-400" aria-hidden />
            <h2
              id="faqs-heading"
              className="text-3xl sm:text-4xl font-bold text-white tracking-tight"
            >
              Frequently Asked Questions
            </h2>
          </div>
          <p className="mt-3 max-w-2xl mx-auto text-blue-100 text-base sm:text-lg font-medium">
            Answers to popular questions about my design services, process, and working style.
          </p>
        </header>

        <div className="flex flex-col md:flex-row md:items-center gap-4 mb-10">
          <div className="md:w-7/12 w-full relative">
            <span className="absolute left-3 top-2.5 text-blue-300 pointer-events-none">
              <Search aria-hidden className="h-5 w-5" />
            </span>
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 pr-4 py-2 rounded-md border border-white/10 bg-white/5 text-white placeholder:text-slate-300 focus:border-blue-500 transition duration-200"
              placeholder="Search FAQs..."
              aria-label="Search FAQs"
              type="search"
              maxLength={80}
            />
          </div>

          <nav className="md:w-5/12 w-full flex flex-wrap gap-2 justify-end" aria-label="Category filter">
            {faqCategories.map((cat) => (
              <Badge
                as="button"
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                aria-pressed={selectedCategory === cat}
                className={`px-4 py-2 text-base font-semibold rounded-full cursor-pointer
                  ${
                    selectedCategory === cat
                      ? "bg-blue-600 dark:bg-blue-400 text-white ring-2 ring-blue-200 shadow-inner"
                      : "bg-white/10 hover:bg-blue-400/10 text-blue-200"
                  }
                  transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400`}
                tabIndex={0}
              >
                {cat}
              </Badge>
            ))}
          </nav>
        </div>

        <div className="rounded-2xl bg-gradient-to-br from-white/10 to-blue-950/20 border border-white/10 shadow-xl shadow-blue-900/40 px-0 sm:px-2 py-8 mb-4 backdrop-blur-lg">
          {visibleFaqs.length > 0 ? (
            <Accordion
              type="single"
              collapsible
              className="w-full"
            >
              {visibleFaqs.map((faq) => (
                <AccordionItem
                  value={faq.id}
                  key={faq.id}
                  className="group border-b border-white/10 last:border-b-0"
                >
                  <AccordionTrigger className="flex items-center text-base font-semibold text-blue-100 hover:text-blue-300 transition-all px-4 py-3 focus:outline-none focus:text-blue-300 aria-expanded:text-blue-400">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-6 text-blue-100/80 text-[1rem] leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          ) : (
            <div className="text-center py-10 text-slate-300 font-medium text-lg">
              <span className="inline-flex items-center gap-2">
                <HelpCircle className="text-blue-300 h-6 w-6" />
                No FAQs found for your search or filter.
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default FAQsSection