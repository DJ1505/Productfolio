import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <div className="grid lg:grid-cols-2 gap-12 items-start">
        {/* Left column - Content */}
        <div className="space-y-8">
          {/* Greeting */}
          <div className="space-y-4">
            <h1 className="text-2xl text-gray-700 font-normal">Hello there 👋</h1>

            {/* Name */}
            <h2 className="text-5xl font-bold text-gray-900 leading-tight">My name is Dhananjay Tyagi</h2>

            {/* Subheading */}
            <h3 className="text-2xl text-gray-600 font-medium">I am an Operations Intern at ClearTax</h3>
          </div>

          {/* Bio paragraph */}
          <div className="space-y-6">
            <p className="text-lg text-gray-700 leading-relaxed">
              I have a passion for Product, Design, and Data. With a diverse background spanning operations, analytics,
              and content creation, I love solving real-world problems through user-centric thinking and data-driven
              decisions. My internship experience at ClearTax has exposed me to system-level processes and user
              journeys, sharpening my product instincts.
            </p>

            <p className="text-lg text-gray-700 leading-relaxed">
              I enjoy rethinking how users interact with products, crafting smoother workflows, and optimizing outcomes
              through insights. Whether it's improving internal efficiency or shaping go-to-market strategies, I'm
              driven by impact. Outside the workspace, I'm a curious learner, a content creator, and a budding product
              thinker.
            </p>
          </div>

          {/* Call-to-action links */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="#case-studies"
              className="inline-flex items-center text-lg font-medium text-blue-600 hover:text-blue-700 transition-colors group"
            >
              Browse my projects
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href="https://linkedin.com/in/your-profile"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-lg font-medium text-blue-600 hover:text-blue-700 transition-colors group"
            >
              LinkedIn
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Right column - Profile image */}
        <div className="flex justify-center lg:justify-end">
          <div className="relative">
            <div className="w-80 h-80 rounded-2xl overflow-hidden shadow-lg bg-gradient-to-br from-blue-100 to-purple-100">
              <Image
                src="/placeholder.svg?height=320&width=320&text=Dhananjay+Tyagi"
                alt="Dhananjay Tyagi"
                width={320}
                height={320}
                className="w-full h-full object-cover"
              />
            </div>
            {/* Subtle shadow effect */}
            <div className="absolute inset-0 rounded-2xl shadow-2xl pointer-events-none"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
