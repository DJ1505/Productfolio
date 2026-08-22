import Link from "next/link"
import { Github, Linkedin, Mail, Twitter } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {/* About Section */}
            <div>
              <h3 className="text-xl font-bold mb-4">Dhananjay Tyagi</h3>
              <p className="text-gray-300 leading-relaxed">
                Operations Intern at ClearTax with a passion for Product, Design, and Data. Building better products
                through user-centric thinking and data-driven decisions.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-xl font-bold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/#about" className="text-gray-300 hover:text-white transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/#experience" className="text-gray-300 hover:text-white transition-colors">
                    Experience
                  </Link>
                </li>
                <li>
                  <Link href="/#case-studies" className="text-gray-300 hover:text-white transition-colors">
                    Projects
                  </Link>
                </li>
                <li>
                  <Link href="/resume" className="text-gray-300 hover:text-white transition-colors">
                    Resume
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-gray-300 hover:text-white transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Connect Section */}
            <div>
              <h3 className="text-xl font-bold mb-4">Connect</h3>
              <div className="flex space-x-4">
                <Link
                  href="https://linkedin.com/in/dhananjaytyagi/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  <Linkedin className="h-6 w-6" />
                </Link>
                <Link
                  href="https://github.com/DJ1505"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  <Github className="h-6 w-6" />
                </Link>
                <Link
                  href="mailto:dhananjaytyagi@example.com"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  <Mail className="h-6 w-6" />
                </Link>
                <Link
                  href="https://twitter.com/dhananjaytyagi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  <Twitter className="h-6 w-6" />
                </Link>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center">
            <p className="text-gray-400">© 2024 Dhananjay Tyagi. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
