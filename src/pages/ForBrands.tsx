import { useState, useEffect } from 'react'
import { Shader, ChromaFlow, FilmGrain, FlutedGlass, Swirl } from 'shaders/react'
import { 
  ArrowRight, Clock, Menu, X, Building2, Target, TrendingUp, 
  CheckCircle, BarChart3, Users, Zap, Sparkles, Crown, Shield,
  Globe, Award, PenTool, MessageCircle, DollarSign, ChevronDown,
  ChevronUp, Twitter, Linkedin, Instagram, Youtube
} from 'lucide-react'

const TextRoll = ({ text }: { text: string }) => (
  <span className="relative inline-flex flex-col overflow-hidden h-[20px] group-hover:translate-y-[-50%] transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)]">
    <span className="h-[20px] flex items-center">{text}</span>
    <span className="h-[20px] flex items-center">{text}</span>
  </span>
)

// Social Icons (SVGs)
const TwitterIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
)
const LinkedInIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
)
const InstagramIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
)
const YoutubeIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
  </svg>
)

export default function ForBrands() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [time, setTime] = useState('')
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  useEffect(() => {
    const updateClock = () => {
      const now = new Date()
      const london = new Date(now.toLocaleString('en-US', { timeZone: 'Europe/London' }))
      const hours = String(london.getHours()).padStart(2, '0')
      const mins = String(london.getMinutes()).padStart(2, '0')
      setTime(`${hours}:${mins}`)
    }
    updateClock()
    const interval = setInterval(updateClock, 1000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => { document.body.style.overflow = 'unset' }
  }, [menuOpen])

  const faqs = [
    { q: "How does Creators Economy work for brands?", a: "Brands create campaigns, set their budget and requirements, and our AI matches them with the most relevant creators. You manage everything from briefs to payments through our platform." },
    { q: "What kind of creators are on the platform?", a: "We have creators across 50+ content categories including lifestyle, beauty, tech, fashion, wellness, travel, and more. From micro-influencers to macro-influencers." },
    { q: "How much does it cost?", a: "Brands pay a flat service fee starting at $99 per campaign. There are no hidden costs, and you only pay when you're satisfied with the collaboration." },
    { q: "Can I track campaign performance?", a: "Yes. Our analytics dashboard gives you real-time insights on reach, engagement, impressions, and ROI for every campaign." },
  ]

  const benefits = [
    { icon: Target, title: "Precision targeting", desc: "Reach your ideal audience through creators who genuinely align with your brand values and customer demographics." },
    { icon: BarChart3, title: "Real-time analytics", desc: "Track campaign performance, engagement rates, and ROI with detailed reporting and actionable insights." },
    { icon: Crown, title: "Curated creator network", desc: "Access a vetted network of creators across 50+ categories, from micro to macro-influencers." },
    { icon: Shield, title: "Secure & transparent", desc: "All transactions are protected. You only pay when campaigns are completed and approved." },
    { icon: Zap, title: "Fast execution", desc: "Launch campaigns in days, not weeks. Our streamlined workflow accelerates from brief to publish." },
    { icon: Globe, title: "Scale globally", desc: "Launch campaigns in multiple markets simultaneously with creators from around the world." },
  ]

  const caseStudies = [
    { brand: "GlowLifestyle", result: "2M+ impressions, 15 micro-influencers, 200% ROI", desc: "A lifestyle brand campaign that exceeded expectations by 200%, driving significant brand awareness and sales." },
    { brand: "AuraBeauty", result: "5M+ reach, 40+ creators, 85% engagement rate", desc: "Beauty brand launch with 40+ creators reaching 5M+ Gen Z audience with authentic content." },
    { brand: "VerveFashion", result: "3.5M+ impressions, 25 creators, 3x ROAS", desc: "Fashion campaign that achieved 3x ROAS through targeted creator partnerships and strategic content." },
  ]

  return (
    <div className="min-h-screen bg-[#EFEFEF]">
      {/* Hero Section with Shader */}
      <section className="relative min-h-screen w-full overflow-hidden bg-[#EFEFEF]">
        <div className="absolute inset-0 z-10 pointer-events-none">
          <Shader>
            <Swirl colorA="#ffffff" colorB="#f0f0f0" detail={1.7} />
            <ChromaFlow baseColor="#ffffff" downColor="#ff5f03" leftColor="#ff5f03" rightColor="#ff5f03" upColor="#ff5f03" momentum={13} radius={3.5} />
            <FlutedGlass aberration={0.61} angle={31} frequency={8} highlight={0.12} highlightSoftness={0} lightAngle={-90} refraction={4} shape="rounded" softness={1} speed={0.15} />
            <FilmGrain strength={0.05} />
          </Shader>
        </div>

        {/* Navbar */}
        <nav className="relative z-20 max-w-[1440px] mx-auto p-2 sm:p-3">
          <div className="bg-white rounded-full px-2 py-2 flex items-center justify-between">
            <div className="flex items-center gap-3 sm:gap-6">
              <a href="/" className="w-9 h-9 sm:w-10 sm:h-10 bg-gray-900 rounded-full flex items-center justify-center text-white text-[10px] sm:text-[11px] font-bold tracking-tight">CE</a>
              <div className="hidden md:flex items-center gap-6">
                <a href="/" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">Home</a>
                <a href="/influencers" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">For Influencers</a>
                <a href="/brands" className="text-sm text-gray-900 font-medium transition-colors">For Brands</a>
                <a href="/campaigns" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">Campaigns</a>
                <a href="/connect" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">Connect</a>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-4">
              <span className="hidden lg:block text-[13px] text-gray-600">Find your perfect creators</span>
              {/* <div className="flex items-center gap-2 text-[13px] text-gray-600">
                <Clock className="w-3.5 h-3.5" />
                <span>{time} in London</span>
              </div> */}
              <a href="#" className="group bg-gray-900 text-white text-[13px] font-medium rounded-full pl-5 pr-2 py-2 flex items-center gap-2">
                <TextRoll text="Launch campaign" />
                <span className="w-6 h-6 bg-white rounded-full flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:-rotate-45">
                  <ArrowRight className="w-3.5 h-3.5 text-gray-900" />
                </span>
              </a>
            </div>

            <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden w-9 h-9 bg-gray-900 rounded-full flex items-center justify-center text-white">
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        <div className={`fixed inset-0 z-50 transition-opacity duration-500 ${menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
          <div className="absolute inset-0 bg-black/60" onClick={() => setMenuOpen(false)} />
          <div className={`absolute bottom-0 left-0 right-0 bg-white rounded-2xl mx-3 mb-3 p-6 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${menuOpen ? 'translate-y-0' : 'translate-y-full'}`}>
            {/* <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
              <Clock className="w-4 h-4" />
              <span>{time} in London</span>
            </div> */}
            <div className="flex flex-col gap-4">
              <a href="/" className="text-[28px] leading-8 font-medium text-gray-900" onClick={() => setMenuOpen(false)}>Home</a>
              <a href="/influencers" className="text-[28px] leading-8 font-medium text-gray-900" onClick={() => setMenuOpen(false)}>For Influencers</a>
              <a href="/brands" className="text-[28px] leading-8 font-medium text-gray-900" onClick={() => setMenuOpen(false)}>For Brands</a>
              <a href="/campaigns" className="text-[28px] leading-8 font-medium text-gray-900" onClick={() => setMenuOpen(false)}>Campaigns</a>
              <a href="/connect" className="text-[28px] leading-8 font-medium text-gray-900" onClick={() => setMenuOpen(false)}>Connect</a>
            </div>
            <a href="#" className="mt-8 inline-flex items-center gap-2 bg-gray-900 text-white text-sm font-medium rounded-full px-5 py-3" onClick={() => setMenuOpen(false)}>
              Launch campaign
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Hero Content */}
        <div className="relative z-20 min-h-screen flex flex-col">
          <div className="flex-[0.65]" />
          <div className="max-w-[1440px] mx-auto w-full px-5 sm:px-8 lg:px-12 pb-14 sm:pb-16 lg:pb-20">
            <p className="text-[13px] sm:text-sm text-gray-900 tracking-wide mb-5 sm:mb-8 flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F26522]" />
              Creators Economy
            </p>
            <h1 className="text-[clamp(1.75rem,7vw,4.2rem)] sm:text-[clamp(2.5rem,5vw,4.2rem)] font-medium leading-[1.08] tracking-[-0.03em] text-gray-900">
              Find creators who{' '}
              <br className="hidden sm:block" /><span className="sm:hidden"> </span>
              <span className="relative">
                truly represent
                <span className="absolute -bottom-2 left-0 w-full h-1 bg-[#F26522]/30 rounded-full" />
              </span>
              {' '}
              <br className="hidden sm:block" /><span className="sm:hidden"> </span>
              your brand's voice.
            </h1>

            <div className="mt-8 sm:mt-12 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-5">
              <a href="#" className="group bg-[#F26522] hover:bg-[#e05a1a] text-white text-[13px] sm:text-sm rounded-full pl-5 sm:pl-6 pr-2 py-2 flex items-center gap-2 transition-colors">
                <TextRoll text="Start your search" />
                <span className="w-7 h-7 sm:w-8 sm:h-8 bg-white rounded-full flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:-rotate-45">
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#F26522]" />
                </span>
              </a>

              <a href="#" className="flex items-center gap-2 bg-white rounded-[4px] px-3 py-2 shadow-[0_2px_8px_rgba(0,0,0,0.08)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.12)] transition-shadow">
                <Building2 className="w-4 h-4 text-[#E8704E]" />
                <span className="text-[13px] sm:text-sm font-medium">2,400+ campaigns</span>
                <span className="text-[10px] sm:text-[11px] bg-gray-900 text-white px-1.5 sm:px-2 py-0.5 rounded font-medium">Launched</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="text-center mb-12">
            <span className="text-xs text-gray-500 uppercase tracking-[0.3em]">Why brands choose us</span>
            <h2 className="text-3xl sm:text-4xl font-medium text-gray-900 mt-3">Campaigns that deliver</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {benefits.slice(0, 3).map((item, i) => (
              <div key={i} className="group bg-[#F5F5F5] rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <div className="w-12 h-12 rounded-full bg-[#F26522]/10 flex items-center justify-center mb-4 group-hover:bg-[#F26522]/20 transition-colors">
                  <item.icon className="w-6 h-6 text-[#F26522]" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            {benefits.slice(3).map((item, i) => (
              <div key={i} className="group bg-[#F5F5F5] rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <div className="w-12 h-12 rounded-full bg-[#F26522]/10 flex items-center justify-center mb-4 group-hover:bg-[#F26522]/20 transition-colors">
                  <item.icon className="w-6 h-6 text-[#F26522]" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="bg-[#F5F5F5] py-16 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="text-center mb-12">
            <span className="text-xs text-gray-500 uppercase tracking-[0.3em]">Case studies</span>
            <h2 className="text-3xl sm:text-4xl font-medium text-gray-900 mt-3">Real results, real impact</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {caseStudies.map((study, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300">
                <div className="flex items-center gap-2 mb-3">
                  <Award className="w-5 h-5 text-[#F26522]" />
                  <h3 className="text-lg font-semibold text-gray-900">{study.brand}</h3>
                </div>
                <p className="text-sm font-medium text-gray-700 mb-2">{study.result}</p>
                <p className="text-sm text-gray-600">{study.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white py-16 md:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: '2,400+', label: 'Campaigns Launched' },
              { number: '98%', label: 'Client Satisfaction' },
              { number: '50+', label: 'Content Categories' },
              { number: '4.9★', label: 'Average Rating' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl md:text-4xl font-semibold text-gray-900">{stat.number}</div>
                <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-[#F5F5F5] py-16 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 max-w-3xl">
          <div className="text-center mb-12">
            <span className="text-xs text-gray-500 uppercase tracking-[0.3em]">FAQ</span>
            <h2 className="text-3xl sm:text-4xl font-medium text-gray-900 mt-3">Frequently asked questions</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-gray-200 rounded-xl overflow-hidden bg-white">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left bg-white hover:bg-gray-50 transition-colors"
                >
                  <span className="font-medium text-gray-900">{faq.q}</span>
                  {openFaq === i ? <ChevronUp className="w-5 h-5 text-gray-500" /> : <ChevronDown className="w-5 h-5 text-gray-500" />}
                </button>
                {openFaq === i && (
                  <div className="px-6 py-4 bg-gray-50 text-sm text-gray-600 border-t border-gray-200">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#F26522] py-16 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium text-white mb-4">
            Ready to launch your campaign?
          </h2>
          <p className="text-white/80 text-base max-w-md mx-auto mb-8">
            Join 2,400+ brands already running campaigns on Creators Economy.
          </p>
          <a href="#" className="group inline-flex items-center gap-2 bg-white text-[#F26522] text-sm font-medium rounded-full pl-6 pr-2 py-2 hover:scale-105 transition-transform">
            <TextRoll text="Start your campaign" />
            <span className="w-8 h-8 bg-[#F26522] rounded-full flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:-rotate-45">
              <ArrowRight className="w-4 h-4 text-white" />
            </span>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white/60 py-12">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-gray-900 text-sm font-bold tracking-tight mb-4">CE</div>
              <p className="text-sm">Connecting brands with creators for authentic, impactful campaigns.</p>
            </div>
            <div>
              <h4 className="text-white font-medium mb-3">Platform</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="/influencers" className="hover:text-white transition-colors">For Influencers</a></li>
                <li><a href="/brands" className="hover:text-white transition-colors">For Brands</a></li>
                <li><a href="/campaigns" className="hover:text-white transition-colors">Campaigns</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-medium mb-3">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-medium mb-3">Connect</h4>
              <div className="flex gap-4">
                <a href="#" className="hover:text-white transition-colors"><TwitterIcon className="w-5 h-5" /></a>
                <a href="#" className="hover:text-white transition-colors"><LinkedInIcon className="w-5 h-5" /></a>
                <a href="#" className="hover:text-white transition-colors"><InstagramIcon className="w-5 h-5" /></a>
                <a href="#" className="hover:text-white transition-colors"><YoutubeIcon className="w-5 h-5" /></a>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-white/10 text-xs text-center">
            © 2026 Creators Economy. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}