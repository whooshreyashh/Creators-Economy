import { ArrowRight, Link } from 'lucide-react'

export default function CaseStudies() {
  const TextRoll = ({ text }: { text: string }) => (
    <span className="relative inline-flex flex-col overflow-hidden h-[20px] group-hover:translate-y-[-50%] transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)]">
      <span className="h-[20px] flex items-center">{text}</span>
      <span className="h-[20px] flex items-center">{text}</span>
    </span>
  )

  return (
    <section className="bg-[#F5F5F5] pt-16 sm:pt-20 lg:pt-28 pb-16 sm:pb-20 lg:pb-28">
      <div className="max-w-[1440px] mx-auto">
        {/* Badge */}
        <div className="px-5 sm:px-8 lg:px-12 flex items-center gap-3 mb-6">
          <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-gray-900 text-white text-[11px] sm:text-xs font-semibold flex items-center justify-center">
            2
          </div>
          <span className="text-xs sm:text-[13px] font-medium border border-gray-300 rounded-full px-3 sm:px-4 py-1 sm:py-1.5">
            Creator campaigns
          </span>
        </div>

        {/* Heading */}
        <h2 className="px-5 sm:px-8 lg:px-12 text-[clamp(1.75rem,7vw,4.2rem)] sm:text-[clamp(2.5rem,5vw,4.2rem)] font-medium leading-[1.08] tracking-[-0.03em] text-gray-900 mb-10 sm:mb-14 lg:mb-16">
          Featured campaigns
        </h2>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 lg:gap-7 px-5 sm:px-8 lg:px-12">
          {/* Card 1 */}
          <div>
            <div className="relative group cursor-pointer aspect-[329/246] rounded-2xl overflow-hidden bg-[#1a1d2e]">
              <video
                src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260516_122702_390f5305-8719-41d5-ae80-d23ab3796c28.mp4"
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4">
                <div className="w-9 h-9 bg-white rounded-full flex items-center justify-center overflow-hidden group-hover:w-[148px] transition-all duration-300 ease-in-out">
                  <span className="flex items-center gap-2 text-[13px] font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                    Learn more
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:rotate-0 -rotate-45">
                      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                    </svg>
                  </span>
                </div>
              </div>
            </div>
            <p className="text-[13px] sm:text-sm text-gray-600 mt-4 leading-relaxed">
              A lifestyle brand campaign driving 2M+ impressions with 15 micro-influencers
            </p>
            <p className="text-sm sm:text-[15px] font-semibold text-gray-900 mt-1">
              GlowLifestyle
            </p>
          </div>

          {/* Card 2 */}
          <div>
            <div className="relative group cursor-pointer aspect-square rounded-2xl overflow-hidden bg-[#6b6b6b]">
              <video
                src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260516_123323_f909c2b8-ff6c-4edf-882b-8ebcdbe389b5.mp4"
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4">
                <div className="w-9 h-9 bg-gray-900 rounded-full flex items-center justify-center overflow-hidden group-hover:w-[168px] transition-all duration-300 ease-in-out">
                  <span className="flex items-center gap-2 text-[13px] font-medium text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                    View case study
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:rotate-0 -rotate-45" />
                  </span>
                </div>
              </div>
            </div>
            <p className="text-[13px] sm:text-sm text-gray-600 mt-4 leading-relaxed">
              Beauty brand launch with 40+ creators reaching 5M+ Gen Z audience
            </p>
            <p className="text-sm sm:text-[15px] font-semibold text-gray-900 mt-1">
              AuraBeauty
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}