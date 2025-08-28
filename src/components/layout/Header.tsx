import React from 'react'
import { Scale, Bell, Settings, User, LogOut, Shield } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

interface User {
  role: 'admin' | 'user'
  name: string
  email: string
}

interface HeaderProps {
  user: User
  onLogout: () => void
}

const Header = ({ user, onLogout }: HeaderProps) => {
  console.log('Header rendering', { user })

  return (
    <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-lg gold-gradient">
            <Scale className="h-6 w-6 text-legal-navy" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-legal-gold">LegalMind Pro CDRE</h1>
            <p className="text-sm text-muted-foreground">Cultural, Diversity, Rights & Ethics Platform</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <Badge 
            variant="secondary" 
            className={user.role === 'admin' 
              ? 'bg-red-500/10 text-red-400 border-red-500/30' 
              : 'text-legal-gold border-legal-gold/20'
            }
          >
            {user.role === 'admin' ? (
              <>
                <Shield className="mr-1 h-3 w-3" />
                Admin Access
              </>
            ) : (
              'Premium Plan'
            )}
          </Badge>
          
          <Button variant="ghost" size="sm" className="relative">
            <Bell className="h-4 w-4" />
            <div className="absolute -top-1 -right-1 h-3 w-3 bg-legal-gold rounded-full"></div>
          </Button>
          
          <Button variant="ghost" size="sm">
            <Settings className="h-4 w-4" />
          </Button>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="flex items-center space-x-2">
                <User className="h-4 w-4" />
                <span className="hidden md:inline text-sm">{user.name}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <div className="px-2 py-1.5">
                <p className="font-medium text-sm">{user.name}</p>
                <p className="text-xs text-muted-foreground">{user.email}</p>
              </div>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <User className="mr-2 h-4 w-4" />
                Profile Settings
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Settings className="mr-2 h-4 w-4" />
                Preferences
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={onLogout} className="text-red-400">
                <LogOut className="mr-2 h-4 w-4" />
                Sign Out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}

export default Header