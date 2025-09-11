"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { AdvancedVoiceControls } from "@/components/advanced-voice-controls"
import { VoiceBiometrics } from "@/components/voice-biometrics"
import { VoiceRecorder } from "@/components/voice-recorder"
import { TextToSpeech } from "@/components/text-to-speech"
import { ArrowLeft, Settings, TestTube, Shield, Mic } from "lucide-react"
import Link from "next/link"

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

export default function VoiceSettingsPage() {
  const [voiceSettings, setVoiceSettings] = useState<VoiceSettings | null>(null)
  const [testText, setTestText] = useState("This is a test of the text-to-speech system in multiple languages.")
  const [isVerified, setIsVerified] = useState(false)
  const [verificationConfidence, setVerificationConfidence] = useState(0)

  const handleVoiceSettingsChange = (settings: VoiceSettings) => {
    setVoiceSettings(settings)
  }

  const handleVerificationComplete = (verified: boolean, confidence: number) => {
    setIsVerified(verified)
    setVerificationConfidence(confidence)
  }

  const handleTestTranscription = (text: string) => {
    setTestText(text)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link href="/">
            <Button variant="outline" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Voice Settings</h1>
            <p className="text-muted-foreground">Configure advanced voice features for optimal medical communication</p>
          </div>
        </div>

        {/* Settings Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Advanced Voice Controls */}
          <div className="space-y-6">
            <AdvancedVoiceControls onVoiceSettingsChange={handleVoiceSettingsChange} />

            {/* Voice Test Area */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TestTube className="w-5 h-5" />
                  Voice Testing
                </CardTitle>
                <CardDescription>Test your voice input and text-to-speech settings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <VoiceRecorder
                  onTranscription={handleTestTranscription}
                  language={voiceSettings?.language || "English"}
                  isEnabled={true}
                />

                {testText && <TextToSpeech text={testText} language={voiceSettings?.language || "English"} />}
              </CardContent>
            </Card>
          </div>

          {/* Security & Biometrics */}
          <div className="space-y-6">
            <VoiceBiometrics patientId="patient-123" onVerificationComplete={handleVerificationComplete} />

            {/* Settings Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="w-5 h-5" />
                  Current Settings
                </CardTitle>
              </CardHeader>
              <CardContent>
                {voiceSettings ? (
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <h4 className="font-medium text-sm">Audio Processing</h4>
                        <div className="space-y-1">
                          <Badge variant={voiceSettings.noiseReduction ? "default" : "secondary"}>
                            Noise Reduction: {voiceSettings.noiseReduction ? "On" : "Off"}
                          </Badge>
                          <Badge variant={voiceSettings.echoCancellation ? "default" : "secondary"}>
                            Echo Cancellation: {voiceSettings.echoCancellation ? "On" : "Off"}
                          </Badge>
                          <Badge variant={voiceSettings.autoGainControl ? "default" : "secondary"}>
                            Auto Gain: {voiceSettings.autoGainControl ? "On" : "Off"}
                          </Badge>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <h4 className="font-medium text-sm">Features</h4>
                        <div className="space-y-1">
                          <Badge variant={voiceSettings.realTimeTranslation ? "default" : "secondary"}>
                            Real-time Translation: {voiceSettings.realTimeTranslation ? "On" : "Off"}
                          </Badge>
                          <Badge variant={voiceSettings.offlineMode ? "default" : "secondary"}>
                            Offline Mode: {voiceSettings.offlineMode ? "On" : "Off"}
                          </Badge>
                          <Badge variant={voiceSettings.voiceActivation ? "default" : "secondary"}>
                            Voice Activation: {voiceSettings.voiceActivation ? "On" : "Off"}
                          </Badge>
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 border-t">
                      <p className="text-sm text-muted-foreground">
                        Language: <span className="font-medium">{voiceSettings.language}</span>
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Sensitivity: <span className="font-medium">{Math.round(voiceSettings.sensitivity * 100)}%</span>
                      </p>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    Configure your voice settings to see the summary here.
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Verification Status */}
            {isVerified && (
              <Card className="border-green-200 bg-green-50">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <Shield className="w-5 h-5 text-green-600" />
                    <div>
                      <p className="font-medium text-green-900">Voice Verified</p>
                      <p className="text-sm text-green-700">Confidence: {verificationConfidence.toFixed(1)}%</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common voice-related tasks and shortcuts</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2 bg-transparent">
                <Mic className="w-6 h-6" />
                <span className="font-medium">Test Microphone</span>
                <span className="text-xs text-muted-foreground">Check audio input</span>
              </Button>

              <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2 bg-transparent">
                <Settings className="w-6 h-6" />
                <span className="font-medium">Reset Settings</span>
                <span className="text-xs text-muted-foreground">Restore defaults</span>
              </Button>

              <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2 bg-transparent">
                <Shield className="w-6 h-6" />
                <span className="font-medium">Re-enroll Voice</span>
                <span className="text-xs text-muted-foreground">Update voice profile</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
