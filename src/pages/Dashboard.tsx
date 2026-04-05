import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { SummaryCards } from "../components/dashboard/SummaryCards"
import { BalanceChart } from "../components/dashboard/BalanceChart"
import { ExpenseChart } from "../components/dashboard/ExpenseChart"
import { Insights } from "../components/dashboard/Insights"
import { Skeleton } from "../components/ui/Skeleton"

export function Dashboard() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate network fetch for SaaS loading skeletons
    const timer = setTimeout(() => setIsLoading(false), 800)
    return () => clearTimeout(timer)
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Overview</h1>
        <p className="text-muted-foreground">Here's your financial summary.</p>
      </div>

      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div
            key="dashboard-skeletons"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-6"
          >
            {/* Top Cards Skeleton */}
            <div className="grid gap-4 md:grid-cols-3">
              <Skeleton className="h-32 w-full rounded-xl" />
              <Skeleton className="h-32 w-full rounded-xl" />
              <Skeleton className="h-32 w-full rounded-xl" />
            </div>

            {/* Bottom Grid Skeleton */}
            <div className="grid gap-4 md:grid-cols-4 lg:grid-cols-7">
              <Skeleton className="h-[400px] w-full rounded-xl col-span-4 lg:col-span-3" />
              <Skeleton className="h-[400px] w-full rounded-xl col-span-4 lg:col-span-2" />
              <Skeleton className="h-[400px] w-full rounded-xl col-span-4 lg:col-span-2" />
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="dashboard-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <SummaryCards />
            <div className="grid gap-4 md:grid-cols-4 lg:grid-cols-7">
              <BalanceChart />
              <ExpenseChart />
              <Insights />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
