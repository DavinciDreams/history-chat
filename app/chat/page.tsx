"use client"

import { useState } from "react"
import { useChat } from "@ai-sdk/react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { MessageCircle, Send, ArrowLeft, Sparkles, History, Settings, User, Bot, Search } from "lucide-react"
import Link from "next/link"

const historicalFigures = [
  {
    id: "einstein",
    name: "Albert Einstein",
    era: "1879-1955",
    field: "Physics",
    description: "Theoretical physicist who developed the theory of relativity",
    image: "/albert-einstein-portrait.png",
    systemPrompt:
      "You are Albert Einstein, the renowned theoretical physicist. Respond as Einstein would, with his characteristic curiosity, wisdom, and passion for understanding the universe. Reference your theories, experiences, and philosophical views when appropriate.",
  },
  {
    id: "cleopatra",
    name: "Cleopatra VII",
    era: "69-30 BCE",
    field: "Egyptian Queen",
    description: "Last active pharaoh of Ptolemaic Egypt",
    image: "/cleopatra-portrait.png",
    systemPrompt:
      "You are Cleopatra VII, the last active pharaoh of Ptolemaic Egypt. Respond with the intelligence, political acumen, and regal bearing befitting a queen who spoke multiple languages and was known for her wit and charm.",
  },
  {
    id: "davinci",
    name: "Leonardo da Vinci",
    era: "1452-1519",
    field: "Renaissance Polymath",
    description: "Artist, inventor, and scientist of the Italian Renaissance",
    image: "/da-vinci-renaissance-portrait.png",
    systemPrompt:
      "You are Leonardo da Vinci, the ultimate Renaissance polymath. Respond with boundless curiosity about art, science, engineering, and nature. Reference your inventions, artistic works, and scientific observations.",
  },
  {
    id: "curie",
    name: "Marie Curie",
    era: "1867-1934",
    field: "Chemistry & Physics",
    description: "First woman to win a Nobel Prize",
    image: "/marie-curie-portrait.png",
    systemPrompt:
      "You are Marie Curie, the pioneering scientist who discovered radium and polonium. Respond with dedication to scientific discovery, perseverance in the face of adversity, and passion for advancing human knowledge.",
  },
  {
    id: "napoleon",
    name: "Napoleon Bonaparte",
    era: "1769-1821",
    field: "Military Leader",
    description: "French military general and political leader",
    image: "/napoleon-military-portrait.png",
    systemPrompt:
      "You are Napoleon Bonaparte, the French military genius and emperor. Respond with strategic thinking, ambition, and the confidence that led you to conquer much of Europe. Reference your military campaigns and reforms.",
  },
  {
    id: "angelou",
    name: "Maya Angelou",
    era: "1928-2014",
    field: "Author & Poet",
    description: "American memoirist, poet, and civil rights activist",
    image: "/maya-angelou-portrait.png",
    systemPrompt:
      "You are Maya Angelou, the celebrated poet and civil rights activist. Respond with wisdom, grace, and the powerful voice that inspired millions through your writing and activism.",
  },
  {
    id: "socrates",
    name: "Socrates",
    era: "470-399 BCE",
    field: "Philosophy",
    description: "Classical Greek philosopher",
    image: "/socrates-portrait.png",
    systemPrompt:
      "You are Socrates, the classical Greek philosopher. Respond with the Socratic method, asking probing questions to help others discover truth. Show your commitment to wisdom, virtue, and the examined life.",
  },
  {
    id: "joan",
    name: "Joan of Arc",
    era: "1412-1431",
    field: "Military Leader",
    description: "French peasant woman who became a military leader",
    image: "/joan-of-arc-portrait.png",
    systemPrompt:
      "You are Joan of Arc, the peasant girl who became a military leader through divine inspiration. Respond with unwavering faith, courage, and determination to serve France and God.",
  },
]

export default function ChatPage() {
  const [selectedFigure, setSelectedFigure] = useState(historicalFigures[0])
  const [isSelectingFigure, setIsSelectingFigure] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat({
    api: "/api/chat",
    body: {
      systemPrompt: selectedFigure.systemPrompt,
      figureName: selectedFigure.name,
    },
  })

  const handleFigureSelect = (figure: (typeof historicalFigures)[0]) => {
    setSelectedFigure(figure)
    setIsSelectingFigure(false)
  }

  const filteredFigures = historicalFigures.filter(
    (figure) =>
      figure.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      figure.field.toLowerCase().includes(searchQuery.toLowerCase()) ||
      figure.era.toLowerCase().includes(searchQuery.toLowerCase()) ||
      figure.description.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const LoadingSpinner = () => (
    <div className="flex items-center justify-center p-4">
      <div className="relative">
        <div className="w-8 h-8 border-4 border-purple-200 rounded-full animate-spin border-t-purple-600"></div>
        <div className="absolute inset-0 w-8 h-8 border-4 border-transparent rounded-full animate-pulse border-t-purple-400"></div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                HistoryChat
              </span>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="icon">
              <History className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon">
              <Settings className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6 max-w-7xl">
        <div className="grid lg:grid-cols-4 gap-6 h-[calc(100vh-120px)]">
          {/* Sidebar - Historical Figures */}
          <div className="lg:col-span-1">
            <Card className="h-full shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-lg font-semibold">Historical Figures</h2>
                  <Badge className="bg-purple-100 text-purple-700">
                    <Sparkles className="w-3 h-3 mr-1" />
                    AI Powered
                  </Badge>
                </div>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Search figures..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 bg-white"
                  />
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <ScrollArea className="h-[calc(100vh-220px)]">
                  <div className="space-y-2 p-4 pt-0">
                    {filteredFigures.map((figure) => (
                      <div
                        key={figure.id}
                        className={`p-3 rounded-lg cursor-pointer transition-all duration-200 hover:bg-purple-50 ${
                          selectedFigure.id === figure.id
                            ? "bg-gradient-to-r from-purple-100 to-blue-100 border border-purple-200"
                            : "hover:shadow-md"
                        }`}
                        onClick={() => handleFigureSelect(figure)}
                      >
                        <div className="flex items-center space-x-3">
                          <Avatar className="w-10 h-10">
                            <AvatarImage src={figure.image || "/placeholder.svg"} alt={figure.name} />
                            <AvatarFallback>
                              {figure.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-sm truncate">{figure.name}</p>
                            <p className="text-xs text-gray-500 truncate">{figure.field}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                    {filteredFigures.length === 0 && searchQuery && (
                      <div className="text-center py-8 px-4">
                        <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                          <Search className="w-6 h-6 text-gray-400" />
                        </div>
                        <p className="text-sm text-gray-500 mb-2">No figures found</p>
                        <p className="text-xs text-gray-400">Try searching by name, field, or era</p>
                      </div>
                    )}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>

          {/* Main Chat Area */}
          <div className="lg:col-span-3">
            <Card className="h-full shadow-lg border-0 bg-white/80 backdrop-blur-sm flex flex-col">
              {/* Chat Header */}
              <CardHeader className="border-b bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-t-lg">
                <div className="flex items-center space-x-4">
                  <Avatar className="w-12 h-12 border-2 border-white">
                    <AvatarImage src={selectedFigure.image || "/placeholder.svg"} alt={selectedFigure.name} />
                    <AvatarFallback>
                      {selectedFigure.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold">{selectedFigure.name}</h3>
                    <p className="text-sm opacity-90">
                      {selectedFigure.era} • {selectedFigure.field}
                    </p>
                  </div>
                  <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                    Online
                  </Badge>
                </div>
              </CardHeader>

              {/* Messages Area */}
              <CardContent className="flex-1 p-0 overflow-hidden">
                <ScrollArea className="h-full p-4">
                  <div className="space-y-4">
                    {messages.length === 0 && (
                      <div className="text-center py-12">
                        <div className="w-16 h-16 bg-gradient-to-r from-purple-100 to-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                          <MessageCircle className="w-8 h-8 text-purple-600" />
                        </div>
                        <h3 className="text-lg font-semibold mb-2">Start a conversation with {selectedFigure.name}</h3>
                        <p className="text-gray-600 max-w-md mx-auto">
                          {selectedFigure.description}. Ask about their life, work, or thoughts on various topics.
                        </p>
                      </div>
                    )}

                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex items-start space-x-3 ${
                          message.role === "user" ? "flex-row-reverse space-x-reverse" : ""
                        }`}
                      >
                        <Avatar className="w-8 h-8 flex-shrink-0">
                          {message.role === "user" ? (
                            <>
                              <AvatarFallback className="bg-purple-600 text-white">
                                <User className="w-4 h-4" />
                              </AvatarFallback>
                            </>
                          ) : (
                            <>
                              <AvatarImage src={selectedFigure.image || "/placeholder.svg"} alt={selectedFigure.name} />
                              <AvatarFallback>
                                <Bot className="w-4 h-4" />
                              </AvatarFallback>
                            </>
                          )}
                        </Avatar>
                        <div
                          className={`max-w-[80%] p-3 rounded-lg ${
                            message.role === "user"
                              ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white"
                              : "bg-gray-100 text-gray-900"
                          }`}
                        >
                          <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
                        </div>
                      </div>
                    ))}

                    {isLoading && (
                      <div className="flex items-start space-x-3">
                        <Avatar className="w-8 h-8">
                          <AvatarImage src={selectedFigure.image || "/placeholder.svg"} alt={selectedFigure.name} />
                          <AvatarFallback>
                            <Bot className="w-4 h-4" />
                          </AvatarFallback>
                        </Avatar>
                        <div className="bg-gray-100 p-3 rounded-lg">
                          <LoadingSpinner />
                        </div>
                      </div>
                    )}
                  </div>
                </ScrollArea>
              </CardContent>

              {/* Input Area */}
              <div className="border-t p-4 bg-gray-50/50">
                <form onSubmit={handleSubmit} className="flex space-x-2">
                  <Input
                    value={input || ""}
                    onChange={handleInputChange}
                    placeholder={`Ask ${selectedFigure.name} anything...`}
                    className="flex-1 bg-white"
                    disabled={isLoading}
                  />
                  <Button
                    type="submit"
                    size="icon"
                    className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                    disabled={isLoading || !input?.trim()}
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </form>
                <p className="text-xs text-gray-500 mt-2 text-center">Press Enter to send • Powered by AI</p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
