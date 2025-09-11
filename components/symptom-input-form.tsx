"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { VoiceRecorder } from "@/components/voice-recorder"
import { TextToSpeech } from "@/components/text-to-speech"
import { AdvancedVoiceControls } from "@/components/advanced-voice-controls"
import {
  Mic,
  Send,
  AlertTriangle,
  Clock,
  Thermometer,
  Heart,
  Brain,
  Bone,
  Eye,
  Ear,
  Volume2,
  Settings,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface Language {
  code: string
  name: string
  nativeName: string
  region: string
}

interface SymptomInputFormProps {
  selectedLanguage: Language
  onSubmit: (data: SymptomData) => void
  onBack: () => void
}

interface SymptomData {
  description: string
  urgency: "low" | "medium" | "high" | "emergency"
  duration: string
  bodyParts: string[]
  symptoms: string[]
  additionalInfo: string
}

const BODY_PARTS = [
  { id: "head", label: "Head", icon: Brain },
  { id: "chest", label: "Chest", icon: Heart },
  { id: "abdomen", label: "Abdomen", icon: Heart },
  { id: "arms", label: "Arms", icon: Bone },
  { id: "legs", label: "Legs", icon: Bone },
  { id: "back", label: "Back", icon: Bone },
  { id: "eyes", label: "Eyes", icon: Eye },
  { id: "ears", label: "Ears", icon: Ear },
]

const COMMON_SYMPTOMS = [
  "Pain",
  "Fever",
  "Headache",
  "Nausea",
  "Dizziness",
  "Fatigue",
  "Cough",
  "Shortness of breath",
  "Chest pain",
  "Abdominal pain",
  "Vomiting",
  "Diarrhea",
  "Rash",
  "Swelling",
  "Numbness",
  "Weakness",
]

export function SymptomInputForm({ selectedLanguage, onSubmit, onBack }: SymptomInputFormProps) {
  const [formData, setFormData] = useState<SymptomData>({
    description: "",
    urgency: "medium",
    duration: "",
    bodyParts: [],
    symptoms: [],
    additionalInfo: "",
  })
  const [useVoiceInput, setUseVoiceInput] = useState(false)
  const [showTextToSpeech, setShowTextToSpeech] = useState(false)
  const [showVoiceSettings, setShowVoiceSettings] = useState(false)
  const [voiceSettings, setVoiceSettings] = useState(null)

  const handleVoiceTranscription = (text: string) => {
    setFormData((prev) => ({ ...prev, description: text }))
  }

  const handleBodyPartToggle = (bodyPart: string) => {
    setFormData((prev) => ({
      ...prev,
      bodyParts: prev.bodyParts.includes(bodyPart)
        ? prev.bodyParts.filter((part) => part !== bodyPart)
        : [...prev.bodyParts, bodyPart],
    }))
  }

  const handleSymptomToggle = (symptom: string) => {
    setFormData((prev) => ({
      ...prev,
      symptoms: prev.symptoms.includes(symptom)
        ? prev.symptoms.filter((s) => s !== symptom)
        : [...prev.symptoms, symptom],
    }))
  }

  const handleSubmit = () => {
    if (formData.description.trim()) {
      onSubmit(formData)
    }
  }

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case "emergency":
        return "text-red-600 bg-red-50 border-red-200"
      case "high":
        return "text-orange-600 bg-orange-50 border-orange-200"
      case "medium":
        return "text-yellow-600 bg-yellow-50 border-yellow-200"
      case "low":
        return "text-green-600 bg-green-50 border-green-200"
      default:
        return "text-gray-600 bg-gray-50 border-gray-200"
    }
  }

  const handleVoiceSettingsChange = (settings: any) => {
    setVoiceSettings(settings)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Language Display */}
      <Card className="bg-primary/5 border-primary/20">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-primary font-medium">Communicating in</p>
              <p className="font-semibold">
                {selectedLanguage.name} ({selectedLanguage.nativeName})
              </p>
            </div>
            <Button variant="outline" size="sm" onClick={onBack}>
              Change Language
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Main Symptom Description */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Thermometer className="w-5 h-5 text-primary" />
            Describe Your Symptoms
          </CardTitle>
          <CardDescription>Please describe what you're experiencing. You can type or use voice input.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Input Method Toggle */}
          <div className="flex items-center gap-4">
            <Button variant={!useVoiceInput ? "default" : "outline"} size="sm" onClick={() => setUseVoiceInput(false)}>
              Text Input
            </Button>
            <Button variant={useVoiceInput ? "default" : "outline"} size="sm" onClick={() => setUseVoiceInput(true)}>
              <Mic className="w-4 h-4 mr-2" />
              Voice Input
            </Button>

            {formData.description && (
              <Button variant="outline" size="sm" onClick={() => setShowTextToSpeech(!showTextToSpeech)}>
                <Volume2 className="w-4 h-4 mr-2" />
                Listen
              </Button>
            )}

            {/* Voice Settings Toggle */}
            <Button variant="outline" size="sm" onClick={() => setShowVoiceSettings(!showVoiceSettings)}>
              <Settings className="w-4 h-4 mr-2" />
              Voice Settings
            </Button>
          </div>

          {/* Voice Settings Panel */}
          {showVoiceSettings && (
            <AdvancedVoiceControls onVoiceSettingsChange={handleVoiceSettingsChange} className="mb-4" />
          )}

          {/* Text Input */}
          {!useVoiceInput && (
            <Textarea
              placeholder="Describe your symptoms, pain, or medical concerns in detail..."
              value={formData.description}
              onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
              className="min-h-32"
            />
          )}

          {/* Voice Input */}
          {useVoiceInput && (
            <VoiceRecorder
              onTranscription={handleVoiceTranscription}
              language={selectedLanguage.name}
              isEnabled={true}
              settings={voiceSettings}
            />
          )}

          {/* Text-to-Speech */}
          {showTextToSpeech && formData.description && (
            <TextToSpeech text={formData.description} language={selectedLanguage.name} />
          )}
        </CardContent>
      </Card>

      {/* Urgency Level */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-primary" />
            How urgent is this?
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Select
            value={formData.urgency}
            onValueChange={(value: any) => setFormData((prev) => ({ ...prev, urgency: value }))}
          >
            <SelectTrigger className={cn("w-full", getUrgencyColor(formData.urgency))}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="emergency" className="text-red-600">
                🚨 Emergency - Life threatening
              </SelectItem>
              <SelectItem value="high" className="text-orange-600">
                ⚠️ High - Severe symptoms
              </SelectItem>
              <SelectItem value="medium" className="text-yellow-600">
                ⚡ Medium - Moderate discomfort
              </SelectItem>
              <SelectItem value="low" className="text-green-600">
                ℹ️ Low - Mild symptoms
              </SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Duration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-primary" />
            How long have you had these symptoms?
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Select
            value={formData.duration}
            onValueChange={(value) => setFormData((prev) => ({ ...prev, duration: value }))}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select duration" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="minutes">A few minutes</SelectItem>
              <SelectItem value="hours">A few hours</SelectItem>
              <SelectItem value="today">Since today</SelectItem>
              <SelectItem value="days">A few days</SelectItem>
              <SelectItem value="week">About a week</SelectItem>
              <SelectItem value="weeks">Several weeks</SelectItem>
              <SelectItem value="months">Several months</SelectItem>
              <SelectItem value="chronic">Ongoing/Chronic</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Body Parts */}
      <Card>
        <CardHeader>
          <CardTitle>Which parts of your body are affected?</CardTitle>
          <CardDescription>Select all areas where you feel symptoms</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {BODY_PARTS.map((part) => {
              const Icon = part.icon
              const isSelected = formData.bodyParts.includes(part.id)
              return (
                <Button
                  key={part.id}
                  variant={isSelected ? "default" : "outline"}
                  className="h-auto p-4 flex flex-col items-center gap-2"
                  onClick={() => handleBodyPartToggle(part.id)}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-sm">{part.label}</span>
                </Button>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Common Symptoms */}
      <Card>
        <CardHeader>
          <CardTitle>Common Symptoms</CardTitle>
          <CardDescription>Select any symptoms you're experiencing</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {COMMON_SYMPTOMS.map((symptom) => (
              <div key={symptom} className="flex items-center space-x-2">
                <Checkbox
                  id={symptom}
                  checked={formData.symptoms.includes(symptom)}
                  onCheckedChange={() => handleSymptomToggle(symptom)}
                />
                <label htmlFor={symptom} className="text-sm cursor-pointer">
                  {symptom}
                </label>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Additional Information */}
      <Card>
        <CardHeader>
          <CardTitle>Additional Information</CardTitle>
          <CardDescription>
            Any other details that might help (medications, allergies, medical history, etc.)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Textarea
            placeholder="Any additional information you'd like to share..."
            value={formData.additionalInfo}
            onChange={(e) => setFormData((prev) => ({ ...prev, additionalInfo: e.target.value }))}
            className="min-h-24"
          />
        </CardContent>
      </Card>

      {/* Submit Button */}
      <div className="flex justify-center pb-8">
        <Button size="lg" onClick={handleSubmit} disabled={!formData.description.trim()} className="px-8">
          <Send className="w-4 h-4 mr-2" />
          Send to Doctor
        </Button>
      </div>
    </div>
  )
}
