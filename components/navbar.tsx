import Link from "next/link"
import { Linkedin } from "lucide-react"

export function Navbar() {
  return (
    <nav className="w-full bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Left side navigation */}
          <div className="flex items-center space-x-8">
            <Link href="/" className="text-gray-900 hover:text-blue-600 transition-colors font-medium">
              Home
            </Link>
            <Link href="/resume" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
              Resume
            </Link>
            <Link href="#contact" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
              Contact
            </Link>
          </div>

          {/* Right side LinkedIn icon */}
          <Link
            href="https://linkedin.com/in/your-profile"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-700 hover:text-blue-600 transition-colors"
          >
            <Linkedin className="h-6 w-6" />
          </Link>
        </div>
      </div>
    </nav>
  )
}
