import { Button } from "@/components/ui/button"
import Image from "next/image"

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-green-800 via-green-700 to-green-900 text-white overflow-hidden">
      {/* Background Geometric Patterns */}
      <div className="absolute inset-0 opacity-20">
        {/* Large geometric shapes */}
        <div className="absolute top-20 left-10 w-32 h-32 border-4 border-green-400 rounded-lg rotate-12"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-green-400 rounded-full"></div>
        <div className="absolute bottom-32 left-32 w-20 h-20 border-4 border-green-300 rotate-45"></div>
        <div className="absolute top-60 left-1/4 w-16 h-16 bg-green-300 rounded-lg rotate-12"></div>
        <div className="absolute bottom-20 right-1/4 w-28 h-28 border-4 border-green-400 rounded-full"></div>
        <div className="absolute top-32 right-1/3 w-12 h-12 bg-green-400"></div>

        {/* Medium shapes */}
        <div className="absolute top-80 left-1/2 w-14 h-14 border-2 border-green-300 rounded-full"></div>
        <div className="absolute bottom-40 left-20 w-18 h-18 bg-green-300 rotate-45"></div>
        <div className="absolute top-96 right-32 w-10 h-10 border-2 border-green-400 rounded-lg"></div>

        {/* Small dots */}
        <div className="absolute top-24 left-1/3 w-3 h-3 bg-green-400 rounded-full"></div>
        <div className="absolute top-52 right-1/2 w-2 h-2 bg-green-300 rounded-full"></div>
        <div className="absolute bottom-60 left-1/2 w-4 h-4 bg-green-400 rounded-full"></div>
        <div className="absolute top-72 left-20 w-2 h-2 bg-green-300 rounded-full"></div>
        <div className="absolute bottom-80 right-40 w-3 h-3 bg-green-400 rounded-full"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
            <span className="text-green-300">OPERATIONS &</span>
            <br />
            <span className="text-green-300">PRODUCT ANALYTICS</span>
          </h1>

          <div className="text-lg sm:text-xl text-white mb-8 leading-relaxed max-w-3xl mx-auto font-medium space-y-4">
            <p>
              Hi, I'm Dhananjay Tyagi — a data-savvy product thinker currently working as an Operations Intern at
              ClearTax. With hands-on experience in analyzing workflows, user journeys, and backend systems, I've
              developed a strong foundation in both data and execution.
            </p>
            <p>
              My background blends analytics, business operations, and content creation, giving me a unique lens to
              approach product problems. I enjoy digging into user data, identifying opportunities for improvement, and
              translating insights into actionable product decisions. From optimizing internal tools to shaping user
              experiences, I bring a structured yet creative approach to building better products.
            </p>
            <p>
              I'm actively exploring opportunities in product analyst and product management roles where I can combine
              my skills in SQL, Excel, problem-solving, and user-first thinking to drive business and user value.
            </p>
          </div>

          <div className="mb-16">
            <a href="#case-studies">
              <Button
                size="lg"
                className="text-lg px-8 py-4 bg-white text-black hover:bg-gray-100 font-semibold rounded-full"
              >
                View My Projects
              </Button>
            </a>
          </div>

          {/* Technology Logos Section with Moving Animation */}
          <div className="mt-16">
            <p className="text-white text-lg mb-8 font-medium">Experience with technologies & platforms</p>

            {/* Moving logos container */}
            <div className="relative overflow-hidden">
              <div className="flex animate-scroll-left space-x-20 py-6">
                {/* First set of logos - Much larger and more spaced */}
                <div className="flex flex-col items-center group flex-shrink-0">
                  <div className="w-24 h-24 mb-3 bg-white rounded-xl p-4 group-hover:scale-110 transition-transform shadow-xl">
                    <Image
                      src="/images/excel-logo.png"
                      alt="Microsoft Excel"
                      width={64}
                      height={64}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="text-white text-base font-medium">Excel</span>
                </div>

                <div className="flex flex-col items-center group flex-shrink-0">
                  <div className="w-24 h-24 mb-3 bg-white rounded-xl p-4 group-hover:scale-110 transition-transform shadow-xl">
                    <Image
                      src="/images/powerbi-logo.jpeg"
                      alt="Power BI"
                      width={64}
                      height={64}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="text-white text-base font-medium">Power BI</span>
                </div>

                <div className="flex flex-col items-center group flex-shrink-0">
                  <div className="w-24 h-24 mb-3 bg-white rounded-xl p-4 group-hover:scale-110 transition-transform shadow-xl">
                    <Image
                      src="/images/sql-logo.png"
                      alt="SQL"
                      width={64}
                      height={64}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="text-white text-base font-medium">SQL</span>
                </div>

                <div className="flex flex-col items-center group flex-shrink-0">
                  <div className="w-24 h-24 mb-3 bg-white rounded-xl p-4 group-hover:scale-110 transition-transform shadow-xl">
                    <Image
                      src="/images/python-logo.webp"
                      alt="Python"
                      width={64}
                      height={64}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="text-white text-base font-medium">Python</span>
                </div>

                <div className="flex flex-col items-center group flex-shrink-0">
                  <div className="w-24 h-24 mb-3 bg-white rounded-xl p-4 group-hover:scale-110 transition-transform shadow-xl">
                    <Image
                      src="/images/pandas-logo.jpeg"
                      alt="Pandas"
                      width={64}
                      height={64}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="text-white text-base font-medium">Pandas</span>
                </div>

                <div className="flex flex-col items-center group flex-shrink-0">
                  <div className="w-24 h-24 mb-3 bg-white rounded-xl p-4 group-hover:scale-110 transition-transform shadow-xl">
                    <Image
                      src="/images/numpy-logo.png"
                      alt="NumPy"
                      width={64}
                      height={64}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="text-white text-base font-medium">NumPy</span>
                </div>

                <div className="flex flex-col items-center group flex-shrink-0">
                  <div className="w-24 h-24 mb-3 bg-white rounded-xl p-4 group-hover:scale-110 transition-transform shadow-xl">
                    <Image
                      src="/images/analytics-logo.jpeg"
                      alt="Analytics"
                      width={64}
                      height={64}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="text-white text-base font-medium">Analytics</span>
                </div>

                {/* Duplicate set for seamless loop - Much larger spacing */}
                <div className="flex flex-col items-center group flex-shrink-0">
                  <div className="w-24 h-24 mb-3 bg-white rounded-xl p-4 group-hover:scale-110 transition-transform shadow-xl">
                    <Image
                      src="/images/excel-logo.png"
                      alt="Microsoft Excel"
                      width={64}
                      height={64}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="text-white text-base font-medium">Excel</span>
                </div>

                <div className="flex flex-col items-center group flex-shrink-0">
                  <div className="w-24 h-24 mb-3 bg-white rounded-xl p-4 group-hover:scale-110 transition-transform shadow-xl">
                    <Image
                      src="/images/powerbi-logo.jpeg"
                      alt="Power BI"
                      width={64}
                      height={64}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="text-white text-base font-medium">Power BI</span>
                </div>

                <div className="flex flex-col items-center group flex-shrink-0">
                  <div className="w-24 h-24 mb-3 bg-white rounded-xl p-4 group-hover:scale-110 transition-transform shadow-xl">
                    <Image
                      src="/images/sql-logo.png"
                      alt="SQL"
                      width={64}
                      height={64}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="text-white text-base font-medium">SQL</span>
                </div>

                <div className="flex flex-col items-center group flex-shrink-0">
                  <div className="w-24 h-24 mb-3 bg-white rounded-xl p-4 group-hover:scale-110 transition-transform shadow-xl">
                    <Image
                      src="/images/python-logo.webp"
                      alt="Python"
                      width={64}
                      height={64}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="text-white text-base font-medium">Python</span>
                </div>

                <div className="flex flex-col items-center group flex-shrink-0">
                  <div className="w-24 h-24 mb-3 bg-white rounded-xl p-4 group-hover:scale-110 transition-transform shadow-xl">
                    <Image
                      src="/images/pandas-logo.jpeg"
                      alt="Pandas"
                      width={64}
                      height={64}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="text-white text-base font-medium">Pandas</span>
                </div>

                <div className="flex flex-col items-center group flex-shrink-0">
                  <div className="w-24 h-24 mb-3 bg-white rounded-xl p-4 group-hover:scale-110 transition-transform shadow-xl">
                    <Image
                      src="/images/numpy-logo.png"
                      alt="NumPy"
                      width={64}
                      height={64}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="text-white text-base font-medium">NumPy</span>
                </div>

                <div className="flex flex-col items-center group flex-shrink-0">
                  <div className="w-24 h-24 mb-3 bg-white rounded-xl p-4 group-hover:scale-110 transition-transform shadow-xl">
                    <Image
                      src="/images/analytics-logo.jpeg"
                      alt="Analytics"
                      width={64}
                      height={64}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="text-white text-base font-medium">Analytics</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
