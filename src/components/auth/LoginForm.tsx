import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Shield, User, Scale } from 'lucide-react'

interface LoginFormProps {
  onLogin: (role: 'admin' | 'user') => void
}

const LoginForm = ({ onLogin }: LoginFormProps) => {
  const [credentials, setCredentials] = useState({ email: '', password: '' })
  
  console.log('LoginForm rendering')

  const handleLogin = (role: 'admin' | 'user') => {
    console.log(`Logging in as ${role}`)
    onLogin(role)
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md professional-shadow">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 rounded-lg gold-gradient">
            <Scale className="h-8 w-8 text-legal-navy" />
          </div>
          <CardTitle className="text-2xl font-bold text-legal-gold">LegalMind Pro CDRE</CardTitle>
          <p className="text-muted-foreground">
            Cultural, Diversity, Rights & Ethics Legal Reasoning Platform
          </p>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="user" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="user">
                <User className="mr-2 h-4 w-4" />
                User Login
              </TabsTrigger>
              <TabsTrigger value="admin">
                <Shield className="mr-2 h-4 w-4" />
                Admin Login
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="user" className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="user-email">Email</Label>
                <Input
                  id="user-email"
                  type="email"
                  placeholder="lawyer@lawfirm.com"
                  value={credentials.email}
                  onChange={(e) => setCredentials(prev => ({ ...prev, email: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="user-password">Password</Label>
                <Input
                  id="user-password"
                  type="password"
                  value={credentials.password}
                  onChange={(e) => setCredentials(prev => ({ ...prev, password: e.target.value }))}
                />
              </div>
              <Button 
                onClick={() => handleLogin('user')} 
                className="w-full gold-gradient text-legal-navy font-medium"
              >
                Login as Legal Professional
              </Button>
              <p className="text-xs text-muted-foreground text-center">
                Access legal reasoning tools, case analysis, and argument-building features
              </p>
            </TabsContent>
            
            <TabsContent value="admin" className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="admin-email">Admin Email</Label>
                <Input
                  id="admin-email"
                  type="email"
                  placeholder="admin@legalmind.pro"
                  value={credentials.email}
                  onChange={(e) => setCredentials(prev => ({ ...prev, email: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="admin-password">Admin Password</Label>
                <Input
                  id="admin-password"
                  type="password"
                  value={credentials.password}
                  onChange={(e) => setCredentials(prev => ({ ...prev, password: e.target.value }))}
                />
              </div>
              <Button 
                onClick={() => handleLogin('admin')} 
                className="w-full bg-red-600 hover:bg-red-700 text-white font-medium"
              >
                <Shield className="mr-2 h-4 w-4" />
                Admin Access
              </Button>
              <p className="text-xs text-muted-foreground text-center">
                Full control over AI reasoning modules, dataset updates, and system improvements
              </p>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}

export default LoginForm