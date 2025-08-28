import React, { useState } from 'react'
import { Search, Filter, BookOpen, ExternalLink, Star, Calendar } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

const Research = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedJurisdiction, setSelectedJurisdiction] = useState('all')
  
  console.log('Research page rendering')

  const searchResults = [
    {
      title: 'Smith v. Johnson Corporation',
      court: 'Supreme Court of Appeals',
      year: '2023',
      jurisdiction: 'Federal',
      relevance: '96%',
      summary: 'Landmark case establishing new precedent for contract interpretation in commercial disputes involving force majeure clauses.',
      keyPoints: ['Force Majeure', 'Contract Interpretation', 'Commercial Law'],
      citation: '123 F.3d 456 (2023)',
      starred: true
    },
    {
      title: 'ABC Inc. v. XYZ Limited',
      court: 'District Court',
      year: '2022',
      jurisdiction: 'State',
      relevance: '89%',
      summary: 'Court ruling on liability issues in breach of contract cases with emphasis on mitigation of damages.',
      keyPoints: ['Breach of Contract', 'Damages', 'Mitigation'],
      citation: '789 S.Ct. 234 (2022)',
      starred: false
    },
    {
      title: 'Employment Rights Coalition v. State',
      court: 'Court of Appeals',
      year: '2021',
      jurisdiction: 'Federal',
      relevance: '76%',
      summary: 'Significant decision regarding employee rights and employer obligations in workplace discrimination cases.',
      keyPoints: ['Employment Law', 'Discrimination', 'Civil Rights'],
      citation: '456 F.2d 789 (2021)',
      starred: false
    }
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-legal-gold">Legal Research</h1>
          <p className="text-muted-foreground mt-1">
            Comprehensive database of legal precedents and case law
          </p>
        </div>
        <Badge variant="secondary" className="text-legal-gold border-legal-gold/20">
          <BookOpen className="mr-1 h-3 w-3" />
          2.4M Cases Available
        </Badge>
      </div>

      {/* Search Interface */}
      <Card className="professional-shadow">
        <CardHeader>
          <CardTitle className="flex items-center text-legal-gold">
            <Search className="mr-2 h-5 w-5" />
            Case Law Search
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex space-x-4">
            <div className="flex-1">
              <Input
                placeholder="Search cases, statutes, legal concepts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="text-base"
              />
            </div>
            <Select value={selectedJurisdiction} onValueChange={setSelectedJurisdiction}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Jurisdiction" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Jurisdictions</SelectItem>
                <SelectItem value="federal">Federal</SelectItem>
                <SelectItem value="state">State</SelectItem>
                <SelectItem value="local">Local</SelectItem>
              </SelectContent>
            </Select>
            <Button className="gold-gradient text-legal-navy font-medium">
              <Search className="mr-2 h-4 w-4" />
              Search
            </Button>
            <Button variant="outline" className="border-legal-gold/20">
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Search Results */}
      <div className="grid grid-cols-1 gap-4">
        {searchResults.map((result, index) => (
          <Card key={index} className="professional-shadow hover:border-legal-gold/30 transition-colors">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-xl font-semibold text-legal-gold">
                      {result.title}
                    </h3>
                    <Badge 
                      variant="secondary"
                      className="bg-legal-gold/10 text-legal-gold border-legal-gold/20"
                    >
                      {result.relevance} Match
                    </Badge>
                    {result.starred && (
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    )}
                  </div>
                  
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3">
                    <span className="flex items-center">
                      <BookOpen className="mr-1 h-3 w-3" />
                      {result.court}
                    </span>
                    <span className="flex items-center">
                      <Calendar className="mr-1 h-3 w-3" />
                      {result.year}
                    </span>
                    <Badge variant="outline" className="text-xs">
                      {result.jurisdiction}
                    </Badge>
                  </div>

                  <p className="text-foreground mb-3 legal-document">
                    {result.summary}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-3">
                    {result.keyPoints.map((point, pointIndex) => (
                      <Badge key={pointIndex} variant="secondary" className="text-xs">
                        {point}
                      </Badge>
                    ))}
                  </div>

                  <p className="text-sm text-muted-foreground font-mono">
                    Citation: {result.citation}
                  </p>
                </div>

                <div className="flex flex-col space-y-2 ml-6">
                  <Button variant="outline" size="sm" className="border-legal-gold/20">
                    <ExternalLink className="mr-2 h-3 w-3" />
                    View Case
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Star className={`h-3 w-3 ${result.starred ? 'fill-current text-yellow-400' : ''}`} />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Research Tools */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="professional-shadow">
          <CardHeader>
            <CardTitle className="text-legal-gold text-lg">Recent Searches</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Button variant="ghost" className="w-full justify-start text-sm">
                Contract interpretation
              </Button>
              <Button variant="ghost" className="w-full justify-start text-sm">
                Employment discrimination
              </Button>
              <Button variant="ghost" className="w-full justify-start text-sm">
                Intellectual property
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="professional-shadow">
          <CardHeader>
            <CardTitle className="text-legal-gold text-lg">Trending Topics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Badge variant="outline" className="w-full justify-start">
                AI & Privacy Law
              </Badge>
              <Badge variant="outline" className="w-full justify-start">
                Remote Work Rights
              </Badge>
              <Badge variant="outline" className="w-full justify-start">
                Cryptocurrency Regulation
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="professional-shadow">
          <CardHeader>
            <CardTitle className="text-legal-gold text-lg">Quick Access</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Button variant="outline" className="w-full justify-start border-legal-gold/20">
                Federal Statutes
              </Button>
              <Button variant="outline" className="w-full justify-start border-legal-gold/20">
                State Regulations
              </Button>
              <Button variant="outline" className="w-full justify-start border-legal-gold/20">
                Court Rules
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default Research