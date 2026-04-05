import { useState, useEffect } from "react"
import { useFinanceStore } from "../../store/useFinanceStore"
import { Modal } from "../ui/Modal"
import { Button } from "../ui/Button"
import { Input } from "../ui/Input"
import { TransactionType, Category } from "../../types"
import { toast } from "sonner"

interface Props {
  isOpen: boolean
  onClose: () => void
  transactionToEdit?: any // optional, for editing
}

export function TransactionModal({ isOpen, onClose, transactionToEdit }: Props) {
  const { addTransaction, updateTransaction } = useFinanceStore()
  
  const [description, setDescription] = useState("")
  const [amount, setAmount] = useState("")
  const [category, setCategory] = useState<Category>("Other")
  const [type, setType] = useState<TransactionType>("expense")
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])

  useEffect(() => {
    if (transactionToEdit) {
      setDescription(transactionToEdit.description)
      setAmount(transactionToEdit.amount.toString())
      setCategory(transactionToEdit.category)
      setType(transactionToEdit.type)
      setDate(transactionToEdit.date.split('T')[0])
    } else {
      setDescription("")
      setAmount("")
      setCategory("Other")
      setType("expense")
      setDate(new Date().toISOString().split('T')[0])
    }
  }, [transactionToEdit, isOpen])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!description || !amount || parseFloat(amount) <= 0) {
      toast.error("Please fill in all fields correctly.")
      return
    }

    const newTx = {
      description,
      amount: Math.abs(parseFloat(amount)),
      category,
      type,
      date: new Date(date).toISOString()
    }

    if (transactionToEdit) {
      updateTransaction(transactionToEdit.id, newTx)
      toast.success("Transaction updated")
    } else {
      addTransaction(newTx)
      toast.success("Transaction added")
    }
    
    onClose()
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={transactionToEdit ? "Edit Transaction" : "Adding Transaction"}
    >
      <form onSubmit={handleSubmit} className="space-y-4 mt-4">
        <div>
          <label className="text-sm font-medium">Description</label>
          <Input 
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="e.g. Groceries"
            className="mt-1"
          />
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium">Amount</label>
            <Input 
              type="number"
              step="0.01"
              min="0"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="mt-1"
            />
          </div>
          <div>
            <label className="text-sm font-medium">Date</label>
            <Input 
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="mt-1"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium">Type</label>
            <select 
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background mt-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              value={type}
              onChange={(e) => setType(e.target.value as TransactionType)}
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium">Category</label>
            <select 
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background mt-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              value={category}
              onChange={(e) => setCategory(e.target.value as Category)}
            >
              {['Housing', 'Food', 'Transportation', 'Entertainment', 'Shopping', 'Salary', 'Investment', 'Other'].map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="pt-4 flex justify-end gap-2">
          <Button variant="outline" type="button" onClick={onClose}>Cancel</Button>
          <Button type="submit">{transactionToEdit ? "Save Changes" : "Add Transaction"}</Button>
        </div>
      </form>
    </Modal>
  )
}
