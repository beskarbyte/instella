"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { X, Globe, Mail, Lightbulb, CheckCircle } from "lucide-react"

interface AddFundModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

interface FundData {
  name: string
  type: string
  manager: string
  responsible: string
  collectionMethod: "portal" | "email" | ""
  senderPattern: string
  documentTemplate: string
  financialStatements: {
    frequency: string
    timing: string
  }
  capitalStatements: {
    frequency: string
    timing: string
  }
}

const STEPS = [
  { number: 1, title: "Fund Information", description: "Let's start with basic information about your fund." },
  {
    number: 2,
    title: "Document Collection",
    description: "Choose the primary method for collecting documents from this fund.",
  },
  {
    number: 3,
    title: "Document Templates",
    description: "Select a template that matches your fund type or customize your own.",
  },
  { number: 4, title: "Fund Information", description: "Let's start with basic information about your fund." },
  { number: 5, title: "Setup Complete", description: "Let's verify everything is working correctly" },
]

const DOCUMENT_TEMPLATES = [
  {
    id: "private-equity",
    name: "Private Equity Standard",
    description: "Quarterly financials, capital calls, distributions",
    tags: ["Financial Statement", "Capital Account", "Cash Flow"],
  },
  {
    id: "real-estate",
    name: "Real Estate Fund",
    description: "Property reports, valuations, cash flows",
    tags: ["Property Report", "Valuation", "Financial Statement"],
  },
  {
    id: "credit-debt",
    name: "Credit/Debt Fund",
    description: "Loan portfolios, credit metrics, performance",
    tags: ["Portfolio Report", "Credit Metrics", "Performance"],
  },
  {
    id: "custom",
    name: "Custom Setup",
    description: "Define your own document types and schedules",
    tags: ["Custom"],
  },
]

const UPCOMING_DOCUMENTS = [
  { name: "Q1 2025 Financial Statement", due: "May 15, 2025" },
  { name: "Q1 2025 Capital Account", due: "May 15, 2025" },
  { name: "Q2 2025 Financial Statement", due: "Aug 15, 2025" },
]

const SETUP_STEPS = [
  { name: "Email parsing rules configured", completed: true },
  { name: "Document templates loaded", completed: true },
  { name: "Schedule calculations verified", completed: true },
  { name: "Waiting for test email...", completed: false },
]

export function AddFundModal({ open, onOpenChange }: AddFundModalProps) {
  const [currentStep, setCurrentStep] = useState(1)
  const [fundData, setFundData] = useState<FundData>({
    name: "",
    type: "",
    manager: "",
    responsible: "",
    collectionMethod: "",
    senderPattern: "",
    documentTemplate: "",
    financialStatements: { frequency: "", timing: "" },
    capitalStatements: { frequency: "", timing: "" },
  })
  const [isComplete, setIsComplete] = useState(false)

  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSkip = () => {
    handleNext()
  }

  const handleComplete = () => {
    setIsComplete(true)
    // Here you would typically save the fund data
    setTimeout(() => {
      onOpenChange(false)
      setCurrentStep(1)
      setIsComplete(false)
      setFundData({
        name: "",
        type: "",
        manager: "",
        responsible: "",
        collectionMethod: "",
        senderPattern: "",
        documentTemplate: "",
        financialStatements: { frequency: "", timing: "" },
        capitalStatements: { frequency: "", timing: "" },
      })
    }, 2000)
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="fundName">Fund Name</Label>
                <Input
                  id="fundName"
                  placeholder="Fund Name"
                  value={fundData.name}
                  onChange={(e) => setFundData({ ...fundData, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="fundType">Fund Type</Label>
                <Select value={fundData.type} onValueChange={(value) => setFundData({ ...fundData, type: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Fund Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="private-equity">Private Equity</SelectItem>
                    <SelectItem value="venture-capital">Venture Capital</SelectItem>
                    <SelectItem value="real-estate">Real Estate</SelectItem>
                    <SelectItem value="credit">Credit/Debt</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="fundManager">Fund Manager</Label>
                <Input
                  id="fundManager"
                  placeholder="Fund Manager"
                  value={fundData.manager}
                  onChange={(e) => setFundData({ ...fundData, manager: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="fundResponsible">Fund Responsible</Label>
                <Input
                  id="fundResponsible"
                  placeholder="Fund Responsible"
                  value={fundData.responsible}
                  onChange={(e) => setFundData({ ...fundData, responsible: e.target.value })}
                />
              </div>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start gap-3">
              <Lightbulb className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
              <p className="text-sm text-blue-800">
                We'll use this information to suggest appropriate document templates and collection schedules.
              </p>
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <Card
                className={`cursor-pointer transition-all ${fundData.collectionMethod === "portal" ? "ring-2 ring-blue-500 bg-blue-50" : "hover:shadow-md"}`}
                onClick={() => setFundData({ ...fundData, collectionMethod: "portal" })}
              >
                <CardHeader className="text-center pb-2">
                  <Globe className="h-12 w-12 mx-auto mb-2 text-gray-600" />
                  <CardTitle className="text-lg">Investor Portal</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-sm text-gray-600">
                    Documents are uploaded to a third-party portal (Intralinks, Sungard, etc.)
                  </p>
                </CardContent>
              </Card>

              <Card
                className={`cursor-pointer transition-all ${fundData.collectionMethod === "email" ? "ring-2 ring-blue-500 bg-blue-50" : "hover:shadow-md"}`}
                onClick={() => setFundData({ ...fundData, collectionMethod: "email" })}
              >
                <CardHeader className="text-center pb-2">
                  <Mail className="h-12 w-12 mx-auto mb-2 text-gray-600" />
                  <CardTitle className="text-lg">Email Attachments</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-sm text-gray-600">Documents are sent as email attachments to a specific address</p>
                </CardContent>
              </Card>
            </div>

            {fundData.collectionMethod === "email" && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="senderPattern">Sender Email Pattern</Label>
                  <Input
                    id="senderPattern"
                    placeholder="example@example.com"
                    value={fundData.senderPattern}
                    onChange={(e) => setFundData({ ...fundData, senderPattern: e.target.value })}
                  />
                </div>
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-start gap-3">
                  <Lightbulb className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-green-800">
                    We'll automatically process emails from this sender pattern and extract attachments.
                  </p>
                </div>
              </div>
            )}
          </div>
        )

      case 3:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              {DOCUMENT_TEMPLATES.map((template) => (
                <Card
                  key={template.id}
                  className={`cursor-pointer transition-all ${fundData.documentTemplate === template.id ? "ring-2 ring-blue-500 bg-blue-50" : "hover:shadow-md"}`}
                  onClick={() => setFundData({ ...fundData, documentTemplate: template.id })}
                >
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">{template.name}</CardTitle>
                    <CardDescription>{template.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-1">
                      {template.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )

      case 4:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="font-semibold">Financial Statements</h3>
                <div className="flex gap-2">
                  <Input placeholder="0" className="w-20" />
                  <Select
                    value={fundData.financialStatements.frequency}
                    onValueChange={(value) =>
                      setFundData({
                        ...fundData,
                        financialStatements: { ...fundData.financialStatements, frequency: value },
                      })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="N/A" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="quarterly">Quarterly</SelectItem>
                      <SelectItem value="annually">Annually</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select
                    value={fundData.financialStatements.timing}
                    onValueChange={(value) =>
                      setFundData({
                        ...fundData,
                        financialStatements: { ...fundData.financialStatements, timing: value },
                      })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="N/A" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="15-days">15 days after period end</SelectItem>
                      <SelectItem value="30-days">30 days after period end</SelectItem>
                      <SelectItem value="45-days">45 days after period end</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-semibold">Capital Account Statements</h3>
                <div className="flex gap-2">
                  <Input placeholder="0" className="w-20" />
                  <Select
                    value={fundData.capitalStatements.frequency}
                    onValueChange={(value) =>
                      setFundData({
                        ...fundData,
                        capitalStatements: { ...fundData.capitalStatements, frequency: value },
                      })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="N/A" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="quarterly">Quarterly</SelectItem>
                      <SelectItem value="annually">Annually</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select
                    value={fundData.capitalStatements.timing}
                    onValueChange={(value) =>
                      setFundData({ ...fundData, capitalStatements: { ...fundData.capitalStatements, timing: value } })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="N/A" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="15-days">15 days after period end</SelectItem>
                      <SelectItem value="30-days">30 days after period end</SelectItem>
                      <SelectItem value="45-days">45 days after period end</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold">Upcoming Expected Documents</h3>
              <div className="space-y-2">
                {UPCOMING_DOCUMENTS.map((doc, index) => (
                  <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-sm">{doc.name}</span>
                    <span className="text-sm text-gray-500">Due: {doc.due}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )

      case 5:
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              {SETUP_STEPS.map((step, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className={`h-5 w-5 ${step.completed ? "text-green-600" : "text-gray-400"}`} />
                  <span className={`text-sm ${step.completed ? "text-gray-900" : "text-gray-500"}`}>{step.name}</span>
                </div>
              ))}
            </div>

            {isComplete && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-green-800">Setup complete!</p>
                  <p className="text-sm text-green-700">
                    We've sent a test email to verify the configuration. Your fund will start appearing in the
                    monitoring dashboard within 24 hours.
                  </p>
                </div>
              </div>
            )}
          </div>
        )

      default:
        return null
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-7xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="relative">
          <button
            onClick={() => onOpenChange(false)}
            className="absolute right-0 top-0 p-2 hover:bg-gray-100 rounded-full"
          >
            <X className="h-4 w-4" />
          </button>
          <DialogTitle className="text-xl font-semibold">Add New Fund</DialogTitle>
          <p className="text-sm text-gray-600">Set up automated document collection for your investment fund</p>
        </DialogHeader>

        {/* Progress Steps */}
        <div className="flex items-center justify-between mb-8 px-4">
          {STEPS.map((step, index) => (
            <div key={step.number} className="flex items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  currentStep === step.number
                    ? "bg-blue-600 text-white"
                    : currentStep > step.number
                      ? "bg-green-600 text-white"
                      : "bg-gray-200 text-gray-600"
                }`}
              >
                {currentStep > step.number ? <CheckCircle className="h-4 w-4" /> : step.number}
              </div>
              {index < STEPS.length - 1 && (
                <div className={`w-16 h-0.5 mx-2 ${currentStep > step.number ? "bg-green-600" : "bg-gray-200"}`} />
              )}
            </div>
          ))}
        </div>

        {/* Step Content */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold mb-2">{STEPS[currentStep - 1].title}</h2>
          <p className="text-sm text-gray-600 mb-6">{STEPS[currentStep - 1].description}</p>
          {renderStepContent()}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between pt-4 border-t">
          <div>
            {currentStep > 1 && (
              <Button variant="outline" onClick={handleBack}>
                Back
              </Button>
            )}
          </div>
          <div className="flex gap-2">
            {currentStep < 5 && (
              <>
                <Button variant="outline" onClick={handleSkip}>
                  Skip
                </Button>
                <Button onClick={handleNext}>Continue</Button>
              </>
            )}
            {currentStep === 5 && (
              <Button onClick={handleComplete} disabled={isComplete}>
                {isComplete ? "Setting up..." : "Complete Setup"}
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
