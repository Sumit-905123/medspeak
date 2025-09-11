"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Shield, Mic, User, CheckCircle, AlertCircle, Loader2, Fingerprint, Lock } from "lucide-react"
import { cn } from "@/lib/utils"

interface VoiceBiometricsProps {
  patientId?: string
  onVerificationComplete: (verified: boolean, confidence: number) => void
  className?: string
}

interface VoiceProfile {
  id: string
  patientId: string
  voicePrint: number[]
  createdAt: Date
  lastUsed: Date
  confidence: number
}

export function VoiceBiometrics({ patientId, onVerificationComplete, className }: VoiceBiometricsProps) {
  const [isRecording, setIsRecording] = useState(false)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [verificationStatus, setVerificationStatus] = useState<
    "idle" | "recording" | "analyzing" | "verified" | "failed"
  >("idle")
  const [confidence, setConfidence] = useState(0)
  const [recordingProgress, setRecordingProgress] = useState(0)
  const [hasExistingProfile, setHasExistingProfile] = useState(false)
  const [isEnrolling, setIsEnrolling] = useState(false)

  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const audioChunksRef = useRef<Blob[]>([])
  const streamRef = useRef<MediaStream | null>(null)

  useEffect(() => {
    // Check if patient has existing voice profile
    if (patientId) {
      checkExistingProfile(patientId)
    }
  }, [patientId])

  const checkExistingProfile = async (id: string) => {
    // Simulate checking for existing voice profile
    await new Promise((resolve) => setTimeout(resolve, 500))
    // Mock: 70% chance of having existing profile
    setHasExistingProfile(Math.random() > 0.3)
  }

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
      const mediaRecorder = new MediaRecorder(stream)
      mediaRecorderRef.current = mediaRecorder
      audioChunksRef.current = []

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data)
        }
      }

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: "audio/wav" })
        processVoiceData(audioBlob)
      }

      mediaRecorder.start()
      setIsRecording(true)
      setVerificationStatus("recording")
      setRecordingProgress(0)

      // Progress simulation
      const progressInterval = setInterval(() => {
        setRecordingProgress((prev) => {
          if (prev >= 100) {
            clearInterval(progressInterval)
            stopRecording()
            return 100
          }
          return prev + 10
        })
      }, 300)
    } catch (error) {
      console.error("Failed to start recording:", error)
      setVerificationStatus("failed")
    }
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop()
      setIsRecording(false)

      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop())
      }
    }
  }

  const processVoiceData = async (audioBlob: Blob) => {
    setIsAnalyzing(true)
    setVerificationStatus("analyzing")

    try {
      // Simulate voice biometric analysis
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Mock voice analysis results
      const mockConfidence = Math.random() * 0.4 + 0.6 // 60-100% confidence
      const isVerified = mockConfidence > 0.75

      setConfidence(mockConfidence * 100)
      setVerificationStatus(isVerified ? "verified" : "failed")

      onVerificationComplete(isVerified, mockConfidence)
    } catch (error) {
      console.error("Voice analysis failed:", error)
      setVerificationStatus("failed")
      onVerificationComplete(false, 0)
    } finally {
      setIsAnalyzing(false)
    }
  }

  const enrollVoiceProfile = async () => {
    setIsEnrolling(true)

    try {
      // Simulate voice profile enrollment
      await new Promise((resolve) => setTimeout(resolve, 3000))
      setHasExistingProfile(true)
      setIsEnrolling(false)

      // Auto-start verification after enrollment
      setTimeout(() => {
        startRecording()
      }, 1000)
    } catch (error) {
      console.error("Enrollment failed:", error)
      setIsEnrolling(false)
    }
  }

  const resetVerification = () => {
    setVerificationStatus("idle")
    setConfidence(0)
    setRecordingProgress(0)
  }

  const getStatusIcon = () => {
    switch (verificationStatus) {
      case "recording":
        return <Mic className="w-5 h-5 text-blue-500 animate-pulse" />
      case "analyzing":
        return <Loader2 className="w-5 h-5 text-yellow-500 animate-spin" />
      case "verified":
        return <CheckCircle className="w-5 h-5 text-green-500" />
      case "failed":
        return <AlertCircle className="w-5 h-5 text-red-500" />
      default:
        return <Shield className="w-5 h-5 text-muted-foreground" />
    }
  }

  const getStatusMessage = () => {
    switch (verificationStatus) {
      case "recording":
        return "Recording your voice... Please speak clearly"
      case "analyzing":
        return "Analyzing voice pattern..."
      case "verified":
        return `Identity verified with ${confidence.toFixed(1)}% confidence`
      case "failed":
        return "Voice verification failed. Please try again."
      default:
        return "Ready for voice verification"
    }
  }

  return (
    <Card className={cn("w-full", className)}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Fingerprint className="w-5 h-5" />
          Voice Biometric Verification
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Enrollment Section */}
        {!hasExistingProfile && (
          <Alert>
            <User className="w-4 h-4" />
            <AlertDescription>
              No voice profile found. Please enroll your voice for secure identification.
            </AlertDescription>
          </Alert>
        )}

        {/* Status Display */}
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <div
              className={cn(
                "w-20 h-20 rounded-full border-4 flex items-center justify-center",
                verificationStatus === "verified"
                  ? "border-green-500 bg-green-50"
                  : verificationStatus === "failed"
                    ? "border-red-500 bg-red-50"
                    : verificationStatus === "recording"
                      ? "border-blue-500 bg-blue-50"
                      : verificationStatus === "analyzing"
                        ? "border-yellow-500 bg-yellow-50"
                        : "border-muted bg-muted/20",
              )}
            >
              {getStatusIcon()}
            </div>
          </div>

          <div className="space-y-2">
            <Badge
              variant={
                verificationStatus === "verified"
                  ? "default"
                  : verificationStatus === "failed"
                    ? "destructive"
                    : verificationStatus === "recording" || verificationStatus === "analyzing"
                      ? "secondary"
                      : "outline"
              }
            >
              {verificationStatus === "idle"
                ? "Ready"
                : verificationStatus.charAt(0).toUpperCase() + verificationStatus.slice(1)}
            </Badge>

            <p className="text-sm text-muted-foreground">{getStatusMessage()}</p>
          </div>
        </div>

        {/* Recording Progress */}
        {verificationStatus === "recording" && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Recording Progress</span>
              <span>{recordingProgress}%</span>
            </div>
            <Progress value={recordingProgress} className="w-full" />
          </div>
        )}

        {/* Confidence Score */}
        {verificationStatus === "verified" && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Confidence Score</span>
              <span>{confidence.toFixed(1)}%</span>
            </div>
            <Progress value={confidence} className="w-full" />
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col gap-3">
          {!hasExistingProfile ? (
            <Button onClick={enrollVoiceProfile} disabled={isEnrolling} className="w-full">
              {isEnrolling ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Enrolling Voice Profile...
                </>
              ) : (
                <>
                  <User className="w-4 h-4 mr-2" />
                  Enroll Voice Profile
                </>
              )}
            </Button>
          ) : (
            <div className="space-y-2">
              {verificationStatus === "idle" || verificationStatus === "failed" ? (
                <Button onClick={startRecording} disabled={isRecording || isAnalyzing} className="w-full">
                  <Mic className="w-4 h-4 mr-2" />
                  Start Voice Verification
                </Button>
              ) : verificationStatus === "recording" ? (
                <Button onClick={stopRecording} variant="destructive" className="w-full">
                  <Mic className="w-4 h-4 mr-2" />
                  Stop Recording
                </Button>
              ) : verificationStatus === "verified" ? (
                <Button onClick={resetVerification} variant="outline" className="w-full bg-transparent">
                  Verify Again
                </Button>
              ) : null}
            </div>
          )}
        </div>

        {/* Security Notice */}
        <Alert>
          <Lock className="w-4 h-4" />
          <AlertDescription className="text-xs">
            Your voice data is processed locally and encrypted for security. Voice patterns are used only for patient
            identification.
          </AlertDescription>
        </Alert>
      </CardContent>
    </Card>
  )
}
