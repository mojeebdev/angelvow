"use client"
import { useState } from "react"
import { cn } from "@/lib/utils/cn"

interface Tab { label: string; value: string }

export function Tabs({ tabs, onChange }: { tabs: Tab[]; onChange: (value: string) => void }) {
  const [active, setActive] = useState(tabs[0]?.value)
  return (
    <div className="flex gap-1 border-b border-[rgba(245,166,35,0.15)]">
      {tabs.map(tab => (
        <button
          key={tab.value}
          onClick={() => { setActive(tab.value); onChange(tab.value) }}
          className={cn(
            "font-mono text-sm px-4 py-2 transition-colors",
            active === tab.value ? "text-gold border-b-2 border-gold" : "text-muted hover:text-foreground"
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}
