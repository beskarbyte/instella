import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FileText, Download, Eye, FolderOpen } from "lucide-react"

interface FundDocumentsProps {
  fundId: string
}

const documents = [
  {
    id: 1,
    name: "Q3 2024 Investor Report",
    type: "Quarterly Report",
    date: "Oct 5, 2024",
    size: "2.4 MB",
    status: "New",
    category: "reports",
  },
  {
    id: 2,
    name: "Annual Financial Statements 2023",
    type: "Financial Report",
    date: "Mar 15, 2024",
    size: "5.1 MB",
    status: "Updated",
    category: "financial",
  },
  {
    id: 3,
    name: "Portfolio Company Updates",
    type: "Portfolio Report",
    date: "Sep 30, 2024",
    size: "1.8 MB",
    status: "Recent",
    category: "portfolio",
  },
  {
    id: 4,
    name: "Capital Call Notice #8",
    type: "Capital Call",
    date: "Aug 22, 2024",
    size: "0.5 MB",
    status: "Completed",
    category: "legal",
  },
  {
    id: 5,
    name: "ESG Impact Report 2024",
    type: "ESG Report",
    date: "Jul 10, 2024",
    size: "3.2 MB",
    status: "Recent",
    category: "reports",
  },
]

const statusColors = {
  New: "bg-green-100 text-green-800",
  Updated: "bg-blue-100 text-blue-800",
  Recent: "bg-purple-100 text-purple-800",
  Completed: "bg-gray-100 text-gray-800",
}

const categoryIcons = {
  reports: FileText,
  financial: FileText,
  portfolio: FolderOpen,
  legal: FileText,
}

export function FundDocuments({ fundId }: FundDocumentsProps) {
  return (
    <Card className="shadow-lg border-0 bg-white/90 backdrop-blur-sm">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="brand-text font-serif text-xl flex items-center gap-2">
              <FolderOpen className="h-5 w-5" />
              Fund Documents
            </CardTitle>
            <p className="text-sm text-[rgb(var(--text-secondary))] mt-1">
              Reports, statements, and legal documents • {documents.length} files
            </p>
          </div>
          <Button variant="outline" className="brand-border bg-white/80 backdrop-blur-sm hover:bg-white">
            View All Documents
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {documents.map((doc) => {
            const IconComponent = categoryIcons[doc.category as keyof typeof categoryIcons] || FileText
            return (
              <div
                key={doc.id}
                className="group flex items-center justify-between p-4 rounded-xl border border-gray-100/50 hover:bg-gray-50/80 transition-all duration-200"
              >
                <div className="flex items-center space-x-4">
                  <div className="brand-primary p-2.5 rounded-lg shadow-sm group-hover:shadow-md transition-shadow">
                    <IconComponent className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold brand-text group-hover:text-blue-600 transition-colors">{doc.name}</h4>
                    <p className="text-sm text-[rgb(var(--text-secondary))] mt-1">
                      {doc.type} • {doc.date} • {doc.size}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Badge className={statusColors[doc.status as keyof typeof statusColors]} variant="secondary">
                    {doc.status}
                  </Badge>
                  <div className="flex items-center space-x-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-blue-50">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-green-50">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
