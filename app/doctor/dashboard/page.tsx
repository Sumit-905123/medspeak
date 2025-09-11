"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { PatientCaseCard } from "@/components/patient-case-card"
import {
  ArrowLeft,
  Stethoscope,
  Search,
  Filter,
  Users,
  Clock,
  AlertTriangle,
  CheckCircle,
  RefreshCw,
} from "lucide-react"
import Link from "next/link"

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

// Mock data for demonstration
const mockCases: PatientCase[] = [
  {
    id: "case-001",
    patientId: "P001",
    patientLanguage: { code: "hi", name: "Hindi", nativeName: "हिन्दी" },
    urgency: "emergency",
    timestamp: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
    symptoms: {
      description: "मुझे सीने में तेज दर्द हो रहा है और सांस लेने में तकलीफ है",
      duration: "A few minutes",
      bodyParts: ["chest"],
      symptoms: ["Chest pain", "Shortness of breath"],
      additionalInfo: "पहले कभी ऐसा नहीं हुआ था",
    },
    translatedSymptoms: "I am having severe chest pain and difficulty breathing. This has never happened before.",
    status: "new",
  },
  {
    id: "case-002",
    patientId: "P002",
    patientLanguage: { code: "ta", name: "Tamil", nativeName: "தமிழ்" },
    urgency: "high",
    timestamp: new Date(Date.now() - 25 * 60 * 1000).toISOString(),
    symptoms: {
      description: "எனக்கு கடந்த 3 நாட்களாக காய்ச்சல் மற்றும் தலைவலி உள்ளது",
      duration: "A few days",
      bodyParts: ["head"],
      symptoms: ["Fever", "Headache"],
      additionalInfo: "மருந்து எடுத்தும் குணமாகவில்லை",
    },
    translatedSymptoms: "I have had fever and headache for the past 3 days. Medicine is not helping.",
    status: "in-progress",
  },
  {
    id: "case-003",
    patientId: "P003",
    patientLanguage: { code: "bn", name: "Bengali", nativeName: "বাংলা" },
    urgency: "medium",
    timestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
    symptoms: {
      description: "আমার পেটে ব্যথা এবং বমি বমি ভাব হচ্ছে",
      duration: "Since today",
      bodyParts: ["abdomen"],
      symptoms: ["Abdominal pain", "Nausea"],
      additionalInfo: "সকালে খাবার খাওয়ার পর শুরু হয়েছে",
    },
    translatedSymptoms: "I have stomach pain and nausea. It started after eating breakfast this morning.",
    doctorResponse:
      "This appears to be food poisoning. Please stay hydrated and avoid solid foods for now. Take ORS solution every hour.",
    status: "responded",
  },
]

export default function DoctorDashboard() {
  const [cases, setCases] = useState<PatientCase[]>(mockCases)
  const [filteredCases, setFilteredCases] = useState<PatientCase[]>(mockCases)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [urgencyFilter, setUrgencyFilter] = useState<string>("all")
  const [doctorLanguage] = useState("English") // This would come from user preferences

  useEffect(() => {
    let filtered = cases

    if (searchTerm) {
      filtered = filtered.filter(
        (case_) =>
          case_.patientId.toLowerCase().includes(searchTerm.toLowerCase()) ||
          case_.symptoms.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          case_.translatedSymptoms?.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter((case_) => case_.status === statusFilter)
    }

    if (urgencyFilter !== "all") {
      filtered = filtered.filter((case_) => case_.urgency === urgencyFilter)
    }

    // Sort by urgency and timestamp
    filtered.sort((a, b) => {
      const urgencyOrder = { emergency: 4, high: 3, medium: 2, low: 1 }
      if (urgencyOrder[a.urgency] !== urgencyOrder[b.urgency]) {
        return urgencyOrder[b.urgency] - urgencyOrder[a.urgency]
      }
      return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    })

    setFilteredCases(filtered)
  }, [cases, searchTerm, statusFilter, urgencyFilter])

  const handleRespond = (caseId: string, response: string, diagnosis?: string) => {
    setCases((prev) =>
      prev.map((case_) =>
        case_.id === caseId ? { ...case_, doctorResponse: response, status: "responded" as const } : case_,
      ),
    )
  }

  const handleViewDetails = (caseId: string) => {
    console.log("Viewing details for case:", caseId)
  }

  const getStatusCounts = () => {
    return {
      new: cases.filter((c) => c.status === "new").length,
      inProgress: cases.filter((c) => c.status === "in-progress").length,
      emergency: cases.filter((c) => c.urgency === "emergency").length,
      total: cases.length,
    }
  }

  const statusCounts = getStatusCounts()

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/doctor" className="flex items-center gap-2">
            <ArrowLeft className="w-5 h-5" />
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Stethoscope className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">MedTranslate</span>
            </div>
          </Link>
          <div className="flex items-center gap-4">
            <Badge variant="outline">Doctor Dashboard</Badge>
            <Button variant="outline" size="sm">
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Users className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{statusCounts.new}</p>
                  <p className="text-xs text-muted-foreground">New Cases</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <Clock className="w-4 h-4 text-yellow-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{statusCounts.inProgress}</p>
                  <p className="text-xs text-muted-foreground">In Progress</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                  <AlertTriangle className="w-4 h-4 text-red-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{statusCounts.emergency}</p>
                  <p className="text-xs text-muted-foreground">Emergency</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{statusCounts.total}</p>
                  <p className="text-xs text-muted-foreground">Total Cases</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-lg">Patient Cases</CardTitle>
            <CardDescription>Manage and respond to patient consultations with real-time translation</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search by patient ID or symptoms..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>

              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full md:w-48">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="new">New</SelectItem>
                  <SelectItem value="in-progress">In Progress</SelectItem>
                  <SelectItem value="responded">Responded</SelectItem>
                  <SelectItem value="closed">Closed</SelectItem>
                </SelectContent>
              </Select>

              <Select value={urgencyFilter} onValueChange={setUrgencyFilter}>
                <SelectTrigger className="w-full md:w-48">
                  <AlertTriangle className="w-4 h-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Urgency</SelectItem>
                  <SelectItem value="emergency">Emergency</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Cases List */}
        <div className="space-y-4">
          {filteredCases.length > 0 ? (
            filteredCases.map((case_) => (
              <PatientCaseCard
                key={case_.id}
                case={case_}
                doctorLanguage={doctorLanguage}
                onRespond={handleRespond}
                onViewDetails={handleViewDetails}
              />
            ))
          ) : (
            <Card>
              <CardContent className="p-8 text-center">
                <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-semibold mb-2">No cases found</h3>
                <p className="text-muted-foreground">
                  {searchTerm || statusFilter !== "all" || urgencyFilter !== "all"
                    ? "Try adjusting your filters to see more cases."
                    : "No patient cases available at the moment."}
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
