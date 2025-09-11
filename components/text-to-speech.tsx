"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Volume2, VolumeX, Pause, Settings } from "lucide-react"
import { cn } from "@/lib/utils"

interface TextToSpeechProps {
  text: string
  language: string
  className?: string
  autoPlay?: boolean
}

interface VoiceSettings {
  rate: number
  pitch: number
  volume: number
  voice: string
}

export function TextToSpeech({ text, language, className, autoPlay = false }: TextToSpeechProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isSupported, setIsSupported] = useState(true)
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([])
  const [showSettings, setShowSettings] = useState(false)
  const [settings, setSettings] = useState<VoiceSettings>({
    rate: 1,
    pitch: 1,
    volume: 0.8,
    voice: "",
  })

  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null)

  useState(() => {
    if (typeof window !== "undefined") {
      if (!("speechSynthesis" in window)) {
        setIsSupported(false)
        return
      }

      const loadVoices = () => {
        const voices = speechSynthesis.getVoices()
        const filteredVoices = voices.filter(
          (voice) =>
            voice.lang.toLowerCase().includes(getLanguageCode(language).toLowerCase()) ||
            voice.lang.toLowerCase().includes("en"),
        )
        setAvailableVoices(filteredVoices)

        if (filteredVoices.length > 0 && !settings.voice) {
          setSettings((prev) => ({ ...prev, voice: filteredVoices[0].name }))
        }
      }

      loadVoices()
      speechSynthesis.onvoiceschanged = loadVoices

      if (autoPlay && text) {
        setTimeout(() => speak(), 500)
      }
    }
  })

  const getLanguageCode = (lang: string): string => {
    const langMap: Record<string, string> = {
      Hindi: "hi-IN",
      Tamil: "ta-IN",
      Bengali: "bn-IN",
      Telugu: "te-IN",
      Marathi: "mr-IN",
      Gujarati: "gu-IN",
      Kannada: "kn-IN",
      Malayalam: "ml-IN",
      Punjabi: "pa-IN",
      Odia: "or-IN",
      Assamese: "as-IN",
      Urdu: "ur-IN",
      English: "en-IN",
    }
    return langMap[lang] || "en-US"
  }

  const speak = () => {
    if (!isSupported || !text) return

    // Stop any current speech
    speechSynthesis.cancel()

    const utterance = new SpeechSynthesisUtterance(text)
    utteranceRef.current = utterance

    // Apply settings
    utterance.rate = settings.rate
    utterance.pitch = settings.pitch
    utterance.volume = settings.volume
    utterance.lang = getLanguageCode(language)

    // Set voice if available
    if (settings.voice) {
      const selectedVoice = availableVoices.find((voice) => voice.name === settings.voice)
      if (selectedVoice) {
        utterance.voice = selectedVoice
      }
    }

    utterance.onstart = () => setIsPlaying(true)
    utterance.onend = () => setIsPlaying(false)
    utterance.onerror = () => {
      setIsPlaying(false)
      console.error("Speech synthesis error")
    }

    speechSynthesis.speak(utterance)
  }

  const stop = () => {
    speechSynthesis.cancel()
    setIsPlaying(false)
  }

  const togglePlayback = () => {
    if (isPlaying) {
      stop()
    } else {
      speak()
    }
  }

  if (!isSupported) {
    return (
      <Card className={cn("opacity-50", className)}>
        <CardContent className="p-4 text-center">
          <VolumeX className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">Text-to-speech not supported</p>
        </CardContent>
      </Card>
    )
  }

  if (!text) {
    return null
  }

  return (
    <Card className={cn("transition-all duration-200", className)}>
      <CardContent className="p-4 space-y-4">
        {/* Main Controls */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              onClick={togglePlayback}
              size="lg"
              variant={isPlaying ? "destructive" : "default"}
              className="rounded-full w-12 h-12"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </Button>

            <div>
              <Badge variant="outline" className="mb-1">
                {language} Audio
              </Badge>
              <p className="text-xs text-muted-foreground">{isPlaying ? "Playing..." : "Ready to play"}</p>
            </div>
          </div>

          <Button variant="outline" size="sm" onClick={() => setShowSettings(!showSettings)}>
            <Settings className="w-4 h-4" />
          </Button>
        </div>

        {/* Text Preview */}
        <div className="bg-muted/50 rounded-lg p-3">
          <p className="text-sm leading-relaxed line-clamp-3">{text}</p>
        </div>

        {/* Settings Panel */}
        {showSettings && (
          <div className="space-y-4 pt-4 border-t border-border">
            <h4 className="font-medium text-sm">Voice Settings</h4>

            {/* Voice Selection */}
            {availableVoices.length > 0 && (
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-2 block">Voice</label>
                <Select
                  value={settings.voice}
                  onValueChange={(value) => setSettings((prev) => ({ ...prev, voice: value }))}
                >
                  <SelectTrigger className="h-8">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {availableVoices.map((voice) => (
                      <SelectItem key={voice.name} value={voice.name}>
                        {voice.name} ({voice.lang})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            {/* Speed Control */}
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-2 block">
                Speed: {settings.rate.toFixed(1)}x
              </label>
              <Slider
                value={[settings.rate]}
                onValueChange={([value]) => setSettings((prev) => ({ ...prev, rate: value }))}
                min={0.5}
                max={2}
                step={0.1}
                className="w-full"
              />
            </div>

            {/* Pitch Control */}
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-2 block">
                Pitch: {settings.pitch.toFixed(1)}
              </label>
              <Slider
                value={[settings.pitch]}
                onValueChange={([value]) => setSettings((prev) => ({ ...prev, pitch: value }))}
                min={0.5}
                max={2}
                step={0.1}
                className="w-full"
              />
            </div>

            {/* Volume Control */}
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-2 block">
                Volume: {Math.round(settings.volume * 100)}%
              </label>
              <Slider
                value={[settings.volume]}
                onValueChange={([value]) => setSettings((prev) => ({ ...prev, volume: value }))}
                min={0}
                max={1}
                step={0.1}
                className="w-full"
              />
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
