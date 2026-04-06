import Link from "next/link"
import Image from "next/image"
import type { Metadata } from "next"
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Mail, Globe, GraduationCap } from "lucide-react"

export const metadata: Metadata = {
  title: "Teammates",
  description: "Meet the lab members: PI, postdocs, PhD students, and research assistants.",
  openGraph: {
    title: "Teammates",
    url: "/teammates",
  },
}

type Member = {
  name: string
  role?: string
  positions?: string[]
  bio?: string
  interests?: string[]
  email?: string
  website?: string
  scholar?: string
  img: string
}

const team: Member[] = [
  {
    name: "Sherry Xue Yang, PhD",
    role: "Lab Director",
    positions: [
      "Assistant Professor",
      "Certified Health Coach and Health Psychologist",
      "Associate Director – International Society of Behavioral Medicine",
      "Co-Editor – Social Work and Social Sciences Review",
    ],
    email: "sherryxueyang@cuhk.edu.hk",
    interests: [
      "Addictive behavior",
      "Internet gaming disorder",
      "Adolescent mental health",
      "Digital mental health and well-being",
    ],
    scholar: "https://sphpc.cuhk.edu.hk/sherryyang/",
    img: "/sherry-yang.jpg",
  },
  {
    name: "Qian Li, PhD",
    role: "Postdoctoral Researcher",
    email: "liqian49@link.cuhk.edu.hk",
    interests: [
      "Internet gaming disorder",
      "Mental health",
      "Health behaviour",
    ],
    scholar: "https://scholar.google.com/citations?user=OIhO1SoAAAAJ&hl=zh-TW",
    img: "/qian-li.jpg",
  },
  {
    name: "Yilun Huang, Msc",
    role: "Research Assistant",
    email: "yilunhuang@cuhk.edu.hk",
    interests: [
      "Adolescent mental health and well being",
      "Social media usage",
      "Internet gaming disorder"
    ],
    img: "/yilun-huang.jpg",
  },
  {
    name: "Kylie Chan",
    role: "PhD Student",
    email: "kyliechan@link.cuhk.edu.hk",
    interests: [
      "Healthcare professionals' mental health", 
      "Common mental health disorders", 
      "Digital mental health",
    ],
    img: "https://images.unsplash.com/photo-1546456073-6712f79251bb?q=80&w=800&auto=format&fit=crop",
  },
  {
    name: "Yuhe Wang",
    role: "PhD Student",
    email: "yuhewang@link.cuhk.edu.hk",
    interests: [
      "Adolescent mental health",
      "Internet gaming disorder",
      "Social media addiction",
    ],
    img: "https://images.unsplash.com/photo-1531123414780-f74242c2b052?q=80&w=800&auto=format&fit=crop",
  },
  {
    name: "Flora Peiqi Song",
    role: "PhD Student",
    email: "florapqsong@link.cuhk.edu.hk",
    interests: [
      "Mental health",
      "Cultural stigma",
      "Depression",
      "Internet gaming disorder",
      "Behavioral intervention",
    ],
    img: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=800&auto=format&fit=crop",
  },
  {
    name: "Cyrus Lai",
    role: "PhD Student",
    email: "cyruslai@link.cuhk.edu.hk",
    interests: [
      "Mental health",
      "Internet addiction",
      "Internet gaming disorder",
      "Exercise intervention",
    ],
    img: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=800&auto=format&fit=crop",
  },
  {
    name: "Agassi Wong",
    role: "PhD Student",
    email: "agassi.wong@link.cuhk.edu.hk",
    interests: [
      "Nutrition epidemiology",
      "Mental health",
      "Eating behaviours",
    ],
    img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&auto=format&fit=crop",
  },
  {
    name: "Charlie Jiajin Li",
    role: "Retired Student",
    email: "1285920274@qq.com",
    interests: [
      "Risk stratification",
      "Environmental epidemiology",
      "Machine learning",
      "Psychology epidemiology",
    ],
    img: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=800&auto=format&fit=crop",
  },
]

export default function TeammatesPage() {
  return (
    <div className="flex flex-col">
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          <Image
            src="/teammate_page_background.png?v=4"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center brightness-90 [image-rendering:pixelated]"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-stone-900/40 to-black/60 mix-blend-multiply opacity-60" />
        </div>
        <div className="mx-auto flex min-h-[420px] max-w-[1600px] flex-col justify-end px-4 py-20 sm:min-h-[520px] sm:px-6 sm:py-24 lg:px-8">
          <h1 className="text-4xl font-black tracking-tight text-white sm:text-6xl drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)]">Our Team</h1>
          <p className="mt-4 max-w-2xl text-white font-bold text-lg sm:text-xl drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)] leading-relaxed">
            We are a group of people who always ready to fight for better youth mental health.
            <br />
            <span className="text-primary-foreground drop-shadow-sm">Youth Minds Matters!!!</span>
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {team.map((m) => (
            <MemberCard key={m.name} member={m} />
          ))}
        </div>
      </section>
    </div>
  )
}

function MemberCard({ member }: { member: Member }) {
  return (
    <Card className="group relative h-[480px] overflow-hidden transition-colors hover:ring-2 hover:ring-[var(--accent)]">
      <CardContent className="relative h-full flex flex-col p-6">
        <div className="mb-4 flex items-center gap-4 min-h-[64px]">
          <Avatar size="sm" className="size-14">
            <AvatarImage src={member.img} alt={member.name} sizes="56px" className="object-top" />
            <AvatarFallback>{initials(member.name)}</AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <CardTitle className="text-lg leading-tight break-words">{member.name}</CardTitle>
            {member.role ? (
              <CardDescription className="text-sm break-words">{member.role}</CardDescription>
            ) : (
              <span className="block h-5" />
            )}
          </div>
        </div>
        <div className="relative flex-1 flex flex-col">
          {member.interests && member.interests.length > 0 ? (
            <div className="text-left flex-1">
              <p className="text-base font-semibold text-foreground/90">Research Interests</p>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-base text-muted-foreground">
                {member.interests.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          ) : null}
          <div className="absolute inset-0 z-10 p-2 flex flex-col translate-y-4 opacity-0 bg-background/95 backdrop-blur-sm transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 overflow-y-auto">
            {member.bio ? <p className="text-base text-muted-foreground mb-3 leading-relaxed">{member.bio}</p> : null}
            {member.positions && member.positions.length > 0 ? (
              <div className="flex-1">
                <p className="text-base font-semibold text-foreground/90 mb-2">Positions</p>
                <ul className="list-disc space-y-1.5 pl-5 text-left text-base text-muted-foreground mb-4">
                  {member.positions.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            ) : <div className="flex-1" />}
            <div className="mt-auto pt-4 flex items-center gap-4 border-t border-border/50">
              {member.email && (
                <IconLink href={`mailto:${member.email}`} label={`Email ${member.name}`}>
                  <Mail className="h-5 w-5" />
                </IconLink>
              )}
              {member.website && (
                <IconLink href={member.website} label={`${member.name} website`} external>
                  <Globe className="h-5 w-5" />
                </IconLink>
              )}
              {member.scholar ? (
                <IconLink href={member.scholar} label={`${member.name} Google Scholar`} external>
                  <GraduationCap className="h-5 w-5" />
                </IconLink>
              ) : null}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function IconLink({
  href,
  label,
  external = false,
  children,
}: {
  href: string
  label: string
  external?: boolean
  children: React.ReactNode
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
    >
      {children}
    </Link>
  )
}

function initials(name: string) {
  const parts = name.split(" ").filter(Boolean)
  return parts.slice(0, 2).map((p) => p[0]!.toUpperCase()).join("")
}
