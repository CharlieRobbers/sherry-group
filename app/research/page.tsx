import Image from "next/image"
import type { Metadata } from "next"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export const metadata: Metadata = {
  title: "Research",
  description: "Research areas, topics, and selected projects from the lab.",
  openGraph: {
    title: "Research",
    url: "/research",
  },
}

const collaborators = [
  { 
    name: "Prof. John Weisz - Harvard University lab for Youth Mental Health", 
    image: "/Prof. John Weisz.jpg",
    url: "https://psychology.fas.harvard.edu/people/john-r-weisz"
  },
  { 
    name: "Prof. Samuel Wong - The Chinese University of Hong Kong", 
    image: "/Samuel Yeung-shan WONG.jpg",
    url: "https://sphpc.cuhk.edu.hk/samuelwong/"
  },
  { 
    name: "Prof. Winnie Mak - Diversity & Well-Being Laboratory, CUHK", 
    image: "/Winnie W. S. Mak.jpg",
    url: "https://www.psy.cuhk.edu.hk/index.php/?option=com_sppagebuilder&view=page&id=92"
  },
  { 
    name: "Dr. Miguel Ribeiro Ramos - University of Birmingham", 
    image: "/Miguel Ribeiro Ramos.jpg",
    url: "https://www.birmingham.ac.uk/staff/profiles/social-policy/ramos-ribeiro-miguel"
  },
  { 
    name: "Prof. Yong Cai - Shanghai Jiao Tong University", 
    image: "/yong cai.png",
    url: "https://www.shsmu.edu.cn/english/info/1265/1764.htm"
  },
  { 
    name: "Dr. Liping Zhang - Intelligent Imaging Innovation and Translation Lab", 
    image: "/liping zhang.jpg",
    url: "https://scholar.google.com/citations?user=qvRJdCgAAAAJ&hl=zh-TW"
  },
]

const projects = [
  {
    funder: "Health and Medical Research Fund",
    title: "Implementing cognitive behavioral therapy for adolescent internet gaming disorder",
    period: "2025-2028",
    startYear: 2025,
  },
  {
    funder: "Health and Medical Research Fund",
    title: "Developing and evaluating a Chatbot intervention to reduce common digital addictions among adolescents",
    period: "2023-2025",
    startYear: 2023,
  },
  {
    funder: "Direct Grant",
    title: "Online Acceptance and Commitment Therapy for Diabetes and Depression",
    period: "2023-2024",
    startYear: 2023,
  },
  {
    funder: "General Research Fund",
    title:
      "Internet gaming disorder among Hong Kong adolescents: Examining the socially-based intergenerational transmission theories",
    period: "2021-2024",
    startYear: 2021,
  },
  {
    funder: "General Research Fund",
    title: "A cognitive behavioral therapy intervention in reducing Internet gaming disorder among secondary school students in Hong Kong",
    period: "2020-2023",
    startYear: 2020,
  },
  {
    funder: "Health and Medical Research Fund",
    title: "An Internet-based self-help skill strengthening intervention for secondary school teachers with emotional problems",
    period: "2020-2023",
    startYear: 2020,
  },
  {
    funder: "Health and Medical Research Fund",
    title: "A longitudinal study for identifying predictors of probable depression among secondary school students",
    period: "2019-2021",
    startYear: 2019,
  },
].sort((a, b) => b.startYear - a.startYear)

export default function ResearchPage() {
  return (
    <div className="flex flex-col">
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          <Image
            src="/research_page_background.png?v=2"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center brightness-90 [image-rendering:pixelated]"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-stone-900/40 to-black/60 mix-blend-multiply opacity-60" />
        </div>
        <div className="mx-auto flex min-h-[420px] max-w-[1600px] flex-col justify-end px-4 py-20 sm:min-h-[520px] sm:px-6 sm:py-24 lg:px-8">
          <h1 className="text-4xl font-black tracking-tight text-white sm:text-6xl drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)]">Research</h1>
          <p className="mt-4 max-w-2xl text-white font-bold text-lg sm:text-xl drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
            Discover our latest research projects and funded studies.
          </p>
        </div>
      </section>

      <section className="w-full px-4 pt-12 pb-6 sm:px-6 lg:px-12">
        <div className="mx-auto w-full max-w-full">
          <div className="mb-12 overflow-hidden rounded-2xl border-2 border-border/60 bg-background/50 backdrop-blur-sm shadow-xl">
            {/* Title Frame */}
            <div className="bg-primary/5 border-b-2 border-border/40 px-8 py-3">
              <h2 className="text-xl font-black tracking-widest uppercase text-primary/80 drop-shadow-sm">Collaborator</h2>
            </div>
            
            {/* Rolling Information Frame */}
            <div className="py-6">
              <div className="flex animate-marquee whitespace-nowrap">
                {[...collaborators, ...collaborators].map((col, idx) => (
                  <a
                    key={`${col.name}-${idx}`}
                    href={col.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mx-8 flex items-center gap-4 text-muted-foreground transition-all hover:text-primary group hover:scale-105"
                  >
                    <div className="relative h-12 w-12 overflow-hidden rounded-full border-2 border-primary/20 group-hover:border-primary/50 transition-colors shadow-sm">
                      <Image
                        src={col.image}
                        alt={col.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <span className="text-lg font-black tracking-tight uppercase drop-shadow-sm">{col.name}</span>
                  </a>
                ))}
              </div>
            </div>
        </div>

        <div className="rounded-xl border bg-card p-6 shadow-sm">
            <form className="grid grid-cols-1 gap-4 sm:grid-cols-[1fr_200px]">
            <input
              type="text"
              name="q"
              placeholder="Search by title, funder..."
              className="h-10 rounded-md border border-border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
              aria-label="Search projects"
            />
            <select
              name="year"
              aria-label="Filter by year"
              className="h-10 rounded-md border border-border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
              defaultValue=""
            >
              <option value="">All years</option>
              {Array.from(new Set(projects.map((p) => p.startYear))).sort((a, b) => b - a).map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </form>
        </div>

        <div className="mt-6 space-y-4">
          {projects.map((p) => (
            <Card key={`${p.funder}-${p.title}`}>
              <CardHeader className="p-5">
                <CardTitle className="text-xl leading-tight font-bold">{p.title}</CardTitle>
                <CardDescription className="text-base mt-2 font-medium">
                  {p.funder} • {p.period}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <button
            type="button"
            className="inline-flex h-9 items-center justify-center rounded-lg border border-border bg-background px-4 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
            aria-label="Load more projects"
          >
            Load more
          </button>
          </div>
        </div>
      </section>
    </div>
  )
}
