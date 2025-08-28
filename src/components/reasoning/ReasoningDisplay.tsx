import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { 
  ChevronDown, 
  ChevronRight, 
  Scale, 
  BookOpen, 
  Users, 
  AlertTriangle, 
  Heart,
  CheckCircle
} from 'lucide-react'

interface ReasoningStep {
  id: string
  title: string
  content: string
  type: 'legal' | 'cultural' | 'ethical' | 'standard'
  citations?: string[]
  riskLevel: 'low' | 'medium' | 'high'
  expanded: boolean
}

interface ReasoningDisplayProps {
  caseData: any
  reasoning: ReasoningStep[]
  onStepToggle: (stepId: string) => void
  onScenarioTest: () => void
}

const ReasoningDisplay = ({ caseData, reasoning, onStepToggle, onScenarioTest }: ReasoningDisplayProps) => {
  console.log('ReasoningDisplay rendering', { caseData, reasoning })

  const getStepColor = (type: string, riskLevel: string) => {
    if (type === 'cultural') return 'bg-yellow-500/10 border-yellow-500/30 text-yellow-400'
    if (type === 'ethical' && riskLevel === 'high') return 'bg-red-500/10 border-red-500/30 text-red-400'
    if (type === 'ethical') return 'bg-orange-500/10 border-orange-500/30 text-orange-400'
    return 'bg-green-500/10 border-green-500/30 text-green-400'
  }

  const getStepIcon = (type: string) => {
    switch (type) {
      case 'legal': return <Scale className="h-4 w-4" />
      case 'cultural': return <Users className="h-4 w-4" />
      case 'ethical': return <Heart className="h-4 w-4" />
      default: return <CheckCircle className="h-4 w-4" />
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
      {/* Left Pane: Case Facts & Inputs */}
      <Card className="professional-shadow">
        <CardHeader>
          <CardTitle className="flex items-center text-legal-gold">
            <BookOpen className="mr-2 h-5 w-5" />
            Case Overview
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="font-medium text-legal-gold mb-2">Case Facts</h4>
            <p className="text-sm text-foreground legal-document bg-muted/30 p-3 rounded">
              {caseData.facts || 'Case facts will appear here after input...'}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="font-medium text-muted-foreground text-xs mb-1">JURISDICTION</h4>
              <Badge variant="outline">{caseData.jurisdiction || 'Not specified'}</Badge>
            </div>
            <div>
              <h4 className="font-medium text-muted-foreground text-xs mb-1">STATUTES</h4>
              <Badge variant="outline">{caseData.relevantStatutes || 'None specified'}</Badge>
            </div>
          </div>

          {caseData.affectedPopulations?.length > 0 && (
            <div>
              <h4 className="font-medium text-muted-foreground text-xs mb-2">AFFECTED POPULATIONS</h4>
              <div className="flex flex-wrap gap-1">
                {caseData.affectedPopulations.map((pop: string, index: number) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    <Users className="mr-1 h-3 w-3" />
                    {pop}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {caseData.contextNotes && (
            <div>
              <h4 className="font-medium text-muted-foreground text-xs mb-2">CONTEXT NOTES</h4>
              <p className="text-sm text-muted-foreground bg-legal-gold/5 p-2 rounded border border-legal-gold/20">
                {caseData.contextNotes}
              </p>
            </div>
          )}

          <Button 
            onClick={onScenarioTest}
            variant="outline" 
            className="w-full border-legal-gold/20 hover:bg-legal-gold/10"
          >
            Test Alternative Scenarios
          </Button>
        </CardContent>
      </Card>

      {/* Right Pane: Reasoning Steps */}
      <Card className="professional-shadow">
        <CardHeader>
          <CardTitle className="flex items-center text-legal-gold">
            <Scale className="mr-2 h-5 w-5" />
            CDRE Reasoning Analysis
          </CardTitle>
          <div className="flex space-x-2 mt-2">
            <Badge className="bg-green-500/10 text-green-400 border-green-500/30">
              <CheckCircle className="mr-1 h-3 w-3" />
              Standard
            </Badge>
            <Badge className="bg-yellow-500/10 text-yellow-400 border-yellow-500/30">
              <Users className="mr-1 h-3 w-3" />
              Cultural
            </Badge>
            <Badge className="bg-red-500/10 text-red-400 border-red-500/30">
              <AlertTriangle className="mr-1 h-3 w-3" />
              High Risk
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {reasoning.length > 0 ? reasoning.map((step) => (
            <Collapsible key={step.id} open={step.expanded} onOpenChange={() => onStepToggle(step.id)}>
              <CollapsibleTrigger asChild>
                <Button
                  variant="ghost"
                  className={`w-full justify-between p-4 h-auto border ${getStepColor(step.type, step.riskLevel)}`}
                >
                  <div className="flex items-center space-x-3">
                    {getStepIcon(step.type)}
                    <div className="text-left">
                      <p className="font-medium">{step.title}</p>
                      <p className="text-xs opacity-75 capitalize">{step.type} reasoning</p>
                    </div>
                  </div>
                  {step.expanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                </Button>
              </CollapsibleTrigger>
              <CollapsibleContent className="px-4 pb-4">
                <div className="mt-3 space-y-3">
                  <p className="text-sm text-foreground legal-document">
                    {step.content}
                  </p>
                  
                  {step.citations && step.citations.length > 0 && (
                    <div>
                      <h5 className="text-xs font-medium text-muted-foreground mb-1">CITATIONS</h5>
                      <div className="space-y-1">
                        {step.citations.map((citation, index) => (
                          <p key={index} className="text-xs font-mono text-legal-gold bg-legal-gold/5 p-1 rounded">
                            {citation}
                          </p>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  <div className="flex justify-between items-center">
                    <Badge variant="outline" className="text-xs">
                      Risk: {step.riskLevel}
                    </Badge>
                    <Button variant="ghost" size="sm" className="text-xs">
                      View Details
                    </Button>
                  </div>
                </div>
              </CollapsibleContent>
            </Collapsible>
          )) : (
            <div className="text-center py-12">
              <Scale className="mx-auto h-16 w-16 text-muted-foreground/50" />
              <p className="mt-4 text-muted-foreground">
                CDRE reasoning analysis will appear here after case submission
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

export default ReasoningDisplay