import React from 'react'
import { 
  TrendingUp, 
  FileText, 
  Clock, 
  Award,
  Plus,
  ArrowRight,
  Scale,
  BookOpen,
  Brain
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Link } from 'react-router-dom'

interface User {
  role: 'admin' | 'user'
  name: string
  email: string
}

interface DashboardProps {
  user: User
}

const Dashboard = ({ user }: DashboardProps) => {
  console.log('Dashboard rendering for user:', user)

  const stats = [
    { title: 'Cases Analyzed', value: '247', change: '+12%', icon: FileText },
    { title: 'Success Rate', value: '94.2%', change: '+3.1%', icon: Award },
    { title: 'Research Hours Saved', value: '1,340', change: '+18%', icon: Clock },
    { title: 'Precedents Found', value: '8,924', change: '+156', icon: BookOpen }
  ]

  const recentCases = [
    { 
      title: 'Contract Dispute Analysis', 
      type: 'Commercial Law', 
      status: 'Completed',
      confidence: '96%',
      cdreFlags: ['Cultural Context', 'Bias Review']
    },
    { 
      title: 'Employment Rights Case', 
      type: 'Labor Law', 
      status: 'In Progress',
      confidence: '89%',
      cdreFlags: ['Diversity Impact', 'Ethical Review']
    },
    { 
      title: 'IP Infringement Review', 
      type: 'Intellectual Property', 
      status: 'Pending Review',
      confidence: '92%',
      cdreFlags: ['Standard Analysis']
    }
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-legal-gold">
            Welcome back, {user.name}
          </h1>
          <p className="text-muted-foreground mt-1">
            {user.role === 'admin' 
              ? 'System administration and AI oversight dashboard' 
              : 'Your CDRE legal intelligence dashboard is ready'
            }
          </p>
        </div>
        <div className="flex space-x-3">
          {user.role === 'admin' && (
            <Link to="/admin">
              <Button variant="outline" className="border-red-500/30 text-red-400">
                <Shield className="mr-2 h-4 w-4" />
                Admin Panel
              </Button>
            </Link>
          )}
          <Link to="/cdre-analyzer">
            <Button className="gold-gradient text-legal-navy font-medium">
              <Plus className="mr-2 h-4 w-4" />
              New CDRE Analysis
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
                <p className="text-xs text-green-400 flex items-center mt-1">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  {stat.change} from last month
                </p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Cases */}
        <Card className="lg:col-span-2 professional-shadow">
          <CardHeader>
            <CardTitle className="flex items-center text-legal-gold">
              <Brain className="mr-2 h-5 w-5" />
              Recent CDRE Analyses
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentCases.map((case_, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg border border-border/50">
                  <div className="flex-1">
                    <h3 className="font-medium text-foreground">{case_.title}</h3>
                    <div className="flex items-center space-x-2 mt-1">
                      <Badge variant="outline" className="text-xs">
                        {case_.type}
                      </Badge>
                      <span className="text-sm text-muted-foreground">•</span>
                      <span className="text-sm text-legal-gold font-medium">
                        {case_.confidence} confidence
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {case_.cdreFlags.map((flag, flagIndex) => (
                        <Badge 
                          key={flagIndex} 
                          variant="secondary" 
                          className={`text-xs ${
                            flag.includes('Cultural') || flag.includes('Diversity') 
                              ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30'
                              : flag.includes('Ethical') || flag.includes('Bias')
                              ? 'bg-red-500/10 text-red-400 border-red-500/30'
                              : 'bg-green-500/10 text-green-400 border-green-500/30'
                          }`}
                        >
                          {flag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Badge 
                      variant={case_.status === 'Completed' ? 'default' : 'secondary'}
                      className={case_.status === 'Completed' ? 'bg-legal-gold text-legal-navy' : ''}
                    >
                      {case_.status}
                    </Badge>
                    <Button variant="ghost" size="sm">
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="professional-shadow">
          <CardHeader>
            <CardTitle className="text-legal-gold">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Link to="/cdre-analyzer">
              <Button 
                variant="outline" 
                className="w-full justify-start border-legal-gold/20 hover:bg-legal-gold/10"
              >
                <Brain className="mr-2 h-4 w-4" />
                CDRE Analysis
              </Button>
            </Link>
            <Link to="/case-analyzer">
              <Button 
                variant="outline" 
                className="w-full justify-start border-legal-gold/20 hover:bg-legal-gold/10"
              >
                <FileText className="mr-2 h-4 w-4" />
                Case Analysis
              </Button>
            </Link>
            <Link to="/research">
              <Button 
                variant="outline" 
                className="w-full justify-start border-legal-gold/20 hover:bg-legal-gold/10"
              >
                <BookOpen className="mr-2 h-4 w-4" />
                Research Precedents
              </Button>
            </Link>
            <Link to="/argument-builder">
              <Button 
                variant="outline" 
                className="w-full justify-start border-legal-gold/20 hover:bg-legal-gold/10"
              >
                <Scale className="mr-2 h-4 w-4" />
                Build Argument
              </Button>
            </Link>
            
            <div className="mt-6 p-4 bg-legal-gold/5 rounded-lg border border-legal-gold/20">
              <h4 className="font-medium text-legal-gold mb-2">CDRE Insights</h4>
              <p className="text-sm text-muted-foreground">
                "Recent analyses show 23% increase in cultural context flags for employment cases in your jurisdiction."
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default Dashboard