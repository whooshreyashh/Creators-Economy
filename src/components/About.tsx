import { ArrowRight } from 'lucide-react'

export default function About() {
  const smallImage = 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260516_090123_74be96d4-9c1b-40cf-932a-96f4f4babed3.png&w=1280&q=85'
  const largeImage = 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260516_090133_c157d30b-a99a-4477-bec1-a446149ec3f2.png&w=1280&q=85'

  const TextRoll = ({ text }: { text: string }) => (
    <span className="relative inline-flex flex-col overflow-hidden h-[20px] group-hover:translate-y-[-50%] transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)]">
      <span className="h-[20px] flex items-center">{text}</span>
      <span className="h-[20px] flex items-center">{text}</span>
    </span>
  )

  return (
    <section className="bg-white pt-16 sm:pt-20 lg:pt-32 pb-12 sm:pb-16 lg:pb-24 overflow-hidden">
      <div className="max-w-[1440px] mx-auto">
        {/* Badge */}
        <div className="px-5 sm:px-8 lg:px-12 flex items-center gap-3 mb-6 sm:mb-8">
          <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-gray-900 text-white text-[11px] sm:text-xs font-semibold flex items-center justify-center">
            1
          </div>
          <span className="text-xs sm:text-[13px] font-medium border border-gray-200 rounded-full px-3 sm:px-4 py-1 sm:py-1.5">
            About Creators Economy
          </span>
        </div>

        {/* Heading */}
        <h2 className="px-5 sm:px-8 lg:px-12 text-[clamp(1.5rem,4vw,3.2rem)] font-medium leading-[1.12] tracking-[-0.02em] text-gray-900 mb-12 sm:mb-16 lg:mb-28">
          Data-driven influencer marketing, delivering{' '}
          <br className="hidden sm:block" />
          <span className="sm:hidden"> </span>
          authentic connections that drive real results.
        </h2>

        {/* Content - Mobile/Tablet */}
        <div className="lg:hidden px-5 sm:px-8">
          <p className="text-[15px] sm:text-base leading-[1.6] font-medium text-gray-900 max-w-2xl">
            Through research, creative strategy, and data analytics we help brands discover creators who genuinely align with their values and audience.
          </p>
          <a
            href="#"
            className="group inline-flex items-center gap-2 bg-[#F26522] text-white text-sm font-medium rounded-full pl-5 pr-2 py-2 mt-6 mb-8"
          >
            <TextRoll text="Our platform" />
            <span className="w-7 h-7 bg-white rounded-full flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:-rotate-45">
              <ArrowRight className="w-3.5 h-3.5 text-[#F26522]" />
            </span>
          </a>

          <div className="flex flex-col sm:flex-row gap-4 sm:gap-5">
            <img
              src={smallImage}
              alt="Creators collaborating"
              className="sm:w-[45%] aspect-[438/346] rounded-xl sm:rounded-2xl object-cover"
            />
            <img
              src={largeImage}
              alt="Influencer marketing campaign"
              className="sm:w-[55%] aspect-[900/600] rounded-xl sm:rounded-2xl object-cover"
            />
          </div>
        </div>

        {/* Content - Desktop */}
        <div className="hidden lg:grid grid-cols-[26%_1fr_48%] items-end gap-6 xl:gap-8 px-8 lg:px-12">
          <div className="self-end">
            <img
              src={smallImage}
              alt="Creators collaborating"
              className="aspect-[438/346] rounded-2xl object-cover w-full"
            />
          </div>
          <div className="self-start flex justify-end flex-col items-end">
            <p className="text-base leading-[1.65] font-medium text-gray-900 text-right whitespace-nowrap">
              Through research, creative strategy,<br />
              and data analytics we help brands<br />
              discover creators who genuinely<br />
              align with their values and audience.
            </p>
            <a
              href="#"
              className="group inline-flex items-center gap-2 bg-[#F26522] text-white text-sm font-medium rounded-full pl-5 pr-2 py-2 mt-6"
            >
              <TextRoll text="Our platform" />
              <span className="w-7 h-7 bg-white rounded-full flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:-rotate-45">
                <ArrowRight className="w-3.5 h-3.5 text-[#F26522]" />
              </span>
            </a>
          </div>
          <div className="self-end">
            <img
              src={largeImage}
              alt="Influencer marketing campaign"
              className="aspect-[3/2] rounded-2xl object-cover w-full"
            />
          </div>
        </div>
      </div>
    </section>
  )
}