import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Upload, Mic, FileText, Users, MapPin } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

interface CaseInputData {
  facts: string
  jurisdiction: string
  relevantStatutes: string
  affectedPopulations: string[]
  contextNotes: string
  inputMethod: 'text' | 'document' | 'voice'
}

interface CaseInputFormProps {
  onSubmit: (data: CaseInputData) => void
}

const CaseInputForm = ({ onSubmit }: CaseInputFormProps) => {
  const [caseData, setCaseData] = useState<CaseInputData>({
    facts: '',
    jurisdiction: '',
    relevantStatutes: '',
    affectedPopulations: [],
    contextNotes: '',
    inputMethod: 'text'
  })
  const [isRecording, setIsRecording] = useState(false)

  console.log('CaseInputForm rendering', caseData)

  const handleSubmit = () => {
    console.log('Submitting case data:', caseData)
    onSubmit(caseData)
  }

  const handlePopulationAdd = (population: string) => {
    if (population && !caseData.affectedPopulations.includes(population)) {
      setCaseData(prev => ({
        ...prev,
        affectedPopulations: [...prev.affectedPopulations, population]
      }))
    }
  }

  const handlePopulationRemove = (population: string) => {
    setCaseData(prev => ({
      ...prev,
      affectedPopulations: prev.affectedPopulations.filter(p => p !== population)
    }))
  }

  const toggleRecording = () => {
    setIsRecording(!isRecording)
    console.log(`Voice recording ${!isRecording ? 'started' : 'stopped'}`)
  }

  return (
    <Card className="professional-shadow">
      <CardHeader>
        <CardTitle className="flex items-center text-legal-gold">
          <FileText className="mr-2 h-5 w-5" />
          Case Input & Analysis Setup
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Provide comprehensive case details for CDRE analysis
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Input Method Selection */}
        <div className="flex space-x-2">
          <Button
            variant={caseData.inputMethod === 'text' ? 'default' : 'outline'}
            onClick={() => setCaseData(prev => ({ ...prev, inputMethod: 'text' }))}
            className={caseData.inputMethod === 'text' ? 'bg-legal-gold text-legal-navy' : ''}
          >
            <FileText className="mr-2 h-4 w-4" />
            Text Input
          </Button>
          <Button
            variant={caseData.inputMethod === 'document' ? 'default' : 'outline'}
            onClick={() => setCaseData(prev => ({ ...prev, inputMethod: 'document' }))}
            className={caseData.inputMethod === 'document' ? 'bg-legal-gold text-legal-navy' : ''}
          >
            <Upload className="mr-2 h-4 w-4" />
            Document Upload
          </Button>
          <Button
            variant={caseData.inputMethod === 'voice' ? 'default' : 'outline'}
            onClick={() => setCaseData(prev => ({ ...prev, inputMethod: 'voice' }))}
            className={caseData.inputMethod === 'voice' ? 'bg-legal-gold text-legal-navy' : ''}
          >
            <Mic className="mr-2 h-4 w-4" />
            Voice Input
          </Button>
        </div>

        {/* Case Facts Input */}
        {caseData.inputMethod === 'text' && (
          <div className="space-y-2">
            <Label htmlFor="case-facts">Case Facts</Label>
            <Textarea
              id="case-facts"
              placeholder="Describe the case facts, circumstances, and key details..."
              value={caseData.facts}
              onChange={(e) => setCaseData(prev => ({ ...prev, facts: e.target.value }))}
              className="min-h-[120px] legal-document"
            />
          </div>
        )}

        {caseData.inputMethod === 'document' && (
          <div className="border-2 border-dashed border-legal-gold/30 rounded-lg p-8 text-center">
            <Upload className="mx-auto h-12 w-12 text-legal-gold/60" />
            <p className="mt-2 text-sm text-muted-foreground">
              Drop case documents here or click to upload
            </p>
            <Button variant="outline" className="mt-2 border-legal-gold/20">
              Choose Files
            </Button>
          </div>
        )}

        {caseData.inputMethod === 'voice' && (
          <div className="text-center p-8 bg-legal-gold/5 rounded-lg border border-legal-gold/20">
            <Button
              onClick={toggleRecording}
              className={`mx-auto h-16 w-16 rounded-full ${
                isRecording ? 'bg-red-500 hover:bg-red-600 animate-pulse' : 'bg-legal-gold hover:bg-legal-gold/90'
              } text-white`}
            >
              <Mic className="h-8 w-8" />
            </Button>
            <p className="mt-4 text-sm">
              {isRecording ? 'Recording... Click to stop' : 'Click to start voice recording'}
            </p>
            {isRecording && (
              <p className="text-xs text-muted-foreground mt-2">
                Speak clearly about the case facts and circumstances
              </p>
            )}
          </div>
        )}

        {/* Metadata Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="jurisdiction">Jurisdiction</Label>
            <Select value={caseData.jurisdiction} onValueChange={(value) => 
              setCaseData(prev => ({ ...prev, jurisdiction: value }))
            }>
              <SelectTrigger>
                <SelectValue placeholder="Select jurisdiction" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="federal">Federal Court</SelectItem>
                <SelectItem value="state-ca">California State</SelectItem>
                <SelectItem value="state-ny">New York State</SelectItem>
                <SelectItem value="state-tx">Texas State</SelectItem>
                <SelectItem value="international">International</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="statutes">Relevant Statutes</Label>
            <Input
              id="statutes"
              placeholder="e.g., Title VII, ADA, Civil Rights Act..."
              value={caseData.relevantStatutes}
              onChange={(e) => setCaseData(prev => ({ ...prev, relevantStatutes: e.target.value }))}
            />
          </div>
        </div>

        {/* Affected Populations */}
        <div className="space-y-2">
          <Label>Affected Populations</Label>
          <div className="flex flex-wrap gap-2 mb-2">
            {caseData.affectedPopulations.map((population) => (
              <Badge 
                key={population} 
                variant="secondary" 
                className="cursor-pointer"
                onClick={() => handlePopulationRemove(population)}
              >
                {population} ×
              </Badge>
            ))}
          </div>
          <div className="flex space-x-2">
            <Input
              placeholder="Add affected population (e.g., minorities, elderly, disabled)"
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  handlePopulationAdd(e.currentTarget.value)
                  e.currentTarget.value = ''
                }
              }}
            />
            <Button
              type="button"
              variant="outline"
              onClick={(e) => {
                const input = e.currentTarget.previousElementSibling as HTMLInputElement
                handlePopulationAdd(input.value)
                input.value = ''
              }}
            >
              <Users className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Context Notes */}
        <div className="space-y-2">
          <Label htmlFor="context-notes">Cultural & Social Context Notes</Label>
          <Textarea
            id="context-notes"
            placeholder="Additional context about cultural, social, or community factors that may be relevant..."
            value={caseData.contextNotes}
            onChange={(e) => setCaseData(prev => ({ ...prev, contextNotes: e.target.value }))}
            className="min-h-[80px]"
          />
        </div>

        {/* Submit Button */}
        <Button 
          onClick={handleSubmit}
          disabled={!caseData.facts && caseData.inputMethod === 'text'}
          className="w-full gold-gradient text-legal-navy font-medium"
        >
          <MapPin className="mr-2 h-4 w-4" />
          Begin CDRE Analysis
        </Button>
      </CardContent>
    </Card>
  )
}

export default CaseInputForm