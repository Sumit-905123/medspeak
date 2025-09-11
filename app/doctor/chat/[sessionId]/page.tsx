"use client"

import { MedicalChat } from "@/components/medical-chat"
import { ArrowLeft, Stethoscope } from "lucide-react"
import Link from "next/link"

interface DoctorChatPageProps {
  params: {
    sessionId: string
  }
}

export default function DoctorChatPage({ params }: DoctorChatPageProps) {
  // Mock data - in a real app, this would be fetched based on sessionId
  const currentUser = {
    id: "doctor-001",
    name: "Dr. Sarah Smith",
    type: "doctor" as const,
    language: "English",
    isOnline: true,
  }

  const patient = {
    id: "patient-001",
    name: "Patient #P001",
    type: "patient" as const,
    language: "Hindi",
    isOnline: true,
  }

  return (
    <div className="h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/doctor/dashboard" className="flex items-center gap-2">
            <ArrowLeft className="w-5 h-5" />
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Stethoscope className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">MedTranslate</span>
            </div>
          </Link>
        </div>
      </header>

      {/* Chat Interface */}
      <div className="flex-1">
        <MedicalChat currentUser={currentUser} otherParticipant={patient} sessionId={params.sessionId} />
      </div>
    </div>
  )
}
