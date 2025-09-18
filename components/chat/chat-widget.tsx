"use client"

import { useState } from "react"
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

const suggestedQueries = [
  { text: "Show me Q3 performance summary", icon: Icons.TrendingUp, category: "Performance" },
  { text: "What are the top risk factors?", icon: Icons.Brain, category: "Risk" },
  { text: "Generate LP report for TechGrowth Fund", icon: Icons.FileText, category: "Reports" },
  { text: "Compare sector allocations", icon: Icons.BarChart3, category: "Analytics" },
  { text: "AI insights on portfolio optimization", icon: Icons.Brain, category: "AI" },
]

const quickActions = [
  { label: "Portfolio Summary", action: "portfolio_summary" },
  { label: "Risk Analysis", action: "risk_analysis" },
  { label: "Performance Metrics", action: "performance_metrics" },
]

export function ChatWidget() {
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

  const handleSendMessage = () => {
    if (!inputValue.trim()) return

    const newMessage: Message = { role: "user", content: inputValue, type: "text" }
    setMessages((prev) => [...prev, newMessage])
    setIsTyping(true)

    // Simulate AI response with enhanced capabilities
    setTimeout(() => {
      let response: Message

      if (inputValue.toLowerCase().includes("performance") || inputValue.toLowerCase().includes("q3")) {
        response = {
          role: "assistant",
          content: `Based on your Q3 2024 portfolio data:

📊 **Key Performance Metrics:**
• Portfolio IRR: 19.2% (+2.1% vs Q2)
• Total Value Multiple: 2.4x
• Top Performer: AI/ML sector (28.3% returns)
• Distributions: $92M this quarter

🎯 **AI Insights:**
• Your portfolio is outperforming PE benchmarks by 240bps
• Cybersecurity sector shows 87% confidence for 15% outperformance
• Consider rebalancing: concentration risk at 38%

Would you like me to generate a detailed performance report or dive deeper into any specific metric?`,
          type: "insight",
          metadata: { charts: ["performance_chart"], metrics: ["irr", "multiple"] },
        }
      } else if (inputValue.toLowerCase().includes("risk")) {
        response = {
          role: "assistant",
          content: `🚨 **Portfolio Risk Analysis:**

**Current Risk Profile:**
• Concentration Risk: HIGH (Top 3 investments = 38%)
• Liquidity Risk: MEDIUM (Limited near-term exits)
• Market Risk: MODERATE (Beta: 1.15)
• ESG Risk: LOW (Strong compliance scores)

**AI Recommendations:**
1. Diversify top holdings to reduce concentration
2. Monitor secondary market for liquidity opportunities
3. Maintain current ESG standards

**Stress Test Results:**
• 20% market decline impact: -12% portfolio value
• Interest rate +200bps: -8% valuation impact

Need a detailed risk report or stress testing scenarios?`,
          type: "insight",
          metadata: { riskLevel: "medium", alerts: 3 },
        }
      } else {
        response = {
          role: "assistant",
          content: `I understand you're asking about "${inputValue}". I can provide detailed analysis on:

• **Portfolio Performance** - IRR, multiples, benchmarking
• **Risk Analytics** - Concentration, liquidity, market risks  
• **Sector Analysis** - Allocation, performance by industry
• **AI Insights** - Predictive analytics and recommendations
• **Document Generation** - Reports, LP communications
• **Company Deep-Dives** - Individual portfolio company analysis

What specific area would you like me to analyze for you?`,
          type: "text",
        }
      }

      setMessages((prev) => [...prev, response])
      setIsTyping(false)
    }, 1500)

    setInputValue("")
  }

  const handleSuggestedQuery = (query: string) => {
    setInputValue(query)
  }

  const handleQuickAction = (action: string) => {
    const actionMessages: Record<string, Message> = {
      portfolio_summary: {
        role: "assistant",
        content: `📈 **Portfolio Summary (as of Oct 2024):**

**Financial Overview:**
• Total AUM: $3.1B across 24 active funds
• Portfolio Companies: 87 active investments
• YTD Performance: +18% vs +14% benchmark

**Top Holdings:**
1. TechCorp Solutions - $45M (Series C)
2. DataFlow Analytics - $38M (Series B) 
3. FinTech Pay - $32M (Series A)

**Sector Allocation:**
• Enterprise Software: 28% ($840M)
• Fintech: 22% ($672M)
• Healthcare: 18% ($550M)

**Recent Activity:**
• 5 new investments this quarter
• 3 successful exits generating 2.8x average multiple
• $127M in distributions to LPs

Need deeper analysis on any specific area?`,
        type: "insight",
      },
      risk_analysis: {
        role: "assistant",
        content: `🚨 **Portfolio Risk Analysis:**

**Current Risk Profile:**
• Concentration Risk: HIGH (Top 3 investments = 38%)
• Liquidity Risk: MEDIUM (Limited near-term exits)
• Market Risk: MODERATE (Beta: 1.15)
• ESG Risk: LOW (Strong compliance scores)

**AI Recommendations:**
1. Diversify top holdings to reduce concentration
2. Monitor secondary market for liquidity opportunities
3. Maintain current ESG standards

**Stress Test Results:**
• 20% market decline impact: -12% portfolio value
• Interest rate +200bps: -8% valuation impact

Need a detailed risk report or stress testing scenarios?`,
        type: "insight",
        metadata: { riskLevel: "medium", alerts: 3 },
      },
      performance_metrics: {
        role: "assistant",
        content: `📊 **Portfolio Performance Metrics:**

**Key Metrics:**
• Portfolio IRR: 19.2% (+2.1% vs Q2)
• Total Value Multiple: 2.4x
• Top Performer: AI/ML sector (28.3% returns)
• Distributions: $92M this quarter

Would you like to explore any specific metric in detail?`,
        type: "insight",
        metadata: { charts: ["performance_chart"], metrics: ["irr", "multiple"] },
      },
    }

    const message = actionMessages[action]
    if (message) {
      setMessages((prev) => [...prev, message])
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
            onClick={() => setIsOpen(false)}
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

          {/* Quick Actions */}
          <div className="px-4 py-3 border-t border-[rgb(var(--border))]">
            <p className="text-xs text-[rgb(var(--text-secondary))] mb-2">Quick Actions:</p>
            <div className="flex flex-wrap gap-2">
              {quickActions.map((action) => (
                <Button
                  key={action.action}
                  variant="outline"
                  size="sm"
                  className="text-xs bg-transparent"
                  onClick={() => handleQuickAction(action.action)}
                >
                  {action.label}
                </Button>
              ))}
            </div>
          </div>

          {/* Suggested Queries */}
          <div className="px-4 py-3 border-t border-[rgb(var(--border))]">
            <p className="text-xs text-[rgb(var(--text-secondary))] mb-2">Suggested queries:</p>
            <div className="space-y-2 max-h-32 overflow-y-auto">
              {suggestedQueries.slice(0, 3).map((query, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  className="w-full justify-start text-xs bg-transparent h-auto py-2"
                  onClick={() => handleSuggestedQuery(query.text)}
                >
                  <query.icon className="h-3 w-3 mr-2 flex-shrink-0" />
                  <span className="text-left">{query.text}</span>
                </Button>
              ))}
            </div>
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
