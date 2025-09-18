"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { TrendingUp, TrendingDown, ArrowRight } from "lucide-react"
import { AddFundModal } from "./add-fund-modal"
import { useState } from "react"

const funds = [
  {
    id: "techgrowth-iii",
    name: "TechGrowth Fund III",
    vintage: "2021",
    strategy: "Growth Equity",
    committed: "$250M",
    deployed: "$180M",
    nav: "$312M",
    irr: 24.5,
    multiple: 2.8,
    status: "Active",
    companies: 12,
  },
  {
    id: "healthcare-ventures",
    name: "Healthcare Ventures",
    vintage: "2020",
    strategy: "Venture Capital",
    committed: "$150M",
    deployed: "$145M",
    nav: "$198M",
    irr: 21.2,
    multiple: 2.4,
    status: "Active",
    companies: 18,
  },
  {
    id: "saas-growth",
    name: "SaaS Growth Fund",
    vintage: "2022",
    strategy: "Growth Equity",
    committed: "$300M",
    deployed: "$220M",
    nav: "$285M",
    irr: 19.8,
    multiple: 2.1,
    status: "Active",
    companies: 15,
  },
  {
    id: "fintech-opportunities",
    name: "Fintech Opportunities",
    vintage: "2021",
    strategy: "Venture Capital",
    committed: "$200M",
    deployed: "$190M",
    nav: "$245M",
    irr: 18.9,
    multiple: 2.0,
    status: "Active",
    companies: 22,
  },
  {
    id: "consumer-brands",
    name: "Consumer Brands Fund",
    vintage: "2020",
    strategy: "Buyout",
    committed: "$400M",
    deployed: "$380M",
    nav: "$456M",
    irr: 16.7,
    multiple: 1.8,
    status: "Active",
    companies: 8,
  },
  {
    id: "real-estate-core",
    name: "Real Estate Core",
    vintage: "2019",
    strategy: "Real Estate",
    committed: "$500M",
    deployed: "$500M",
    nav: "$625M",
    irr: 15.2,
    multiple: 1.6,
    status: "Harvesting",
    companies: 6,
  },
]

const strategyColors = {
  "Growth Equity": "bg-blue-100 text-blue-800",
  "Venture Capital": "bg-purple-100 text-purple-800",
  Buyout: "bg-green-100 text-green-800",
  "Real Estate": "bg-orange-100 text-orange-800",
}

const statusColors = {
  Active: "bg-green-100 text-green-800",
  Harvesting: "bg-yellow-100 text-yellow-800",
  Closed: "bg-gray-100 text-gray-800",
}

export function FundsList() {
  const [isAddFundModalOpen, setIsAddFundModalOpen] = useState(false)

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold brand-text font-serif">All Funds</h2>
        <Button variant="outline" className="brand-border bg-transparent" onClick={() => setIsAddFundModalOpen(true)}>
          Add New Fund
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {funds.map((fund) => (
          <Card key={fund.id} className="card-shadow hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg brand-text font-serif">{fund.name}</CardTitle>
                  <p className="text-sm text-[rgb(var(--text-secondary))] mt-1">
                    {fund.vintage} • {fund.companies} companies
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  <Badge className={strategyColors[fund.strategy as keyof typeof strategyColors]}>
                    {fund.strategy}
                  </Badge>
                  <Badge className={statusColors[fund.status as keyof typeof statusColors]}>{fund.status}</Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Financial Metrics */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-[rgb(var(--text-secondary))]">Committed</p>
                  <p className="font-semibold brand-text">{fund.committed}</p>
                </div>
                <div>
                  <p className="text-xs text-[rgb(var(--text-secondary))]">Current NAV</p>
                  <p className="font-semibold brand-text">{fund.nav}</p>
                </div>
              </div>

              {/* Performance Metrics */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-[rgb(var(--text-secondary))]">IRR</p>
                  <div className="flex items-center">
                    <p className="font-semibold brand-text">{fund.irr}%</p>
                    {fund.irr > 18 ? (
                      <TrendingUp className="h-3 w-3 text-green-600 ml-1" />
                    ) : (
                      <TrendingDown className="h-3 w-3 text-red-600 ml-1" />
                    )}
                  </div>
                </div>
                <div>
                  <p className="text-xs text-[rgb(var(--text-secondary))]">Multiple</p>
                  <p className="font-semibold brand-text">{fund.multiple}x</p>
                </div>
              </div>

              {/* Deployment Progress */}
              <div>
                <div className="flex justify-between text-xs text-[rgb(var(--text-secondary))] mb-1">
                  <span>Deployed</span>
                  <span>
                    {Math.round(
                      (Number.parseFloat(fund.deployed.replace("$", "").replace("M", "")) /
                        Number.parseFloat(fund.committed.replace("$", "").replace("M", ""))) *
                        100,
                    )}
                    %
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="brand-primary h-2 rounded-full"
                    style={{
                      width: `${Math.round((Number.parseFloat(fund.deployed.replace("$", "").replace("M", "")) / Number.parseFloat(fund.committed.replace("$", "").replace("M", ""))) * 100)}%`,
                    }}
                  ></div>
                </div>
              </div>

              {/* View Details Button */}
              <Link href={`/funds/${fund.id}`}>
                <Button
                  variant="outline"
                  className="w-full brand-border hover:brand-primary hover:text-white bg-transparent"
                >
                  View Details
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>

      <AddFundModal open={isAddFundModalOpen} onOpenChange={setIsAddFundModalOpen} />
    </div>
  )
}
