import React, { useState } from 'react'
import { Plus, Trash2, ArrowRight, Scale, BookOpen, Target } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'

interface ArgumentPoint {
  id: string
  claim: string
  evidence: string
  precedent: string
  strength: number
}

const ArgumentBuilder = () => {
  const [legalArguments, setLegalArguments] = useState<ArgumentPoint[]>([])
  const [currentClaim, setCurrentClaim] = useState('')
  
  console.log('ArgumentBuilder rendering')

  const addArgument = () => {
    if (!currentClaim.trim()) return
    
    const newArgument: ArgumentPoint = {
      id: Date.now().toString(),
      claim: currentClaim,
      evidence: '',
      precedent: '',
      strength: 0
    }
    
    setLegalArguments([...legalArguments, newArgument])
    setCurrentClaim('')
    console.log('Added new argument:', newArgument)
  }

  const removeArgument = (id: string) => {
    setLegalArguments(legalArguments.filter(arg => arg.id !== id))
    console.log('Removed argument:', id)
  }

  const updateArgument = (id: string, field: keyof ArgumentPoint, value: string | number) => {
    setLegalArguments(legalArguments.map(arg => 
      arg.id === id ? { ...arg, [field]: value } : arg
    ))
  }

  const calculateOverallStrength = () => {
    if (legalArguments.length === 0) return 0
    const total = legalArguments.reduce((sum, arg) => sum + arg.strength, 0)
    return Math.round(total / legalArguments.length)
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-legal-gold">Argument Builder</h1>
          <p className="text-muted-foreground mt-1">
            Construct compelling legal arguments with AI-assisted reasoning
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <Badge variant="secondary" className="text-legal-gold border-legal-gold/20">
            Overall Strength: {calculateOverallStrength()}%
          </Badge>
          <Button className="gold-gradient text-legal-navy font-medium">
            <Target className="mr-2 h-4 w-4" />
            Generate Brief
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Argument Input */}
        <Card className="lg:col-span-2 professional-shadow">
          <CardHeader>
            <CardTitle className="flex items-center text-legal-gold">
              <Scale className="mr-2 h-5 w-5" />
              Legal Arguments
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Add New Argument */}
            <div className="p-4 bg-legal-gold/5 rounded-lg border border-legal-gold/20">
              <div className="flex space-x-2">
                <Input
                  placeholder="Enter your legal claim or argument..."
                  value={currentClaim}
                  onChange={(e) => setCurrentClaim(e.target.value)}
                  className="flex-1"
                  onKeyPress={(e) => e.key === 'Enter' && addArgument()}
                />
                <Button 
                  onClick={addArgument}
                  disabled={!currentClaim.trim()}
                  className="gold-gradient text-legal-navy"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Argument List */}
            <div className="space-y-4">
              {legalArguments.map((argument, index) => (
                <Card key={argument.id} className="border-legal-gold/20">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg flex items-center">
                        <span className="bg-legal-gold text-legal-navy rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-2">
                          {index + 1}
                        </span>
                        Argument {index + 1}
                      </CardTitle>
                      <div className="flex items-center space-x-2">
                        <Badge 
                          variant="secondary"
                          className={`${argument.strength >= 80 ? 'bg-green-500/20 text-green-400' : 
                            argument.strength >= 60 ? 'bg-yellow-500/20 text-yellow-400' : 
                            'bg-red-500/20 text-red-400'}`}
                        >
                          {argument.strength}% Strong
                        </Badge>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => removeArgument(argument.id)}
                        >
                          <Trash2 className="h-4 w-4 text-red-400" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Legal Claim</label>
                      <Textarea
                        value={argument.claim}
                        onChange={(e) => updateArgument(argument.id, 'claim', e.target.value)}
                        placeholder="State your legal claim clearly..."
                        className="mt-1"
                      />
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Supporting Evidence</label>
                      <Textarea
                        value={argument.evidence}
                        onChange={(e) => updateArgument(argument.id, 'evidence', e.target.value)}
                        placeholder="Describe evidence that supports this claim..."
                        className="mt-1"
                      />
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Legal Precedent</label>
                      <Input
                        value={argument.precedent}
                        onChange={(e) => updateArgument(argument.id, 'precedent', e.target.value)}
                        placeholder="Cite relevant case law or statutes..."
                        className="mt-1"
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium text-muted-foreground">Argument Strength</label>
                      <div className="flex space-x-2">
                        {[20, 40, 60, 80, 100].map((strength) => (
                          <Button
                            key={strength}
                            variant={argument.strength === strength ? "default" : "outline"}
                            size="sm"
                            onClick={() => updateArgument(argument.id, 'strength', strength)}
                            className={argument.strength === strength ? "bg-legal-gold text-legal-navy" : ""}
                          >
                            {strength}%
                          </Button>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
              
              {legalArguments.length === 0 && (
                <div className="text-center py-12">
                  <Scale className="mx-auto h-16 w-16 text-muted-foreground/50" />
                  <p className="mt-4 text-muted-foreground">
                    Add your first legal argument to begin building your case
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Argument Analysis */}
        <Card className="professional-shadow">
          <CardHeader>
            <CardTitle className="flex items-center text-legal-gold">
              <BookOpen className="mr-2 h-5 w-5" />
              Analysis & Tips
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-legal-gold/5 rounded-lg border border-legal-gold/20">
              <h4 className="font-medium text-legal-gold mb-2">Argument Structure</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center space-x-2">
                  <ArrowRight className="h-3 w-3 text-legal-gold" />
                  <span>State claim clearly</span>
                </div>
                <div className="flex items-center space-x-2">
                  <ArrowRight className="h-3 w-3 text-legal-gold" />
                  <span>Present supporting evidence</span>
                </div>
                <div className="flex items-center space-x-2">
                  <ArrowRight className="h-3 w-3 text-legal-gold" />
                  <span>Cite relevant precedents</span>
                </div>
                <div className="flex items-center space-x-2">
                  <ArrowRight className="h-3 w-3 text-legal-gold" />
                  <span>Address counterarguments</span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-muted/30 rounded-lg">
              <h4 className="font-medium mb-2">AI Suggestions</h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• Consider alternative legal theories</li>
                <li>• Strengthen evidence connections</li>
                <li>• Review opposing arguments</li>
                <li>• Verify precedent applicability</li>
              </ul>
            </div>

            {legalArguments.length > 0 && (
                <div className="p-4 bg-legal-gold/5 rounded-lg border border-legal-gold/20">
                <h4 className="font-medium text-legal-gold mb-2">Case Summary</h4>
                <div className="text-sm space-y-2">
                  <div className="flex justify-between">
                    <span>Total Arguments:</span>
                    <span className="font-medium">{legalArguments.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Avg. Strength:</span>
                    <span className="font-medium">{calculateOverallStrength()}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Status:</span>
                    <Badge variant="secondary" className="text-xs">
                      {calculateOverallStrength() >= 75 ? 'Strong Case' : 
                       calculateOverallStrength() >= 50 ? 'Moderate Case' : 'Needs Work'}
                    </Badge>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default ArgumentBuilder