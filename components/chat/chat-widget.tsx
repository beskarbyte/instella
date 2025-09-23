"use client"
import { useState, useEffect } from "react"
import { useParams, usePathname } from "next/navigation"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Icons } from "@/components/ui/icons"

interface Message {
  role: "user" | "assistant"
  content: string
  type?: "text" | "insight" | "chart" | "document"
  metadata?: any
}

export function ChatWidget() {
  const params = useParams()
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hello! I'm your InStella AI assistant with advanced portfolio analytics capabilities. I can help you with performance analysis, risk assessment, document generation, and strategic insights. What would you like to explore?",
      type: "text",
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)

  // Extract current partition name from URL
  const getCurrentPartition = () => {
    // Check if we're in a documents folder page
    if (pathname.startsWith('/documents/') && params.id) {
      return params.id as string
    }
    // Add other partition detection logic for other pages as needed
    return null
  }

  const callRetrievalAPI = async (query: string, partition?: string) => {
    try {
      const response = await fetch('/api/chat/retrieve', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          query: query,
          partition: partition
        })
      })
      
      const result = await response.json()
      
      if (result.success) {
        console.log('Retrieval result:', result.result)
        
        // Process scoredChunks and extract all text
        if (result.result.scoredChunks && Array.isArray(result.result.scoredChunks)) {
          const allText = result.result.scoredChunks
            .map((chunk: any) => chunk.text)
            .join('\n\n')
          
          return allText
        }
      } else {
        console.error('Retrieval failed:', result.error)
        return ""
      }
    } catch (error) {
      console.error('Retrieval API error:', error)
      return ""
    }
    return ""
  }

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return

    const newMessage: Message = { role: "user", content: inputValue, type: "text" }
    setMessages((prev) => [...prev, newMessage])
    setIsTyping(true)
    
    const userInput = inputValue
    setInputValue("")

    try {
      // First, call retrieval API with the user's query and current partition
      const currentPartition = getCurrentPartition()
      const retrievalText = await callRetrievalAPI(userInput, currentPartition || undefined)
      
      // Then, call OpenRouter API with the retrieved context
      const response = await fetch('/api/chat/openrouter', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userMessage: userInput,
          retrievalText: retrievalText
        })
      })
      
      const result = await response.json()
      
      if (result.success && result.result.choices && result.result.choices[0]) {
        const aiResponse = result.result.choices[0].message.content
        
        const assistantMessage: Message = {
          role: "assistant",
          content: aiResponse,
          type: "text"
        }
        
        setMessages((prev) => [...prev, assistantMessage])
      } else {
        const errorMessage: Message = {
          role: "assistant",
          content: "Sorry, I couldn't process your request at the moment.",
          type: "text"
        }
        setMessages((prev) => [...prev, errorMessage])
      }
    } catch (error) {
      console.error('Chat error:', error)
      const errorMessage: Message = {
        role: "assistant",
        content: "Sorry, there was an error processing your message.",
        type: "text"
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsTyping(false)
    }
  }

  if (!isOpen) {
    return (
      <Button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full bg-gray-900 hover:bg-gray-800 shadow-lg hover:shadow-xl z-50"
        size="icon"
      >
        <Image
          src="/images/instella-star-icon.png"
          alt="InStella AI"
          width={48}
          height={48}
          className="h-12 w-12 brightness-0 invert"
        />
      </Button>
    )
  }

  return (
    <Card
      className={`fixed bottom-6 right-6 shadow-2xl flex flex-col z-50 transition-all duration-300 ${
        isMinimized ? "h-14 w-[600px]" : "h-[700px] w-[600px]"
      }`}
    >
      {/* Chat Header */}
      <div className="flex items-center justify-between p-4 border-b brand-primary">
        <div className="flex items-center space-x-2">
          <Icons.Brain className="h-5 w-5 text-white" />
          <h3 className="font-semibold text-white font-serif">InStella AI Assistant</h3>
          <Badge className="bg-black/20 text-white text-xs border border-white/30">Advanced</Badge>
          {getCurrentPartition() && (
            <Badge className="bg-blue-500/20 text-white text-xs border border-blue-400/30">
              📁 {getCurrentPartition()}
            </Badge>
          )}
        </div>
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6 text-white hover:bg-black/20"
            onClick={() => setIsMinimized(!isMinimized)}
          >
            <Icons.Minus className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6 text-white hover:bg-black/20"
            onClick={() => {
              setIsOpen(false)
              // Clear chat messages when closing, keep only initial assistant message
              setMessages([
                {
                  role: "assistant",
                  content: "Hello! I'm your InStella AI assistant with advanced portfolio analytics capabilities. I can help you with performance analysis, risk assessment, document generation, and strategic insights. What would you like to explore?",
                  type: "text",
                }
              ])
              // Clear input value
              setInputValue("")
              // Stop typing indicator
              setIsTyping(false)
            }}
          >
            <Icons.X className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {/* Chat Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg max-w-none ${
                  message.role === "user"
                    ? "brand-primary text-white ml-8"
                    : message.type === "insight"
                      ? "bg-blue-50 border border-blue-200 brand-text mr-8"
                      : "surface-bg brand-text mr-8"
                }`}
              >
                <div className="text-sm whitespace-pre-line leading-relaxed">{message.content}</div>
                {message.metadata && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {message.metadata.charts?.map((chart: string) => (
                      <Badge key={chart} variant="outline" className="text-xs">
                        📊 {chart.replace("_", " ")}
                      </Badge>
                    ))}
                    {message.metadata.metrics?.map((metric: string) => (
                      <Badge key={metric} variant="outline" className="text-xs">
                        📈 {metric.toUpperCase()}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {isTyping && (
              <div className="surface-bg brand-text mr-8 p-4 rounded-lg">
                <div className="flex items-center space-x-2">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0.1s" }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    ></div>
                  </div>
                  <span className="text-sm text-[rgb(var(--text-secondary))]">AI is analyzing...</span>
                </div>
              </div>
            )}
          </div>

          {/* Chat Input */}
          <div className="p-4 border-t">
            <div className="flex gap-2">
              <Input
                placeholder="Ask about portfolio analytics, risk, or generate reports..."
                className="flex-1 text-sm"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
              />
              <Button size="icon" className="brand-primary" onClick={handleSendMessage}>
                <Icons.Send className="h-4 w-4 text-white" />
              </Button>
            </div>
          </div>
        </>
      )}
    </Card>
  )
}
