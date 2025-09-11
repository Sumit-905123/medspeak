import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, Languages, Mic, MessageSquare, Shield, Users, Stethoscope, Globe, AlertTriangle } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Heart className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">MedTranslate</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="#features" className="text-muted-foreground hover:text-foreground transition-colors">
              Features
            </Link>
            <Link href="#languages" className="text-muted-foreground hover:text-foreground transition-colors">
              Languages
            </Link>
            <Link href="#about" className="text-muted-foreground hover:text-foreground transition-colors">
              About
            </Link>
            <Link href="/voice-settings" className="text-muted-foreground hover:text-foreground transition-colors">
              Voice Settings
            </Link>
          </nav>
          <div className="flex items-center gap-3">
            <Button variant="destructive" size="sm" asChild>
              <Link href="/emergency">
                <AlertTriangle className="w-4 h-4 mr-2" />
                Emergency
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/doctor">Doctor Login</Link>
            </Button>
            <Button asChild>
              <Link href="/patient">Start Translation</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <Badge variant="secondary" className="mb-4">
            Supporting India's 26 Official Languages
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-balance mb-6">
            Breaking Language Barriers in <span className="text-primary">Healthcare</span>
          </h1>
          <p className="text-xl text-muted-foreground text-balance mb-8 max-w-2xl mx-auto">
            Enabling seamless communication between patients and doctors across India's diverse linguistic landscape
            with real-time translation and voice support.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8" asChild>
              <Link href="/patient">
                <MessageSquare className="w-5 h-5 mr-2" />
                Start as Patient
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent" asChild>
              <Link href="/doctor">
                <Stethoscope className="w-5 h-5 mr-2" />
                Doctor Dashboard
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Comprehensive Medical Translation</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Advanced features designed specifically for healthcare communication needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-border/50 hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Languages className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Real-time Translation</CardTitle>
                <CardDescription>
                  Instant text and voice translation between any of India's 26 official languages
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-border/50 hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Mic className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Advanced Voice Support</CardTitle>
                <CardDescription>
                  Speech-to-text, text-to-speech, voice biometrics, and noise reduction for optimal communication
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" size="sm" asChild className="w-full bg-transparent">
                  <Link href="/voice-settings">Configure Voice Settings</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="border-border/50 hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Stethoscope className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Medical Terminology</CardTitle>
                <CardDescription>
                  Specialized medical dictionary ensuring accurate translation of medical terms
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-border/50 hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                  <AlertTriangle className="w-6 h-6 text-red-600" />
                </div>
                <CardTitle>Emergency Phrases</CardTitle>
                <CardDescription>Quick access to critical medical phrases for emergency situations</CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-border/50 hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Secure & Private</CardTitle>
                <CardDescription>
                  HIPAA-compliant security ensuring patient data privacy and confidentiality
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-border/50 hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Multi-user Support</CardTitle>
                <CardDescription>
                  Separate interfaces for patients, doctors, and healthcare administrators
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Languages Section */}
      <section id="languages" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Supporting All Indian Languages</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive support for India's linguistic diversity
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              "Hindi",
              "Bengali",
              "Telugu",
              "Marathi",
              "Tamil",
              "Urdu",
              "Gujarati",
              "Kannada",
              "Odia",
              "Punjabi",
              "Malayalam",
              "Assamese",
              "Maithili",
              "Santali",
              "Kashmiri",
              "Nepali",
              "Konkani",
              "Sindhi",
              "Dogri",
              "Manipuri",
              "Bodo",
              "Sanskrit",
              "English",
            ].map((language) => (
              <Card key={language} className="text-center p-4 hover:shadow-md transition-shadow">
                <CardContent className="p-0">
                  <Globe className="w-6 h-6 text-primary mx-auto mb-2" />
                  <p className="font-medium text-sm">{language}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-primary/5">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Bridge Language Barriers?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of healthcare providers using MedTranslate to provide better care across language barriers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8" asChild>
              <Link href="/patient">Start Translation Now</Link>
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent" asChild>
              <Link href="/demo">View Demo</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-4">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Heart className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold">MedTranslate</span>
            </div>
            <p className="text-muted-foreground text-center md:text-right">
              © 2024 MedTranslate. Bridging healthcare communication across India.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
