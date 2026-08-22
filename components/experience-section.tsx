import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { CalendarDays, MapPin, Building2 } from "lucide-react"
import Image from "next/image"

const experiences = [
  {
    id: 1,
    title: "Operations Intern",
    company: "ClearTax",
    logo: "/images/cleartax-logo.png",
    location: "Bengaluru, Karnataka",
    duration: "Aug 2024 - Present",
    type: "Internship",
    description: [
      "Analyzed user workflows and backend systems to identify optimization opportunities",
      "Collaborated with cross-functional teams to improve internal tools and processes",
      "Conducted data analysis on user journeys to enhance product experience",
      "Supported operations team in streamlining business processes and workflows",
    ],
    skills: ["Data Analysis", "Process Optimization", "SQL", "Excel", "Cross-functional Collaboration"],
  },
]

export function ExperienceSection() {
  return (
    <section id="experience" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Experience</h2>
            <p className="text-xl text-gray-600">My professional journey in operations and analytics</p>
          </div>

          <div className="space-y-8">
            {experiences.map((experience) => (
              <Card key={experience.id} className="shadow-lg border-0 hover:shadow-xl transition-shadow">
                <CardContent className="p-8">
                  <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                    {/* Company Logo */}
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 bg-white rounded-lg border-2 border-gray-100 p-2 shadow-sm">
                        <Image
                          src={experience.logo || "/placeholder.svg"}
                          alt={`${experience.company} logo`}
                          width={48}
                          height={48}
                          className="w-full h-full object-contain"
                        />
                      </div>
                    </div>

                    {/* Experience Details */}
                    <div className="flex-1">
                      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-4">
                        <div>
                          <h3 className="text-2xl font-bold text-gray-900 mb-2">{experience.title}</h3>
                          <div className="flex items-center gap-2 text-lg text-blue-600 font-semibold mb-3">
                            <Building2 className="h-5 w-5" />
                            {experience.company}
                          </div>
                        </div>
                        <Badge variant="secondary" className="text-sm font-medium">
                          {experience.type}
                        </Badge>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-4 mb-6">
                        <div className="flex items-center gap-2 text-gray-600">
                          <CalendarDays className="h-4 w-4" />
                          <span className="text-sm font-medium">{experience.duration}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <MapPin className="h-4 w-4" />
                          <span className="text-sm font-medium">{experience.location}</span>
                        </div>
                      </div>

                      <div className="mb-6">
                        <h4 className="text-lg font-semibold text-gray-900 mb-3">Key Responsibilities</h4>
                        <ul className="space-y-2">
                          {experience.description.map((item, index) => (
                            <li key={index} className="flex items-start gap-3">
                              <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                              <span className="text-gray-700 leading-relaxed">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-lg font-semibold text-gray-900 mb-3">Skills & Technologies</h4>
                        <div className="flex flex-wrap gap-2">
                          {experience.skills.map((skill) => (
                            <Badge key={skill} variant="outline" className="text-sm">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
