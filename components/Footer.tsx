import Image from "next/image"

export default function Footer() {
  const year = new Date().getFullYear()
  const qrCodes = [
    { src: "/qr-x.png", alt: "X (Twitter) QR code", label: "X (Twitter)" },
    { src: "/qr-instagram.png", alt: "Instagram QR code", label: "Instagram" },
    { src: "/qr-facebook.png", alt: "Facebook QR code", label: "Facebook" },
  ]
  return (
    <footer className="relative isolate border-t overflow-hidden">
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <Image
          src="/navigate_bar_background.png?v=1"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center brightness-[0.5] contrast-125 [image-rendering:pixelated]"
        />
        <div className="absolute inset-0 bg-black/30 mix-blend-multiply" />
      </div>
      <div className="mx-auto max-w-[1600px] px-4 py-10 sm:px-6 lg:px-8 text-white">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1">
            <p className="text-base font-semibold">The Chinese University of Hong Kong · The Jockey Club School of Public Health and Primary Care</p>
            <p className="text-base text-white/70">The Young Lab — Young Minds Guardians</p>
          </div>
          <div className="flex items-center gap-4">
            <a href="mailto:sherryxueyang@cuhk.edu.hk" className="text-base hover:text-white text-white/70 transition-colors">sherryxueyang@cuhk.edu.hk</a>
            <a href="https://www.linkedin.com/in/xue-yang-855238341/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-base hover:text-white text-white/70 transition-colors">LinkedIn</a>
          </div>
        </div>
        <div className="mt-2 flex items-end justify-between">
          <div className="text-sm text-white/60">
            © {year} The Young Lab. All rights reserved.
          </div>
          <div className="flex items-start gap-4">
            {qrCodes.map((qr) => (
              <div key={qr.label} className="flex flex-col items-center">
                <Image
                  src={qr.src}
                  alt={qr.alt}
                  width={72}
                  height={72}
                  sizes="72px"
                  className="h-[72px] w-[72px] rounded-[2px] border border-white/10 bg-black/40 p-1 brightness-110 contrast-125"
                />
                <div className="mt-1 text-xs text-white/60">{qr.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
