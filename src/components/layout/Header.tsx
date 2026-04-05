import { Moon, Sun, Shield, Eye, Menu } from "lucide-react"
import { useFinanceStore } from "../../store/useFinanceStore"
import { useTheme } from "../../hooks/useTheme"
import { Button } from "../ui/Button"

export function Header() {
  const { role, setRole, toggleSidebar } = useFinanceStore()
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background/80 px-6 backdrop-blur-md">
      <div className="flex items-center gap-2 sm:hidden">
        <Button variant="ghost" size="icon" onClick={toggleSidebar} className="-ml-3">
          <Menu className="h-5 w-5" />
        </Button>
        <div className="font-semibold text-lg tracking-tight">FinanceDash</div>
      </div>
      <div className="flex-1 hidden sm:flex" />

      <div className="flex items-center gap-4">
        <div className="flex items-center bg-secondary rounded-full p-1">
          <button
            onClick={() => setRole('admin')}
            className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
              role === 'admin' ? 'bg-background shadow font-semibold' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Shield className="w-3.5 h-3.5" />
            Admin
          </button>
          <button
            onClick={() => setRole('viewer')}
            className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
              role === 'viewer' ? 'bg-background shadow font-semibold' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            Viewer
          </button>
        </div>

        <Button variant="ghost" size="icon" onClick={toggleTheme} className="rounded-full">
          {theme === "dark" ? (
            <Sun className="h-5 w-5 text-muted-foreground" />
          ) : (
            <Moon className="h-5 w-5 text-muted-foreground" />
          )}
        </Button>
      </div>
    </header>
  )
}
