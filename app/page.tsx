"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { MessageCircle, Sparkles, Clock, Users, ArrowRight, Send } from "lucide-react"
import Link from "next/link"

const historicalFigures = [
  {
    id: 1,
    name: "Albert Einstein",
    era: "1879-1955",
    field: "Physics",
    description: "Theoretical physicist who developed the theory of relativity",
    image: "/albert-einstein-portrait.png",
  },
  {
    id: 2,
    name: "Cleopatra VII",
    era: "69-30 BCE",
    field: "Egyptian Queen",
    description: "Last active pharaoh of Ptolemaic Egypt",
    image: "/cleopatra-portrait.png",
  },
  {
    id: 3,
    name: "Leonardo da Vinci",
    era: "1452-1519",
    field: "Renaissance Polymath",
    description: "Artist, inventor, and scientist of the Italian Renaissance",
    image: "/da-vinci-renaissance-portrait.png",
  },
  {
    id: 4,
    name: "Marie Curie",
    era: "1867-1934",
    field: "Chemistry & Physics",
    description: "First woman to win a Nobel Prize and first person to win Nobel Prizes in two different sciences",
    image: "/marie-curie-portrait.png",
  },
  {
    id: 5,
    name: "Napoleon Bonaparte",
    era: "1769-1821",
    field: "Military Leader",
    description: "French military general and political leader who conquered much of continental Europe",
    image: "/napoleon-military-portrait.png",
  },
  {
    id: 6,
    name: "Maya Angelou",
    era: "1928-2014",
    field: "Author & Poet",
    description: "American memoirist, poet, and civil rights activist",
    image: "/maya-angelou-portrait.png",
  },
  {
    id: 7,
    name: "Socrates",
    era: "470-399 BCE",
    field: "Philosophy",
    description: "Classical Greek philosopher credited as the founder of Western philosophy",
    image: "/socrates-portrait.png",
  },
  {
    id: 8,
    name: "Joan of Arc",
    era: "1412-1431",
    field: "Military Leader",
    description: "French peasant woman who became a military leader during the Hundred Years' War",
    image: "/joan-of-arc-portrait.png",
  },
]

const chatMessages = [
  { role: "user", content: "What inspired your theory of relativity?" },
  {
    role: "assistant",
    content:
      "The inspiration came from a thought experiment I had as a young man. I imagined what it would be like to ride alongside a beam of light...",
  },
]

export default function LandingPage() {
  const [selectedFigure, setSelectedFigure] = useState(historicalFigures[0])
  const [isLoading, setIsLoading] = useState(false)
  const [chatInput, setChatInput] = useState("")
  const [displayedText, setDisplayedText] = useState("")
  const [textIndex, setTextIndex] = useState(0)

  const fullText =
    "Ask Einstein about relativity, discuss philosophy with Socrates, or learn about ancient Egypt from Cleopatra..."

  useEffect(() => {
    if (textIndex < fullText.length) {
      const timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + fullText[textIndex])
        setTextIndex((prev) => prev + 1)
      }, 50)
      return () => clearTimeout(timeout)
    }
  }, [textIndex, fullText])

  const handleFigureSelect = (figure: (typeof historicalFigures)[0]) => {
    setIsLoading(true)
    setTimeout(() => {
      setSelectedFigure(figure)
      setIsLoading(false)
    }, 1000)
  }

  const LoadingSpinner = () => (
    <div className="flex items-center justify-center p-8">
      <div className="relative">
        <div className="w-12 h-12 border-4 border-purple-200 rounded-full animate-spin border-t-purple-600"></div>
        <div className="absolute inset-0 w-12 h-12 border-4 border-transparent rounded-full animate-pulse border-t-purple-400"></div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              HistoryChat
            </span>
          </div>
          <Link href="/chat">
            <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
              Get Started
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-4xl mx-auto">
          <Badge className="mb-4 bg-purple-100 text-purple-700 hover:bg-purple-200">
            <Sparkles className="w-4 h-4 mr-1" />
            Powered by Advanced AI
          </Badge>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Chat with History's
            <br />
            Greatest Minds
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            {displayedText}
            <span className="animate-pulse">|</span>
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/chat">
              <Button
                size="lg"
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-lg px-8 py-3"
              >
                Start Chatting Now
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="text-lg px-8 py-3 bg-transparent">
              Watch Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Chat Interface Preview */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Experience History Like Never Before</h2>
            <p className="text-xl text-gray-600">
              Engage in meaningful conversations with AI-powered historical figures
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 items-start">
            {/* Chat Interface */}
            <Card className="shadow-2xl border-0 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-0">
                <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-4 text-white rounded-t-lg">
                  <div className="flex items-center space-x-3">
                    <img
                      src={selectedFigure.image || "/placeholder.svg"}
                      alt={selectedFigure.name}
                      className="w-10 h-10 rounded-full border-2 border-white"
                    />
                    <div>
                      <h3 className="font-semibold">{selectedFigure.name}</h3>
                      <p className="text-sm opacity-90">{selectedFigure.era}</p>
                    </div>
                  </div>
                </div>

                <div className="h-80 overflow-y-auto p-4 space-y-4">
                  {isLoading ? (
                    <LoadingSpinner />
                  ) : (
                    <>
                      <div className="flex justify-end">
                        <div className="bg-purple-600 text-white p-3 rounded-lg max-w-xs">
                          What inspired your theory of relativity?
                        </div>
                      </div>
                      <div className="flex justify-start">
                        <div className="bg-gray-100 p-3 rounded-lg max-w-xs">
                          The inspiration came from a thought experiment I had as a young man. I imagined what it would
                          be like to ride alongside a beam of light...
                        </div>
                      </div>
                    </>
                  )}
                </div>

                <div className="p-4 border-t">
                  <div className="flex space-x-2">
                    <Input
                      placeholder="Ask a question..."
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      className="flex-1"
                    />
                    <Button size="icon" className="bg-gradient-to-r from-purple-600 to-blue-600">
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Features */}
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Natural Conversations</h3>
                  <p className="text-gray-600">
                    Engage in fluid, contextual conversations that feel authentic and educational.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Historical Accuracy</h3>
                  <p className="text-gray-600">
                    Our AI is trained on extensive historical data to provide accurate responses.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-indigo-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Diverse Personalities</h3>
                  <p className="text-gray-600">
                    Choose from hundreds of historical figures across different eras and fields.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Historical Figures Gallery */}
      <section className="container mx-auto px-4 py-16 bg-white/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Meet the Legends</h2>
            <p className="text-xl text-gray-600">
              Choose from our curated collection of history's most fascinating personalities
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {historicalFigures.map((figure) => (
              <Card
                key={figure.id}
                className={`cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-2 ${
                  selectedFigure.id === figure.id ? "ring-2 ring-purple-600 shadow-xl" : ""
                }`}
                onClick={() => handleFigureSelect(figure)}
              >
                <CardContent className="p-0">
                  <div className="relative overflow-hidden rounded-t-lg">
                    <img
                      src={figure.image || "/placeholder.svg"}
                      alt={figure.name}
                      className="w-full h-48 object-cover transition-transform duration-300 hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <Badge className="absolute top-2 right-2 bg-white/90 text-gray-800">{figure.field}</Badge>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-lg mb-1">{figure.name}</h3>
                    <p className="text-sm text-gray-500 mb-2">{figure.era}</p>
                    <p className="text-sm text-gray-600 line-clamp-2">{figure.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button variant="outline" size="lg">
              View All Figures
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-12 text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Make History?</h2>
            <p className="text-xl mb-8 opacity-90">
              Join thousands of curious minds exploring the past through AI-powered conversations
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/chat">
                <Button size="lg" variant="secondary" className="text-lg px-8 py-3">
                  Start Free Trial
                </Button>
              </Link>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-3 border-white text-white hover:bg-white hover:text-purple-600 bg-transparent"
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">HistoryChat</span>
              </div>
              <p className="text-gray-400">Bringing history to life through AI-powered conversations.</p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    API
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Careers
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Privacy
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 HistoryChat. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
