import Link from "next/link"
import Image from "next/image"
import type { Metadata } from "next"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { ProjectsModalButton } from "@/components/ProjectsModalButton"

export const metadata: Metadata = {
  title: "Opportunities",
  description: "Open positions and a contact form for prospective students and collaborators.",
  openGraph: {
    title: "Opportunities",
    url: "/opportunities",
  },
}

type Position = {
  title: string
  duration: string
  requirements: string[]
  mailto: string
}

const positions: Position[] = [
  {
    title: "PhD Student",
    duration: "3-4 years, full-time/part-time",
    requirements: [
      "Based in JC School of Public Health and Primary Care at the chinese university of hong kong",
      "Public health, mental health, epidemiology, bioinformatics and related fields",
      "Research experience in mental/physical health intervention or prevention",
      "Proficiency in coding software tools is preferred",
    ],
    mailto: "mailto:sherryxueyang@cuhk.edu.hk?subject=PhD%20Application",
  },
  {
    title: "Research Assistant",
    duration: "1 year (renewable), part/full-time",
    requirements: [
      "Passion for adolescent mental health research and intervention",
      "Interest in data analysis or fieldwork",
      "Strong communication and documentation habits",
    ],
    mailto: "mailto:sherryxueyang@cuhk.edu.hk?subject=RA%20Application",
  },
  {
    title: "Intern",
    duration: "3-6 months",
    requirements: [
      "Curiosity and a desire to learn research practices",
      "Basic epidemiological or mental health research knowledge is preferred",
      "Attempt to pursue higher degree in the future if possible",
    ],
    mailto: "mailto:sherryxueyang@cuhk.edu.hk?subject=Internship%20Application",
  },
  {
    title: "Participants",
    duration: "Varies by project",
    requirements: [
      "Interest in contributing to mental health research",
      "Willingness to participate in surveys or interviews",
      "Meeting the inclusion criteria varying by project",
    ],
    mailto: "mailto:sherryxueyang@cuhk.edu.hk?subject=Study%20Participation",
  },
]

const participantPosters = [
  { src: "/participants-project-1.png", alt: "Participant project poster 1" },
  { src: "/participants-project-2.png", alt: "Participant project poster 2" },
  { src: "/participants-project-3.png", alt: "Participant project poster 3" },
]

export default function OpportunitiesPage() {
  return (
    <div className="flex flex-col">
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          <Image
            src="/Recruitment_page_background.png?v=1"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center brightness-90 [image-rendering:pixelated]"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-stone-900/40 to-black/60 mix-blend-multiply opacity-60" />
        </div>
        <div className="mx-auto flex min-h-[420px] max-w-[1600px] flex-col justify-end px-4 py-20 sm:min-h-[520px] sm:px-6 sm:py-24 lg:px-8">
          <h1 className="text-4xl font-black tracking-tight text-white sm:text-6xl drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)]">Opportunities</h1>
          <p className="mt-4 max-w-2xl text-white font-bold text-lg sm:text-xl drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
            We welcome motivated researchers and students. Explore open roles or reach out with your interests.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-4 py-10 sm:px-6 lg:px-8">
        <Tabs defaultValue="open" className="w-full">
          <TabsList className="mb-6" variant="line">
            <TabsTrigger value="open">Open Positions</TabsTrigger>
            <TabsTrigger value="join">How to Join Us</TabsTrigger>
          </TabsList>

          <TabsContent value="open" className="outline-none">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2">
              {positions.map((p) => (
                <Card key={p.title} className="flex h-full flex-col">
                  <CardHeader>
                    <CardTitle>{p.title}</CardTitle>
                    <CardDescription>{p.duration}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-1 flex-col">
                    <ul className="mb-4 flex-1 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                      {p.requirements.map((r, i) => (
                        <li key={i}>{r}</li>
                      ))}
                    </ul>
                    <div className="mt-auto flex flex-wrap gap-2">
                      <Link
                        href={p.mailto}
                        className="inline-flex h-9 items-center justify-center rounded-lg border border-transparent bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                        aria-label={`Apply for ${p.title}`}
                      >
                        Apply Now
                      </Link>
                      {p.title === "Participants" ? (
                        <ProjectsModalButton title="Projects" posters={participantPosters} />
                      ) : null}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="join" className="outline-none">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_420px]">
              <div className="space-y-3">
                <h2 className="text-2xl font-semibold tracking-tight">How to Join Us</h2>
                <p className="text-muted-foreground">
                  We encourage applicants to briefly describe their research interests, relevant experience, and goals.
                  Attach your CV and any portfolio or code samples. We aim to respond within two weeks.
                </p>
              </div>
              <Card>
                <CardHeader>
                  <CardTitle>Contact Form</CardTitle>
                  <CardDescription>Send us a message with your interest.</CardDescription>
                </CardHeader>
                <CardContent>
                  <form className="space-y-4" aria-label="Contact form">
                    <div className="grid gap-1.5">
                      <Label htmlFor="name">Name</Label>
                      <Input id="name" name="name" placeholder="Your full name" />
                    </div>
                    <div className="grid gap-1.5">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" name="email" type="email" placeholder="you@example.com" />
                    </div>
                    <div className="grid gap-1.5">
                      <Label htmlFor="message">Message</Label>
                      <Textarea id="message" name="message" placeholder="Tell us about your interests..." rows={5} />
                    </div>
                    <div className="grid gap-1.5">
                      <Label htmlFor="cv">CV (upload placeholder)</Label>
                      <Input id="cv" name="cv" type="file" />
                    </div>
                    <div className="flex justify-end">
                      <button
                        type="submit"
                        className="inline-flex h-9 items-center justify-center rounded-lg border border-transparent bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                      >
                        Send
                      </button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </section>
    </div>
  )
}
