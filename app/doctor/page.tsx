"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { LanguageSelector } from "@/components/language-selector"
import { ArrowLeft, Stethoscope, Users, Settings, MessageSquare, ArrowRight } from "lucide-react"
import Link from "next/link"

interface Language {
  code: string
  name: string
  nativeName: string
  region: string
}

export default function DoctorPage() {
  const [selectedLanguage, setSelectedLanguage] = useState<Language | null>(null)

  const handleLanguageSelect = (language: Language) => {
    setSelectedLanguage(language)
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
                <Stethoscope className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">MedTranslate</span>
            </div>
          </Link>
          <Badge variant="outline">Doctor Portal</Badge>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Welcome Section */}
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-2">Doctor Portal</h1>
            <p className="text-muted-foreground">
              Manage patient communications and translations across multiple languages
            </p>
          </div>

          {/* Language Preference */}
          <div className="grid lg:grid-cols-2 gap-8">
            <div>
              <LanguageSelector
                selectedLanguage={selectedLanguage}
                onLanguageSelect={handleLanguageSelect}
                title="Your Preferred Language"
                description="Select the language you prefer to communicate in"
              />
            </div>

            {/* Quick Actions */}
            <div className="space-y-6">
              {selectedLanguage && (
                <Card className="bg-primary/5 border-primary/20">
                  <CardContent className="p-6 text-center">
                    <Stethoscope className="w-12 h-12 text-primary mx-auto mb-4" />
                    <h3 className="font-semibold text-lg mb-2">Ready to Start</h3>
                    <p className="text-muted-foreground mb-4">
                      Access your dashboard to view and respond to patient cases
                    </p>
                    <Button asChild size="lg" className="w-full">
                      <Link href="/doctor/dashboard">
                        Go to Dashboard
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              )}

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    Active Patients
                  </CardTitle>
                  <CardDescription>Patients currently waiting for translation assistance</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8 text-muted-foreground">
                    <MessageSquare className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>No active patient sessions</p>
                    <p className="text-sm">Patients will appear here when they start a translation session</p>
                  </div>
                </CardContent>
              </Card>

              <div className="grid grid-cols-2 gap-4">
                <Card className="cursor-pointer hover:shadow-md transition-shadow">
                  <CardContent className="p-6 text-center">
                    <MessageSquare className="w-8 h-8 text-primary mx-auto mb-2" />
                    <h3 className="font-semibold">Emergency Phrases</h3>
                    <p className="text-sm text-muted-foreground">Quick medical phrases</p>
                  </CardContent>
                </Card>

                <Card className="cursor-pointer hover:shadow-md transition-shadow">
                  <CardContent className="p-6 text-center">
                    <Settings className="w-8 h-8 text-primary mx-auto mb-2" />
                    <h3 className="font-semibold">Settings</h3>
                    <p className="text-sm text-muted-foreground">Configure preferences</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>

          {/* Instructions */}
          {selectedLanguage && (
            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="p-6">
                <h3 className="font-semibold text-primary mb-3">Ready to assist patients in {selectedLanguage.name}</h3>
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <h4 className="font-medium mb-2">How it works:</h4>
                    <ul className="space-y-1 text-muted-foreground">
                      <li>• Patients will select their preferred language</li>
                      <li>• Their messages will be translated to {selectedLanguage.name}</li>
                      <li>• Your responses will be translated back to their language</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Features available:</h4>
                    <ul className="space-y-1 text-muted-foreground">
                      <li>• Real-time text translation</li>
                      <li>• Voice input and output</li>
                      <li>• Medical terminology accuracy</li>
                      <li>• Emergency phrase shortcuts</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
