import type { Metadata } from "next"
import { Press_Start_2P, VT323, Geist_Mono } from "next/font/google"
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Providers from "@/components/Providers"
import PageTransition from "@/components/PageTransition"
import Image from "next/image"

const pixelSans = VT323({
  variable: "--font-pixel-sans",
  weight: "400",
  subsets: ["latin"],
})

const pixelHeading = Press_Start_2P({
  variable: "--font-pixel-heading",
  weight: "400",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://research-lab-website.vercel.app"),
  title: {
    default: "The Young Lab",
    template: "%s | The Young Lab",
  },
  icons: {
    icon: [{ url: "/logo.png", type: "image/png" }],
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  description:
    "The Young Lab researches youth mental health with a focus on internet gaming disorder, digital well-being, and evidence-based interventions.",
  openGraph: {
    title: "The Young Lab",
    description:
      "Research on youth mental health and internet gaming disorder. Explore our projects, publications, team, and opportunities at The Young Lab.",
    url: "/",
    siteName: "The Young Lab",
    type: "website",
    images: [
      {
        url: "https://placehold.co/1200x630/png?text=The+Young+Lab",
        width: 1200,
        height: 630,
        alt: "The Young Lab",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Young Lab",
    description:
      "Youth mental health and internet gaming disorder research at The Young Lab. See our work, people, and open positions.",
    images: ["https://placehold.co/1200x630/png?text=The+Young+Lab"],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${pixelSans.variable} ${pixelHeading.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col relative isolate bg-transparent">
        <div className="fixed inset-0 -z-20 pointer-events-none bg-stone-100 dark:bg-stone-900" aria-hidden="true" />
        <div className="fixed inset-0 -z-10 pointer-events-none" aria-hidden="true">
          <Image
            src="/content_background.png"
            alt=""
            fill
            priority
            className="object-cover opacity-10 dark:opacity-5"
          />
        </div>
        <Providers>
          <Navbar />
          <main className="flex-1">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
