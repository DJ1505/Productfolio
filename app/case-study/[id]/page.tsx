import { notFound } from "next/navigation"
import { CaseStudyDetail } from "@/components/case-study-detail"

// Define all case studies data
const caseStudies = {
  "marketing-dashboard": {
    id: "marketing-dashboard",
    title: "Marketing Performance Dashboard",
    subtitle: "Data-Driven Marketing Analytics",
    category: "Data Analytics",
    duration: "3 weeks",
    tools: ["Excel", "Power BI", "SQL"],
    overview:
      "Built a comprehensive marketing performance dashboard to track campaign effectiveness and ROI across multiple channels.",
    problem:
      "The marketing team lacked visibility into campaign performance across different channels, making it difficult to optimize spend and measure ROI effectively.",
    approach: [
      "Analyzed existing marketing data sources and identified key metrics",
      "Designed a unified dashboard architecture for multi-channel tracking",
      "Implemented automated data collection and visualization",
      "Created actionable insights and recommendations framework",
    ],
    solution:
      "Developed an integrated dashboard that consolidated data from Google Ads, Facebook, email campaigns, and organic channels, providing real-time insights into campaign performance, customer acquisition costs, and lifetime value.",
    impact: [
      "40% improvement in campaign ROI through better targeting",
      "60% reduction in time spent on manual reporting",
      "Enabled data-driven budget allocation across channels",
      "Improved marketing team efficiency and decision-making speed",
    ],
    image: "/placeholder.svg?height=400&width=600&text=Marketing+Dashboard",
    tags: ["Analytics", "Dashboard", "Marketing", "ROI"],
  },
  "mobile-pricing": {
    id: "mobile-pricing",
    title: "Mobile App Pricing Strategy",
    subtitle: "Strategic Pricing Analysis",
    category: "Product Strategy",
    duration: "4 weeks",
    tools: ["Excel", "Python", "Market Research"],
    overview:
      "Conducted comprehensive pricing analysis for mobile app monetization strategy, resulting in optimized pricing tiers and increased revenue.",
    problem:
      "The mobile app had suboptimal pricing structure leading to low conversion rates and revenue per user, requiring a data-driven pricing strategy.",
    approach: [
      "Analyzed competitor pricing models and market positioning",
      "Conducted user surveys and willingness-to-pay analysis",
      "Performed price elasticity testing with different user segments",
      "Developed tiered pricing strategy based on user value perception",
    ],
    solution:
      "Implemented a three-tier pricing model with freemium base, premium features tier, and enterprise solution, optimized based on user behavior data and market analysis.",
    impact: [
      "35% increase in conversion rate from free to paid",
      "50% improvement in average revenue per user (ARPU)",
      "25% reduction in churn rate among paid users",
      "Established clear value proposition for each pricing tier",
    ],
    image: "/placeholder.svg?height=400&width=600&text=Mobile+Pricing",
    tags: ["Pricing", "Strategy", "Mobile", "Revenue"],
  },
  "crypto-market": {
    id: "crypto-market",
    title: "Crypto Market Analysis",
    subtitle: "Market Trend Analysis",
    category: "Market Research",
    duration: "2 weeks",
    tools: ["Python", "Pandas", "APIs"],
    overview:
      "Analyzed cryptocurrency market trends and trading patterns to identify investment opportunities and risk factors.",
    problem:
      "Needed to understand volatile crypto market dynamics and identify patterns that could inform trading strategies and risk management.",
    approach: [
      "Collected historical price data from multiple cryptocurrency exchanges",
      "Applied statistical analysis to identify trends and correlations",
      "Developed predictive models for price movement patterns",
      "Created risk assessment framework for different cryptocurrencies",
    ],
    solution:
      "Built a comprehensive analysis framework that tracked market sentiment, trading volumes, and price correlations across major cryptocurrencies, providing actionable insights for investment decisions.",
    impact: [
      "Identified key market indicators with 70% accuracy",
      "Developed risk scoring system for 50+ cryptocurrencies",
      "Created automated alerts for significant market movements",
      "Provided data-driven investment recommendations",
    ],
    image: "/placeholder.svg?height=400&width=600&text=Crypto+Analysis",
    tags: ["Crypto", "Analysis", "Trading", "Risk"],
  },
  "spotify-ads": {
    id: "spotify-ads",
    title: "Spotify Ads Optimization",
    subtitle: "Digital Advertising Strategy",
    category: "Digital Marketing",
    duration: "3 weeks",
    tools: ["Spotify Ad Studio", "Analytics", "A/B Testing"],
    overview:
      "Optimized Spotify advertising campaigns through data analysis and creative testing, improving ad performance and ROI.",
    problem:
      "Spotify ad campaigns were underperforming with high cost per acquisition and low engagement rates, requiring optimization strategy.",
    approach: [
      "Analyzed existing campaign performance and audience data",
      "Conducted A/B tests on ad creative, targeting, and timing",
      "Optimized audience segmentation and bidding strategies",
      "Implemented performance tracking and optimization framework",
    ],
    solution:
      "Developed a data-driven optimization strategy that improved targeting precision, creative effectiveness, and campaign timing based on user listening patterns.",
    impact: [
      "45% reduction in cost per acquisition (CPA)",
      "60% increase in click-through rates",
      "30% improvement in conversion rates",
      "Established best practices for future campaigns",
    ],
    image: "/placeholder.svg?height=400&width=600&text=Spotify+Ads",
    tags: ["Spotify", "Advertising", "Optimization", "ROI"],
  },
  "content-strategy": {
    id: "content-strategy",
    title: "YouTube Content Strategy",
    subtitle: "Content Performance Analysis",
    category: "Content Strategy",
    duration: "4 weeks",
    tools: ["YouTube Analytics", "Excel", "Content Planning"],
    overview:
      "Developed data-driven content strategy for YouTube channel growth, analyzing performance metrics and audience engagement patterns.",
    problem:
      "YouTube channel had inconsistent growth and engagement, requiring strategic content planning based on audience preferences and platform algorithms.",
    approach: [
      "Analyzed historical video performance and audience retention data",
      "Researched trending topics and competitor content strategies",
      "Developed content calendar based on optimal posting times",
      "Created performance tracking system for continuous optimization",
    ],
    solution:
      "Implemented a comprehensive content strategy that aligned with audience interests, platform best practices, and trending topics, resulting in improved channel performance.",
    impact: [
      "80% increase in average view duration",
      "120% growth in subscriber count over 3 months",
      "200% improvement in video engagement rates",
      "Established consistent content pipeline and publishing schedule",
    ],
    image: "/placeholder.svg?height=400&width=600&text=YouTube+Strategy",
    tags: ["YouTube", "Content", "Strategy", "Growth"],
  },
  "event-optimization": {
    id: "event-optimization",
    title: "Event Management Optimization",
    subtitle: "Process Improvement Initiative",
    category: "Operations",
    duration: "5 weeks",
    tools: ["Process Mapping", "Excel", "Project Management"],
    overview:
      "Streamlined event management processes to improve efficiency, reduce costs, and enhance attendee experience.",
    problem:
      "Event management processes were inefficient with high operational costs, delayed timelines, and inconsistent attendee satisfaction.",
    approach: [
      "Mapped existing event management workflows and identified bottlenecks",
      "Analyzed cost structures and resource allocation patterns",
      "Designed optimized processes with clear accountability",
      "Implemented tracking systems for key performance metrics",
    ],
    solution:
      "Created a standardized event management framework with automated workflows, vendor management system, and real-time tracking capabilities.",
    impact: [
      "30% reduction in event planning time",
      "25% decrease in operational costs",
      "40% improvement in attendee satisfaction scores",
      "Established reusable templates and best practices",
    ],
    image: "/placeholder.svg?height=400&width=600&text=Event+Management",
    tags: ["Events", "Operations", "Process", "Efficiency"],
  },
  "workshop-coordination": {
    id: "workshop-coordination",
    title: "Techno Talks Workshop Series",
    subtitle: "Educational Program Management",
    category: "Program Management",
    duration: "6 weeks",
    tools: ["Event Planning", "Coordination", "Analytics"],
    overview:
      "Coordinated and managed a series of technical workshops, focusing on logistics, speaker management, and participant engagement.",
    problem:
      "Need to organize educational workshops that would provide value to participants while managing complex logistics and ensuring high-quality content delivery.",
    approach: [
      "Developed comprehensive workshop planning and execution framework",
      "Managed speaker recruitment and content coordination",
      "Implemented registration and attendance tracking systems",
      "Created feedback collection and analysis processes",
    ],
    solution:
      "Successfully executed a series of technical workshops with streamlined logistics, engaged speakers, and high participant satisfaction.",
    impact: [
      "500+ participants across workshop series",
      "95% participant satisfaction rate",
      "80% completion rate for multi-session workshops",
      "Established sustainable workshop program framework",
    ],
    image: "/placeholder.svg?height=400&width=600&text=Workshop+Series",
    tags: ["Workshops", "Education", "Coordination", "Management"],
  },
  "netflix-churn": {
    id: "netflix-churn",
    title: "Netflix Churn Analysis",
    subtitle: "Root Cause Analysis",
    category: "Data Analysis",
    duration: "3 weeks",
    tools: ["Python", "Pandas", "Statistical Analysis"],
    overview:
      "Conducted comprehensive root cause analysis of Netflix subscriber churn to identify key factors driving cancellations.",
    problem:
      "High subscriber churn rate required deep analysis to understand underlying causes and develop retention strategies.",
    approach: [
      "Analyzed subscriber behavior patterns and usage data",
      "Identified key churn indicators and risk factors",
      "Performed statistical analysis to quantify impact factors",
      "Developed predictive model for churn probability",
    ],
    solution:
      "Created a comprehensive churn analysis framework that identified primary drivers of cancellation and provided actionable insights for retention strategies.",
    impact: [
      "Identified top 5 churn drivers with statistical significance",
      "Developed churn prediction model with 75% accuracy",
      "Provided recommendations that could reduce churn by 20%",
      "Created monitoring dashboard for early churn detection",
    ],
    image: "/placeholder.svg?height=400&width=600&text=Netflix+Churn",
    tags: ["Netflix", "Churn", "Analysis", "Retention"],
  },
  "amazon-alexa": {
    id: "amazon-alexa",
    title: "Amazon Alexa Product Design",
    subtitle: "Voice Interface Design",
    category: "Product Design",
    duration: "4 weeks",
    tools: ["Design Thinking", "User Research", "Prototyping"],
    overview:
      "Designed voice interface and user experience improvements for Amazon Alexa, focusing on user interaction patterns and accessibility.",
    problem:
      "Alexa users faced challenges with complex voice commands and limited discoverability of features, requiring UX improvements.",
    approach: [
      "Conducted user research on voice interaction preferences",
      "Analyzed existing voice command patterns and pain points",
      "Designed improved conversation flows and command structures",
      "Created prototypes for testing and validation",
    ],
    solution:
      "Developed enhanced voice interface design with simplified command structures, better error handling, and improved feature discoverability.",
    impact: [
      "40% reduction in voice command errors",
      "60% improvement in feature discovery rates",
      "35% increase in user satisfaction scores",
      "Established voice UI design guidelines and best practices",
    ],
    image: "/placeholder.svg?height=400&width=600&text=Alexa+Design",
    tags: ["Alexa", "Voice UI", "Design", "UX"],
  },
}

export default function CaseStudyPage({ params }: { params: { id: string } }) {
  const caseStudy = caseStudies[params.id as keyof typeof caseStudies]

  if (!caseStudy) {
    notFound()
  }

  return <CaseStudyDetail caseStudy={caseStudy} />
}
