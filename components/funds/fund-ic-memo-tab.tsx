"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { FileText, Save, Send, Download } from "lucide-react"

interface FundICMemoTabProps {
  fundId: string
}

export function FundICMemoTab({ fundId }: FundICMemoTabProps) {
  const [recommendation, setRecommendation] = useState("proceed")
  const [investmentThesis, setInvestmentThesis] = useState("")

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Investment Committee Memo</CardTitle>
          <div className="flex items-center gap-3">
            <Badge className="bg-orange-100 text-orange-800">Status: Draft</Badge>
            <Button variant="outline" size="sm">
              <FileText className="h-4 w-4 mr-2" />
              Generate from Scoring
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h3 className="font-semibold text-gray-900 mb-3">Executive Summary</h3>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-700">
              Silverstone Capital V represents a compelling early-stage technology investment opportunity with a strong
              team track record and differentiated market approach. The fund targets $150M with a focus on enterprise
              SaaS and fintech sectors, demonstrating consistent performance metrics above peer averages with an 18.5%
              net IRR expectation.
            </p>
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-gray-900 mb-3">Investment Thesis</h3>
          <Textarea
            placeholder="Enter detailed investment thesis..."
            value={investmentThesis}
            onChange={(e) => setInvestmentThesis(e.target.value)}
            className="min-h-32"
          />
        </div>

        <div>
          <h3 className="font-semibold text-gray-900 mb-3">Risk Assessment</h3>
          <div className="bg-yellow-50 rounded-lg p-4">
            <p className="text-sm text-gray-700">
              Key risks include market concentration in enterprise software, potential economic downturn impact on
              early-stage valuations, and competitive pressure from larger funds in the same sector. Management fee
              structure at 2.0% is in line with market standards.
            </p>
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-gray-900 mb-3">Recommendation</h3>
          <RadioGroup value={recommendation} onValueChange={setRecommendation}>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="proceed" id="proceed" />
              <Label htmlFor="proceed" className="text-green-700 font-medium">
                Proceed
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="conditional" id="conditional" />
              <Label htmlFor="conditional" className="text-orange-700 font-medium">
                Conditional
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="pass" id="pass" />
              <Label htmlFor="pass" className="text-red-700 font-medium">
                Pass
              </Label>
            </div>
          </RadioGroup>
        </div>

        <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
          <Button variant="outline">
            <Save className="h-4 w-4 mr-2" />
            Save Draft
          </Button>
          <Button variant="outline">
            <Send className="h-4 w-4 mr-2" />
            Submit for Review
          </Button>
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Export PDF
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
