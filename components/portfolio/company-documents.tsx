import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FileText, Download, Eye } from "lucide-react"

interface CompanyDocumentsProps {
  companyId: string
}

const documents = [
  {
    id: 1,
    name: "Q3 2024 Board Deck",
    type: "Board Materials",
    date: "Oct 15, 2024",
    size: "3.2 MB",
    status: "New",
  },
  {
    id: 2,
    name: "Financial Statements Q3",
    type: "Financials",
    date: "Oct 10, 2024",
    size: "1.8 MB",
    status: "Updated",
  },
  {
    id: 3,
    name: "Product Roadmap 2025",
    type: "Strategy",
    date: "Sep 28, 2024",
    size: "2.1 MB",
    status: "Recent",
  },
  {
    id: 4,
    name: "Series C Term Sheet",
    type: "Legal",
    date: "Sep 15, 2024",
    size: "0.8 MB",
    status: "Signed",
  },
]

const statusColors = {
  New: "bg-green-100 text-green-800",
  Updated: "bg-blue-100 text-blue-800",
  Recent: "bg-purple-100 text-purple-800",
  Signed: "bg-gray-100 text-gray-800",
}

export function CompanyDocuments({ companyId }: CompanyDocumentsProps) {
  return (
    <Card className="card-shadow">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="brand-text font-serif">Company Documents</CardTitle>
            <p className="text-sm text-[rgb(var(--text-secondary))] mt-1">
              Board materials, financials, and legal docs
            </p>
          </div>
          <Button variant="outline" className="brand-border bg-transparent">
            View All
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {documents.map((doc) => (
            <div key={doc.id} className="flex items-center justify-between p-3 surface-bg rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="brand-primary p-2 rounded-lg">
                  <FileText className="h-4 w-4 text-white" />
                </div>
                <div>
                  <h4 className="font-medium brand-text">{doc.name}</h4>
                  <p className="text-sm text-[rgb(var(--text-secondary))]">
                    {doc.type} • {doc.date} • {doc.size}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Badge className={statusColors[doc.status as keyof typeof statusColors]}>{doc.status}</Badge>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Eye className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Download className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
