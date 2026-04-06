"use client"

import * as React from "react"

export function CiteModalButton({ title, text }: { title: string; text?: string }) {
  const [open, setOpen] = React.useState(false)
  const t = (text ?? "").trim()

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

  if (!t) {
    return (
      <span
        className="inline-flex h-8 items-center justify-center rounded-md border border-border bg-background px-3 text-xs font-medium text-muted-foreground opacity-60"
        aria-label="Cite"
        aria-disabled="true"
      >
        Cite
      </span>
    )
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex h-8 items-center justify-center rounded-md border border-border bg-background px-3 text-xs font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
        aria-label={`Cite ${title}`}
      >
        Cite
      </button>

      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/40 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`Citation for ${title}`}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setOpen(false)
          }}
        >
          <div className="w-full max-w-3xl rounded-md border border-border bg-background shadow-xl">
            <div className="flex items-center justify-between gap-4 border-b border-border px-4 py-3">
              <div className="min-w-0 flex-1 truncate text-sm font-medium text-foreground">{title}</div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex h-8 items-center justify-center rounded-md border border-border bg-background px-3 text-xs font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                aria-label="Close"
              >
                Close
              </button>
            </div>
            <div className="max-h-[70vh] overflow-auto p-4">
              <div className="rounded-sm bg-muted/30 p-3">
                <pre className="whitespace-pre-wrap break-words font-mono text-xs text-foreground">{t}</pre>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}

