import { useEffect, useState } from 'react'

export function CopyButton({ value, label = 'copy' }: { value: string; label?: string }) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 1800)
    return () => window.clearTimeout(timer)
  }, [copied])

  return (
    <button
      type="button"
      className="btn"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value)
          setCopied(true)
        } catch {
          setCopied(false)
        }
      }}
    >
      <span aria-hidden="true">{copied ? 'copied' : label}</span>
      <span className="visually-hidden">
        {copied ? 'Copied to clipboard' : `Copy ${label}`}
      </span>
    </button>
  )
}
