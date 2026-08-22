import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, ArrowRight, BarChart3, Smartphone } from "lucide-react"

const featuredStudies = [
  {
    id: "marketing-dashboard",
    company: "Marketing Campaign Analysis",
    category: "Data Analysis",
    title: "How to optimize marketing channel performance?",
    description: "Built interactive dashboard for rapid channel and cohort performance analysis using advanced Excel.",
    icon: <BarChart3 className="h-6 w-6" />,
    color: "bg-blue-100 text-blue-800",
    featured: true,
  },
  {
    id: "mobile-pricing",
    company: "Mobile Manufacturer",
    category: "Market Analysis",
    title: "What drives mobile device pricing strategies?",
    description: "SQL-based analysis uncovering pricing patterns and feature-market positioning relationships.",
    icon: <Smartphone className="h-6 w-6" />,
    color: "bg-green-100 text-green-800",
    featured: true,
  },
]

export function FeaturedCaseStudies() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <Star className="h-6 w-6 text-yellow-500 mr-2" />
            <h2 className="text-3xl font-bold text-gray-900">Featured Case Studies</h2>
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Highlighted projects showcasing analytical thinking and product problem-solving
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {featuredStudies.map((study) => (
            <Link key={study.id} href={`/case-study/${study.id}`}>
              <Card className="h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer group border-2 hover:border-blue-200">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-4">
                    <Badge className={`${study.color} text-sm font-medium`}>
                      <span className="flex items-center gap-2">
                        {study.icon}
                        {study.category}
                      </span>
                    </Badge>
                    <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-blue-600 transition-colors" />
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {study.company}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <h3 className="font-semibold text-gray-800 mb-3 leading-snug text-lg">{study.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{study.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
