import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ExternalLink, Share, Download } from "lucide-react"
import Link from "next/link"

interface CompanyHeaderProps {
  companyId: string
}

// Mock company data - in real app this would come from API
const getCompanyData = (companyId: string) => {
  const companies: Record<string, any> = {
    "techcorp-solutions": {
      name: "TechCorp Solutions",
      sector: "Enterprise Software",
      stage: "Series C",
      fund: "TechGrowth Fund III",
      website: "https://techcorp.com",
      founded: "2019",
      headquarters: "San Francisco, CA",
      employees: 280,
      ceo: "Sarah Johnson",
      description: "Leading provider of enterprise workflow automation software serving Fortune 500 companies.",
      logo: "/placeholder.svg?height=60&width=60",
    },
  }
  return companies[companyId] || companies["techcorp-solutions"]
}

export function CompanyHeader({ companyId }: CompanyHeaderProps) {
  const company = getCompanyData(companyId)

  return (
    <div className="space-y-4">
      {/* Breadcrumb */}
      <div className="flex items-center space-x-2 text-sm">
        <Link href="/portfolio" className="text-[rgb(var(--text-secondary))] hover:brand-text">
          <ArrowLeft className="h-4 w-4 inline mr-1" />
          Back to Portfolio
        </Link>
      </div>

      {/* Company Header */}
      <Card className="card-shadow">
        <CardContent className="p-6">
          <div className="flex items-start justify-between">
            <div className="flex items-start space-x-4">
              <img src={company.logo || "/placeholder.svg"} alt={company.name} className="h-16 w-16 rounded-lg" />
              <div className="space-y-3">
                <div>
                  <h1 className="text-3xl font-bold brand-text font-serif">{company.name}</h1>
                  <p className="text-[rgb(var(--text-secondary))] mt-1">{company.description}</p>
                </div>

                <div className="flex items-center space-x-4">
                  <Badge className="bg-blue-100 text-blue-800">{company.sector}</Badge>
                  <Badge className="bg-green-100 text-green-800">{company.stage}</Badge>
                  <span className="text-sm text-[rgb(var(--text-secondary))]">
                    Founded {company.founded} • {company.employees} employees
                  </span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-4">
                  <div>
                    <p className="text-sm text-[rgb(var(--text-secondary))]">Fund</p>
                    <p className="font-medium brand-text">{company.fund}</p>
                  </div>
                  <div>
                    <p className="text-sm text-[rgb(var(--text-secondary))]">CEO</p>
                    <p className="font-medium brand-text">{company.ceo}</p>
                  </div>
                  <div>
                    <p className="text-sm text-[rgb(var(--text-secondary))]">Headquarters</p>
                    <p className="font-medium brand-text">{company.headquarters}</p>
                  </div>
                  <div>
                    <p className="text-sm text-[rgb(var(--text-secondary))]">Website</p>
                    <a
                      href={company.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium brand-text hover:underline flex items-center"
                    >
                      Visit Site
                      <ExternalLink className="h-3 w-3 ml-1" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex space-x-2">
              <Button variant="outline" size="icon">
                <Share className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon">
                <Download className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
