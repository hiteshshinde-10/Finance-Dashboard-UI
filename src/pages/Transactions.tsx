import { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Search, Download, Trash2, Edit, Plus, ChevronLeft, ChevronRight } from "lucide-react"
import { useFinanceStore } from "../store/useFinanceStore"
import { Card, CardContent } from "../components/ui/Card"
import { Button } from "../components/ui/Button"
import { Input } from "../components/ui/Input"
import { Badge } from "../components/ui/Badge"
import { TransactionModal } from "../components/transactions/TransactionModal"
import { formatCurrency, downloadCSV } from "../utils"
import { format, parseISO } from "date-fns"
import { toast } from "sonner"
import { Skeleton } from "../components/ui/Skeleton"

export function Transactions() {
  const { transactions, role, deleteTransaction } = useFinanceStore()
  
  const [search, setSearch] = useState("")
  const [filterType, setFilterType] = useState("all")
  const [filterCategory, setFilterCategory] = useState("all")
  const [sortBy, setSortBy] = useState<"date" | "amount">("date")
  const [modalOpen, setModalOpen] = useState(false)
  const [editItem, setEditItem] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Simulate network fetch for SaaS feel
  useMemo(() => {
    const timer = setTimeout(() => setIsLoading(false), 800)
    return () => clearTimeout(timer)
  }, [])

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1)
  const pageSize = 6

  const filteredTransactions = useMemo(() => {
    let result = [...transactions]
    
    if (search) {
      result = result.filter(t => t.description.toLowerCase().includes(search.toLowerCase()))
    }
    
    if (filterType !== "all") {
      result = result.filter(t => t.type === filterType)
    }

    if (filterCategory !== "all") {
      result = result.filter(t => t.category === filterCategory)
    }

    result.sort((a, b) => {
      if (sortBy === "amount") return b.amount - a.amount
      return new Date(b.date).getTime() - new Date(a.date).getTime()
    })
    
    return result
  }, [transactions, search, filterType, filterCategory, sortBy])

  // Pagination Logic
  const totalPages = Math.ceil(filteredTransactions.length / pageSize) || 1
  const paginatedTransactions = useMemo(() => {
    const start = (currentPage - 1) * pageSize
    return filteredTransactions.slice(start, start + pageSize)
  }, [filteredTransactions, currentPage])

  // Reset page to 1 when filters change
  useMemo(() => { setCurrentPage(1) }, [search, filterType, filterCategory, sortBy])

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this transaction?")) {
      deleteTransaction(id)
      toast.success("Transaction deleted")
    }
  }

  const exportData = () => {
    if (filteredTransactions.length === 0) return toast.error("No data to export")
    downloadCSV(filteredTransactions, "transactions.csv")
    toast.success("CSV exported successfully")
  }

  const categories = ['Housing', 'Food', 'Transportation', 'Entertainment', 'Shopping', 'Salary', 'Investment', 'Other']

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Transactions</h1>
          <p className="text-muted-foreground">Manage your incoming and outgoing funds.</p>
        </div>
        
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Button variant="outline" onClick={exportData} className="w-full sm:w-auto">
            <Download className="w-4 h-4 mr-2" />
            CSV
          </Button>
          {role === 'admin' && (
            <Button onClick={() => { setEditItem(null); setModalOpen(true) }} className="w-full sm:w-auto">
              <Plus className="w-4 h-4 mr-2" />
              Add New
            </Button>
          )}
        </div>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="flex flex-col md:flex-row md:items-center gap-4 p-4 border-b">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search transactions..." 
                className="pl-9 w-full"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="flex flex-wrap gap-2 w-full md:w-auto">
              <select 
                className="flex h-10 w-full sm:w-[120px] rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-all"
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
              >
                <option value="all">All Types</option>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>

              <select 
                className="flex h-10 w-full sm:w-[130px] rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-all"
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
              >
                <option value="all">All Categories</option>
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>

              <select 
                className="flex h-10 w-full sm:w-[130px] rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-all"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
              >
                <option value="date">Sort: Date</option>
                <option value="amount">Sort: Amount</option>
              </select>
            </div>
          </div>
          
          <div className="overflow-x-auto min-h-[400px] max-h-[600px] custom-scrollbar">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-muted-foreground bg-secondary/90 uppercase border-b sticky top-0 z-10 backdrop-blur-sm">
                <tr>
                  <th className="px-6 py-4 font-medium">Date</th>
                  <th className="px-6 py-4 font-medium">Description</th>
                  <th className="px-6 py-4 font-medium">Category</th>
                  <th className="px-6 py-4 font-medium text-right">Amount</th>
                  {role === 'admin' && <th className="px-6 py-4 font-medium text-right">Actions</th>}
                </tr>
              </thead>
              <motion.tbody 
                 layout 
                 className="divide-y divide-border"
              >
                <AnimatePresence mode="popLayout">
                  {isLoading ? (
                    Array.from({ length: 6 }).map((_, i) => (
                      <tr key={`skel-${i}`} className="border-b">
                        <td className="px-6 py-4"><Skeleton className="h-5 w-24" /></td>
                        <td className="px-6 py-4"><Skeleton className="h-5 w-48" /></td>
                        <td className="px-6 py-4"><Skeleton className="h-6 w-20 rounded-full" /></td>
                        <td className="px-6 py-4 flex justify-end"><Skeleton className="h-5 w-16" /></td>
                        {role === 'admin' && <td className="px-6 py-4"><div className="flex gap-2 justify-end"><Skeleton className="h-6 w-6" /><Skeleton className="h-6 w-6" /></div></td>}
                      </tr>
                    ))
                  ) : paginatedTransactions.length === 0 ? (
                    <motion.tr 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <td colSpan={5} className="text-center py-12 text-muted-foreground">
                        <div className="flex flex-col items-center justify-center space-y-3">
                          <Search className="w-8 h-8 opacity-20" />
                          <p>No transactions match your criteria.</p>
                        </div>
                      </td>
                    </motion.tr>
                  ) : (
                    paginatedTransactions.map((tx, idx) => (
                      <motion.tr 
                        layout
                        key={tx.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.2, delay: idx * 0.05 }}
                        className="hover:bg-muted/50 transition-colors group"
                      >
                        <td className="px-6 py-4 whitespace-nowrap">
                          {format(parseISO(tx.date), 'dd MMM yyyy')}
                        </td>
                        <td className="px-6 py-4 font-medium text-foreground">
                          {tx.description}
                        </td>
                        <td className="px-6 py-4">
                          <Badge variant="secondary">{tx.category}</Badge>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <span className={tx.type === 'income' ? 'text-green-600 dark:text-green-400 font-medium' : 'text-rose-600 dark:text-rose-400 font-medium'}>
                            {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                          </span>
                        </td>
                        {role === 'admin' && (
                          <td className="px-6 py-4 text-right">
                            <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                              <button 
                                onClick={() => { setEditItem(tx); setModalOpen(true); }}
                                className="text-muted-foreground hover:text-primary transition-colors p-1"
                              >
                                <Edit className="w-4 h-4" />
                              </button>
                              <button 
                                onClick={() => handleDelete(tx.id)}
                                className="text-muted-foreground hover:text-destructive transition-colors p-1"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        )}
                      </motion.tr>
                    ))
                  )}
                </AnimatePresence>
              </motion.tbody>
            </table>
          </div>

          <div className="flex items-center justify-between border-t p-4 bg-secondary/20">
            <div className="text-sm text-muted-foreground">
              Showing {filteredTransactions.length === 0 ? 0 : (currentPage - 1) * pageSize + 1} to {Math.min(currentPage * pageSize, filteredTransactions.length)} of {filteredTransactions.length}
            </div>
            <div className="flex items-center gap-2">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeft className="w-4 h-4 mr-1" /> Prev
              </Button>
              <div className="text-sm font-medium px-2">
                {currentPage} / {totalPages}
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
              >
                Next <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <TransactionModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        transactionToEdit={editItem}
      />
    </motion.div>
  )
}
