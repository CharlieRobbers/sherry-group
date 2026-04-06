import Link from "next/link"
import Image from "next/image"
import type { Metadata } from "next"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CiteModalButton } from "@/components/CiteModalButton"

export const metadata: Metadata = {
  title: "Publications",
  description: "Selected publications in reverse chronological order with links to PDF, DOI, and citation.",
  openGraph: {
    title: "Publications",
    url: "/publications",
  },
}

type Pub = {
  title: string
  authors: { name: string; me?: boolean }[]
  venue: string
  year: number
  abstract: string
  pdf?: string
  doi?: string
  cite?: string
}

const publications: Pub[] = [
  {
    title: "Psychological Flexibility and Diabetes Self-Management: The Mediating Roles of Depressive Symptoms and Self-Efficacy",
    authors: [
      { name: "Wang, C" },
      { name: "Zheng, Y" },
      { name: "Yang, X", me: true },
    ],
    venue: "Western Journal of Nursing Research",
    year: 2025,
    abstract:
      "This study explores how psychological flexibility relates to diabetes self-management among 249 adults in China, finding that higher flexibility is associated with better self-management. The research specifically highlights that depressive symptoms partially mediate this relationship, suggesting that interventions enhancing psychological flexibility may improve health outcomes.",
    pdf: "/Pub1.pdf",
    doi: "https://doi.org/10.1177/01939459251336042",
  },
  {
    title: "Examining the Interaction Between Internet Gaming Engagement and Psychosocial Needs in Adolescents: Implications for Internet Gaming Disorder Based on a Large-Scale School-Based Survey.",
    authors: [
      { name: "She, R" },
      { name: "Yang, X", me: true },
    ],
    venue: "Current Psychology",
    year: 2025,
    abstract:
      "This large-scale survey of 7,651 Hong Kong adolescents examines how psychological needs, such as social support and academic stress, moderate the link between time spent gaming and symptoms of Internet Gaming Disorder (IGD). The findings indicate that unmet psychological needs—like low self-esteem or high parental control—can strengthen the association between gaming engagement and IGD, particularly in female adolescents.",
    pdf: "/Pub2.pdf",
    doi: "https://doi.org/10.1007/s12144-025-08229-5",
  },
  {
    title:
      "The International Work Addiction Scale (IWAS): A screening tool for clinical and organizational applications validated in 85 cultures from six continents.",
    authors: [
      { name: "Charzyńska, E." },
      { name: "Buźniak, A." },
      { name: "Czerwiński, S. K." },
      { name: "et al." },
      { name: "Yang, X.", me: true },
      { name: "Zabrodska, K." },
      { name: "Ziedelis, A." },
      { name: "Atroszko, P. A." },
    ],
    venue: "Journal of Behavioral Addictions",
    year: 2025,
    abstract:
      "Researchers developed and validated a brief, five-item tool to screen for work addiction across 85 different cultures. The scale assesses core addiction symptoms like loss of control, withdrawal, and negative health impacts. Results confirm the tool is reliable and remains consistent across diverse global and linguistic contexts. It is now available as a free resource for clinical and organizational health screenings worldwide.",
    pdf: "/Pub3.pdf",
    doi: "https://doi.org/10.1556/2006.2025.00005",
  },
  {
    title:
      "Non-linear Relationships and Interaction Effects between Different Types of Screen Time and Mental Health Issues among Hong Kong Adolescents.",
    authors: [
      { name: "Li, Q." },
      { name: "Chan, K. K. Y." },
      { name: "Ramos, M. R." },
      { name: "Wang, X." },
      { name: "Wong, S. Y. S." },
      { name: "Yang, X.", me: true },
    ],
    venue: "Psychiatry Research Communications, 100205",
    year: 2025,
    abstract:
      "This study surveyed over 11,000 Hong Kong adolescents to find tipping points where screen use harms mental health. For boys, more than 1.5 hours of daily gaming was linked to a significant increase in depression and suicidal thoughts. For girls, using social media for more than one hour daily was associated with higher psychological risks. The findings suggest that different digital activities require gender-specific time limits to protect adolescent wellbeing.",
    pdf: "/Pub4.pdf",
    doi: "https://doi.org/10.1016/j.psycom.2025.100205",
  },
  {
    title:
      "Urban-Rural Differences in the Association Between Internet Use Trajectories and Depressive Symptoms in Chinese Adolescents: Longitudinal Observational Study.",
    authors: [
      { name: "Liu, Y." },
      { name: "Ge, X." },
      { name: "Wang, Y." },
      { name: "Yang, X.", me: true },
      { name: "Liu, S." },
      { name: "Xu, C." },
      { name: "Xiang, M." },
      { name: "Hu, F." },
      { name: "Cai, Y." },
    ],
    venue: "Journal of Medical Internet Research, 27, e63799",
    year: 2025,
    abstract:
      "A longitudinal study tracked Chinese adolescents to see how rapidly increasing internet use affects their mental health over time. Researchers found that those in a high-growth usage group had a much higher risk of developing depressive symptoms. Interestingly, this negative impact was significantly stronger for students living in rural areas compared to those in cities. The authors suggest that rural youth may lack the digital literacy or offline support needed to balance heavy internet use.",
    pdf: "/Pub5.pdf",
    doi: "https://doi.org/10.2196/63799",
  },
  {
    title:
      "The relationship between parental affective disorders and digital addiction in children and adolescents: A systematic review and meta-analysis.",
    authors: [
      { name: "Li, Q." },
      { name: "Yu, Y." },
      { name: "Wang, X." },
      { name: "Wong, S. Y. S." },
      { name: "Yang, X.", me: true },
    ],
    venue: "Addictive Behaviors, 108282",
    year: 2025,
    abstract:
      "This meta-analysis analyzed 19 studies to see if a parent’s emotional struggles affect a child’s risk of digital addiction. The data showed a significant link between parental affective disorders and problematic internet, smartphone, and gaming use in children. This correlation was particularly strong in Asian families and for smartphone-related addictions. The study highlights the need to treat the whole family when addressing a child's screen dependency.",
    pdf: "/Pub6.pdf",
    doi: "https://doi.org/10.1016/j.addictbeh.2024.108282",
  },
  {
    title:
      "Mapping the 9-year sleep trajectory and its implications for chronic disease risks among middle-aged and older adults.",
    authors: [
      { name: "Li, Q." },
      { name: "Chan, N. Y." },
      { name: "Zhang, L." },
      { name: "Wong, S. Y." },
      { name: "Yang, X.", me: true },
    ],
    venue: "Journal of Psychosomatic Research",
    year: 2025,
    abstract:
      "Scientists tracked the sleep habits of middle-aged and older adults over nine years to predict long-term health outcomes. Consistent short sleep (less than seven hours) was linked to an increased risk of 11 different chronic conditions, including psychiatric and digestive diseases. People who consistently slept less than four hours per day faced the highest risks, especially for mental health disorders. The study emphasizes that maintaining stable, adequate sleep is a primary defense against age-related illness.",
    pdf: "/Pub7.pdf",
    doi: "https://doi.org/10.1016/j.jpsychores.2024.111967",
  },
  {
    title:
      "The impact of solid fuel use on major depression and the buffering effect of outdoor time in the UK adults: a 12-year cohort study.",
    authors: [
      { name: "Li, Q." },
      { name: "Wang, X." },
      { name: "Yip, B." },
      { name: "Wong, S." },
      { name: "Yang, X.", me: true },
    ],
    venue: "Journal of Affective Disorders",
    year: 2025,
    abstract:
      "Using data from the UK Biobank, this 12-year study looked at how burning solid fuels (like wood or coal) for home heating affects mental health. Women under age 45 were found to have a significantly higher risk of major depression when using these fuels. However, the researchers discovered that spending more time outdoors in the fresh air could buffer or cancel out this negative effect. The findings suggest that outdoor activity is a simple way to mitigate the mental health risks of indoor air pollution.",
    pdf: "/Pub8.pdf",
    doi: "https://doi.org/10.1016/j.jad.2024.11.029",
  },
  {
    title:
      "Partner phubbing and relational aggression in romantic relationships among young adults in China: the roles of social support and gender.",
    authors: [
      { name: "Ying, L." },
      { name: "Ren, L." },
      { name: "Wang, X." },
      { name: "He, J." },
      { name: "Yang, X.", me: true },
      { name: "Zhang, G." },
    ],
    venue: "Frontiers in Psychology, 15, 1470175",
    year: 2025,
    abstract:
      "This study explored how phubbing—the act of ignoring a romantic partner for a smartphone—leads to conflict in Chinese relationships. Frequent phubbing was found to trigger relational aggression, such as giving a partner the silent treatment or intentional exclusion. The research examined how social support can protect a couple from these negative digital behaviors. Ultimately, the study shows how smartphone habits can directly degrade the quality and stability of romantic bonds.",
    pdf: "/Pub9.pdf",
    doi: "https://doi.org/10.3389/fpsyg.2024.1470175",
  },
  {
    title:
      "Comorbidity patterns of Internet-use problems with traditional emotional and behavioral problems among Chinese adolescents: A latent class analysis.",
    authors: [
      { name: "Wang, X." },
      { name: "Mak, W. W." },
      { name: "Wong, S. Y." },
      { name: "Yang, X.", me: true },
    ],
    venue: "Computers in Human Behavior, 165, 108551",
    year: 2025,
    abstract:
      "Researchers used latent class analysis to categorize how adolescents experience internet addiction alongside traditional mental health issues. They identified three distinct groups: one focused on internet problems (mostly boys), one on emotional issues (mostly girls), and a high-risk group struggling with both. The study found that factors like high academic stress and low resilience were common across the most troubled groups. These findings help educators target interventions based on the specific profile of a student's struggles.",
    pdf: "/Pub10.pdf",
    doi: "https://doi.org/10.1016/j.chb.2024.108551",
  },
].sort((a, b) => b.year - a.year)

export default function PublicationsPage() {
  const years = Array.from(new Set(publications.map((p) => p.year))).sort((a, b) => b - a)
  return (
    <div className="flex flex-col">
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          <Image
            src="/publication_page_background.png?v=2"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center brightness-90 [image-rendering:pixelated]"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-stone-900/40 to-black/60 mix-blend-multiply opacity-60" />
        </div>
        <div className="mx-auto flex min-h-[420px] max-w-[1600px] flex-col justify-end px-4 py-20 sm:min-h-[520px] sm:px-6 sm:py-24 lg:px-8">
          <h1 className="text-4xl font-black tracking-tight text-white sm:text-6xl drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)]">Publications</h1>
          <p className="mt-4 max-w-2xl text-white font-bold text-lg sm:text-xl drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
            Selected works from our team. Discover our latest findings and contributions.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-4 py-8 sm:px-6 lg:px-8">
        <div className="rounded-xl border bg-card p-4">
          <form className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_200px]">
            <input
              type="text"
              name="q"
              placeholder="Search by title, author, venue..."
              className="h-10 rounded-md border border-border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
              aria-label="Search publications"
            />
            <select
              name="year"
              aria-label="Filter by year"
              className="h-10 rounded-md border border-border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
              defaultValue=""
            >
              <option value="">All years</option>
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </form>
        </div>

        <div className="mt-6 space-y-4">
          {publications.map((p, idx) => (
            <PublicationCard key={`${p.title}-${idx}`} pub={p} />
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <button
            type="button"
            className="inline-flex h-9 items-center justify-center rounded-lg border border-border bg-background px-4 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
            aria-label="Load more publications"
          >
            Load more
          </button>
        </div>
      </section>
    </div>
  )
}

function PublicationCard({ pub }: { pub: Pub }) {
  const pdfHref = normalizePdfHref(pub.pdf)
  const doiHref = normalizeDoiHref(pub.doi)
  const citeText = (pub.cite ?? buildBibtex(pub)).trim()
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base font-semibold leading-snug">{pub.title}</CardTitle>
        <CardDescription>
          <span className="block">
            {pub.authors.map((a, i) => (
              <span key={a.name}>
                <span className={a.me ? "text-[var(--accent)] font-medium" : ""}>{a.name}</span>
                {i < pub.authors.length - 1 ? ", " : ""}
              </span>
            ))}
          </span>
          <span className="mt-1 block">{pub.venue} • {pub.year}</span>
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-base leading-relaxed text-muted-foreground">{pub.abstract}</p>
        <div className="flex flex-wrap gap-2">
          <ActionLink href={pdfHref} label="PDF" newTab />
          <ActionLink href={doiHref} label="DOI" newTab />
          <CiteModalButton title={pub.title} text={citeText} />
        </div>
      </CardContent>
    </Card>
  )
}

function ActionLink({ href, label, newTab = false }: { href?: string; label: string; newTab?: boolean }) {
  if (!href || href === "#") {
    return (
      <span
        className="inline-flex h-8 items-center justify-center rounded-md border border-border bg-background px-3 text-xs font-medium text-muted-foreground opacity-60"
        aria-label={label}
        aria-disabled="true"
      >
        {label}
      </span>
    )
  }

  const external = isExternalHref(href)
  return (
    <Link
      href={href}
      target={newTab || external ? "_blank" : undefined}
      rel={newTab || external ? "noopener noreferrer" : undefined}
      className="inline-flex h-8 items-center justify-center rounded-md border border-border bg-background px-3 text-xs font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
      aria-label={label}
    >
      {label}
    </Link>
  )
}

function normalizeDoiHref(doi?: string) {
  const d = (doi ?? "").trim()
  if (!d || d === "#") return undefined
  if (/^https?:\/\//i.test(d)) return d
  return `https://doi.org/${d}`
}

function normalizeDoiValue(doi?: string) {
  const d = (doi ?? "").trim()
  if (!d || d === "#") return undefined
  const m = d.match(/10\.\d{4,9}\/[-._;()/:A-Z0-9]+/i)
  if (m?.[0]) return m[0]
  return d.replace(/^https?:\/\/(dx\.)?doi\.org\//i, "")
}

function normalizePdfHref(pdf?: string) {
  const p = (pdf ?? "").trim()
  if (!p || p === "#") return undefined
  if (/^file:\/\//i.test(p)) {
    const m = p.match(/\/public\/(.+)$/i)
    if (m?.[1]) return `/${decodeURIComponent(m[1])}`
    return undefined
  }
  return p
}

function isExternalHref(href: string) {
  return /^https?:\/\//i.test(href)
}

function buildBibtex(pub: Pub) {
  const key = buildBibtexKey(pub)
  const author = (pub.authors ?? []).map((a) => a.name).filter(Boolean).join(" and ")
  const doi = normalizeDoiValue(pub.doi)
  const url = normalizeDoiHref(pub.doi)

  const lines = [
    `@article{${key},`,
    `  title = {${escapeBibtexValue(pub.title)}},`,
    author ? `  author = {${escapeBibtexValue(author)}},` : undefined,
    pub.venue ? `  journal = {${escapeBibtexValue(pub.venue)}},` : undefined,
    pub.year ? `  year = {${pub.year}},` : undefined,
    doi ? `  doi = {${escapeBibtexValue(doi)}},` : undefined,
    url ? `  url = {${escapeBibtexValue(url)}},` : undefined,
    `}`,
  ].filter(Boolean)

  return `${lines.join("\n")}\n`
}

function buildBibtexKey(pub: Pub) {
  const firstAuthor = (pub.authors ?? [])[0]?.name ?? ""
  const last = extractLastName(firstAuthor) || "paper"
  const year = pub.year ? String(pub.year) : "noyear"
  return `${slugifyFileName(last)}${year}`
}

function extractLastName(author: string) {
  const a = (author ?? "").trim()
  if (!a) return ""
  const comma = a.split(",")[0]?.trim()
  if (comma) return comma
  const parts = a.split(/\s+/).filter(Boolean)
  return parts.at(-1) ?? ""
}

function escapeBibtexValue(v: string) {
  return (v ?? "").replace(/[{}]/g, "")
}

function slugifyFileName(s: string) {
  return (s ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "")
}

