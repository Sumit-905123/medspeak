"use client"

import { useState } from "react"
import { SymptomInputForm } from "@/components/symptom-input-form"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Heart, CheckCircle, Clock } from "lucide-react"
import Link from "next/link"

interface Language {
  code: string
  name: string
  nativeName: string
  region: string
}

interface SymptomData {
  description: string
  urgency: "low" | "medium" | "high" | "emergency"
  duration: string
  bodyParts: string[]
  symptoms: string[]
  additionalInfo: string
}

export default function SymptomsPage() {
  const [step, setStep] = useState<"form" | "submitted">("form")
  const [submittedData, setSubmittedData] = useState<SymptomData | null>(null)

  // This would normally come from URL params or state management
  const selectedLanguage: Language = {
    code: "hi",
    name: "Hindi",
    nativeName: "हिन्दी",
    region: "North",
  }

  const handleSubmit = (data: SymptomData) => {
    setSubmittedData(data)
    setStep("submitted")
    // Here you would send the data to the backend for translation and doctor notification
    console.log("Submitting symptom data:", data)
  }

  const handleBack = () => {
    // Navigate back to language selection
    window.history.back()
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/patient" className="flex items-center gap-2">
            <ArrowLeft className="w-5 h-5" />
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Heart className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">MedTranslate</span>
            </div>
          </Link>
          <Badge variant="outline">Patient Portal</Badge>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {step === "form" && (
          <>
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold mb-2">Describe Your Symptoms</h1>
              <p className="text-muted-foreground">Please provide detailed information about your medical concerns</p>
            </div>

            <SymptomInputForm selectedLanguage={selectedLanguage} onSubmit={handleSubmit} onBack={handleBack} />
          </>
        )}

        {step === "submitted" && submittedData && (
          <div className="max-w-2xl mx-auto space-y-6">
            <Card className="text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <CardTitle className="text-2xl text-green-600">Information Submitted Successfully</CardTitle>
                <CardDescription className="text-base">
                  Your symptoms have been translated and sent to the doctor
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="bg-muted/50 rounded-lg p-4 text-left">
                  <h4 className="font-semibold mb-3">What happens next:</h4>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-xs text-primary-foreground font-bold">1</span>
                      </div>
                      <div>
                        <p className="font-medium">Translation in Progress</p>
                        <p className="text-sm text-muted-foreground">
                          Your symptoms are being translated to the doctor's preferred language
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-muted rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-xs text-muted-foreground font-bold">2</span>
                      </div>
                      <div>
                        <p className="font-medium text-muted-foreground">Doctor Review</p>
                        <p className="text-sm text-muted-foreground">
                          The doctor will review your case and provide a response
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-muted rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-xs text-muted-foreground font-bold">3</span>
                      </div>
                      <div>
                        <p className="font-medium text-muted-foreground">Translated Response</p>
                        <p className="text-sm text-muted-foreground">
                          You'll receive the doctor's response in {selectedLanguage.name}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {submittedData.urgency === "emergency" && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 text-red-600 mb-2">
                      <Clock className="w-5 h-5" />
                      <span className="font-semibold">Emergency Priority</span>
                    </div>
                    <p className="text-sm text-red-700">
                      Your case has been marked as emergency priority. A doctor will respond immediately.
                    </p>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button variant="outline" onClick={() => setStep("form")} className="flex-1">
                    Add More Information
                  </Button>
                  <Button asChild className="flex-1">
                    <Link href="/patient/chat">Go to Chat</Link>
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
