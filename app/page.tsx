import Link from "next/link"
import Image from "next/image"
import type { Metadata } from "next"
import { Card } from "@/components/ui/card"
import { Brain, Shield, Gamepad2, Sparkles, ArrowRight } from "lucide-react"

export const metadata: Metadata = {
  title: "Home",
  description: "The Young Lab home page with quick links to research, teammates, publications, and opportunities.",
  openGraph: {
    title: "Home",
    url: "/",
  },
}

export default function Home() {
  return (
    <div className="flex flex-col">
      <section
        className="relative isolate"
        aria-label="Hero"
      >
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          <Image
            src="/main page background.png?v=1"
            alt=""
            fill
            priority
            className="object-cover object-center brightness-90 [image-rendering:pixelated]"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-stone-900/40 to-black/60 mix-blend-multiply opacity-60" />
        </div>
        
        {/* Decorative and Interactive Side Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 hidden lg:block">
          {/* Top Left - Potion/Science feel */}
          <div className="absolute top-[15%] left-[5%] w-48 h-48 bg-white/20 backdrop-blur-md border border-white/30 rounded-full p-6 transition-all duration-700 hover:scale-110 hover:bg-white/30 hover:border-white/50 pointer-events-auto cursor-pointer flex flex-col items-center justify-center text-center shadow-2xl animate-pulse" style={{ animationDuration: '6s' }}>
            <Brain className="w-14 h-14 text-white mb-3 opacity-100 drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
            <p className="text-base text-white font-black tracking-widest drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)] uppercase">Mental Health</p>
          </div>
          
          {/* Bottom Left - Shield/Guardian feel */}
          <div className="absolute bottom-[15%] left-[8%] w-40 h-40 bg-white/20 backdrop-blur-md border border-white/30 rounded-full p-5 transition-all duration-700 hover:scale-110 hover:bg-white/30 hover:border-white/50 pointer-events-auto cursor-pointer flex flex-col items-center justify-center text-center shadow-2xl animate-pulse" style={{ animationDuration: '7s', animationDelay: '1s' }}>
            <Shield className="w-12 h-12 text-white mb-2 opacity-100 drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
            <p className="text-sm text-white font-black tracking-widest drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)] uppercase">Protection</p>
          </div>
          
          {/* Top Right - Sparkles/Magic feel */}
          <div className="absolute top-[12%] right-[6%] w-44 h-44 bg-white/20 backdrop-blur-md border border-white/30 rounded-full p-6 transition-all duration-700 hover:scale-110 hover:bg-white/30 hover:border-white/50 pointer-events-auto cursor-pointer flex flex-col items-center justify-center text-center shadow-2xl animate-pulse" style={{ animationDuration: '5s', animationDelay: '0.5s' }}>
            <Sparkles className="w-14 h-14 text-white mb-3 opacity-100 drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
            <p className="text-base text-white font-black tracking-widest drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)] uppercase">Innovation</p>
          </div>

          {/* Bottom Right - Controller/Game feel */}
          <div className="absolute bottom-[18%] right-[5%] w-52 h-52 bg-white/20 backdrop-blur-md border border-white/30 rounded-full p-7 transition-all duration-700 hover:scale-110 hover:bg-white/30 hover:border-white/50 pointer-events-auto cursor-pointer flex flex-col items-center justify-center text-center shadow-2xl animate-pulse" style={{ animationDuration: '8s', animationDelay: '1.5s' }}>
            <Gamepad2 className="w-16 h-16 text-white mb-4 opacity-100 drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
            <p className="text-base text-white font-black tracking-widest drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)] uppercase">Gaming Lab</p>
          </div>

          {/* Floating Light Rays */}
          <div className="absolute top-[-10%] left-[20%] w-[1px] h-[120%] bg-gradient-to-b from-transparent via-white/20 to-transparent rotate-[25deg] blur-sm" />
          <div className="absolute top-[-10%] right-[25%] w-[1px] h-[120%] bg-gradient-to-b from-transparent via-white/20 to-transparent rotate-[-15deg] blur-sm" />
        </div>

        <div className="mx-auto flex flex-col items-center justify-center max-w-[1200px] px-4 py-32 sm:px-6 text-center relative z-10">
          <p className="inline-flex items-center rounded-full bg-white/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white ring-1 ring-white/30 backdrop-blur-sm mb-8">
            The Young Lab
          </p>
          <h1 className="text-balance text-5xl font-black leading-[1.1] tracking-tight text-white sm:text-6xl lg:text-8xl drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
            Young Minds Guardians
          </h1>
          <p className="mt-8 max-w-2xl text-pretty text-white font-bold text-xl sm:text-2xl leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
            Pioneering the frontier in safeguarding youth mental wellness through elite research and innovation.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 mt-12">
            <Link
              href="/research"
              className="inline-flex h-12 items-center justify-center rounded-xl bg-primary px-8 text-base font-bold text-primary-foreground transition-all hover:scale-105 hover:bg-primary/90 shadow-xl"
            >
              Explore Research
            </Link>
            <Link
              href="/opportunities"
              className="inline-flex h-12 items-center justify-center rounded-xl border-2 border-white bg-white/10 px-8 text-base font-bold text-white backdrop-blur-md transition-all hover:scale-105 hover:bg-white/20 shadow-xl"
            >
              Join Us
            </Link>
          </div>
        </div>
      </section>

      {/* Impact Stats Section */}
      <section className="relative z-20 -mt-16 mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <StatCard count="7" label="Active Projects" />
          <StatCard count="10+" label="Publications" />
          <StatCard count="9" label="Lab Members" />
          <StatCard count="Global" label="Collaborations" />
        </div>
      </section>

      {/* Quick Navigation Section */}
      <section aria-labelledby="quick-nav" className="mx-auto max-w-[1200px] px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          <QuickCard href="/research" title="Research" Icon={PixelPotionIcon} description="Explore projects." />
          <QuickCard href="/teammates" title="Teammates" Icon={PixelWitchIcon} description="Meet our team." />
          <QuickCard href="/publications" title="Publications" Icon={PixelSpellbookIcon} description="Browse works." />
          <QuickCard href="/opportunities" title="Opportunities" Icon={PixelToolsIcon} description="Open roles." />
        </div>
      </section>

      {/* About Section */}
      <section aria-labelledby="about" className="mx-auto max-w-[1600px] px-4 pb-24 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2.5rem] border bg-card p-10 sm:p-16 lg:p-20 shadow-2xl">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[var(--accent)]/10 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/3 pointer-events-none" />
          
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-20 relative z-10 items-center">
            <div className="lg:col-span-3">
              <h2 id="about" className="text-4xl sm:text-5xl font-black tracking-tight mb-8">About the Lab</h2>
              <div className="space-y-6 text-xl text-muted-foreground leading-relaxed">
                <p>
                  Welcome to <span className="text-foreground font-bold underline decoration-primary/30 decoration-4">The Young Lab</span>! We are a group of dedicated researchers always ready to fight for better youth mental health.
                </p>
                <p className="font-bold text-primary italic text-2xl border-l-4 border-primary pl-6 py-2">
                  Youth Minds Matter!!!
                </p>
                <p>
                  We combine rigorous scientific research with practical interventions to understand and support digital-age youth. Our interdisciplinary approach allows us to tackle complex challenges like gaming disorder, digital addiction, and overall psychological resilience.
                </p>
              </div>
              <div className="mt-12">
                <Link href="/teammates" className="inline-flex items-center gap-3 text-xl font-bold text-primary hover:text-primary/80 transition-all group">
                  Meet our dedicated team 
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                </Link>
              </div>
            </div>
            
            <div className="lg:col-span-2 grid gap-6">
              <FeatureBox icon={Brain} title="Mental Wellness" color="primary" />
              <FeatureBox icon={Shield} title="Digital Guardians" color="accent" />
              <FeatureBox icon={Gamepad2} title="Gaming Disorder" color="blue" />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

function StatCard({ count, label }: { count: string; label: string }) {
  return (
    <div className="flex flex-col p-6 sm:p-10 bg-background/80 backdrop-blur-xl rounded-3xl border border-white/10 shadow-2xl hover:shadow-primary/5 hover:-translate-y-1 transition-all duration-300 text-center justify-center min-h-[160px]">
      <span className="text-5xl sm:text-6xl font-black text-primary mb-3 drop-shadow-sm leading-none">{count}</span>
      <span className="text-sm sm:text-base font-bold uppercase tracking-widest text-muted-foreground leading-tight">{label}</span>
    </div>
  )
}

function FeatureBox({ icon: Icon, title, color }: { icon: React.ComponentType<{ className?: string }>; title: string; color: string }) {
  const colorMap: Record<string, string> = {
    primary: "bg-primary/10 text-primary border-primary/20",
    accent: "bg-[var(--accent)]/10 text-[var(--accent)] border-[var(--accent)]/20",
    blue: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  }
  return (
    <div className="flex items-center gap-3 py-6 pl-1 pr-4 bg-background rounded-3xl border shadow-sm hover:shadow-md transition-all group cursor-default">
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-110 ${colorMap[color] || colorMap.primary}`}>
        <Icon className="w-7 h-7" />
      </div>
      <h3 className="font-bold text-xl tracking-tight">{title}</h3>
    </div>
  )
}

function QuickCard({
  href,
  title,
  description,
  Icon,
}: {
  href: string
  title: string
  description: string
  Icon: React.ComponentType<{ className?: string }>
}) {
  return (
    <Card className="h-full transition-all hover:ring-2 hover:ring-[var(--accent)] hover:shadow-xl group !p-0 overflow-hidden border-2">
      <Link
        href={href}
        aria-label={`Go to ${title}`}
        className="relative flex h-full w-full items-center gap-3 sm:gap-6 py-8 pl-1 pr-4 sm:py-12 sm:pl-3 sm:pr-8"
      >
        <div className="flex-shrink-0 flex items-center justify-center bg-primary/5 rounded-2xl p-3 sm:p-4 group-hover:bg-primary/10 transition-colors group-hover:scale-110 duration-300">
          <Icon className="h-10 w-10 sm:h-14 sm:w-14 drop-shadow-md" />
        </div>
        <div className="flex flex-col gap-1.5 flex-1 min-w-0">
          <h3 className="text-xl sm:text-2xl lg:text-3xl font-black tracking-tight text-foreground leading-none">
            {title}
          </h3>
          <p className="text-lg text-muted-foreground leading-relaxed">
            {description}
          </p>
        </div>
        <div className="hidden md:flex absolute bottom-3 right-3 sm:bottom-4 sm:right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
          <ArrowRight className="h-8 w-8 text-[var(--accent)]" />
        </div>
      </Link>
    </Card>
  )
}

function PixelPotionIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} shapeRendering="crispEdges" aria-hidden="true">
      <rect x="7" y="1" width="2" height="1" fill="#A14B2A" />
      <rect x="6" y="2" width="4" height="1" fill="#C96A3A" />
      <rect x="5" y="3" width="6" height="1" fill="#D9D9D9" />
      <rect x="4" y="4" width="8" height="2" fill="#C7C7C7" />
      <rect x="5" y="6" width="6" height="1" fill="#23203A" />
      <rect x="6" y="7" width="4" height="1" fill="#8AA0C2" />
      <rect x="6" y="8" width="4" height="2" fill="#6E7FA6" />
      <rect x="4" y="10" width="8" height="1" fill="#5A1A3E" />
      <rect x="3" y="11" width="10" height="1" fill="#7A204C" />
      <rect x="3" y="12" width="10" height="2" fill="#D62C2C" />
      <rect x="4" y="13" width="8" height="2" fill="#C61E1E" />
      <rect x="5" y="12" width="2" height="2" fill="#F09A5A" />
      <rect x="9" y="13" width="2" height="1" fill="#F09A5A" />
      <rect x="6" y="10" width="4" height="1" fill="#B33B3B" />
      <rect x="6" y="11" width="4" height="1" fill="#D04C4C" />
    </svg>
  )
}

function PixelWitchIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} shapeRendering="crispEdges" aria-hidden="true">
      <rect x="3" y="2" width="10" height="1" fill="#2C3140" />
      <rect x="2" y="3" width="12" height="1" fill="#2C3140" />
      <rect x="3" y="4" width="10" height="1" fill="#2C3140" />
      <rect x="4" y="5" width="8" height="1" fill="#2C3140" />
      <rect x="5" y="6" width="6" height="1" fill="#2C3140" />
      <rect x="5" y="7" width="2" height="1" fill="#E9D6C6" />
      <rect x="7" y="7" width="2" height="1" fill="#F2C9B3" />
      <rect x="9" y="7" width="2" height="1" fill="#E9D6C6" />
      <rect x="6" y="8" width="4" height="2" fill="#F2C9B3" />
      <rect x="5" y="8" width="1" height="2" fill="#D9C6A8" />
      <rect x="10" y="8" width="1" height="2" fill="#D9C6A8" />
      <rect x="4" y="9" width="2" height="1" fill="#E6D1B0" />
      <rect x="10" y="9" width="2" height="1" fill="#E6D1B0" />
      <rect x="4" y="10" width="8" height="4" fill="#2C3140" />
      <rect x="6" y="10" width="4" height="1" fill="#6B2A2A" />
      <rect x="5" y="14" width="6" height="1" fill="#CFC7B3" />
      <rect x="6" y="13" width="4" height="1" fill="#3A3F4F" />
      <rect x="6" y="15" width="1" height="1" fill="#7C3A3A" />
      <rect x="9" y="15" width="1" height="1" fill="#7C3A3A" />
      <rect x="7" y="8" width="1" height="1" fill="#6B8DD6" />
      <rect x="9" y="8" width="1" height="1" fill="#6B8DD6" />
    </svg>
  )
}

function PixelSpellbookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} shapeRendering="crispEdges" aria-hidden="true">
      <rect x="2" y="4" width="12" height="8" fill="#6A4A3B" />
      <rect x="3" y="3" width="10" height="1" fill="#7A5645" />
      <rect x="3" y="12" width="10" height="1" fill="#543B30" />
      <rect x="2" y="4" width="1" height="8" fill="#4A342A" />
      <rect x="13" y="4" width="1" height="8" fill="#4A342A" />
      <rect x="4" y="5" width="8" height="1" fill="#8A6551" />
      <rect x="4" y="10" width="8" height="1" fill="#8A6551" />
      <rect x="11" y="4" width="2" height="2" fill="#D9B35A" />
      <rect x="3" y="11" width="10" height="1" fill="#E7D2C8" />
      <rect x="3" y="10" width="10" height="1" fill="#F2E2DA" />
      <rect x="6" y="7" width="4" height="3" fill="#D9B35A" />
      <rect x="7" y="8" width="2" height="1" fill="#6A4A3B" />
    </svg>
  )
}

function PixelToolsIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} shapeRendering="crispEdges" aria-hidden="true">
      <rect x="6" y="2" width="4" height="3" fill="#F2D36B" />
      <rect x="5" y="3" width="6" height="1" fill="#D9B35A" />
      <rect x="3" y="6" width="10" height="2" fill="#F2D36B" />
      <rect x="4" y="8" width="8" height="1" fill="#D9B35A" />
      <rect x="5" y="9" width="6" height="1" fill="#C99C48" />
      <rect x="4" y="10" width="2" height="3" fill="#F2D36B" />
      <rect x="10" y="10" width="2" height="3" fill="#F2D36B" />
      <rect x="6" y="7" width="1" height="6" fill="#2B2B35" />
      <rect x="9" y="7" width="1" height="6" fill="#2B2B35" />
      <rect x="7" y="11" width="2" height="2" fill="#F2D36B" />
      <rect x="7" y="12" width="2" height="1" fill="#D9B35A" />
      <rect x="2" y="6" width="1" height="2" fill="#C99C48" />
      <rect x="13" y="6" width="1" height="2" fill="#C99C48" />
    </svg>
  )
}
