import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, Palette, Search, Code } from "lucide-react"

const skillCategories = [
  {
    title: "Product Strategy",
    icon: <TrendingUp className="h-8 w-8 text-blue-600" />,
    skills: ["Data Analysis", "A/B Testing", "KPI/OKR Tracking", "Process Optimization"],
  },
  {
    title: "Product Design",
    icon: <Palette className="h-8 w-8 text-purple-600" />,
    skills: ["User Experience", "Workflow Design", "Product Thinking", "User-Centric Design"],
  },
  {
    title: "Market & User Research",
    icon: <Search className="h-8 w-8 text-green-600" />,
    skills: ["Market Analysis", "User Behavior Analytics", "Funnel Analysis", "Performance Tracking"],
  },
  {
    title: "Analytics & Programming",
    icon: <Code className="h-8 w-8 text-orange-600" />,
    skills: ["Python (Pandas, NumPy)", "SQL Optimization", "Power BI", "Excel (Advanced)"],
  },
]

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-green-50 via-blue-50 to-purple-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Column - Description */}
            <div>
              <div className="mb-6">
                <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">MY SKILLS</p>
                <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight mb-6">
                  Building products for
                  <br />
                  Next Billion Users
                </h2>
              </div>

              <p className="text-lg text-gray-700 leading-relaxed">
                With my operations and analytics background, I bring a data-driven mindset for building products
                efficiently. My technical experience uniquely connects me to building products that understand and
                enhance user experiences through systematic problem-solving and process optimization.
              </p>
            </div>

            {/* Right Column - Skills Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {skillCategories.map((category, index) => (
                <Card
                  key={index}
                  className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-0 shadow-md"
                >
                  <CardContent className="p-6">
                    <div className="mb-4">{category.icon}</div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{category.title}</h3>
                    <div className="space-y-1">
                      {category.skills.map((skill, skillIndex) => (
                        <p key={skillIndex} className="text-gray-600 text-sm">
                          {skill}
                          {skillIndex < category.skills.length - 1 && ","}
                        </p>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
