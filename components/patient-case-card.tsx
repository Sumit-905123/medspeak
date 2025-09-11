"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Clock, AlertTriangle, User, Languages, Send, Eye, MessageSquare, Stethoscope, FileText } from "lucide-react"
import { cn } from "@/lib/utils"

interface PatientCase {
  id: string
  patientId: string
  patientLanguage: {
    code: string
    name: string
    nativeName: string
  }
  urgency: "low" | "medium" | "high" | "emergency"
  timestamp: string
  symptoms: {
    description: string
    duration: string
    bodyParts: string[]
    symptoms: string[]
    additionalInfo: string
  }
  translatedSymptoms?: string
  doctorResponse?: string
  status: "new" | "in-progress" | "responded" | "closed"
}

interface PatientCaseCardProps {
  case: PatientCase
  doctorLanguage: string
  onRespond: (caseId: string, response: string, diagnosis?: string) => void
  onViewDetails: (caseId: string) => void
}

export function PatientCaseCard({ case: patientCase, doctorLanguage, onRespond, onViewDetails }: PatientCaseCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [response, setResponse] = useState("")
  const [diagnosis, setDiagnosis] = useState("")
  const [isResponding, setIsResponding] = useState(false)

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case "emergency":
        return "bg-red-100 text-red-800 border-red-200"
      case "high":
        return "bg-orange-100 text-orange-800 border-orange-200"
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "low":
        return "bg-green-100 text-green-800 border-green-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "new":
        return "bg-blue-100 text-blue-800"
      case "in-progress":
        return "bg-yellow-100 text-yellow-800"
      case "responded":
        return "bg-green-100 text-green-800"
      case "closed":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const handleSubmitResponse = () => {
    if (response.trim()) {
      onRespond(patientCase.id, response, diagnosis)
      setResponse("")
      setDiagnosis("")
      setIsResponding(false)
    }
  }

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <Card
      className={cn(
        "transition-all duration-200 hover:shadow-md",
        patientCase.urgency === "emergency" && "border-red-300 shadow-red-100",
        patientCase.status === "new" && "border-l-4 border-l-blue-500",
      )}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-muted-foreground" />
              <span className="font-medium">Patient #{patientCase.patientId}</span>
              <Badge className={getStatusColor(patientCase.status)}>{patientCase.status.replace("-", " ")}</Badge>
            </div>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {formatTime(patientCase.timestamp)}
              </div>
              <div className="flex items-center gap-1">
                <Languages className="w-3 h-3" />
                {patientCase.patientLanguage.name}
              </div>
            </div>
          </div>
          <Badge className={getUrgencyColor(patientCase.urgency)}>
            {patientCase.urgency === "emergency" && <AlertTriangle className="w-3 h-3 mr-1" />}
            {patientCase.urgency.toUpperCase()}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Translated Symptoms */}
        <div className="bg-muted/50 rounded-lg p-3">
          <div className="flex items-center gap-2 mb-2">
            <FileText className="w-4 h-4 text-primary" />
            <span className="font-medium text-sm">Translated Symptoms ({doctorLanguage})</span>
          </div>
          <p className="text-sm leading-relaxed">
            {patientCase.translatedSymptoms || patientCase.symptoms.description}
          </p>

          {patientCase.symptoms.duration && (
            <div className="mt-2 text-xs text-muted-foreground">
              <strong>Duration:</strong> {patientCase.symptoms.duration}
            </div>
          )}

          {patientCase.symptoms.bodyParts.length > 0 && (
            <div className="mt-1 text-xs text-muted-foreground">
              <strong>Affected areas:</strong> {patientCase.symptoms.bodyParts.join(", ")}
            </div>
          )}

          {patientCase.symptoms.symptoms.length > 0 && (
            <div className="mt-1 text-xs text-muted-foreground">
              <strong>Symptoms:</strong> {patientCase.symptoms.symptoms.join(", ")}
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => setIsExpanded(!isExpanded)} className="flex-1">
            <Eye className="w-4 h-4 mr-2" />
            {isExpanded ? "Hide Details" : "View Details"}
          </Button>

          {patientCase.status !== "responded" && patientCase.status !== "closed" && (
            <Button size="sm" onClick={() => setIsResponding(!isResponding)} className="flex-1">
              <MessageSquare className="w-4 h-4 mr-2" />
              Respond
            </Button>
          )}
        </div>

        {/* Expanded Details */}
        {isExpanded && (
          <div className="space-y-3 pt-3 border-t border-border">
            {patientCase.symptoms.additionalInfo && (
              <div>
                <h4 className="font-medium text-sm mb-1">Additional Information</h4>
                <p className="text-sm text-muted-foreground bg-muted/30 rounded p-2">
                  {patientCase.symptoms.additionalInfo}
                </p>
              </div>
            )}

            <div>
              <h4 className="font-medium text-sm mb-1">Original Text ({patientCase.patientLanguage.name})</h4>
              <p className="text-sm text-muted-foreground bg-muted/30 rounded p-2">
                {patientCase.symptoms.description}
              </p>
            </div>
          </div>
        )}

        {/* Response Form */}
        {isResponding && (
          <div className="space-y-3 pt-3 border-t border-border">
            <div>
              <label className="text-sm font-medium mb-2 block">Diagnosis/Assessment</label>
              <Select value={diagnosis} onValueChange={setDiagnosis}>
                <SelectTrigger>
                  <SelectValue placeholder="Select preliminary diagnosis (optional)" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="viral-infection">Viral Infection</SelectItem>
                  <SelectItem value="bacterial-infection">Bacterial Infection</SelectItem>
                  <SelectItem value="allergic-reaction">Allergic Reaction</SelectItem>
                  <SelectItem value="musculoskeletal">Musculoskeletal Issue</SelectItem>
                  <SelectItem value="gastrointestinal">Gastrointestinal Issue</SelectItem>
                  <SelectItem value="respiratory">Respiratory Issue</SelectItem>
                  <SelectItem value="cardiovascular">Cardiovascular Concern</SelectItem>
                  <SelectItem value="neurological">Neurological Issue</SelectItem>
                  <SelectItem value="dermatological">Skin Condition</SelectItem>
                  <SelectItem value="requires-examination">Requires Physical Examination</SelectItem>
                  <SelectItem value="emergency-referral">Emergency Referral Needed</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">
                Your Response (will be translated to {patientCase.patientLanguage.name})
              </label>
              <Textarea
                placeholder="Provide your medical advice, recommendations, or next steps..."
                value={response}
                onChange={(e) => setResponse(e.target.value)}
                className="min-h-24"
              />
            </div>

            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => setIsResponding(false)} className="flex-1">
                Cancel
              </Button>
              <Button size="sm" onClick={handleSubmitResponse} disabled={!response.trim()} className="flex-1">
                <Send className="w-4 h-4 mr-2" />
                Send Response
              </Button>
            </div>
          </div>
        )}

        {/* Previous Response */}
        {patientCase.doctorResponse && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-2">
              <Stethoscope className="w-4 h-4 text-green-600" />
              <span className="font-medium text-sm text-green-800">Your Response</span>
            </div>
            <p className="text-sm text-green-700">{patientCase.doctorResponse}</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
