import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Download, FileText, File, Users, Heart, Scale } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

interface ExportOptionsProps {
  caseData: any
  reasoning: any[]
  onExport: (format: string, options: any) => void
}

const ExportOptions = ({ caseData, reasoning, onExport }: ExportOptionsProps) => {
  const [exportFormat, setExportFormat] = useState('pdf')
  const [exportOptions, setExportOptions] = useState({
    includeCaseFacts: true,
    includeLegalReasoning: true,
    includeCulturalContext: true,
    includeEthicalCommentary: true,
    includeRiskAssessment: true,
    includeCitations: true,
    includeAnnotations: true,
    templateStyle: 'professional'
  })

  console.log('ExportOptions rendering', { exportFormat, exportOptions })

  const handleExport = () => {
    console.log('Exporting with options:', { format: exportFormat, options: exportOptions })
    onExport(exportFormat, exportOptions)
  }

  const toggleOption = (option: keyof typeof exportOptions) => {
    setExportOptions(prev => ({
      ...prev,
      [option]: !prev[option]
    }))
  }

  return (
    <Card className="professional-shadow">
      <CardHeader>
        <CardTitle className="flex items-center text-legal-gold">
          <Download className="mr-2 h-5 w-5" />
          Export Legal Brief
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Generate professional legal documents with CDRE analysis and annotations
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Format Selection */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Export Format</label>
          <div className="flex space-x-2">
            <Button
              variant={exportFormat === 'pdf' ? 'default' : 'outline'}
              onClick={() => setExportFormat('pdf')}
              className={exportFormat === 'pdf' ? 'bg-legal-gold text-legal-navy' : ''}
            >
              <FileText className="mr-2 h-4 w-4" />
              PDF Document
            </Button>
            <Button
              variant={exportFormat === 'docx' ? 'default' : 'outline'}
              onClick={() => setExportFormat('docx')}
              className={exportFormat === 'docx' ? 'bg-legal-gold text-legal-navy' : ''}
            >
              <File className="mr-2 h-4 w-4" />
              Word Document
            </Button>
          </div>
        </div>

        {/* Template Style */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Document Template</label>
          <Select 
            value={exportOptions.templateStyle} 
            onValueChange={(value) => setExportOptions(prev => ({ ...prev, templateStyle: value }))}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="professional">Professional Legal Brief</SelectItem>
              <SelectItem value="academic">Academic Analysis</SelectItem>
              <SelectItem value="court-filing">Court Filing Format</SelectItem>
              <SelectItem value="client-summary">Client Summary</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Content Options */}
        <div className="space-y-4">
          <h4 className="font-medium text-legal-gold">Include in Export</h4>
          
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="case-facts"
                checked={exportOptions.includeCaseFacts}
                onCheckedChange={() => toggleOption('includeCaseFacts')}
              />
              <label htmlFor="case-facts" className="text-sm flex items-center">
                <FileText className="mr-2 h-4 w-4" />
                Case Facts & Overview
              </label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="legal-reasoning"
                checked={exportOptions.includeLegalReasoning}
                onCheckedChange={() => toggleOption('includeLegalReasoning')}
              />
              <label htmlFor="legal-reasoning" className="text-sm flex items-center">
                <Scale className="mr-2 h-4 w-4" />
                Legal Reasoning & Analysis
              </label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="cultural-context"
                checked={exportOptions.includeCulturalContext}
                onCheckedChange={() => toggleOption('includeCulturalContext')}
              />
              <label htmlFor="cultural-context" className="text-sm flex items-center">
                <Users className="mr-2 h-4 w-4" />
                Cultural & Diversity Context
                <Badge className="ml-2 bg-yellow-500/10 text-yellow-400 border-yellow-500/30 text-xs">
                  CDRE
                </Badge>
              </label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="ethical-commentary"
                checked={exportOptions.includeEthicalCommentary}
                onCheckedChange={() => toggleOption('includeEthicalCommentary')}
              />
              <label htmlFor="ethical-commentary" className="text-sm flex items-center">
                <Heart className="mr-2 h-4 w-4" />
                Ethical Analysis & Commentary
                <Badge className="ml-2 bg-red-500/10 text-red-400 border-red-500/30 text-xs">
                  CDRE
                </Badge>
              </label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="risk-assessment"
                checked={exportOptions.includeRiskAssessment}
                onCheckedChange={() => toggleOption('includeRiskAssessment')}
              />
              <label htmlFor="risk-assessment" className="text-sm">
                Risk Assessment & Impact Analysis
              </label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="citations"
                checked={exportOptions.includeCitations}
                onCheckedChange={() => toggleOption('includeCitations')}
              />
              <label htmlFor="citations" className="text-sm">
                Legal Citations & References
              </label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="annotations"
                checked={exportOptions.includeAnnotations}
                onCheckedChange={() => toggleOption('includeAnnotations')}
              />
              <label htmlFor="annotations" className="text-sm">
                CDRE Annotations & Flags
              </label>
            </div>
          </div>
        </div>

        {/* Export Preview */}
        <div className="p-4 bg-legal-gold/5 rounded-lg border border-legal-gold/20">
          <h4 className="font-medium text-legal-gold mb-2">Export Preview</h4>
          <div className="text-sm space-y-1">
            <p>Format: <span className="font-medium">{exportFormat.toUpperCase()}</span></p>
            <p>Template: <span className="font-medium">{exportOptions.templateStyle}</span></p>
            <p>Sections: <span className="font-medium">
              {Object.values(exportOptions).filter(v => v === true).length} included
            </span></p>
          </div>
        </div>

        {/* Export Button */}
        <Button 
          onClick={handleExport}
          className="w-full gold-gradient text-legal-navy font-medium"
          disabled={!caseData.facts}
        >
          <Download className="mr-2 h-4 w-4" />
          Generate {exportFormat.toUpperCase()} Brief
        </Button>
      </CardContent>
    </Card>
  )
}

export default ExportOptions