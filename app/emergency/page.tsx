"use client"

import { useState } from "react"
import { EmergencyPhrases } from "@/components/emergency-phrases"
import { LanguageSelector } from "@/components/language-selector"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft, AlertTriangle, Heart, Phone, Zap } from "lucide-react"
import Link from "next/link"

interface Language {
  code: string
  name: string
  nativeName: string
  region: string
}

export default function EmergencyPage() {
  const [selectedLanguage, setSelectedLanguage] = useState<Language | null>(null)
  const [showPhrases, setShowPhrases] = useState(false)

  const handleLanguageSelect = (language: Language) => {
    setSelectedLanguage(language)
    setShowPhrases(true)
  }

  const handlePhraseSelect = (phrase: any) => {
    console.log("Selected emergency phrase:", phrase)
    // In a real app, this could trigger immediate actions like calling emergency services
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-red-50 border-red-200">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <ArrowLeft className="w-5 h-5" />
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-foreground">MedTranslate Emergency</span>
            </div>
          </Link>
          <Badge variant="destructive">Emergency Mode</Badge>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {!showPhrases ? (
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Emergency Warning */}
            <Card className="bg-red-50 border-red-200">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <AlertTriangle className="w-8 h-8 text-red-600" />
                </div>
                <CardTitle className="text-2xl text-red-800">Emergency Medical Phrases</CardTitle>
                <CardDescription className="text-red-700 text-base">
                  Quick access to critical medical communications for emergency situations
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Emergency Actions */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <Card className="bg-red-50 border-red-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <Phone className="w-12 h-12 text-red-600 mx-auto mb-4" />
                  <h3 className="font-semibold text-red-800 mb-2">Call Emergency</h3>
                  <p className="text-sm text-red-700 mb-4">
                    For life-threatening emergencies, call local emergency services immediately
                  </p>
                  <Button variant="destructive" className="w-full">
                    Call 108 (India)
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-orange-50 border-orange-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <Heart className="w-12 h-12 text-orange-600 mx-auto mb-4" />
                  <h3 className="font-semibold text-orange-800 mb-2">Critical Symptoms</h3>
                  <p className="text-sm text-orange-700 mb-4">
                    Chest pain, difficulty breathing, severe bleeding, unconsciousness
                  </p>
                  <Button variant="outline" className="w-full border-orange-300 text-orange-700 bg-transparent">
                    View Phrases
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-yellow-50 border-yellow-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <Zap className="w-12 h-12 text-yellow-600 mx-auto mb-4" />
                  <h3 className="font-semibold text-yellow-800 mb-2">Quick Communication</h3>
                  <p className="text-sm text-yellow-700 mb-4">
                    Pre-translated phrases for fast communication with medical staff
                  </p>
                  <Button variant="outline" className="w-full border-yellow-300 text-yellow-700 bg-transparent">
                    Get Started
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Language Selection */}
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold mb-4">Select Your Language</h2>
              <p className="text-muted-foreground mb-6">
                Choose your preferred language to access emergency medical phrases
              </p>
            </div>

            <LanguageSelector
              selectedLanguage={selectedLanguage}
              onLanguageSelect={handleLanguageSelect}
              title="Emergency Communication Language"
              description="Select the language for emergency medical phrases"
            />
          </div>
        ) : (
          <div className="space-y-6">
            {/* Language Display */}
            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-primary font-medium">Emergency phrases in</p>
                    <p className="font-semibold">
                      {selectedLanguage?.name} ({selectedLanguage?.nativeName})
                    </p>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => setShowPhrases(false)}>
                    Change Language
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Emergency Phrases */}
            <EmergencyPhrases
              selectedLanguage={selectedLanguage?.name || "English"}
              onPhraseSelect={handlePhraseSelect}
            />
          </div>
        )}
      </div>
    </div>
  )
}
