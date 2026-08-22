import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Target, Lightbulb, TrendingUp, CheckCircle, Zap } from "lucide-react"
import Link from "next/link"

interface CaseStudy {
  company: string
  category: string
  title: string
  background: string
  problem: string
  approach: string[]
  solution: string[]
  impact: string
}

interface CaseStudyDetailProps {
  caseStudy: CaseStudy
}

export function CaseStudyDetail({ caseStudy }: CaseStudyDetailProps) {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <Link href="/">
          <Button variant="ghost" className="mb-8 hover:bg-gray-100">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Case Studies
          </Button>
        </Link>

        <div className="mb-8">
          <Badge className="mb-4 bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1">{caseStudy.category}</Badge>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 leading-tight">
            {caseStudy.company}: {caseStudy.title}
          </h1>
        </div>

        <div className="space-y-8">
          <Card className="border-l-4 border-l-blue-500">
            <CardContent className="p-8">
              <div className="flex items-center mb-4">
                <Target className="h-6 w-6 text-blue-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">📋 Background</h2>
              </div>
              <p className="text-gray-700 leading-relaxed text-lg">{caseStudy.background}</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-red-500">
            <CardContent className="p-8">
              <div className="flex items-center mb-4">
                <Target className="h-6 w-6 text-red-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">🎯 Problem Statement</h2>
              </div>
              <p className="text-gray-700 leading-relaxed text-lg">{caseStudy.problem}</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-purple-500">
            <CardContent className="p-8">
              <div className="flex items-center mb-4">
                <TrendingUp className="h-6 w-6 text-purple-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">🔍 Approach</h2>
              </div>
              <ul className="space-y-3">
                {caseStudy.approach.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700 leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-yellow-500">
            <CardContent className="p-8">
              <div className="flex items-center mb-4">
                <Lightbulb className="h-6 w-6 text-yellow-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">💡 Solution & Recommendations</h2>
              </div>
              <div className="space-y-4">
                {caseStudy.solution.map((item, index) => (
                  <div key={index} className="border-l-4 border-blue-500 pl-4 py-2">
                    <p className="text-gray-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: item }} />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-green-50 border-green-200 border-l-4 border-l-green-500">
            <CardContent className="p-8">
              <div className="flex items-center mb-4">
                <Zap className="h-6 w-6 text-green-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">📈 Impact & Learning</h2>
              </div>
              <p className="text-gray-700 leading-relaxed text-lg">{caseStudy.impact}</p>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 text-center">
          <Link href="/">
            <Button size="lg" className="text-lg px-8 py-3 bg-blue-600 hover:bg-blue-700">
              View More Case Studies
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
