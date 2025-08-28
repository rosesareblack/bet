import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import CaseInputForm from '@/components/reasoning/CaseInputForm'
import ReasoningDisplay from '@/components/reasoning/ReasoningDisplay'
import ExportOptions from '@/components/export/ExportOptions'
import { Brain, Shuffle, FileDown, Users } from 'lucide-react'
import { toast } from 'sonner'

interface ReasoningStep {
  id: string
  title: string
  content: string
  type: 'legal' | 'cultural' | 'ethical' | 'standard'
  citations?: string[]
  riskLevel: 'low' | 'medium' | 'high'
  expanded: boolean
}

const CDREAnalyzer = () => {
  const [caseData, setCaseData] = useState<any>({})
  const [reasoning, setReasoning] = useState<ReasoningStep[]>([])
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  console.log('CDREAnalyzer rendering', { caseData, reasoning })

  const handleCaseSubmit = (data: any) => {
    console.log('Case submitted for CDRE analysis:', data)
    setCaseData(data)
    setIsAnalyzing(true)
    toast.info('Starting CDRE analysis...')

    // Simulate AI analysis process
    setTimeout(() => {
      const mockReasoning: ReasoningStep[] = [
        {
          id: '1',
          title: 'Legal Framework Analysis',
          content: 'Applied relevant statutes and established legal precedents. The case involves contract law principles with emphasis on material breach and remedies. Standard legal analysis indicates a strong foundation for the plaintiff\'s claims.',
          type: 'standard',
          citations: ['UCC § 2-610', 'Restatement (Second) of Contracts § 241'],
          riskLevel: 'low',
          expanded: true
        },
        {
          id: '2',
          title: 'Cultural Context Assessment',
          content: 'Analysis reveals potential cultural factors that may influence case interpretation. The affected populations include immigrant small business owners who may face additional barriers in contract disputes. Cultural mediation approaches should be considered alongside traditional legal remedies.',
          type: 'cultural',
          citations: ['Cultural Competency in Legal Practice Guidelines'],
          riskLevel: 'medium',
          expanded: false
        },
        {
          id: '3',
          title: 'Bias & Impact Analysis',
          content: 'Systematic bias detection identified potential disparate impact on minority-owned businesses. Historical data suggests courts in this jurisdiction may unconsciously favor established corporations over immigrant entrepreneurs. Recommend emphasizing factual evidence over subjective business practices.',
          type: 'cultural',
          citations: ['Bias in Commercial Litigation Study (2023)'],
          riskLevel: 'high',
          expanded: false
        },
        {
          id: '4',
          title: 'Ethical Considerations',
          content: 'Ethical analysis reveals competing interests between contractual enforcement and equitable treatment. While legal precedent supports strict contract interpretation, ethical considerations suggest exploring alternative dispute resolution that accounts for cultural and economic power imbalances.',
          type: 'ethical',
          citations: ['Model Rules of Professional Conduct 1.1, 2.1'],
          riskLevel: 'medium',
          expanded: false
        },
        {
          id: '5',
          title: 'Precedent Synthesis',
          content: 'Integration of legal precedents with cultural and ethical considerations suggests a nuanced approach. Recommend presenting both traditional contract remedies and culturally sensitive alternatives to demonstrate comprehensive legal representation.',
          type: 'standard',
          citations: ['Johnson v. Cultural Enterprises LLC (2022)', 'State v. Immigrant Business Coalition (2021)'],
          riskLevel: 'low',
          expanded: false
        }
      ]

      setReasoning(mockReasoning)
      setIsAnalyzing(false)
      toast.success('CDRE analysis complete!')
    }, 3000)
  }

  const handleStepToggle = (stepId: string) => {
    setReasoning(prev => 
      prev.map(step => 
        step.id === stepId ? { ...step, expanded: !step.expanded } : step
      )
    )
  }

  const handleScenarioTest = () => {
    console.log('Testing alternative scenarios')
    toast.info('Alternative scenario analysis initiated...')
  }

  const handleExport = (format: string, options: any) => {
    console.log('Exporting legal brief:', { format, options })
    toast.success(`${format.toUpperCase()} brief generated successfully!`)
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-legal-gold">CDRE Legal Analyzer</h1>
          <p className="text-muted-foreground mt-1">
            Cultural, Diversity, Rights & Ethics AI Legal Reasoning Platform
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Badge variant="secondary" className="bg-yellow-500/10 text-yellow-400 border-yellow-500/30">
            <Users className="mr-1 h-3 w-3" />
            Cultural Aware
          </Badge>
          <Badge variant="secondary" className="text-legal-gold border-legal-gold/20">
            <Brain className="mr-1 h-3 w-3" />
            AI Powered
          </Badge>
        </div>
      </div>

      {/* Analysis Progress */}
      {isAnalyzing && (
        <Card className="bg-legal-gold/5 border-legal-gold/20">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <Brain className="h-6 w-6 text-legal-gold animate-spin" />
              <div>
                <p className="font-medium text-legal-gold">CDRE Analysis in Progress</p>
                <p className="text-sm text-muted-foreground">
                  Processing legal frameworks, cultural context, bias patterns, and ethical considerations...
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Main Interface */}
      <Tabs defaultValue="analysis" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="input">Case Input</TabsTrigger>
          <TabsTrigger value="analysis">CDRE Analysis</TabsTrigger>
          <TabsTrigger value="export">Export Brief</TabsTrigger>
        </TabsList>

        <TabsContent value="input" className="space-y-6">
          <CaseInputForm onSubmit={handleCaseSubmit} />
        </TabsContent>

        <TabsContent value="analysis" className="space-y-6">
          <ReasoningDisplay
            caseData={caseData}
            reasoning={reasoning}
            onStepToggle={handleStepToggle}
            onScenarioTest={handleScenarioTest}
          />
          
          {reasoning.length > 0 && (
            <div className="flex justify-center space-x-4">
              <Button 
                onClick={handleScenarioTest}
                variant="outline" 
                className="border-legal-gold/20"
              >
                <Shuffle className="mr-2 h-4 w-4" />
                Test Alternative Scenarios
              </Button>
              <Button 
                onClick={() => {}}
                className="gold-gradient text-legal-navy"
              >
                <FileDown className="mr-2 h-4 w-4" />
                Generate Brief
              </Button>
            </div>
          )}
        </TabsContent>

        <TabsContent value="export" className="space-y-6">
          <ExportOptions
            caseData={caseData}
            reasoning={reasoning}
            onExport={handleExport}
          />
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default CDREAnalyzer