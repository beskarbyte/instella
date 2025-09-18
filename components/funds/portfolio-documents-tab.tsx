"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { FileText, Download, Eye, Calendar, User, AlertCircle } from "lucide-react"

interface PortfolioDocumentsTabProps {
  fundId: string
}

export function PortfolioDocumentsTab({ fundId }: PortfolioDocumentsTabProps) {
  const documentCategories = [
    {
      title: "Quarterly Reports",
      documents: [
        {
          name: "Q3 2024 Quarterly Report",
          type: "PDF",
          size: "2.4 MB",
          date: "2024-10-15",
          status: "Current",
          author: "TechGrowth Partners",
        },
        {
          name: "Q2 2024 Quarterly Report",
          type: "PDF",
          size: "2.1 MB",
          date: "2024-07-15",
          status: "Archived",
          author: "TechGrowth Partners",
        },
        {
          name: "Q1 2024 Quarterly Report",
          type: "PDF",
          size: "1.9 MB",
          date: "2024-04-15",
          status: "Archived",
          author: "TechGrowth Partners",
        },
      ],
    },
    {
      title: "Annual Reports",
      documents: [
        {
          name: "2023 Annual Report",
          type: "PDF",
          size: "8.7 MB",
          date: "2024-03-31",
          status: "Current",
          author: "TechGrowth Partners",
        },
        {
          name: "2022 Annual Report",
          type: "PDF",
          size: "7.2 MB",
          date: "2023-03-31",
          status: "Archived",
          author: "TechGrowth Partners",
        },
      ],
    },
    {
      title: "Legal & Compliance",
      documents: [
        {
          name: "Limited Partnership Agreement",
          type: "PDF",
          size: "1.2 MB",
          date: "2020-01-15",
          status: "Active",
          author: "Legal Counsel",
        },
        {
          name: "Side Letter Agreements",
          type: "PDF",
          size: "856 KB",
          date: "2020-02-01",
          status: "Active",
          author: "Legal Counsel",
        },
        {
          name: "Compliance Certificate Q3 2024",
          type: "PDF",
          size: "324 KB",
          date: "2024-10-01",
          status: "Current",
          author: "Compliance Team",
        },
      ],
    },
    {
      title: "Portfolio Updates",
      documents: [
        {
          name: "Portfolio Company Performance Summary",
          type: "Excel",
          size: "1.8 MB",
          date: "2024-10-20",
          status: "Current",
          author: "Portfolio Team",
        },
        {
          name: "Exit Pipeline Analysis",
          type: "PowerPoint",
          size: "4.2 MB",
          date: "2024-09-30",
          status: "Current",
          author: "Investment Team",
        },
        {
          name: "New Investment Opportunities",
          type: "PDF",
          size: "2.1 MB",
          date: "2024-10-10",
          status: "Current",
          author: "Investment Team",
        },
      ],
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Current":
        return "bg-green-100 text-green-800"
      case "Active":
        return "bg-blue-100 text-blue-800"
      case "Archived":
        return "bg-gray-100 text-gray-600"
      default:
        return "bg-gray-100 text-gray-600"
    }
  }

  return (
    <div className="space-y-6">
      {/* Document Categories */}
      {documentCategories.map((category, categoryIndex) => (
        <Card key={categoryIndex} className="border border-gray-200">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-semibold text-[#35344B] flex items-center gap-2">
              <FileText className="h-5 w-5" />
              {category.title}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {category.documents.map((doc, docIndex) => (
                <div
                  key={docIndex}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-100"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-white rounded-lg border border-gray-200">
                      <FileText className="h-4 w-4 text-gray-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">{doc.name}</h4>
                      <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {new Date(doc.date).toLocaleDateString()}
                        </span>
                        <span className="flex items-center gap-1">
                          <User className="h-3 w-3" />
                          {doc.author}
                        </span>
                        <span>
                          {doc.type} • {doc.size}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge className={getStatusColor(doc.status)}>{doc.status}</Badge>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="h-8 w-8 p-0 bg-transparent">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm" className="h-8 w-8 p-0 bg-transparent">
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}

      {/* Document Summary */}
      <Card className="border border-gray-200 bg-blue-50">
        <CardContent className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <AlertCircle className="h-5 w-5 text-blue-600" />
            <h3 className="font-semibold text-blue-900">Document Access Summary</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <span className="font-medium text-blue-900">Total Documents:</span>
              <span className="ml-2 text-blue-700">12 files</span>
            </div>
            <div>
              <span className="font-medium text-blue-900">Last Updated:</span>
              <span className="ml-2 text-blue-700">October 20, 2024</span>
            </div>
            <div>
              <span className="font-medium text-blue-900">Next Report Due:</span>
              <span className="ml-2 text-blue-700">Q4 2024 (Jan 15, 2025)</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
