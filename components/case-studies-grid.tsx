import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, TrendingUp, Target, Calculator, Lightbulb, Users, BarChart3, Smartphone } from "lucide-react"

const caseStudies = [
  {
    id: "marketing-dashboard",
    company: "Marketing Campaign Analysis",
    category: "Data Analysis",
    title: "How to optimize marketing channel performance?",
    description: "Built interactive dashboard for rapid channel and cohort performance analysis using advanced Excel.",
    icon: <BarChart3 className="h-5 w-5" />,
    color: "bg-blue-100 text-blue-800",
    featured: true,
  },
  {
    id: "mobile-pricing",
    company: "Mobile Manufacturer",
    category: "Market Analysis",
    title: "What drives mobile device pricing strategies?",
    description: "SQL-based analysis uncovering pricing patterns and feature-market positioning relationships.",
    icon: <Smartphone className="h-5 w-5" />,
    color: "bg-green-100 text-green-800",
    featured: true,
  },
  {
    id: "crypto-market",
    company: "Cryptocurrency Market",
    category: "Product Analytics",
    title: "How to track and predict market trends?",
    description: "Real-time market analysis tool with live data visualization and trend identification.",
    icon: <TrendingUp className="h-5 w-5" />,
    color: "bg-purple-100 text-purple-800",
  },
  {
    id: "event-optimization",
    company: "Event Management",
    category: "Process Optimization",
    title: "How to streamline multi-team event operations?",
    description: "Cross-functional coordination and workflow optimization for departmental festival execution.",
    icon: <Target className="h-5 w-5" />,
    color: "bg-orange-100 text-orange-800",
  },
  {
    id: "content-strategy",
    company: "YouTube Content",
    category: "Growth Strategy",
    title: "How to scale educational content for engagement?",
    description: "Content planning, production tracking, and performance optimization for tech education.",
    icon: <Lightbulb className="h-5 w-5" />,
    color: "bg-red-100 text-red-800",
  },
  {
    id: "workshop-coordination",
    company: "Techno Talks Workshop",
    category: "Operations",
    title: "How to coordinate end-to-end workshop operations?",
    description: "Stakeholder coordination and process management for 50+ participant technical workshop.",
    icon: <Users className="h-5 w-5" />,
    color: "bg-indigo-100 text-indigo-800",
  },
  {
    id: "spotify-ads",
    company: "Spotify",
    category: "Product Improvement",
    title: "How would you improve ads on Spotify?",
    description: "Analyzing user experience and revenue optimization for Spotify's advertising platform.",
    icon: <Lightbulb className="h-5 w-5" />,
    color: "bg-green-100 text-green-800",
  },
  {
    id: "netflix-churn",
    company: "Netflix",
    category: "RCA",
    title: "Why are users canceling subscriptions?",
    description: "Investigating subscription churn and retention strategies through data analysis.",
    icon: <Calculator className="h-5 w-5" />,
    color: "bg-red-100 text-red-800",
  },
  {
    id: "amazon-alexa",
    company: "Amazon Alexa",
    category: "Product Design",
    title: "Suggest ways to improve sound quality",
    description: "Enhancing audio experience and user satisfaction for voice assistants.",
    icon: <Target className="h-5 w-5" />,
    color: "bg-blue-100 text-blue-800",
  },
]

export function CaseStudiesGrid() {
  return (
    <section id="case-studies" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {caseStudies.map((study) => (
            <Link key={study.id} href={`/case-study/${study.id}`}>
              <Card className="h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer group border-0 shadow-lg">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-3">
                    <Badge className={`${study.color} text-sm font-medium px-3 py-1`}>
                      <span className="flex items-center gap-1">
                        {study.icon}
                        {study.category}
                      </span>
                    </Badge>
                    <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-blue-600 transition-colors" />
                  </div>
                  <CardTitle className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {study.company}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <h3 className="font-semibold text-gray-800 mb-3 leading-snug">{study.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{study.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
