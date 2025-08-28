import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { Toaster } from '@/components/ui/sonner'
import Header from './components/layout/Header'
import Sidebar from './components/layout/Sidebar'
import Dashboard from './pages/Dashboard'
import CaseAnalyzer from './pages/CaseAnalyzer'
import ArgumentBuilder from './pages/ArgumentBuilder'
import Research from './pages/Research'
import CDREAnalyzer from './pages/CDREAnalyzer'
import LoginForm from './components/auth/LoginForm'
import AdminPanel from './components/admin/AdminPanel'

interface User {
  role: 'admin' | 'user'
  name: string
  email: string
}

function App() {
  const [user, setUser] = useState<User | null>(null)
  
  console.log('App component rendering', { user })

  const handleLogin = (role: 'admin' | 'user') => {
    const userData: User = {
      role,
      name: role === 'admin' ? 'System Administrator' : 'Legal Professional',
      email: role === 'admin' ? 'admin@legalmind.pro' : 'lawyer@lawfirm.com'
    }
    setUser(userData)
    console.log('User logged in:', userData)
  }

  const handleLogout = () => {
    setUser(null)
    console.log('User logged out')
  }

  // Show login form if no user is authenticated
  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <LoginForm onLogin={handleLogin} />
        <Toaster />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header user={user} onLogout={handleLogout} />
      <div className="flex">
        <Sidebar userRole={user.role} />
        <main className="flex-1 p-6 min-h-[calc(100vh-80px)] overflow-y-auto">
          <Routes>
            <Route path="/" element={<Dashboard user={user} />} />
            <Route path="/cdre-analyzer" element={<CDREAnalyzer user={user} />} />
            <Route path="/case-analyzer" element={<CaseAnalyzer user={user} />} />
            <Route path="/argument-builder" element={<ArgumentBuilder user={user} />} />
            <Route path="/research" element={<Research user={user} />} />
            {user.role === 'admin' && (
              <Route path="/admin" element={<AdminPanel user={user} />} />
            )}
          </Routes>
        </main>
      </div>
      <Toaster />
    </div>
  )
}

export default App