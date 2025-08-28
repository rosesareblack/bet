import React, { useState } from 'react'
import { Upload, FileText, Brain, CheckCircle, AlertCircle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { Progress } from '@/components/ui/progress'

const CaseAnalyzer = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisComplete, setAnalysisComplete] = useState(false)
  const [caseText, setCaseText] = useState('')
  
  console.log('CaseAnalyzer rendering')

  const handleAnalyze = () => {
    console.log('Starting case analysis...')
    setIsAnalyzing(true)
    
    // Simulate analysis process
    setTimeout(() => {
      setIsAnalyzing(false)
      setAnalysisComplete(true)
      console.log('Analysis complete')
    }, 3000)
  }

  const analysisResults = {
    caseType: 'Contract Dispute',
    jurisdiction: 'Federal Court',
    keyIssues: [
      'Breach of Material Terms',
      'Force Majeure Claims', 
      'Damages Calculation'
    ],
    precedents: [
      { case: 'Smith v. Johnson Corp', relevance: '94%', year: '2022' },
      { case: 'ABC Inc. v. XYZ Ltd', relevance: '89%', year: '2021' },
      { case: 'Contract Holdings v. State', relevance: '76%', year: '2020' }
    ],
    recommendation: 'Strong case for plaintiff with 87% success probability based on similar precedents.'
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-legal-gold">Case Analyzer</h1>
          <p className="text-muted-foreground mt-1">
            AI-powered legal case analysis and precedent research
          </p>
        </div>
        <Badge variant="secondary" className="text-legal-gold border-legal-gold/20">
          <Brain className="mr-1 h-3 w-3" />
          AI Powered
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Section */}
        <Card className="professional-shadow">
          <CardHeader>
            <CardTitle className="flex items-center text-legal-gold">
              <FileText className="mr-2 h-5 w-5" />
              Case Document Input
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="border-2 border-dashed border-legal-gold/30 rounded-lg p-6 text-center">
              <Upload className="mx-auto h-12 w-12 text-legal-gold/60" />
              <p className="mt-2 text-sm text-muted-foreground">
                Drop case documents here or click to upload
              </p>
              <Button variant="outline" className="mt-2 border-legal-gold/20">
                Choose Files
              </Button>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Or paste case text:</label>
              <Textarea
                placeholder="Enter case details, facts, and legal questions..."
                value={caseText}
                onChange={(e) => setCaseText(e.target.value)}
                className="min-h-[200px] legal-document"
              />
            </div>

            <Button 
              onClick={handleAnalyze}
              disabled={isAnalyzing || (!caseText.trim() && true)}
              className="w-full gold-gradient text-legal-navy font-medium"
            >
              {isAnalyzing ? (
                <>
                  <Brain className="mr-2 h-4 w-4 animate-spin" />
                  Analyzing Case...
                </>
              ) : (
                <>
                  <Brain className="mr-2 h-4 w-4" />
                  Analyze Case
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Analysis Progress/Results */}
        <Card className="professional-shadow">
          <CardHeader>
            <CardTitle className="flex items-center text-legal-gold">
              <CheckCircle className="mr-2 h-5 w-5" />
              Analysis Results
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isAnalyzing ? (
              <div className="space-y-4">
                <div className="text-center">
                  <Brain className="mx-auto h-16 w-16 text-legal-gold animate-pulse" />
                  <p className="mt-2 text-lg font-medium">AI is analyzing your case...</p>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Processing documents</span>
                    <span>100%</span>
                  </div>
                  <Progress value={100} className="bg-muted" />
                  
                  <div className="flex justify-between text-sm">
                    <span>Identifying key issues</span>
                    <span>75%</span>
                  </div>
                  <Progress value={75} className="bg-muted" />
                  
                  <div className="flex justify-between text-sm">
                    <span>Researching precedents</span>
                    <span>45%</span>
                  </div>
                  <Progress value={45} className="bg-muted" />
                </div>
              </div>
            ) : analysisComplete ? (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Case Type</label>
                    <p className="text-legal-gold font-medium">{analysisResults.caseType}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Jurisdiction</label>
                    <p className="text-legal-gold font-medium">{analysisResults.jurisdiction}</p>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-muted-foreground">Key Legal Issues</label>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {analysisResults.keyIssues.map((issue, index) => (
                      <Badge key={index} variant="secondary">
                        {issue}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-muted-foreground">Relevant Precedents</label>
                  <div className="space-y-2 mt-1">
                    {analysisResults.precedents.map((precedent, index) => (
                      <div key={index} className="flex justify-between items-center p-2 bg-muted/30 rounded">
                        <div>
                          <p className="font-medium text-sm">{precedent.case}</p>
                          <p className="text-xs text-muted-foreground">{precedent.year}</p>
                        </div>
                        <Badge className="bg-legal-gold text-legal-navy">
                          {precedent.relevance}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 bg-legal-gold/10 rounded-lg border border-legal-gold/20">
                  <div className="flex items-start space-x-2">
                    <AlertCircle className="h-5 w-5 text-legal-gold mt-0.5" />
                    <div>
                      <p className="font-medium text-legal-gold">AI Recommendation</p>
                      <p className="text-sm text-foreground mt-1">
                        {analysisResults.recommendation}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <FileText className="mx-auto h-16 w-16 text-muted-foreground/50" />
                <p className="mt-4 text-muted-foreground">
                  Upload a case document or enter case details to begin analysis
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default CaseAnalyzer