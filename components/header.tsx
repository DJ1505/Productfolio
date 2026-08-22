"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <>
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white text-center py-2 px-4">
        <p className="text-sm font-medium">Welcome to my Portfolio - Exploring Product, Operations & Analytics</p>
      </div>

      {/* Main Navigation */}
      <header className="sticky top-0 z-50 bg-black text-white shadow-lg">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex flex-col leading-tight">
              <span className="text-xl font-bold tracking-tight">DHANANJAY</span>
              <span className="text-xl font-bold tracking-tight">TYAGI</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <Link
                href="/"
                className="text-white hover:text-gray-300 transition-colors font-medium text-sm tracking-wide"
              >
                Home
              </Link>
              <Link
                href="#about"
                className="text-white hover:text-gray-300 transition-colors font-medium text-sm tracking-wide"
              >
                About
              </Link>
              <Link
                href="#skills"
                className="text-white hover:text-gray-300 transition-colors font-medium text-sm tracking-wide"
              >
                Skills
              </Link>
              <Link
                href="#experience"
                className="text-white hover:text-gray-300 transition-colors font-medium text-sm tracking-wide"
              >
                Experience
              </Link>
              <Link
                href="#case-studies"
                className="text-white hover:text-gray-300 transition-colors font-medium text-sm tracking-wide"
              >
                Case Studies
              </Link>
              <Link
                href="#contact"
                className="text-white hover:text-gray-300 transition-colors font-medium text-sm tracking-wide"
              >
                Contact
              </Link>
            </nav>

            {/* CTA Button */}
            <div className="hidden md:block">
              <a href="mailto:dhananjaykumartyagi@gmail.com">
                <Button className="bg-white text-black hover:bg-gray-100 font-medium px-6 py-2 rounded-full text-sm">
                  Get In Touch
                </Button>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden text-white hover:bg-gray-800"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <nav className="md:hidden py-4 border-t border-gray-800">
              <div className="flex flex-col space-y-4">
                <Link
                  href="/"
                  className="text-white hover:text-gray-300 transition-colors font-medium text-sm tracking-wide"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Home
                </Link>
                <Link
                  href="#about"
                  className="text-white hover:text-gray-300 transition-colors font-medium text-sm tracking-wide"
                  onClick={() => setIsMenuOpen(false)}
                >
                  About
                </Link>
                <Link
                  href="#skills"
                  className="text-white hover:text-gray-300 transition-colors font-medium text-sm tracking-wide"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Skills
                </Link>
                <Link
                  href="#experience"
                  className="text-white hover:text-gray-300 transition-colors font-medium text-sm tracking-wide"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Experience
                </Link>
                <Link
                  href="#case-studies"
                  className="text-white hover:text-gray-300 transition-colors font-medium text-sm tracking-wide"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Case Studies
                </Link>
                <Link
                  href="#contact"
                  className="text-white hover:text-gray-300 transition-colors font-medium text-sm tracking-wide"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Contact
                </Link>
                <div className="pt-4">
                  <a href="mailto:dhananjaykumartyagi@gmail.com">
                    <Button
                      className="bg-white text-black hover:bg-gray-100 font-medium px-6 py-2 rounded-full text-sm w-full"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Get In Touch
                    </Button>
                  </a>
                </div>
              </div>
            </nav>
          )}
        </div>
      </header>
    </>
  )
}
