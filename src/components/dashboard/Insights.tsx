import { useMemo } from "react"
import { useFinanceStore } from "../../store/useFinanceStore"
import { Card, CardContent, CardHeader, CardTitle } from "../ui/Card"
import { TrendingUp, Target, Zap, Activity } from "lucide-react"

export function Insights() {
  const transactions = useFinanceStore((state) => state.transactions)

  const insights = useMemo(() => {
    if (transactions.length === 0) return []

    const expenses = transactions.filter(t => t.type === 'expense')
    
    // Highest spending category
    const grouped = expenses.reduce((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + curr.amount
      return acc
    }, {} as Record<string, number>)

    let highestCategory = 'N/A'
    let highestAmount = 0
    for (const [key, value] of Object.entries(grouped)) {
      if (value > highestAmount) {
        highestAmount = value
        highestCategory = key
      }
    }

    // Monthly Comparison logic (approximate using last 30 days vs prev 30 days)
    const now = new Date()
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
    const sixtyDaysAgo = new Date(now.getTime() - 60 * 24 * 60 * 60 * 1000)

    const thisMonthExpenses = expenses
      .filter(t => new Date(t.date) >= thirtyDaysAgo)
      .reduce((a, b) => a + b.amount, 0)
      
    const lastMonthExpenses = expenses
      .filter(t => {
        const d = new Date(t.date)
        return d >= sixtyDaysAgo && d < thirtyDaysAgo
      })
      .reduce((a, b) => a + b.amount, 0)

    let expenseTrend = 0
    if (lastMonthExpenses > 0) {
      expenseTrend = ((thisMonthExpenses - lastMonthExpenses) / lastMonthExpenses) * 100
    }

    const isGoodTrend = expenseTrend <= 0

    return [
      {
        title: "Top Spending",
        value: highestCategory,
        subtitle: `Highest expense category`,
        icon: TrendingUp,
        color: "text-rose-500",
        bg: "bg-rose-500/10"
      },
      {
        title: "Monthly Trend",
        value: `${Math.abs(Math.round(expenseTrend))}%`,
        subtitle: expenseTrend > 0 ? "More spending vs last month" : "Less spending vs last month",
        icon: Activity,
        color: isGoodTrend ? "text-green-500" : "text-amber-500",
        bg: isGoodTrend ? "bg-green-500/10" : "bg-amber-500/10"
      },
      {
        title: "Total Transactions",
        value: transactions.length.toString(),
        subtitle: "Recorded in database",
        icon: Target,
        color: "text-blue-500",
        bg: "bg-blue-500/10"
      },
      {
        title: "Smart Insight",
        value: isGoodTrend ? "On Track" : "Caution",
        subtitle: isGoodTrend ? "Your spending is healthy" : "Watch your expenses",
        icon: Zap,
        color: isGoodTrend ? "text-indigo-500" : "text-orange-500",
        bg: isGoodTrend ? "bg-indigo-500/10" : "bg-orange-500/10"
      }
    ]
  }, [transactions])

  if (insights.length === 0) return null;

  return (
    <Card className="col-span-4 lg:col-span-2">
      <CardHeader>
        <CardTitle>AI Insights</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {insights.map((insight, i) => {
          const Icon = insight.icon;
          return (
            <div key={i} className="flex items-center gap-4 border p-3 rounded-lg bg-background hover:shadow-sm transition-shadow duration-300">
              <div className={`p-2 rounded-full ${insight.bg}`}>
                <Icon className={`w-5 h-5 ${insight.color}`} />
              </div>
              <div className="flex-1 overflow-hidden">
                <p className="text-sm font-medium text-foreground">{insight.title}</p>
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2">
                  <h4 className="text-lg font-bold">{insight.value}</h4>
                  <span className="text-xs text-muted-foreground truncate">{insight.subtitle}</span>
                </div>
              </div>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
