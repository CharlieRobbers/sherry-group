"use client"

import * as React from "react"
import Image from "next/image"
import { createPortal } from "react-dom"

export function ProjectsModalButton({
  buttonLabel = "Projects",
  title = "Projects",
  posters,
}: {
  buttonLabel?: string
  title?: string
  posters: { src: string; alt: string }[]
}) {
  const [open, setOpen] = React.useState(false)
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  React.useEffect(() => {
    if (!open) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }

    document.addEventListener("keydown", onKeyDown)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    return () => {
      document.removeEventListener("keydown", onKeyDown)
      document.body.style.overflow = prevOverflow
    }
  }, [open])

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex h-9 items-center justify-center rounded-lg border border-border bg-background px-4 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
        aria-label={title}
      >
        {buttonLabel}
      </button>

      {mounted && open
        ? createPortal(
            <div
              className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 p-4 backdrop-blur-md"
              role="dialog"
              aria-modal="true"
              aria-label={title}
              onClick={(e) => {
                if (e.target === e.currentTarget) setOpen(false)
              }}
            >
              <div
                className="flex h-[min(92vh,1000px)] w-[min(96vw,1200px)] flex-col overflow-hidden rounded-2xl border border-border bg-popover text-popover-foreground shadow-xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between gap-4 border-b border-border bg-popover/95 px-4 py-3 backdrop-blur-md">
                  <div className="min-w-0 flex-1 truncate text-sm font-medium">{title}</div>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="inline-flex h-9 items-center justify-center rounded-lg border border-transparent bg-primary px-4 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                    aria-label="Close"
                  >
                    Close
                  </button>
                </div>
                <div className="flex-1 overflow-auto p-4 sm:p-6">
                  <div className="grid gap-6 lg:grid-cols-3">
                    {posters.map((p) => (
                      <div key={p.src} className="overflow-hidden rounded-xl border border-border bg-card">
                        <div className="relative aspect-[3/4] w-full bg-muted/10">
                          <Image
                            src={p.src}
                            alt={p.alt}
                            fill
                            sizes="(max-width: 1024px) 90vw, 33vw"
                            className="object-contain"
                            priority
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>,
            document.body
          )
        : null}
    </>
  )
}
