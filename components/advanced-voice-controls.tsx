"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Mic, MicOff, Settings, Headphones, Waves, Filter, Zap, Languages } from "lucide-react"
import { cn } from "@/lib/utils"

interface AdvancedVoiceControlsProps {
  onVoiceSettingsChange: (settings: VoiceSettings) => void
  className?: string
}

interface VoiceSettings {
  noiseReduction: boolean
  echoCancellation: boolean
  autoGainControl: boolean
  voiceActivation: boolean
  sensitivity: number
  language: string
  realTimeTranslation: boolean
  offlineMode: boolean
}

export function AdvancedVoiceControls({ onVoiceSettingsChange, className }: AdvancedVoiceControlsProps) {
  const [settings, setSettings] = useState<VoiceSettings>({
    noiseReduction: true,
    echoCancellation: true,
    autoGainControl: true,
    voiceActivation: false,
    sensitivity: 0.5,
    language: "English",
    realTimeTranslation: true,
    offlineMode: false,
  })
  const [isCalibrating, setIsCalibrating] = useState(false)
  const [audioLevel, setAudioLevel] = useState(0)
  const [isListening, setIsListening] = useState(false)

  const streamRef = useRef<MediaStream | null>(null)
  const analyserRef = useRef<AnalyserNode | null>(null)
  const animationRef = useRef<number | null>(null)

  useEffect(() => {
    onVoiceSettingsChange(settings)
  }, [settings, onVoiceSettingsChange])

  const updateSetting = <K extends keyof VoiceSettings>(key: K, value: VoiceSettings[K]) => {
    setSettings((prev) => ({ ...prev, [key]: value }))
  }

  const startCalibration = async () => {
    try {
      setIsCalibrating(true)
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: settings.echoCancellation,
          noiseSuppression: settings.noiseReduction,
          autoGainControl: settings.autoGainControl,
        },
      })

      streamRef.current = stream
      const audioContext = new AudioContext()
      const analyser = audioContext.createAnalyser()
      const microphone = audioContext.createMediaStreamSource(stream)

      analyser.fftSize = 256
      microphone.connect(analyser)
      analyserRef.current = analyser

      const dataArray = new Uint8Array(analyser.frequencyBinCount)

      const updateLevel = () => {
        if (analyserRef.current) {
          analyserRef.current.getByteFrequencyData(dataArray)
          const average = dataArray.reduce((a, b) => a + b) / dataArray.length
          setAudioLevel(average / 255)

          if (isCalibrating) {
            animationRef.current = requestAnimationFrame(updateLevel)
          }
        }
      }

      setIsListening(true)
      updateLevel()

      // Auto-stop calibration after 10 seconds
      setTimeout(() => {
        stopCalibration()
      }, 10000)
    } catch (error) {
      console.error("Calibration failed:", error)
      setIsCalibrating(false)
    }
  }

  const stopCalibration = () => {
    setIsCalibrating(false)
    setIsListening(false)

    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop())
    }

    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current)
    }

    setAudioLevel(0)
  }

  const languages = [
    "English",
    "Hindi",
    "Tamil",
    "Bengali",
    "Telugu",
    "Marathi",
    "Gujarati",
    "Kannada",
    "Malayalam",
    "Punjabi",
    "Odia",
    "Assamese",
    "Urdu",
  ]

  return (
    <Card className={cn("w-full", className)}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Settings className="w-5 h-5" />
          Advanced Voice Controls
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Audio Processing Settings */}
        <div className="space-y-4">
          <h4 className="font-medium flex items-center gap-2">
            <Filter className="w-4 h-4" />
            Audio Processing
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium">Noise Reduction</label>
              <Switch
                checked={settings.noiseReduction}
                onCheckedChange={(checked) => updateSetting("noiseReduction", checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <label className="text-sm font-medium">Echo Cancellation</label>
              <Switch
                checked={settings.echoCancellation}
                onCheckedChange={(checked) => updateSetting("echoCancellation", checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <label className="text-sm font-medium">Auto Gain Control</label>
              <Switch
                checked={settings.autoGainControl}
                onCheckedChange={(checked) => updateSetting("autoGainControl", checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <label className="text-sm font-medium">Voice Activation</label>
              <Switch
                checked={settings.voiceActivation}
                onCheckedChange={(checked) => updateSetting("voiceActivation", checked)}
              />
            </div>
          </div>
        </div>

        {/* Sensitivity Control */}
        <div className="space-y-3">
          <label className="text-sm font-medium flex items-center gap-2">
            <Waves className="w-4 h-4" />
            Microphone Sensitivity: {Math.round(settings.sensitivity * 100)}%
          </label>
          <Slider
            value={[settings.sensitivity]}
            onValueChange={([value]) => updateSetting("sensitivity", value)}
            min={0}
            max={1}
            step={0.1}
            className="w-full"
          />
        </div>

        {/* Language Selection */}
        <div className="space-y-3">
          <label className="text-sm font-medium flex items-center gap-2">
            <Languages className="w-4 h-4" />
            Primary Language
          </label>
          <Select value={settings.language} onValueChange={(value) => updateSetting("language", value)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {languages.map((lang) => (
                <SelectItem key={lang} value={lang}>
                  {lang}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Advanced Features */}
        <div className="space-y-4">
          <h4 className="font-medium flex items-center gap-2">
            <Zap className="w-4 h-4" />
            Advanced Features
          </h4>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium">Real-time Translation</label>
                <p className="text-xs text-muted-foreground">Translate speech as you speak</p>
              </div>
              <Switch
                checked={settings.realTimeTranslation}
                onCheckedChange={(checked) => updateSetting("realTimeTranslation", checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium">Offline Mode</label>
                <p className="text-xs text-muted-foreground">Use local speech recognition</p>
              </div>
              <Switch
                checked={settings.offlineMode}
                onCheckedChange={(checked) => updateSetting("offlineMode", checked)}
              />
            </div>
          </div>
        </div>

        {/* Microphone Calibration */}
        <div className="space-y-4">
          <h4 className="font-medium flex items-center gap-2">
            <Headphones className="w-4 h-4" />
            Microphone Calibration
          </h4>

          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <Button
                onClick={isCalibrating ? stopCalibration : startCalibration}
                variant={isCalibrating ? "destructive" : "default"}
                size="sm"
              >
                {isCalibrating ? (
                  <>
                    <MicOff className="w-4 h-4 mr-2" />
                    Stop Calibration
                  </>
                ) : (
                  <>
                    <Mic className="w-4 h-4 mr-2" />
                    Start Calibration
                  </>
                )}
              </Button>

              {isCalibrating && (
                <Badge variant="secondary" className="animate-pulse">
                  Listening...
                </Badge>
              )}
            </div>

            {/* Audio Level Indicator */}
            {isListening && (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>Audio Level</span>
                  <span>{Math.round(audioLevel * 100)}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className={cn(
                      "h-2 rounded-full transition-all duration-100",
                      audioLevel > 0.8 ? "bg-red-500" : audioLevel > 0.5 ? "bg-yellow-500" : "bg-green-500",
                    )}
                    style={{ width: `${audioLevel * 100}%` }}
                  />
                </div>
                <p className="text-xs text-muted-foreground">Speak normally to calibrate your microphone sensitivity</p>
              </div>
            )}
          </div>
        </div>

        {/* Status Indicators */}
        <div className="grid grid-cols-2 gap-4 pt-4 border-t">
          <div className="text-center">
            <div
              className={cn(
                "w-3 h-3 rounded-full mx-auto mb-1",
                settings.noiseReduction ? "bg-green-500" : "bg-gray-300",
              )}
            />
            <p className="text-xs text-muted-foreground">Noise Reduction</p>
          </div>

          <div className="text-center">
            <div
              className={cn(
                "w-3 h-3 rounded-full mx-auto mb-1",
                settings.realTimeTranslation ? "bg-blue-500" : "bg-gray-300",
              )}
            />
            <p className="text-xs text-muted-foreground">Real-time Translation</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
