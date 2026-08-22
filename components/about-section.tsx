import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"

const skills = [
  "Data Analysis",
  "A/B Testing",
  "Funnel Analysis",
  "User Behavior Analytics",
  "SQL Optimization",
  "KPI/OKR Tracking",
  "Process Optimization",
  "Power BI",
  "Excel (Advanced)",
  "MySQL",
  "Python (Pandas, NumPy)",
  "Agile/Scrum",
  "Cross-functional Coordination",
  "Event Management",
  "Content Strategy",
]

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">About Me</h2>
            <p className="text-xl text-gray-600">
              Operations Intern at ClearTax with a passion for Product, Design, and Data
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Card className="mb-8 shadow-lg border-0">
                <CardContent className="p-8 text-center">
                  <div className="w-40 h-40 mx-auto mb-6 rounded-full overflow-hidden bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center shadow-lg">
                    <Image
                      src="/images/profile-new.jpg"
                      alt="Dhananjay Kumar Tyagi"
                      width={160}
                      height={160}
                      className="rounded-full object-cover"
                    />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Dhananjay Kumar Tyagi</h3>
                  <p className="text-blue-600 font-medium text-lg">Operations Intern at ClearTax</p>
                  <p className="text-gray-600 text-sm mt-2">B.Tech, CSJMU Kanpur (2021-2025)</p>
                </CardContent>
              </Card>
            </div>

            <div>
              <div className="prose prose-lg max-w-none mb-8">
                <p className="text-gray-700 leading-relaxed mb-6">
                  I have a passion for Product, Design, and Data. With a diverse background spanning operations,
                  analytics, and content creation, I love solving real-world problems through user-centric thinking and
                  data-driven decisions. My internship experience at ClearTax has exposed me to system-level processes
                  and user journeys, sharpening my product instincts.
                </p>
                <p className="text-gray-700 leading-relaxed mb-6">
                  I enjoy rethinking how users interact with products, crafting smoother workflows, and optimizing
                  outcomes through insights. Whether it's improving internal efficiency or shaping go-to-market
                  strategies, I'm driven by impact. Outside the workspace, I'm a curious learner, a content creator, and
                  a budding product thinker.
                </p>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Core Skills & Expertise</h4>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <Badge key={skill} variant="secondary" className="text-sm">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
