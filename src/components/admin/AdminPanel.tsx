import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Shield, 
  Brain, 
  Database, 
  CheckCircle, 
  XCircle, 
  AlertTriangle,
  TrendingUp,
  Users,
  FileText
} from 'lucide-react'

interface PendingImprovement {
  id: string
  type: 'reasoning' | 'dataset' | 'cultural' | 'ethical'
  description: string
  impact: 'low' | 'medium' | 'high'
  suggestedBy: string
  date: string
  status: 'pending' | 'approved' | 'rejected'
}

const AdminPanel = () => {
  const [pendingImprovements, setPendingImprovements] = useState<PendingImprovement[]>([
    {
      id: '1',
      type: 'cultural',
      description: 'Add Indigenous rights considerations for land dispute cases',
      impact: 'high',
      suggestedBy: 'AI Analysis',
      date: '2024-01-15',
      status: 'pending'
    },
    {
      id: '2',
      type: 'reasoning',
      description: 'Improve bias detection in employment discrimination cases',
      impact: 'medium',
      suggestedBy: 'User Feedback',
      date: '2024-01-14',
      status: 'pending'
    },
    {
      id: '3',
      type: 'dataset',
      description: 'Update federal statute database with recent amendments',
      impact: 'high',
      suggestedBy: 'System Update',
      date: '2024-01-13',
      status: 'pending'
    }
  ])

  console.log('AdminPanel rendering', { pendingImprovements })

  const handleApproval = (id: string, status: 'approved' | 'rejected') => {
    setPendingImprovements(prev => 
      prev.map(item => 
        item.id === id ? { ...item, status } : item
      )
    )
    console.log(`Improvement ${id} ${status}`)
  }

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'bg-red-500/10 text-red-400 border-red-500/30'
      case 'medium': return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30'
      case 'low': return 'bg-green-500/10 text-green-400 border-green-500/30'
      default: return 'bg-muted'
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'reasoning': return <Brain className="h-4 w-4" />
      case 'dataset': return <Database className="h-4 w-4" />
      case 'cultural': return <Users className="h-4 w-4" />
      case 'ethical': return <Shield className="h-4 w-4" />
      default: return <FileText className="h-4 w-4" />
    }
  }

  const stats = [
    { title: 'Pending Approvals', value: pendingImprovements.filter(i => i.status === 'pending').length, icon: AlertTriangle },
    { title: 'System Updates', value: '12', icon: TrendingUp },
    { title: 'Active Users', value: '847', icon: Users },
    { title: 'Cases Analyzed', value: '2,341', icon: FileText }
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-legal-gold">Admin Control Panel</h1>
          <p className="text-muted-foreground mt-1">
            Manage AI reasoning modules, dataset updates, and system improvements
          </p>
        </div>
        <Badge variant="secondary" className="bg-red-500/10 text-red-400 border-red-500/30">
          <Shield className="mr-1 h-3 w-3" />
          Admin Access
        </Badge>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.title} className="professional-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <Icon className="h-4 w-4 text-legal-gold" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-legal-gold">{stat.value}</div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Main Admin Interface */}
      <Card className="professional-shadow">
        <CardHeader>
          <CardTitle className="flex items-center text-legal-gold">
            <Shield className="mr-2 h-5 w-5" />
            System Management
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="approvals" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="approvals">Pending Approvals</TabsTrigger>
              <TabsTrigger value="reasoning">AI Reasoning</TabsTrigger>
              <TabsTrigger value="datasets">Datasets</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
            </TabsList>

            <TabsContent value="approvals" className="space-y-4">
              <div className="space-y-3">
                {pendingImprovements.filter(item => item.status === 'pending').map((improvement) => (
                  <Card key={improvement.id} className="border-legal-gold/20">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            {getTypeIcon(improvement.type)}
                            <Badge variant="outline" className="text-xs capitalize">
                              {improvement.type}
                            </Badge>
                            <Badge className={`text-xs ${getImpactColor(improvement.impact)}`}>
                              {improvement.impact} impact
                            </Badge>
                          </div>
                          <p className="text-sm font-medium mb-1">{improvement.description}</p>
                          <p className="text-xs text-muted-foreground">
                            Suggested by {improvement.suggestedBy} on {improvement.date}
                          </p>
                        </div>
                        <div className="flex space-x-2 ml-4">
                          <Button
                            size="sm"
                            onClick={() => handleApproval(improvement.id, 'approved')}
                            className="bg-green-600 hover:bg-green-700 text-white"
                          >
                            <CheckCircle className="mr-1 h-3 w-3" />
                            Approve
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleApproval(improvement.id, 'rejected')}
                            className="border-red-500/20 text-red-400 hover:bg-red-500/10"
                          >
                            <XCircle className="mr-1 h-3 w-3" />
                            Reject
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
                
                {pendingImprovements.filter(item => item.status === 'pending').length === 0 && (
                  <div className="text-center py-8">
                    <CheckCircle className="mx-auto h-16 w-16 text-green-400" />
                    <p className="mt-4 text-muted-foreground">
                      No pending approvals. All improvements are up to date.
                    </p>
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="reasoning" className="space-y-4">
              <div className="p-8 text-center">
                <Brain className="mx-auto h-16 w-16 text-legal-gold" />
                <h3 className="mt-4 text-lg font-medium">AI Reasoning Management</h3>
                <p className="text-muted-foreground">
                  Configure cultural context rules, bias detection, and ethical reasoning parameters
                </p>
                <Button className="mt-4 gold-gradient text-legal-navy">
                  Configure Reasoning Engine
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="datasets" className="space-y-4">
              <div className="p-8 text-center">
                <Database className="mx-auto h-16 w-16 text-legal-gold" />
                <h3 className="mt-4 text-lg font-medium">Dataset Management</h3>
                <p className="text-muted-foreground">
                  Update legal databases, cultural annotations, and precedent collections
                </p>
                <Button className="mt-4 gold-gradient text-legal-navy">
                  Manage Datasets
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="analytics" className="space-y-4">
              <div className="p-8 text-center">
                <TrendingUp className="mx-auto h-16 w-16 text-legal-gold" />
                <h3 className="mt-4 text-lg font-medium">System Analytics</h3>
                <p className="text-muted-foreground">
                  Monitor system performance, user feedback, and reasoning accuracy
                </p>
                <Button className="mt-4 gold-gradient text-legal-navy">
                  View Analytics
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}

export default AdminPanel