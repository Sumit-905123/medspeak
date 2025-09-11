"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { LanguageSelector } from "@/components/language-selector"
import { VoiceBiometrics } from "@/components/voice-biometrics"
import { ArrowLeft, ArrowRight, Heart, MessageSquare, Settings, Mic } from "lucide-react"
import Link from "next/link"

interface Language {
  code: string
  name: string
  nativeName: string
  region: string
}

export default function PatientPage() {
  const [step, setStep] = useState<"language" | "voice-setup" | "ready">("language")
  const [selectedLanguage, setSelectedLanguage] = useState<Language | null>(null)
  const [isVoiceVerified, setIsVoiceVerified] = useState(false)
  const [verificationConfidence, setVerificationConfidence] = useState(0)

  const handleLanguageSelect = (language: Language) => {
    setSelectedLanguage(language)
  }

  const handleContinue = () => {
    if (selectedLanguage) {
      setStep("voice-setup")
    }
  }

  const handleVoiceVerification = (verified: boolean, confidence: number) => {
    setIsVoiceVerified(verified)
    setVerificationConfidence(confidence)
    if (verified) {
      setTimeout(() => setStep("ready"), 1000)
    }
  }

  const handleSkipVoice = () => {
    setStep("ready")
  }

  const handleStartTranslation = () => {
    if (selectedLanguage) {
      // In a real app, you'd pass the language via URL params or state management
      window.location.href = "/patient/symptoms"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <ArrowLeft className="w-5 h-5" />
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Heart className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">MedTranslate</span>
            </div>
          </Link>
          <div className="flex items-center gap-3">
            <Badge variant="outline">Patient Portal</Badge>
            <Button variant="outline" size="sm" asChild>
              <Link href="/voice-settings">
                <Settings className="w-4 h-4 mr-2" />
                Voice Settings
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto mb-8">
          <div className="flex items-center justify-center gap-4">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                step === "language" ? "bg-primary text-primary-foreground" : "bg-primary text-primary-foreground"
              }`}
            >
              1
            </div>
            <div
              className={`flex-1 h-1 rounded ${step === "voice-setup" || step === "ready" ? "bg-primary" : "bg-muted"}`}
            />
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                step === "voice-setup"
                  ? "bg-primary text-primary-foreground"
                  : step === "ready"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
              }`}
            >
              2
            </div>
            <div className={`flex-1 h-1 rounded ${step === "ready" ? "bg-primary" : "bg-muted"}`} />
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                step === "ready" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
              }`}
            >
              3
            </div>
          </div>
          <div className="flex justify-between mt-2 text-sm">
            <span className={step === "language" ? "text-primary font-medium" : "text-muted-foreground"}>
              Select Language
            </span>
            <span className={step === "voice-setup" ? "text-primary font-medium" : "text-muted-foreground"}>
              Voice Setup
            </span>
            <span className={step === "ready" ? "text-primary font-medium" : "text-muted-foreground"}>
              Ready to Start
            </span>
          </div>
        </div>

        {/* Language Selection Step */}
        {step === "language" && (
          <div className="space-y-6">
            <LanguageSelector
              selectedLanguage={selectedLanguage}
              onLanguageSelect={handleLanguageSelect}
              title="Select Your Preferred Language"
              description="Choose the language you're most comfortable communicating in"
            />

            {selectedLanguage && (
              <div className="flex justify-center">
                <Button onClick={handleContinue} size="lg" className="px-8">
                  Continue
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            )}
          </div>
        )}

        {step === "voice-setup" && selectedLanguage && (
          <div className="max-w-2xl mx-auto space-y-6">
            <Card className="text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mic className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-2xl">Voice Setup (Optional)</CardTitle>
                <CardDescription className="text-base">
                  Set up voice verification for secure and personalized medical communication
                </CardDescription>
              </CardHeader>
            </Card>

            <VoiceBiometrics patientId="patient-123" onVerificationComplete={handleVoiceVerification} />

            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="outline" onClick={() => setStep("language")} className="flex-1">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <Button variant="outline" onClick={handleSkipVoice} className="flex-1 bg-transparent">
                Skip Voice Setup
              </Button>
              {isVoiceVerified && (
                <Button onClick={() => setStep("ready")} className="flex-1">
                  Continue
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              )}
            </div>
          </div>
        )}

        {/* Ready Step */}
        {step === "ready" && selectedLanguage && (
          <div className="max-w-2xl mx-auto space-y-6">
            <Card className="text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageSquare className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-2xl">Ready to Start Translation</CardTitle>
                <CardDescription className="text-base">
                  You've selected{" "}
                  <strong>
                    {selectedLanguage.name} ({selectedLanguage.nativeName})
                  </strong>{" "}
                  as your preferred language
                  {isVoiceVerified && (
                    <span className="block mt-2 text-green-600">
                      ✓ Voice verified with {verificationConfidence.toFixed(1)}% confidence
                    </span>
                  )}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="bg-muted/50 rounded-lg p-4 text-left">
                  <h4 className="font-semibold mb-2">What happens next:</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                      You'll describe your symptoms or medical concerns
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                      Your input will be translated for the doctor
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                      The doctor's response will be translated back to your language
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                      You can use voice or text input throughout the conversation
                    </li>
                    {isVoiceVerified && (
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                        Enhanced voice features are available with your verified profile
                      </li>
                    )}
                  </ul>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button variant="outline" onClick={() => setStep("language")} className="flex-1">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Change Language
                  </Button>
                  <Button onClick={handleStartTranslation} size="lg" className="flex-1">
                    Start Translation
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
