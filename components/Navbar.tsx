import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, FlaskConical, Library, UsersRound, Briefcase, Home } from "lucide-react"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import ThemeToggle from "@/components/ThemeToggle"

const links = [
  { href: "/", label: "Home", icon: Home },
  { href: "/research", label: "Research", icon: FlaskConical },
  { href: "/teammates", label: "Teammates", icon: UsersRound },
  { href: "/publications", label: "Publications", icon: Library },
  { href: "/opportunities", label: "Opportunities", icon: Briefcase },
]

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b overflow-hidden">
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <Image
          src="/navigate_bar_background.png?v=1"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center brightness-[0.6] contrast-125 [image-rendering:pixelated]"
        />
        <div className="absolute inset-0 bg-black/20 mix-blend-multiply" />
      </div>
      <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group relative flex items-center gap-3 overflow-hidden rounded px-2 py-1 text-xl font-bold tracking-tight text-white transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50" aria-label="The Young Lab home">
          <span className="relative z-10 inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-md border border-white/10 bg-black/40">
            <Image src="/logo.png" alt="The Young Lab logo" width={40} height={40} className="h-10 w-10 object-contain brightness-110" />
          </span>
          <span className="relative z-10 hidden sm:inline">The Young Lab</span>
          <span className="absolute inset-0 -z-10 h-full w-full -translate-x-full skew-x-[-15deg] bg-gradient-to-r from-transparent via-white/40 to-transparent group-hover:animate-shine" aria-hidden="true" />
        </Link>
        <div className="hidden items-center gap-8 md:flex">
          <nav aria-label="Primary" className="flex items-center gap-8">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="group relative overflow-hidden rounded px-2 py-1 text-lg font-bold text-white/90 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
              >
                <span className="relative z-10">{l.label}</span>
                <span className="absolute inset-0 -z-10 h-full w-full -translate-x-full skew-x-[-15deg] bg-gradient-to-r from-transparent via-white/40 to-transparent group-hover:animate-shine" aria-hidden="true" />
              </Link>
            ))}
          </nav>
          <ThemeToggle />
        </div>
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <Sheet>
            <SheetTrigger
              render={
                <Button variant="ghost" size="icon" aria-label="Open menu" className="text-white hover:bg-white/10">
                  <Menu className="h-5 w-5" />
                </Button>
              }
            />
            <SheetContent side="right" className="w-72">
              <SheetHeader>
                <SheetTitle className="text-left">The Young Lab</SheetTitle>
              </SheetHeader>
              <div className="mt-4 grid">
                {links.map((l) => {
                  const Icon = l.icon
                  return (
                    <Link
                      key={l.href}
                      href={l.href}
                      className="group relative flex items-center gap-3 overflow-hidden rounded-md px-3 py-2 text-base font-medium transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                    >
                      <Icon className="relative z-10 h-4 w-4 text-[var(--primary)]" />
                      <span className="relative z-10">{l.label}</span>
                      <span className="absolute inset-0 -z-10 h-full w-full -translate-x-full skew-x-[-15deg] bg-gradient-to-r from-transparent via-black/5 to-transparent group-hover:animate-shine" aria-hidden="true" />
                    </Link>
                  )
                })}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
