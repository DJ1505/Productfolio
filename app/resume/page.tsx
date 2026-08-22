import { Header } from "@/components/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Download, Mail, Phone, MapPin, Github, Linkedin } from "lucide-react"

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Dhananjay Kumar Tyagi</h1>
            <div className="flex flex-wrap justify-center gap-4 text-gray-600 mb-4">
              <div className="flex items-center">
                <Phone className="h-4 w-4 mr-2" />
                +91-9411263147
              </div>
              <div className="flex items-center">
                <Mail className="h-4 w-4 mr-2" />
                dhananjaykumartyagi@gmail.com
              </div>
              <div className="flex items-center">
                <MapPin className="h-4 w-4 mr-2" />
                Bengaluru, Karnataka – 560102
              </div>
            </div>
            <div className="flex justify-center gap-4">
              <a href="https://github.com/dhananjay-tyagi" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="sm">
                  <Github className="h-4 w-4 mr-2" />
                  GitHub
                </Button>
              </a>
              <a href="https://linkedin.com/in/dhananjay-tyagi" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="sm">
                  <Linkedin className="h-4 w-4 mr-2" />
                  LinkedIn
                </Button>
              </a>
              <a href="/resume.pdf" download="Dhananjay_Tyagi_Resume.pdf">
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Download PDF
                </Button>
              </a>
            </div>
          </div>

          {/* Summary */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-gray-900">Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 leading-relaxed">
                Aspiring Operations & Data Analyst with hands-on experience in process optimization, cross-functional
                project coordination, and data-driven execution. Skilled in streamlining workflows, tracking KPIs,
                supporting team operations, and ensuring timely and smooth delivery of business outcomes. Adept at
                collaborating across product, marketing, and people teams, and comfortable operating in fast-paced,
                ambiguous startup environments.
              </p>
            </CardContent>
          </Card>

          {/* Technical Skills */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-gray-900">Technical Skills</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Concepts</h4>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Data Analysis",
                      "A/B Testing",
                      "Funnel Analysis",
                      "User Behavior Analytics",
                      "Product Metrics",
                      "SQL Optimization",
                      "Statistics",
                      "Data Cleaning",
                      "Agile/Scrum",
                      "KPI/OKR Tracking",
                      "Process Optimization",
                    ].map((skill) => (
                      <Badge key={skill} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Analytics Tools</h4>
                  <div className="flex flex-wrap gap-2">
                    {["Excel (Advanced)", "Power BI", "Google Sheets"].map((tool) => (
                      <Badge key={tool} variant="secondary">
                        {tool}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Programming</h4>
                  <div className="flex flex-wrap gap-2">
                    {["Pandas", "NumPy (Basic)", "Matplotlib", "Seaborn", "SQL"].map((lang) => (
                      <Badge key={lang} variant="secondary">
                        {lang}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Databases</h4>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">MySQL (Proficient)</Badge>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Visualization</h4>
                  <div className="flex flex-wrap gap-2">
                    {["Power BI", "Excel Dashboards", "Figma UI/UX", "PowerPoint (Storytelling)"].map((viz) => (
                      <Badge key={viz} variant="secondary">
                        {viz}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Experience */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-gray-900">
                Operations & Project Coordination Experience
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-gray-900">Workshop Organizer – "Techno Talks" (2023)</h4>
                  <p className="text-gray-600 mb-2">CSJMU, Kanpur</p>
                  <ul className="list-disc list-inside text-gray-700 space-y-1">
                    <li>Coordinated end-to-end operations for a student workshop attended by 50+ participants.</li>
                    <li>Collaborated across promotion, logistics, and hosting to ensure smooth execution.</li>
                    <li>Practiced public speaking, stakeholder coordination, and event management.</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">YouTube Content Creator – Tech Explainers</h4>
                  <ul className="list-disc list-inside text-gray-700 space-y-1">
                    <li>Managed content planning, scripting, production, and performance tracking.</li>
                    <li>Independently executed projects with measurable outputs (views, engagement).</li>
                    <li>Gained experience in process ownership, deadline management, and execution at scale.</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Projects */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-gray-900">Projects</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-gray-900">Marketing Campaign Analysis Dashboard</h4>
                  <p className="text-gray-700 mb-2">
                    Developed an interactive marketing campaign dashboard in Excel using advanced pivot tables for rapid
                    channel and cohort performance analysis. Automated KPI calculations—engagement, conversion, and
                    opt-out rates—enabling quick insight generation for business stakeholders. Leveraged slicers and
                    conditional formatting to create a user-friendly visualization tool that supported data-driven
                    marketing decisions.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Mobile Manufacturer Data Analysis</h4>
                  <p className="text-gray-700 mb-2">
                    Performed SQL-based analysis to uncover pricing patterns and relationships between device features
                    and market positioning. Provided actionable recommendations for stakeholders. Used SQL For
                    Exploratory Data Analysis.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Cryptocurrency Market Analysis</h4>
                  <p className="text-gray-700 mb-2">
                    A Python-based real-time cryptocurrency market analysis tool that tracks and visualizes market
                    trends using live data. It analyzes market fluctuations, identifies top-performing assets, and
                    provides insights through interactive charts and metrics. Used Python, Pandas, Coin Gecko API,
                    Matplotlib, and Seaborn.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Education */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-gray-900">Education</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-semibold text-gray-900">B.Tech.</h4>
                    <p className="text-gray-600">Chhatrapati Shahu Ji Maharaj University, Kanpur</p>
                  </div>
                  <span className="text-gray-600">2021 - 2025</span>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-semibold text-gray-900">Senior Secondary</h4>
                    <p className="text-gray-600">CBSE Board</p>
                  </div>
                  <span className="text-gray-600">2020</span>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-semibold text-gray-900">Secondary</h4>
                    <p className="text-gray-600">CBSE Board</p>
                  </div>
                  <span className="text-gray-600">2017</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Extracurriculars */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-gray-900">Extracurriculars</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>
                  Started peer-learning group for SQL and Excel; helped 5+ batchmates prepare for campus interviews
                </li>
                <li>YouTube Content Creator: Developed SQL tutorial videos with practical business scenarios</li>
                <li>
                  Community Welfare Cell Member: Organized educational outreach, clothing drives, and taught MS Office
                  to underprivileged children
                </li>
                <li>
                  Event Management: Core team member for departmental fest; managed logistics and guest coordination
                </li>
                <li>Digital Content Creation: Designed promotional posters using Canva for college events</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
