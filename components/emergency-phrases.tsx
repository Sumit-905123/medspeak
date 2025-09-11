"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { TextToSpeech } from "@/components/text-to-speech"
import { AlertTriangle, Search, Volume2, Copy, Heart, Brain, Zap, Phone, Clock, Stethoscope } from "lucide-react"
import { cn } from "@/lib/utils"

interface EmergencyPhrase {
  id: string
  category: string
  urgency: "critical" | "high" | "medium"
  english: string
  translations: Record<string, string>
  icon: React.ComponentType<{ className?: string }>
}

interface EmergencyPhrasesProps {
  selectedLanguage: string
  onPhraseSelect?: (phrase: EmergencyPhrase) => void
  className?: string
}

const EMERGENCY_PHRASES: EmergencyPhrase[] = [
  // Critical Emergency
  {
    id: "call-ambulance",
    category: "Critical Emergency",
    urgency: "critical",
    english: "Call an ambulance immediately!",
    translations: {
      Hindi: "तुरंत एम्बुलेंस बुलाएं!",
      Tamil: "உடனே ஆம்புலன்ஸை அழைக்கவும்!",
      Bengali: "অবিলম্বে অ্যাম্বুলেন্স ডাকুন!",
      Telugu: "వెంటనే అంబులెన్స్ పిలవండి!",
      Marathi: "ताबडतोब रुग्णवाहिका बोलवा!",
      Gujarati: "તાત્કાલિક એમ્બ્યુલન્સ બોલાવો!",
    },
    icon: Phone,
  },
  {
    id: "chest-pain",
    category: "Critical Emergency",
    urgency: "critical",
    english: "I have severe chest pain and difficulty breathing",
    translations: {
      Hindi: "मुझे सीने में तेज दर्द और सांस लेने में तकलीफ है",
      Tamil: "எனக்கு கடுமையான மார்பு வலி மற்றும் மூச்சு விடுவதில் சிரமம் உள்ளது",
      Bengali: "আমার বুকে তীব্র ব্যথা এবং শ্বাস নিতে কষ্ট হচ্ছে",
      Telugu: "నాకు తీవ్రమైన ఛాతీ నొప్పి మరియు శ్వాస తీసుకోవడంలో ఇబ్బంది ఉంది",
      Marathi: "मला छातीत तीव्र वेदना आणि श्वास घेण्यात त्रास होत आहे",
      Gujarati: "મને છાતીમાં તીવ્ર દુખાવો અને શ્વાસ લેવામાં તકલીફ છે",
    },
    icon: Heart,
  },
  {
    id: "unconscious",
    category: "Critical Emergency",
    urgency: "critical",
    english: "The patient is unconscious",
    translations: {
      Hindi: "मरीज़ बेहोश है",
      Tamil: "நோயாளி மயக்கத்தில் உள்ளார்",
      Bengali: "রোগী অজ্ঞান হয়ে গেছে",
      Telugu: "రోగి అస్పృహలో ఉన్నారు",
      Marathi: "रुग्ण बेशुद्ध आहे",
      Gujarati: "દર્દી બેહોશ છે",
    },
    icon: Brain,
  },
  {
    id: "severe-bleeding",
    category: "Critical Emergency",
    urgency: "critical",
    english: "There is severe bleeding that won't stop",
    translations: {
      Hindi: "तेज खून बह रहा है जो रुक नहीं रहा",
      Tamil: "கடுமையான இரத்தப்போக்கு நிற்கவில்லை",
      Bengali: "প্রচণ্ড রক্তপাত হচ্ছে যা বন্ধ হচ্ছে না",
      Telugu: "తీవ్రమైన రక్తస్రావం ఆగడం లేదు",
      Marathi: "जोरदार रक्तस्राव होत आहे जो थांबत नाही",
      Gujarati: "ગંભીર રક્તસ્રાવ થઈ રહ્યો છે જે બંધ થતો નથી",
    },
    icon: AlertTriangle,
  },

  // High Priority
  {
    id: "high-fever",
    category: "High Priority",
    urgency: "high",
    english: "I have a very high fever and severe headache",
    translations: {
      Hindi: "मुझे बहुत तेज बुखार और सिरदर्द है",
      Tamil: "எனக்கு மிக அதிக காய்ச்சல் மற்றும் கடுமையான தலைவலி உள்ளது",
      Bengali: "আমার খুব বেশি জ্বর এবং তীব্র মাথাব্যথা হচ্ছে",
      Telugu: "నాకు చాలా ఎక్కువ జ్వరం మరియు తీవ్రమైన తలనొప్పి ఉంది",
      Marathi: "मला खूप जास्त ताप आणि तीव्र डोकेदुखी आहे",
      Gujarati: "મને ખૂબ તીવ્ર તાવ અને ગંભીર માથાનો દુખાવો છે",
    },
    icon: Zap,
  },
  {
    id: "severe-pain",
    category: "High Priority",
    urgency: "high",
    english: "I am experiencing severe pain",
    translations: {
      Hindi: "मुझे बहुत तेज दर्द हो रहा है",
      Tamil: "எனக்கு கடுமையான வலி உள்ளது",
      Bengali: "আমার খুব ব্যথা হচ্ছে",
      Telugu: "నాకు తీవ్రమైన నొప్పి ఉంది",
      Marathi: "मला खूप वेदना होत आहे",
      Gujarati: "મને ખૂબ દુખાવો થઈ રહ્યો છે",
    },
    icon: AlertTriangle,
  },
  {
    id: "cant-move",
    category: "High Priority",
    urgency: "high",
    english: "I cannot move my arm/leg",
    translations: {
      Hindi: "मैं अपना हाथ/पैर हिला नहीं सकता",
      Tamil: "என்னால் என் கை/கால் அசைக்க முடியவில்லை",
      Bengali: "আমি আমার হাত/পা নাড়াতে পারছি না",
      Telugu: "నేను నా చేయి/కాలు కదపలేకపోతున్నాను",
      Marathi: "मी माझा हात/पाय हलवू शकत नाही",
      Gujarati: "હું મારો હાથ/પગ હલાવી શકતો નથી",
    },
    icon: Stethoscope,
  },

  // Medical Questions
  {
    id: "allergic-medicine",
    category: "Medical Questions",
    urgency: "medium",
    english: "Are you allergic to any medicines?",
    translations: {
      Hindi: "क्या आपको किसी दवा से एलर्जी है?",
      Tamil: "உங்களுக்கு ஏதேனும் மருந்துகளில் ஒவ்வாமை உள்ளதா?",
      Bengali: "আপনার কোনো ওষুধে অ্যালার্জি আছে কি?",
      Telugu: "మీకు ఏదైనా మందులకు అలర్జీ ఉందా?",
      Marathi: "तुम्हाला कोणत्याही औषधाची ऍलर्जी आहे का?",
      Gujarati: "તમને કોઈ દવાઓથી એલર્જી છે?",
    },
    icon: Stethoscope,
  },
  {
    id: "when-started",
    category: "Medical Questions",
    urgency: "medium",
    english: "When did the symptoms start?",
    translations: {
      Hindi: "लक्षण कब शुरू हुए?",
      Tamil: "அறிகுறிகள் எப்போது தொடங்கின?",
      Bengali: "লক্ষণগুলো কখন শুরু হয়েছে?",
      Telugu: "లక్షణాలు ఎప్పుడు మొదలయ్యాయి?",
      Marathi: "लक्षणे कधी सुरू झाली?",
      Gujarati: "લક્ષણો ક્યારે શરૂ થયા?",
    },
    icon: Clock,
  },
  {
    id: "pain-scale",
    category: "Medical Questions",
    urgency: "medium",
    english: "On a scale of 1-10, how severe is your pain?",
    translations: {
      Hindi: "1-10 के पैमाने पर, आपका दर्द कितना तेज है?",
      Tamil: "1-10 அளவில், உங்கள் வலி எவ்வளவு கடுமையானது?",
      Bengali: "১-১০ স্কেলে, আপনার ব্যথা কতটা তীব্র?",
      Telugu: "1-10 స్కేల్‌లో, మీ నొప్పి ఎంత తీవ్రంగా ఉంది?",
      Marathi: "1-10 च्या प्रमाणात, तुमची वेदना किती तीव्र आहे?",
      Gujarati: "1-10 ના સ્કેલ પર, તમારો દુખાવો કેટલો ગંભીર છે?",
    },
    icon: Stethoscope,
  },
]

const CATEGORIES = ["All", "Critical Emergency", "High Priority", "Medical Questions"]

export function EmergencyPhrases({ selectedLanguage, onPhraseSelect, className }: EmergencyPhrasesProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [playingPhrase, setPlayingPhrase] = useState<string | null>(null)

  const filteredPhrases = EMERGENCY_PHRASES.filter((phrase) => {
    const matchesSearch =
      phrase.english.toLowerCase().includes(searchTerm.toLowerCase()) ||
      phrase.translations[selectedLanguage]?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "All" || phrase.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case "critical":
        return "bg-red-100 text-red-800 border-red-200"
      case "high":
        return "bg-orange-100 text-orange-800 border-orange-200"
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  const handlePhraseClick = (phrase: EmergencyPhrase) => {
    if (onPhraseSelect) {
      onPhraseSelect(phrase)
    }
  }

  return (
    <div className={cn("space-y-6", className)}>
      {/* Header */}
      <Card className="bg-red-50 border-red-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-red-800">
            <AlertTriangle className="w-5 h-5" />
            Emergency Medical Phrases
          </CardTitle>
          <CardDescription className="text-red-700">
            Quick access to critical medical communications in {selectedLanguage}
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-4 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search emergency phrases..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Phrases List */}
      <div className="space-y-4">
        {filteredPhrases.map((phrase) => {
          const Icon = phrase.icon
          const translatedText = phrase.translations[selectedLanguage] || phrase.english

          return (
            <Card
              key={phrase.id}
              className={cn(
                "transition-all duration-200 hover:shadow-md cursor-pointer",
                phrase.urgency === "critical" && "border-l-4 border-l-red-500",
                phrase.urgency === "high" && "border-l-4 border-l-orange-500",
              )}
              onClick={() => handlePhraseClick(phrase)}
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={cn(
                        "w-10 h-10 rounded-lg flex items-center justify-center",
                        phrase.urgency === "critical" && "bg-red-100",
                        phrase.urgency === "high" && "bg-orange-100",
                        phrase.urgency === "medium" && "bg-yellow-100",
                      )}
                    >
                      <Icon
                        className={cn(
                          "w-5 h-5",
                          phrase.urgency === "critical" && "text-red-600",
                          phrase.urgency === "high" && "text-orange-600",
                          phrase.urgency === "medium" && "text-yellow-600",
                        )}
                      />
                    </div>
                    <div>
                      <Badge className={getUrgencyColor(phrase.urgency)} variant="outline">
                        {phrase.urgency.toUpperCase()}
                      </Badge>
                      <p className="text-xs text-muted-foreground mt-1">{phrase.category}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation()
                        copyToClipboard(translatedText)
                      }}
                    >
                      <Copy className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation()
                        setPlayingPhrase(playingPhrase === phrase.id ? null : phrase.id)
                      }}
                    >
                      <Volume2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {/* Translated Text */}
                <div className="space-y-2">
                  <div className="bg-primary/5 rounded-lg p-3">
                    <p className="font-medium text-lg leading-relaxed">{translatedText}</p>
                    <p className="text-sm text-muted-foreground mt-1">{selectedLanguage} translation</p>
                  </div>

                  <div className="bg-muted/50 rounded-lg p-3">
                    <p className="text-sm text-muted-foreground">{phrase.english}</p>
                    <p className="text-xs text-muted-foreground mt-1">English original</p>
                  </div>
                </div>

                {/* Text-to-Speech */}
                {playingPhrase === phrase.id && (
                  <div className="mt-4 pt-4 border-t border-border">
                    <TextToSpeech text={translatedText} language={selectedLanguage} autoPlay={true} />
                  </div>
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>

      {filteredPhrases.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-semibold mb-2">No phrases found</h3>
            <p className="text-muted-foreground">Try adjusting your search terms or category filter.</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
