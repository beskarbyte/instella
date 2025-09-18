import { Card, CardContent } from "@/components/ui/card"

const sectorData = [
  {
    sector: "Technology",
    companies: 15,
    primaryMetric: "8.5x",
    metricLabel: "Avg EV/Revenue",
    vsPerformance: "+2.3x vs peers",
    trend: "up",
  },
  {
    sector: "Healthcare",
    companies: 8,
    primaryMetric: "18.2x",
    metricLabel: "Avg EV/EBITDA",
    vsPerformance: "+3.1x vs peers",
    trend: "up",
  },
  {
    sector: "Consumer",
    companies: 12,
    primaryMetric: "24.5%",
    metricLabel: "Revenue Growth (LTM)",
    vsPerformance: "+6.3pp vs peers",
    trend: "up",
  },
  {
    sector: "Real Estate",
    companies: 5,
    primaryMetric: "6.8%",
    metricLabel: "Avg Cap Rate",
    vsPerformance: "-0.5pp vs peers",
    trend: "down",
  },
  {
    sector: "Financial Services",
    companies: 4,
    primaryMetric: "1.8x",
    metricLabel: "Price/Book Value",
    vsPerformance: "+0.4x vs peers",
    trend: "up",
  },
  {
    sector: "Energy",
    companies: 3,
    primaryMetric: "12.4x",
    metricLabel: "EV/EBITDA",
    vsPerformance: "+1.8x vs peers",
    trend: "up",
  },
]

export function SectorOverviewCards() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Sector Performance Overview</h2>
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-green-600 rounded-full"></div>
            <span>Outperforming</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-red-600 rounded-full"></div>
            <span>Underperforming</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sectorData.map((sector) => (
          <Card
            key={sector.sector}
            className="bg-white border border-gray-200 hover:shadow-md transition-all duration-200 cursor-pointer group"
          >
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">{sector.sector}</h3>
                  <p className="text-sm text-gray-600">{sector.companies} companies</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-gray-100 border border-gray-200 flex items-center justify-center group-hover:bg-gray-200 transition-colors">
                  <div className="w-6 h-6 bg-gray-400 rounded-lg"></div>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">{sector.primaryMetric}</div>
                  <div className="text-sm text-gray-600">{sector.metricLabel}</div>
                </div>

                <div
                  className={`flex items-center space-x-2 text-sm font-medium ${
                    sector.trend === "up" ? "text-green-600" : "text-red-600"
                  }`}
                >
                  <svg
                    className={`w-4 h-4 ${sector.trend === "up" ? "text-green-600" : "text-red-600"}`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    {sector.trend === "up" ? (
                      <path
                        fillRule="evenodd"
                        d="M3.293 9.707a1 1 0 010-1.414l6-6a1 1 0 011.414 0l6 6a1 1 0 01-1.414 1.414L11 5.414V17a1 1 0 01-2 0V5.414L4.707 9.707a1 1 0 01-1.414 0z"
                        clipRule="evenodd"
                      />
                    ) : (
                      <path
                        fillRule="evenodd"
                        d="M16.707 10.293a1 1 0 010 1.414l-6 6a1 1 0 01-1.414 0l-6-6a1 1 0 011.414-1.414L9 14.586V3a1 1 0 012 0v11.586l4.293-4.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    )}
                  </svg>
                  <span>{sector.vsPerformance}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
