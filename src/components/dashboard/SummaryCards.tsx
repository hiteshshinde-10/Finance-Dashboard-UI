import { useEffect, useState } from "react"
import { useFinanceStore } from "../../store/useFinanceStore"
import { Card, CardContent, CardHeader, CardTitle } from "../ui/Card"
import { formatCurrency } from "../../utils"
import { ArrowDownRight, ArrowUpRight, Wallet } from "lucide-react"
import { motion, useSpring } from "framer-motion"

function AnimatedNumber({ value }: { value: number }) {
  const springValue = useSpring(0, { bounce: 0, duration: 1000 })
  const [displayValue, setDisplayValue] = useState(formatCurrency(0))

  useEffect(() => {
    springValue.set(value)
  }, [value, springValue])

  useEffect(() => {
    return springValue.on("change", (latest) => {
      setDisplayValue(formatCurrency(latest))
    })
  }, [springValue])

  return <span>{displayValue}</span>
}

export function SummaryCards() {
  const transactions = useFinanceStore((state) => state.transactions)

  // Ensure absolutely no negative underlying amounts
  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((acc, curr) => acc + Math.abs(curr.amount), 0)

  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, curr) => acc + Math.abs(curr.amount), 0)

  const balance = totalIncome - totalExpense

  const containerVars = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  }

  const itemVars = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } }
  }

  return (
    <motion.div 
      variants={containerVars}
      initial="hidden"
      animate="show"
      className="grid gap-4 md:grid-cols-3"
    >
      <motion.div variants={itemVars} whileHover={{ scale: 1.02 }} transition={{ type: "spring" as const, stiffness: 400, damping: 10 }}>
        <Card className="shadow-soft hover:shadow-medium transition-shadow duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Balance</CardTitle>
            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
              <Wallet className="h-4 w-4 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold"><AnimatedNumber value={balance} /></div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div variants={itemVars} whileHover={{ scale: 1.02 }} transition={{ type: "spring" as const, stiffness: 400, damping: 10 }}>
        <Card className="shadow-soft hover:shadow-medium transition-shadow duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Income</CardTitle>
            <div className="h-8 w-8 rounded-full bg-green-500/10 flex items-center justify-center">
              <ArrowUpRight className="h-4 w-4 text-green-600 dark:text-green-400" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold"><AnimatedNumber value={totalIncome} /></div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div variants={itemVars} whileHover={{ scale: 1.02 }} transition={{ type: "spring" as const, stiffness: 400, damping: 10 }}>
        <Card className="shadow-soft hover:shadow-medium transition-shadow duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Expenses</CardTitle>
            <div className="h-8 w-8 rounded-full bg-red-500/10 flex items-center justify-center">
              <ArrowDownRight className="h-4 w-4 text-red-600 dark:text-red-400" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold"><AnimatedNumber value={totalExpense} /></div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}
