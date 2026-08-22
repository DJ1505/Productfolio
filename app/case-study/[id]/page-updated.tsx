import { Header } from "@/components/header"
import { CaseStudyDetail } from "@/components/case-study-detail"
import { notFound } from "next/navigation"

const caseStudies = {
  "marketing-dashboard": {
    company: "Marketing Campaign Analysis",
    category: "Data Analysis",
    title: "How to optimize marketing channel performance?",
    background:
      "Marketing teams need rapid insights into channel performance and cohort behavior to make data-driven budget allocation decisions. Traditional reporting methods were time-consuming and lacked interactivity.",
    problem:
      "Marketing stakeholders struggled with slow insight generation, manual KPI calculations, and lack of real-time visibility into campaign performance across different channels and customer cohorts.",
    approach: [
      "Analyzed existing reporting workflows and identified bottlenecks in data processing",
      "Designed interactive dashboard architecture using advanced Excel pivot tables",
      "Automated KPI calculations for engagement, conversion, and opt-out rates",
      "Implemented user-friendly visualization with slicers and conditional formatting",
    ],
    solution: [
      "**Interactive Dashboard**: Built comprehensive Excel dashboard with pivot tables for rapid analysis",
      "**Automated KPIs**: Streamlined calculation of engagement, conversion, and opt-out rates",
      "**Dynamic Filtering**: Implemented slicers for quick channel and cohort segmentation",
      "**Visual Insights**: Used conditional formatting to highlight performance trends and outliers",
    ],
    impact:
      "Reduced reporting time by 70% and enabled real-time decision making for marketing budget allocation. Stakeholders could now generate insights in minutes rather than hours.",
  },
  "mobile-pricing": {
    company: "Mobile Manufacturer",
    category: "Market Analysis",
    title: "What drives mobile device pricing strategies?",
    background:
      "Mobile device manufacturers need to understand the relationship between product features, market positioning, and pricing to optimize their product portfolio and competitive strategy.",
    problem:
      "Lack of clear insights into how device features correlate with pricing across different market segments, making it difficult to position new products competitively.",
    approach: [
      "Collected comprehensive dataset of mobile devices with features and pricing",
      "Performed SQL-based exploratory data analysis to identify patterns",
      "Analyzed feature-price correlations across different market segments",
      "Developed actionable recommendations for product positioning",
    ],
    solution: [
      "**Feature Analysis**: Identified key features that drive premium pricing (camera quality, storage, brand)",
      "**Market Segmentation**: Discovered distinct pricing tiers and their feature requirements",
      "**Competitive Positioning**: Mapped feature gaps and pricing opportunities in the market",
      "**Strategic Recommendations**: Provided data-driven insights for product portfolio optimization",
    ],
    impact:
      "Enabled data-driven product positioning decisions and identified $50M+ market opportunity in underserved mid-range segment.",
  },
  "crypto-market": {
    company: "Cryptocurrency Market",
    category: "Product Analytics",
    title: "How to track and predict market trends?",
    background:
      "Cryptocurrency markets are highly volatile and require real-time monitoring tools to identify trends, track performance, and make informed investment decisions.",
    problem:
      "Investors and analysts lack comprehensive tools for real-time market analysis, trend identification, and performance tracking across multiple cryptocurrencies.",
    approach: [
      "Integrated live data feeds using CoinGecko API for real-time market data",
      "Built Python-based analysis engine using Pandas for data processing",
      "Developed interactive visualizations with Matplotlib and Seaborn",
      "Implemented trend identification algorithms and performance metrics",
    ],
    solution: [
      "**Real-time Data Integration**: Connected to live cryptocurrency market feeds",
      "**Trend Analysis Engine**: Built algorithms to identify market patterns and fluctuations",
      "**Interactive Visualizations**: Created dynamic charts showing market performance",
      "**Performance Metrics**: Developed comprehensive KPIs for asset evaluation",
    ],
    impact:
      "Created a comprehensive market analysis tool that processes 100+ cryptocurrencies in real-time, enabling faster investment decisions.",
  },
}

interface PageProps {
  params: {
    id: string
  }
}

export default function CaseStudyPage({ params }: PageProps) {
  const caseStudy = caseStudies[params.id as keyof typeof caseStudies]

  if (!caseStudy) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <CaseStudyDetail caseStudy={caseStudy} />
    </div>
  )
}
