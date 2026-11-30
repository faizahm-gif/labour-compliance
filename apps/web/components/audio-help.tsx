"use client"

import { Button } from "@/components/ui/button"
import { Volume2 } from "lucide-react"

export function AudioHelp({
  text,
  lang,
  label,
}: {
  text: string
  lang: string
  label: string
}) {
  return (
    <Button
      type="button"
      variant="outline"
      size="lg"
      className="h-12 gap-2"
      onClick={() => {
        if (typeof window === "undefined" || !window.speechSynthesis) return
        window.speechSynthesis.cancel()
        const utterance = new SpeechSynthesisUtterance(text)
        utterance.lang =
          lang === "hi" ? "hi-IN" : lang === "te" ? "te-IN" : "en-IN"
        window.speechSynthesis.speak(utterance)
      }}
    >
      <Volume2 className="size-5" />
      {label}
    </Button>
  )
}
