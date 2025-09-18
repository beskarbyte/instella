"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CheckCircle, Clock, Upload, AlertCircle, FileText, ExternalLink, Download, Flag } from "lucide-react"

interface FundDocumentContentProps {
  fundId: string
}

export function FundDocumentContent({ fundId }: FundDocumentContentProps) {
  const [activeTab, setActiveTab] = useState("pitch-deck")

  const documentStatus = [
    { name: "Pitch Deck", status: "processed", confidence: 94, icon: CheckCircle, color: "text-gray-600" },
    { name: "DDQ Response", status: "processing", confidence: null, icon: Clock, color: "text-gray-500" },
    { name: "Financial Model", status: "uploaded", confidence: null, icon: Upload, color: "text-gray-500" },
    { name: "Track Record", status: "missing", confidence: null, icon: AlertCircle, color: "text-gray-400" },
  ]

  const extractedInsights = {
    keyMetrics: [
      { label: "Fund Size", value: "$1.5B Target", status: "confirmed" },
      { label: "Target Returns", value: "18-20% Net IRR", status: "confirmed" },
      { label: "GP Commitment", value: "$60M", status: "confirmed" },
    ],
    strategy: [
      "North America lower mid-market buyouts ($50M-$500M EV)",
      "Technology & Healthcare sector focus",
      "70%+ deals sourced outside broad auctions",
      "2-4 add-ons per platform on average",
    ],
    team: [
      "19 professionals across investment & operations",
      "Partners with 15-25 years experience",
      "11 Executive-in-Residence roles",
      "Former McKinsey, Salesforce, UHG backgrounds",
    ],
    trackRecord: [
      "Fund IV: $1.2B | DPI: 0.6x | TVPI: 2.3x | IRR: 19.1%",
      "$2.9B+ enterprise value created",
      "11 exits since 2018",
      "Average Gross MOIC: 2.8x",
    ],
    terms: [
      "2.0% management fee during investment period",
      "20% carry, European waterfall",
      "8% hurdle rate",
      "First close: $820M achieved",
    ],
    aiInsights: [
      "Strong focus on tech-enabled healthcare themes",
      "Emphasis on operational value creation vs financial eng.",
      "Consistent strategy across fund generations",
      "Above-market GP commitment ($60M vs ~$30M typical)",
    ],
    clarifications: [
      "Limited detail on ESG integration",
      "Exit environment assumptions for 2025-2030",
      "Succession planning for senior partners",
    ],
  }

  return (
    <div className="space-y-6">
      {/* Document Status Bar */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Document Processing Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {documentStatus.map((doc, index) => {
              const Icon = doc.icon
              return (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-gray-400" />
                    <span className="font-medium">{doc.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Icon className={`h-4 w-4 ${doc.color}`} />
                    <span className="text-sm text-gray-600">
                      {doc.status === "processed" && `Processed (Confidence: ${doc.confidence}%)`}
                      {doc.status === "processing" && "Processing..."}
                      {doc.status === "uploaded" && "Uploaded (Queued)"}
                      {doc.status === "missing" && "Missing"}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
          <div className="flex gap-2 mt-4">
            <Button variant="outline" size="sm">
              <Upload className="h-4 w-4 mr-2" />
              Upload New Document
            </Button>
            <Button variant="outline" size="sm">
              Processing Queue: 2 items
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Document Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="pitch-deck" className="flex items-center gap-2">
            Pitch Deck <CheckCircle className="h-4 w-4 text-gray-600" />
          </TabsTrigger>
          <TabsTrigger value="ddq-response">DDQ Response</TabsTrigger>
          <TabsTrigger value="financial-model">Financial Model</TabsTrigger>
          <TabsTrigger value="track-record">Track Record</TabsTrigger>
        </TabsList>

        <TabsContent value="pitch-deck" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Extracted Insights from: Silverstone_Capital_V_Pitch.pdf
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Key Metrics */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Key Metrics Extracted</h3>
                <div className="grid grid-cols-3 gap-4">
                  {extractedInsights.keyMetrics.map((metric, index) => (
                    <div key={index} className="p-4 bg-gray-50 rounded-lg">
                      <div className="font-medium text-gray-900">{metric.label}</div>
                      <div className="text-lg font-semibold text-gray-700">{metric.value}</div>
                      <div className="flex items-center gap-1 mt-1">
                        <CheckCircle className="h-4 w-4 text-gray-600" />
                        <span className="text-sm text-gray-600 capitalize">{metric.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Strategy Highlights */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Strategy Highlights</h3>
                <ul className="space-y-2">
                  {extractedInsights.strategy.map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-gray-400 mt-1">•</span>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Team Analysis */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Team Analysis</h3>
                <ul className="space-y-2">
                  {extractedInsights.team.map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-gray-400 mt-1">•</span>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Track Record Summary */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Track Record Summary</h3>
                <ul className="space-y-2">
                  {extractedInsights.trackRecord.map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-gray-400 mt-1">•</span>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Terms & Structure */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Terms & Structure</h3>
                <ul className="space-y-2">
                  {extractedInsights.terms.map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-gray-400 mt-1">•</span>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* AI-Detected Insights */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">AI-Detected Insights</h3>
                <ul className="space-y-2">
                  {extractedInsights.aiInsights.map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-gray-400 mt-1">•</span>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Areas Requiring Clarification */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Areas Requiring Clarification</h3>
                <ul className="space-y-2">
                  {extractedInsights.clarifications.map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-gray-400 mt-1">•</span>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Document Source References */}
          <Card className="mt-4">
            <CardHeader>
              <CardTitle className="text-lg">Document Source References</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-700">Page 2: Executive Summary → Key Metrics</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-700">Page 3: Why Silverstone V? → Strategy Highlights</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-700">Page 10: Track Record → Performance Data</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-700">Page 11: Leadership Team → Team Analysis</span>
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <Button variant="outline" size="sm">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  View Original
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Download PDF
                </Button>
                <Button variant="outline" size="sm">
                  <Flag className="h-4 w-4 mr-2" />
                  Flag for Review
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="ddq-response">
          <Card>
            <CardContent className="p-8 text-center">
              <Clock className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Processing DDQ Response</h3>
              <p className="text-gray-600">
                Document is currently being processed. Insights will appear here once extraction is complete.
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="financial-model">
          <Card>
            <CardContent className="p-8 text-center">
              <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Financial Model Uploaded</h3>
              <p className="text-gray-600">Document is queued for processing. Analysis will begin shortly.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="track-record">
          <Card>
            <CardContent className="p-8 text-center">
              <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Track Record Document Missing</h3>
              <p className="text-gray-600 mb-4">Please upload the track record document to continue evaluation.</p>
              <Button>
                <Upload className="h-4 w-4 mr-2" />
                Upload Track Record
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
