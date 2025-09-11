"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { VoiceRecorder } from "@/components/voice-recorder"
import { TextToSpeech } from "@/components/text-to-speech"
import { EmergencyPhrases } from "@/components/emergency-phrases"
import {
  Send,
  Mic,
  Languages,
  AlertTriangle,
  User,
  Stethoscope,
  Clock,
  MoreVertical,
  Phone,
  Video,
  FileText,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface Message {
  id: string
  senderId: string
  senderType: "patient" | "doctor"
  originalText: string
  translatedText?: string
  timestamp: Date
  language: string
  isTranslated: boolean
  urgency?: "normal" | "high" | "emergency"
}

interface ChatParticipant {
  id: string
  name: string
  type: "patient" | "doctor"
  language: string
  isOnline: boolean
}

interface MedicalChatProps {
  currentUser: ChatParticipant
  otherParticipant: ChatParticipant
  sessionId: string
  onEndSession?: () => void
}

export function MedicalChat({ currentUser, otherParticipant, sessionId, onEndSession }: MedicalChatProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [inputText, setInputText] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [useVoiceInput, setUseVoiceInput] = useState(false)
  const [showEmergencyPhrases, setShowEmergencyPhrases] = useState(false)
  const [isTranslating, setIsTranslating] = useState(false)
  const [connectionStatus, setConnectionStatus] = useState<"connected" | "connecting" | "disconnected">("connected")

  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Mock initial messages
  useEffect(() => {
    const initialMessages: Message[] = [
      {
        id: "1",
        senderId: otherParticipant.id,
        senderType: otherParticipant.type,
        originalText:
          currentUser.type === "patient"
            ? "Hello, I'm Dr. Smith. I've received your symptoms. How are you feeling right now?"
            : "नमस्ते डॉक्टर साहब, मुझे सीने में दर्द हो रहा है",
        translatedText:
          currentUser.type === "patient"
            ? "Hello, I'm Dr. Smith. I've received your symptoms. How are you feeling right now?"
            : "Hello Doctor, I am having chest pain",
        timestamp: new Date(Date.now() - 5 * 60 * 1000),
        language: otherParticipant.language,
        isTranslated: true,
      },
    ]
    setMessages(initialMessages)
  }, [currentUser.type, otherParticipant.id, otherParticipant.language])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  const translateMessage = async (text: string, fromLang: string, toLang: string): Promise<string> => {
    setIsTranslating(true)

    // Simulate translation API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Mock translation logic
    const translations: Record<string, Record<string, string>> = {
      "I am feeling better now, thank you": {
        Hindi: "मैं अब बेहतर महसूस कर रहा हूं, धन्यवाद",
        Tamil: "நான் இப்போது நன்றாக உணர்கிறேன், நன்றி",
        Bengali: "আমি এখন ভালো বোধ করছি, ধন্যবাদ",
      },
      "Please take this medication twice daily": {
        Hindi: "कृपया यह दवा दिन में दो बार लें",
        Tamil: "தயவுசெய்து இந்த மருந்தை நாளுக்கு இரண்டு முறை எடுத்துக்கொள்ளுங்கள்",
        Bengali: "অনুগ্রহ করে এই ওষুধটি দিনে দুবার খান",
      },
    }

    setIsTranslating(false)
    return translations[text]?.[toLang] || `[Translated to ${toLang}] ${text}`
  }

  const sendMessage = async (text: string, urgency: "normal" | "high" | "emergency" = "normal") => {
    if (!text.trim()) return

    const newMessage: Message = {
      id: Date.now().toString(),
      senderId: currentUser.id,
      senderType: currentUser.type,
      originalText: text,
      timestamp: new Date(),
      language: currentUser.language,
      isTranslated: false,
      urgency,
    }

    // Add message immediately
    setMessages((prev) => [...prev, newMessage])
    setInputText("")

    // Translate for the other participant
    try {
      const translatedText = await translateMessage(text, currentUser.language, otherParticipant.language)

      setMessages((prev) =>
        prev.map((msg) => (msg.id === newMessage.id ? { ...msg, translatedText, isTranslated: true } : msg)),
      )

      // Simulate other participant typing and responding
      if (currentUser.type === "patient") {
        setTimeout(() => {
          setIsTyping(true)
          setTimeout(() => {
            setIsTyping(false)
            const doctorResponse: Message = {
              id: (Date.now() + 1).toString(),
              senderId: otherParticipant.id,
              senderType: "doctor",
              originalText: "I understand your concern. Based on your symptoms, I recommend...",
              translatedText: "मैं आपकी चिंता समझता हूं। आपके लक्षणों के आधार पर, मैं सुझाता हूं...",
              timestamp: new Date(),
              language: otherParticipant.language,
              isTranslated: true,
            }
            setMessages((prev) => [...prev, doctorResponse])
          }, 2000)
        }, 1000)
      }
    } catch (error) {
      console.error("Translation failed:", error)
    }
  }

  const handleVoiceTranscription = (text: string) => {
    setInputText(text)
    setUseVoiceInput(false)
  }

  const handleEmergencyPhrase = (phrase: any) => {
    const translatedText = phrase.translations[currentUser.language] || phrase.english
    sendMessage(translatedText, "emergency")
    setShowEmergencyPhrases(false)
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const getMessageUrgencyStyle = (urgency?: string) => {
    switch (urgency) {
      case "emergency":
        return "border-l-4 border-l-red-500 bg-red-50"
      case "high":
        return "border-l-4 border-l-orange-500 bg-orange-50"
      default:
        return ""
    }
  }

  return (
    <div className="flex flex-col h-screen max-h-screen bg-background">
      {/* Chat Header */}
      <Card className="rounded-none border-x-0 border-t-0">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div
                className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center",
                  otherParticipant.type === "doctor" ? "bg-primary/10" : "bg-blue-100",
                )}
              >
                {otherParticipant.type === "doctor" ? (
                  <Stethoscope className="w-5 h-5 text-primary" />
                ) : (
                  <User className="w-5 h-5 text-blue-600" />
                )}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold">{otherParticipant.name}</h3>
                  <Badge variant={otherParticipant.isOnline ? "default" : "secondary"}>
                    {otherParticipant.isOnline ? "Online" : "Offline"}
                  </Badge>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Languages className="w-3 h-3" />
                  <span>{otherParticipant.language}</span>
                  <div
                    className={cn(
                      "w-2 h-2 rounded-full",
                      connectionStatus === "connected"
                        ? "bg-green-500"
                        : connectionStatus === "connecting"
                          ? "bg-yellow-500"
                          : "bg-red-500",
                    )}
                  />
                  <span className="capitalize">{connectionStatus}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Phone className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm">
                <Video className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm">
                <MoreVertical className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Messages Area */}
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={cn("flex", message.senderId === currentUser.id ? "justify-end" : "justify-start")}
            >
              <div
                className={cn(
                  "max-w-[70%] space-y-2",
                  message.senderId === currentUser.id ? "items-end" : "items-start",
                )}
              >
                {/* Message Bubble */}
                <div
                  className={cn(
                    "rounded-lg p-3 shadow-sm",
                    message.senderId === currentUser.id
                      ? "bg-primary text-primary-foreground ml-auto"
                      : "bg-card border",
                    getMessageUrgencyStyle(message.urgency),
                  )}
                >
                  {/* Original Text */}
                  <p className="text-sm leading-relaxed">{message.originalText}</p>

                  {/* Translated Text */}
                  {message.isTranslated && message.translatedText !== message.originalText && (
                    <div
                      className={cn(
                        "mt-2 pt-2 border-t text-xs opacity-75",
                        message.senderId === currentUser.id ? "border-primary-foreground/20" : "border-border",
                      )}
                    >
                      <div className="flex items-center gap-1 mb-1">
                        <Languages className="w-3 h-3" />
                        <span>Translation</span>
                      </div>
                      <p>{message.translatedText}</p>
                    </div>
                  )}

                  {/* Urgency Indicator */}
                  {message.urgency === "emergency" && (
                    <div className="flex items-center gap-1 mt-2 text-xs">
                      <AlertTriangle className="w-3 h-3" />
                      <span>Emergency</span>
                    </div>
                  )}
                </div>

                {/* Message Info */}
                <div
                  className={cn(
                    "flex items-center gap-2 text-xs text-muted-foreground",
                    message.senderId === currentUser.id ? "justify-end" : "justify-start",
                  )}
                >
                  <Clock className="w-3 h-3" />
                  <span>{formatTime(message.timestamp)}</span>
                  {isTranslating && message.id === messages[messages.length - 1]?.id && (
                    <span className="text-blue-600">Translating...</span>
                  )}
                </div>

                {/* Text-to-Speech for received messages */}
                {message.senderId !== currentUser.id && message.translatedText && (
                  <div className="mt-2">
                    <TextToSpeech text={message.translatedText} language={currentUser.language} className="max-w-sm" />
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-muted rounded-lg p-3 max-w-[70%]">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" />
                    <div
                      className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                      style={{ animationDelay: "0.1s" }}
                    />
                    <div
                      className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    />
                  </div>
                  <span>{otherParticipant.name} is typing...</span>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </ScrollArea>

      {/* Emergency Phrases Panel */}
      {showEmergencyPhrases && (
        <Card className="m-4 max-h-96">
          <CardContent className="p-4">
            <EmergencyPhrases selectedLanguage={currentUser.language} onPhraseSelect={handleEmergencyPhrase} />
          </CardContent>
        </Card>
      )}

      {/* Voice Input Panel */}
      {useVoiceInput && (
        <Card className="m-4">
          <CardContent className="p-4">
            <VoiceRecorder
              onTranscription={handleVoiceTranscription}
              language={currentUser.language}
              isEnabled={true}
            />
          </CardContent>
        </Card>
      )}

      {/* Input Area */}
      <Card className="rounded-none border-x-0 border-b-0">
        <CardContent className="p-4">
          <div className="space-y-3">
            {/* Quick Actions */}
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowEmergencyPhrases(!showEmergencyPhrases)}
                className="text-red-600 border-red-200 hover:bg-red-50"
              >
                <AlertTriangle className="w-4 h-4 mr-2" />
                Emergency
              </Button>
              <Button variant="outline" size="sm" onClick={() => setUseVoiceInput(!useVoiceInput)}>
                <Mic className="w-4 h-4 mr-2" />
                Voice
              </Button>
              <Button variant="outline" size="sm">
                <FileText className="w-4 h-4 mr-2" />
                Attach
              </Button>
            </div>

            {/* Message Input */}
            <div className="flex items-end gap-2">
              <div className="flex-1">
                <Input
                  ref={inputRef}
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder={`Type your message in ${currentUser.language}...`}
                  onKeyPress={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault()
                      sendMessage(inputText)
                    }
                  }}
                  className="min-h-[40px] resize-none"
                />
              </div>
              <Button onClick={() => sendMessage(inputText)} disabled={!inputText.trim() || isTranslating} size="lg">
                <Send className="w-4 h-4" />
              </Button>
            </div>

            {/* Translation Status */}
            {isTranslating && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                <span>Translating to {otherParticipant.language}...</span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
