import React from 'react'
import { useLocation, Link } from 'react-router-dom'
import { 
  LayoutDashboard, 
  FileText, 
  Gavel, 
  Search, 
  BookOpen,
  TrendingUp,
  Users,
  Archive,
  Brain,
  Shield
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

interface SidebarProps {
  userRole?: 'admin' | 'user'
}

const Sidebar = ({ userRole }: SidebarProps) => {
  const location = useLocation()
  console.log('Sidebar rendering, current path:', location.pathname, 'role:', userRole)

  const navItems = [
    { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/cdre-analyzer', icon: Brain, label: 'CDRE Analyzer', featured: true },
    { path: '/case-analyzer', icon: FileText, label: 'Case Analyzer' },
    { path: '/argument-builder', icon: Gavel, label: 'Argument Builder' },
    { path: '/research', icon: Search, label: 'Legal Research' },
    { path: '/precedents', icon: BookOpen, label: 'Precedents' },
    { path: '/analytics', icon: TrendingUp, label: 'Analytics' },
    { path: '/clients', icon: Users, label: 'Client Cases' },
    { path: '/archive', icon: Archive, label: 'Archive' },
  ]

  const adminItems = [
    { path: '/admin', icon: Shield, label: 'Admin Panel', adminOnly: true }
  ]

  const allItems = userRole === 'admin' ? [...navItems, ...adminItems] : navItems

  return (
    <aside className="w-64 bg-card border-r border-border h-[calc(100vh-80px)] overflow-y-auto">
      <nav className="p-4">
        <div className="space-y-2">
          {allItems.map((item) => {
            const isActive = location.pathname === item.path
            const Icon = item.icon
            
            return (
              <Link key={item.path} to={item.path}>
                <Button
                  variant={isActive ? "secondary" : "ghost"}
                  className={cn(
                    "w-full justify-start",
                    isActive && "bg-legal-gold/10 text-legal-gold border-legal-gold/20",
                    item.featured && "border border-legal-gold/30 bg-legal-gold/5",
                    item.adminOnly && "border border-red-500/30 bg-red-500/5"
                  )}
                >
                  <Icon className="mr-3 h-4 w-4" />
                  {item.label}
                  {item.featured && (
                    <Badge className="ml-auto bg-yellow-500/10 text-yellow-400 border-yellow-500/30 text-xs">
                      CDRE
                    </Badge>
                  )}
                  {item.adminOnly && (
                    <Badge className="ml-auto bg-red-500/10 text-red-400 border-red-500/30 text-xs">
                      ADMIN
                    </Badge>
                  )}
                </Button>
              </Link>
            )
          })}
        </div>
        
        <div className="mt-8 p-4 bg-legal-gold/5 rounded-lg border border-legal-gold/20">
          <h3 className="font-semibold text-legal-gold mb-2">AI Assistant</h3>
          <p className="text-sm text-muted-foreground mb-3">
            Get instant legal insights and case analysis
          </p>
          <Button size="sm" className="w-full gold-gradient text-legal-navy font-medium">
            Ask Legal AI
          </Button>
        </div>
      </nav>
    </aside>
  )
}

export default Sidebar