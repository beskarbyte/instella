import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, DollarSign, TrendingUp, FileText, Activity } from "lucide-react"

interface FundActivityProps {
  fundId: string
}

const activities = [
  {
    id: 1,
    type: "distribution",
    title: "Quarterly Distribution",
    description: "Q3 2024 distribution to LPs",
    amount: "$8.5M",
    date: "Oct 15, 2024",
    icon: DollarSign,
    status: "completed",
  },
  {
    id: 2,
    type: "investment",
    title: "Follow-on Investment",
    description: "Series C round in TechCorp Solutions",
    amount: "$12M",
    date: "Sep 28, 2024",
    icon: TrendingUp,
    status: "completed",
  },
  {
    id: 3,
    type: "valuation",
    title: "Portfolio Valuation",
    description: "Q3 2024 mark-to-market update",
    amount: "+5.2%",
    date: "Sep 30, 2024",
    icon: Calendar,
    status: "updated",
  },
  {
    id: 4,
    type: "document",
    title: "Quarterly Report",
    description: "Q3 2024 investor report published",
    amount: "",
    date: "Oct 5, 2024",
    icon: FileText,
    status: "published",
  },
  {
    id: 5,
    type: "exit",
    title: "Partial Exit",
    description: "Secondary sale of CloudTech shares",
    amount: "$5.2M",
    date: "Sep 15, 2024",
    icon: TrendingUp,
    status: "completed",
  },
]

const statusColors = {
  completed: "bg-green-100 text-green-800",
  updated: "bg-blue-100 text-blue-800",
  published: "bg-purple-100 text-purple-800",
  pending: "bg-yellow-100 text-yellow-800",
}

export function FundActivity({ fundId }: FundActivityProps) {
  return (
    <Card className="shadow-lg border-0 bg-white/90 backdrop-blur-sm h-fit">
      <CardHeader>
        <CardTitle className="brand-text font-serif text-xl flex items-center gap-2">
          <Activity className="h-5 w-5" />
          Recent Activity
        </CardTitle>
        <p className="text-sm text-[rgb(var(--text-secondary))]">Latest fund updates and transactions</p>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity, index) => (
            <div key={activity.id} className="relative">
              {/* Timeline line */}
              {index < activities.length - 1 && <div className="absolute left-6 top-12 w-0.5 h-8 bg-gray-200"></div>}

              <div className="flex items-start space-x-4 p-3 rounded-xl hover:bg-gray-50/80 transition-colors duration-200">
                <div className="brand-primary p-2.5 rounded-lg shadow-sm">
                  <activity.icon className="h-4 w-4 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-semibold brand-text">{activity.title}</h4>
                    <Badge className={statusColors[activity.status as keyof typeof statusColors]} variant="secondary">
                      {activity.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-[rgb(var(--text-secondary))] mb-2 leading-relaxed">
                    {activity.description}
                  </p>
                  <div className="flex items-center justify-between">
                    {activity.amount && (
                      <span className="text-sm font-semibold brand-text bg-gray-100 px-2 py-1 rounded">
                        {activity.amount}
                      </span>
                    )}
                    <span className="text-xs text-[rgb(var(--text-secondary))] font-medium">{activity.date}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
