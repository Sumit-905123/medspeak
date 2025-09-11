"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Globe, Search, Check } from "lucide-react"
import { cn } from "@/lib/utils"

interface Language {
  code: string
  name: string
  nativeName: string
  region: string
}

const INDIAN_LANGUAGES: Language[] = [
  { code: "hi", name: "Hindi", nativeName: "हिन्दी", region: "North" },
  { code: "bn", name: "Bengali", nativeName: "বাংলা", region: "East" },
  { code: "te", name: "Telugu", nativeName: "తెలుగు", region: "South" },
  { code: "mr", name: "Marathi", nativeName: "मराठी", region: "West" },
  { code: "ta", name: "Tamil", nativeName: "தமிழ்", region: "South" },
  { code: "ur", name: "Urdu", nativeName: "اردو", region: "North" },
  { code: "gu", name: "Gujarati", nativeName: "ગુજરાતી", region: "West" },
  { code: "kn", name: "Kannada", nativeName: "ಕನ್ನಡ", region: "South" },
  { code: "or", name: "Odia", nativeName: "ଓଡ଼ିଆ", region: "East" },
  { code: "pa", name: "Punjabi", nativeName: "ਪੰਜਾਬੀ", region: "North" },
  { code: "ml", name: "Malayalam", nativeName: "മലയാളം", region: "South" },
  { code: "as", name: "Assamese", nativeName: "অসমীয়া", region: "Northeast" },
  { code: "mai", name: "Maithili", nativeName: "मैथिली", region: "East" },
  { code: "sat", name: "Santali", nativeName: "ᱥᱟᱱᱛᱟᱲᱤ", region: "East" },
  { code: "ks", name: "Kashmiri", nativeName: "कॉशुर", region: "North" },
  { code: "ne", name: "Nepali", nativeName: "नेपाली", region: "North" },
  { code: "kok", name: "Konkani", nativeName: "कोंकणी", region: "West" },
  { code: "sd", name: "Sindhi", nativeName: "سنڌي", region: "West" },
  { code: "doi", name: "Dogri", nativeName: "डोगरी", region: "North" },
  { code: "mni", name: "Manipuri", nativeName: "মৈতৈলোন্", region: "Northeast" },
  { code: "brx", name: "Bodo", nativeName: "बर'", region: "Northeast" },
  { code: "sa", name: "Sanskrit", nativeName: "संस्कृतम्", region: "Classical" },
  { code: "en", name: "English", nativeName: "English", region: "Official" },
]

interface LanguageSelectorProps {
  selectedLanguage?: Language
  onLanguageSelect: (language: Language) => void
  title?: string
  description?: string
}

export function LanguageSelector({
  selectedLanguage,
  onLanguageSelect,
  title = "Select Your Language",
  description = "Choose your preferred language for communication",
}: LanguageSelectorProps) {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredLanguages = INDIAN_LANGUAGES.filter(
    (lang) =>
      lang.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lang.nativeName.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const groupedLanguages = filteredLanguages.reduce(
    (acc, lang) => {
      if (!acc[lang.region]) {
        acc[lang.region] = []
      }
      acc[lang.region].push(lang)
      return acc
    },
    {} as Record<string, Language[]>,
  )

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader className="text-center">
        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
          <Globe className="w-6 h-6 text-primary" />
        </div>
        <CardTitle className="text-2xl">{title}</CardTitle>
        <CardDescription className="text-base">{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search languages..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Selected Language Display */}
        {selectedLanguage && (
          <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-primary">Selected Language</p>
                <p className="text-lg font-semibold">
                  {selectedLanguage.name} ({selectedLanguage.nativeName})
                </p>
              </div>
              <Check className="w-5 h-5 text-primary" />
            </div>
          </div>
        )}

        {/* Language Groups */}
        <div className="space-y-6 max-h-96 overflow-y-auto">
          {Object.entries(groupedLanguages).map(([region, languages]) => (
            <div key={region}>
              <div className="flex items-center gap-2 mb-3">
                <Badge variant="secondary" className="text-xs">
                  {region} India
                </Badge>
                <div className="flex-1 h-px bg-border" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {languages.map((language) => (
                  <Button
                    key={language.code}
                    variant={selectedLanguage?.code === language.code ? "default" : "outline"}
                    className={cn(
                      "h-auto p-3 justify-start text-left",
                      selectedLanguage?.code === language.code && "bg-primary text-primary-foreground",
                    )}
                    onClick={() => onLanguageSelect(language)}
                  >
                    <div className="flex flex-col items-start">
                      <span className="font-medium">{language.name}</span>
                      <span className="text-sm opacity-70">{language.nativeName}</span>
                    </div>
                  </Button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {filteredLanguages.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <Globe className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No languages found matching "{searchTerm}"</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
