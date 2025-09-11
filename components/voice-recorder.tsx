"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Mic, MicOff, Square, Play, Pause, Volume2, RotateCcw } from "lucide-react"
import { cn } from "@/lib/utils"

interface VoiceRecorderProps {
  onTranscription: (text: string) => void
  language: string
  isEnabled?: boolean
  className?: string
}

export function VoiceRecorder({ onTranscription, language, isEnabled = true, className }: VoiceRecorderProps) {
  const [isRecording, setIsRecording] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null)
  const [transcription, setTranscription] = useState("")
  const [isTranscribing, setIsTranscribing] = useState(false)
  const [recordingTime, setRecordingTime] = useState(0)
  const [audioLevel, setAudioLevel] = useState(0)

  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)
  const animationRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop())
      }
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [])

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          sampleRate: 44100,
        },
      })

      streamRef.current = stream

      // Audio level monitoring
      const audioContext = new AudioContext()
      const analyser = audioContext.createAnalyser()
      const microphone = audioContext.createMediaStreamSource(stream)
      const dataArray = new Uint8Array(analyser.frequencyBinCount)

      microphone.connect(analyser)
      analyser.fftSize = 256

      const updateAudioLevel = () => {
        analyser.getByteFrequencyData(dataArray)
        const average = dataArray.reduce((a, b) => a + b) / dataArray.length
        setAudioLevel(average)
        if (isRecording) {
          animationRef.current = requestAnimationFrame(updateAudioLevel)
        }
      }

      const mediaRecorder = new MediaRecorder(stream, {
        mimeType: "audio/webm;codecs=opus",
      })

      mediaRecorderRef.current = mediaRecorder
      const chunks: BlobPart[] = []

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunks.push(event.data)
        }
      }

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: "audio/webm;codecs=opus" })
        setAudioBlob(blob)
        transcribeAudio(blob)
        audioContext.close()
      }

      mediaRecorder.start()
      setIsRecording(true)
      setRecordingTime(0)
      updateAudioLevel()

      // Timer
      intervalRef.current = setInterval(() => {
        setRecordingTime((prev) => prev + 1)
      }, 1000)
    } catch (error) {
      console.error("Error accessing microphone:", error)
      alert("Unable to access microphone. Please check permissions.")
    }
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop()
      setIsRecording(false)

      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop())
      }

      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }

      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }

      setAudioLevel(0)
    }
  }

  const transcribeAudio = async (blob: Blob) => {
    setIsTranscribing(true)

    try {
      // Simulate transcription API call
      // In a real implementation, you would send the audio to a speech-to-text service
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Mock transcription based on language
      const mockTranscriptions = {
        Hindi: "मुझे सीने में दर्द हो रहा है और सांस लेने में तकलीफ है",
        Tamil: "எனக்கு மார்பு வலி மற்றும் மூச்சு விடுவதில் சிரமம் உள்ளது",
        Bengali: "আমার বুকে ব্যথা এবং শ্বাস নিতে কষ্ট হচ্ছে",
        English: "I am having chest pain and difficulty breathing",
      }

      const mockText =
        mockTranscriptions[language as keyof typeof mockTranscriptions] ||
        "I am experiencing some medical symptoms that need attention"

      setTranscription(mockText)
      onTranscription(mockText)
    } catch (error) {
      console.error("Transcription error:", error)
      setTranscription("Error: Could not transcribe audio")
    } finally {
      setIsTranscribing(false)
    }
  }

  const playRecording = () => {
    if (audioBlob && !isPlaying) {
      const audioUrl = URL.createObjectURL(audioBlob)
      const audio = new Audio(audioUrl)
      audioRef.current = audio

      audio.onended = () => {
        setIsPlaying(false)
        URL.revokeObjectURL(audioUrl)
      }

      audio.play()
      setIsPlaying(true)
    }
  }

  const pausePlayback = () => {
    if (audioRef.current) {
      audioRef.current.pause()
      setIsPlaying(false)
    }
  }

  const resetRecording = () => {
    setAudioBlob(null)
    setTranscription("")
    setRecordingTime(0)
    setAudioLevel(0)
    if (audioRef.current) {
      audioRef.current.pause()
      setIsPlaying(false)
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  if (!isEnabled) {
    return (
      <Card className={cn("opacity-50", className)}>
        <CardContent className="p-4 text-center">
          <MicOff className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">Voice recording not available</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card
      className={cn("transition-all duration-200", className, {
        "border-red-300 shadow-red-100": isRecording,
        "border-blue-300 shadow-blue-100": isTranscribing,
      })}
    >
      <CardContent className="p-4 space-y-4">
        {/* Recording Controls */}
        <div className="flex items-center justify-center gap-4">
          {!isRecording ? (
            <Button onClick={startRecording} size="lg" className="rounded-full w-16 h-16" disabled={isTranscribing}>
              <Mic className="w-6 h-6" />
            </Button>
          ) : (
            <Button onClick={stopRecording} size="lg" variant="destructive" className="rounded-full w-16 h-16">
              <Square className="w-6 h-6" />
            </Button>
          )}

          {audioBlob && (
            <>
              <Button
                onClick={isPlaying ? pausePlayback : playRecording}
                variant="outline"
                size="lg"
                className="rounded-full w-12 h-12 bg-transparent"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </Button>

              <Button
                onClick={resetRecording}
                variant="outline"
                size="lg"
                className="rounded-full w-12 h-12 bg-transparent"
              >
                <RotateCcw className="w-4 h-4" />
              </Button>
            </>
          )}
        </div>

        {/* Recording Status */}
        <div className="text-center space-y-2">
          {isRecording && (
            <div className="space-y-2">
              <Badge variant="destructive" className="animate-pulse">
                Recording • {formatTime(recordingTime)}
              </Badge>

              {/* Audio Level Indicator */}
              <div className="flex justify-center">
                <div className="flex items-end gap-1 h-8">
                  {Array.from({ length: 10 }).map((_, i) => (
                    <div
                      key={i}
                      className={cn(
                        "w-1 bg-red-400 rounded-full transition-all duration-100",
                        audioLevel > i * 25 ? "opacity-100" : "opacity-20",
                      )}
                      style={{
                        height: `${Math.min(32, 8 + i * 2)}px`,
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          {isTranscribing && (
            <Badge variant="secondary" className="animate-pulse">
              Transcribing audio...
            </Badge>
          )}

          {audioBlob && !isRecording && !isTranscribing && (
            <Badge variant="outline">Recording ready • {formatTime(recordingTime)}</Badge>
          )}
        </div>

        {/* Transcription Result */}
        {transcription && (
          <div className="bg-muted/50 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-2">
              <Volume2 className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">Transcription ({language})</span>
            </div>
            <p className="text-sm leading-relaxed">{transcription}</p>
          </div>
        )}

        {/* Instructions */}
        {!isRecording && !audioBlob && (
          <div className="text-center text-sm text-muted-foreground">
            <p>Tap the microphone to start recording</p>
            <p className="text-xs mt-1">Speak clearly in {language}</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
