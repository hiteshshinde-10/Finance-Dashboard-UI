import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { BaseLayout } from './components/layout/BaseLayout'
import { Dashboard } from './pages/Dashboard'
import { Transactions } from './pages/Transactions'
import { Toaster } from 'sonner'
import { useTheme } from './hooks/useTheme'

function App() {
  const { theme } = useTheme() // Ensure theme initializes

  return (
    <>
      <Toaster theme={theme as any} richColors position="top-right" />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<BaseLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="transactions" element={<Transactions />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
