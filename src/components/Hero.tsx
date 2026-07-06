import { useState, useEffect } from 'react'
import { Shader, ChromaFlow, FilmGrain, FlutedGlass, Swirl } from 'shaders/react'
import { 
  ArrowRight, Clock, Menu, X, Users, Building2, Target, 
  BarChart3, Crown, Sparkles, Award, Filter, Search, 
  Eye, ThumbsUp, Mail, Phone, MapPin, CheckCircle, Star,
  PenTool, Shield, Globe, Zap, ChevronDown, ChevronUp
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

export default function Hero() {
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

  const campaigns = [
    { brand: 'GlowLifestyle', type: 'Lifestyle', budget: '$5K', creators: '15', impressions: '2M+', tag: 'Trending' },
    { brand: 'AuraBeauty', type: 'Beauty', budget: '$12K', creators: '40', impressions: '5M+', tag: 'Hot' },
    { brand: 'VerveFashion', type: 'Fashion', budget: '$8K', creators: '25', impressions: '3.5M+', tag: 'Featured' },
    { brand: 'ZenWellness', type: 'Wellness', budget: '$6K', creators: '20', impressions: '1.8M+', tag: 'New' },
  ]

  const faqs = [
    { q: "How does Creators Economy work?", a: "Creators Economy connects brands with creators through an AI-powered matching system. Brands post campaigns, creators apply, and our platform handles everything from briefs to payments." },
    { q: "Who can join as a creator?", a: "Any content creator with a genuine following on platforms like Instagram, YouTube, TikTok, or Twitch can join. We welcome creators of all sizes, from micro-influencers to macro-influencers." },
    { q: "How much does it cost?", a: "Creators Economy is free for creators. Brands pay a flat service fee on each successful campaign, with transparent pricing starting at just $99 per campaign." },
    { q: "How do I get paid?", a: "Payments are processed securely through our platform. Creators receive their earnings within 48 hours after campaign completion and approval." },
  ]

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden bg-[#EFEFEF]">
        {/* Shader Background */}
        <div className="absolute inset-0 z-10 pointer-events-none">
          <Shader>
            <Swirl colorA="#ffffff" colorB="#f0f0f0" detail={1.7} />
            <ChromaFlow
              baseColor="#ffffff"
              downColor="#ff5f03"
              leftColor="#ff5f03"
              rightColor="#ff5f03"
              upColor="#ff5f03"
              momentum={13}
              radius={3.5}
            />
            <FlutedGlass
              aberration={0.61}
              angle={31}
              frequency={8}
              highlight={0.12}
              highlightSoftness={0}
              lightAngle={-90}
              refraction={4}
              shape="rounded"
              softness={1}
              speed={0.15}
            />
            <FilmGrain strength={0.05} />
          </Shader>
        </div>

        {/* Navbar */}
        <nav className="relative z-20 max-w-[1440px] mx-auto p-2 sm:p-3">
          <div className="bg-white rounded-full px-2 py-2 flex items-center justify-between">
            <div className="flex items-center gap-3 sm:gap-6">
              <a href="/" className="w-9 h-9 sm:w-10 sm:h-10 bg-gray-900 rounded-full flex items-center justify-center text-white text-[10px] sm:text-[11px] font-bold tracking-tight">
                CE
              </a>
              <div className="hidden md:flex items-center gap-6">
                <a href="/influencers" className="text-sm text-gray-500 hover:text-gray-900 transition-colors duration-300">For Influencers</a>
                <a href="/brands" className="text-sm text-gray-500 hover:text-gray-900 transition-colors duration-300">For Brands</a>
                <a href="/campaigns" className="text-sm text-gray-500 hover:text-gray-900 transition-colors duration-300">Campaigns</a>
                <a href="/connect" className="text-sm text-gray-500 hover:text-gray-900 transition-colors duration-300">Connect</a>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-4">
              <span className="hidden lg:block text-[13px] text-gray-600">Connecting brands with creators</span>
              {/* <div className="flex items-center gap-2 text-[13px] text-gray-600">
                <Clock className="w-3.5 h-3.5" />
                <span>{time} in London</span>
              </div> */}
              <a href="#" className="group bg-gray-900 text-white text-[13px] font-medium rounded-full pl-5 pr-2 py-2 flex items-center gap-2">
                <TextRoll text="Start your campaign" />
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
              Start your campaign
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Hero Content */}
        <div className="relative z-20 h-full flex flex-col justify-center">
          <div className="max-w-[1440px] mx-auto w-full px-5 sm:px-8 lg:px-12 pb-14 sm:pb-16 lg:pb-20 pt-20 sm:pt-24 lg:pt-0">
            <p className="text-[13px] sm:text-sm text-gray-900 tracking-wide mb-5 sm:mb-8">Creators Economy</p>
            <h1 className="text-[clamp(1.75rem,7vw,4.2rem)] sm:text-[clamp(2.5rem,5vw,4.2rem)] font-medium leading-[1.08] tracking-[-0.03em] text-gray-900">
              We connect brands with the <br className="hidden sm:block" /><span className="sm:hidden"> </span>
              right creators to amplify <br className="hidden sm:block" /><span className="sm:hidden"> </span>
              their story and reach.
            </h1>

            <div className="mt-8 sm:mt-12 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-5">
              <a href="#" className="group bg-[#F26522] hover:bg-[#e05a1a] text-white text-[13px] sm:text-sm rounded-full pl-5 sm:pl-6 pr-2 py-2 flex items-center gap-2 transition-colors">
                <TextRoll text="Find your creator" />
                <span className="w-7 h-7 sm:w-8 sm:h-8 bg-white rounded-full flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:-rotate-45">
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#F26522]" />
                </span>
              </a>

              {/* <a href="#" className="flex items-center gap-2 bg-white rounded-[4px] px-3 py-2 shadow-[0_2px_8px_rgba(0,0,0,0.08)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.12)] transition-shadow">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" className="w-5 h-5 sm:w-6 sm:h-6 fill-current text-[#E8704E]">
                  <path d="m19.6 66.5 19.7-11 .3-1-.3-.5h-1l-3.3-.2-11.2-.3L14 53l-9.5-.5-2.4-.5L0 49l.2-1.5 2-1.3 2.9.2 6.3.5 9.5.6 6.9.4L38 49.1h1.6l.2-.7-.5-.4-.4-.4L29 41l-10.6-7-5.6-4.1-3-2-1.5-2-.6-4.2 2.7-3 3.7.3.9.2 3.7 2.9 8 6.1L37 36l1.5 1.2.6-.4.1-.3-.7-1.1L33 25l-6-10.4-2.7-4.3-.7-2.6c-.3-1-.4-2-.4-3l3-4.2L28 0l4.2.6L33.8 2l2.6 6 4.1 9.3L47 29.9l2 3.8 1 3.4.3 1h.7v-.5l.5-7.2 1-8.7 1-11.2.3-3.2 1.6-3.8 3-2L61 2.6l2 2.9-.3 1.8-1.1 7.7L59 27.1l-1.5 8.2h.9l1-1.1 4.1-5.4 6.9-8.6 3-3.5L77 13l2.3-1.8h4.3l3.1 4.7-1.4 4.9-4.4 5.6-3.7 4.7-5.3 7.1-3.2 5.7.3.4h.7l12-2.6 6.4-1.1 7.6-1.3 3.5 1.6.4 1.6-1.4 3.4-8.2 2-9.6 2-14.3 3.3-.2.1.2.3 6.4.6 2.8.2h6.8l12.6 1 3.3 2 1.9 2.7-.3 2-5.1 2.6-6.8-1.6-16-3.8-5.4-1.3h-.8v.4l4.6 4.5 8.3 7.5L89 80.1l.5 2.4-1.3 2-1.4-.2-9.2-7-3.6-3-8-6.8h-.5v.7l1.8 2.7 9.8 14.7.5 4.5-.7 1.4-2.6 1-2.7-.6-5.8-8-6-9-4.7-8.2-.5.4-2.9 30.2-1.3 1.5-3 1.2-2.5-2-1.4-3 1.4-6.2 1.6-8 1.3-6.4 1.2-7.9.7-2.6v-.2H49L43 72l-9 12.3-7.2 7.6-1.7.7-3-1.5.3-2.8L24 86l10-12.8 6-7.9 4-4.6-.1-.5h-.3L17.2 77.4l-4.7.6-2-2 .2-3 1-1 8-5.5Z" />
                </svg>
                <span className="text-[13px] sm:text-sm font-medium">Trusted Platform</span>
                <span className="text-[10px] sm:text-[11px] bg-gray-900 text-white px-1.5 sm:px-2 py-0.5 rounded font-medium">Top 1%</span>
              </a> */}
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-white pt-16 sm:pt-20 lg:pt-32 pb-12 sm:pb-16 lg:pb-24 overflow-hidden">
        <div className="max-w-[1440px] mx-auto">
          <div className="px-5 sm:px-8 lg:px-12 flex items-center gap-3 mb-6 sm:mb-8">
            <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-gray-900 text-white text-[11px] sm:text-xs font-semibold flex items-center justify-center">1</div>
            <span className="text-xs sm:text-[13px] font-medium border border-gray-200 rounded-full px-3 sm:px-4 py-1 sm:py-1.5">About Creators Economy</span>
          </div>

          <h2 className="px-5 sm:px-8 lg:px-12 text-[clamp(1.5rem,4vw,3.2rem)] font-medium leading-[1.12] tracking-[-0.02em] text-gray-900 mb-12 sm:mb-16 lg:mb-28">
            Data-driven influencer marketing, delivering <br className="hidden sm:block" /><span className="sm:hidden"> </span>
            authentic connections that drive real results.
          </h2>

          <div className="lg:hidden px-5 sm:px-8">
            <p className="text-[15px] sm:text-base leading-[1.6] font-medium text-gray-900 max-w-2xl">
              Through research, creative strategy, and data analytics we help brands discover creators who genuinely align with their values and audience.
            </p>
            <a href="#" className="group inline-flex items-center gap-2 bg-[#F26522] text-white text-sm font-medium rounded-full pl-5 pr-2 py-2 mt-6 mb-8">
              <TextRoll text="Our platform" />
              <span className="w-7 h-7 bg-white rounded-full flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:-rotate-45">
                <ArrowRight className="w-3.5 h-3.5 text-[#F26522]" />
              </span>
            </a>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-5">
              <img src="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260516_090123_74be96d4-9c1b-40cf-932a-96f4f4babed3.png&w=1280&q=85" alt="Creators collaborating" className="sm:w-[45%] aspect-[438/346] rounded-xl sm:rounded-2xl object-cover" />
              <img src="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260516_090133_c157d30b-a99a-4477-bec1-a446149ec3f2.png&w=1280&q=85" alt="Influencer marketing campaign" className="sm:w-[55%] aspect-[900/600] rounded-xl sm:rounded-2xl object-cover" />
            </div>
          </div>

          <div className="hidden lg:grid grid-cols-[26%_1fr_48%] items-end gap-6 xl:gap-8 px-8 lg:px-12">
            <div className="self-end">
              <img src="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260516_090123_74be96d4-9c1b-40cf-932a-96f4f4babed3.png&w=1280&q=85" alt="Creators collaborating" className="aspect-[438/346] rounded-2xl object-cover w-full" />
            </div>
            <div className="self-start flex justify-end flex-col items-end">
              <p className="text-base leading-[1.65] font-medium text-gray-900 text-right whitespace-nowrap">
                Through research, creative strategy,<br />
                and data analytics we help brands<br />
                discover creators who genuinely<br />
                align with their values and audience.
              </p>
              <a href="#" className="group inline-flex items-center gap-2 bg-[#F26522] text-white text-sm font-medium rounded-full pl-5 pr-2 py-2 mt-6">
                <TextRoll text="Our platform" />
                <span className="w-7 h-7 bg-white rounded-full flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:-rotate-45">
                  <ArrowRight className="w-3.5 h-3.5 text-[#F26522]" />
                </span>
              </a>
            </div>
            <div className="self-end">
              <img src="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260516_090133_c157d30b-a99a-4477-bec1-a446149ec3f2.png&w=1280&q=85" alt="Influencer marketing campaign" className="aspect-[3/2] rounded-2xl object-cover w-full" />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="bg-white py-16 sm:py-20 border-t border-gray-100">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="text-center mb-12">
            <span className="text-xs text-gray-500 uppercase tracking-[0.3em]">How it works</span>
            <h2 className="text-3xl sm:text-4xl font-medium text-gray-900 mt-3">Launch your campaign in 3 simple steps</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: '1', icon: PenTool, title: 'Create your campaign', desc: 'Tell us your brand story, goals, and what you\'re looking for in a creator.' },
              { step: '2', icon: Users, title: 'Get matched', desc: 'Our AI finds the perfect creators who genuinely align with your brand.' },
              { step: '3', icon: Sparkles, title: 'Launch & grow', desc: 'Collaborate, create authentic content, and watch your brand reach new heights.' },
            ].map((item, i) => (
              <div key={i} className="relative text-center group">
                {i < 2 && <div className="hidden md:block absolute top-16 left-[60%] w-[40%] h-[2px] bg-[#F26522]/20" />}
                <div className="w-20 h-20 rounded-full bg-[#F26522]/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-[#F26522]/20 transition-all duration-300 group-hover:scale-110">
                  <item.icon className="w-8 h-8 text-[#F26522]" />
                </div>
                <div className="text-sm font-semibold text-[#F26522] mb-1">Step {item.step}</div>
                <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
                <p className="text-sm text-gray-600 mt-2 max-w-xs mx-auto">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-[#F5F5F5] py-16 md:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {[
              { number: '5,200+', label: 'Active Creators' },
              { number: '2,400+', label: 'Campaigns Launched' },
              { number: '50+', label: 'Content Categories' },
              { number: '98%', label: 'Client Satisfaction' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-900">{stat.number}</div>
                <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="text-center mb-12">
            <span className="text-xs text-gray-500 uppercase tracking-[0.3em]">Who it's for</span>
            <h2 className="text-3xl sm:text-4xl font-medium text-gray-900 mt-3">Built for creators & brands</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#F5F5F5] rounded-2xl p-8 hover:shadow-lg transition-all duration-300">
              <div className="w-14 h-14 rounded-full bg-[#F26522]/10 flex items-center justify-center mb-4">
                <Users className="w-7 h-7 text-[#F26522]" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">For Creators</h3>
              <ul className="space-y-3 text-sm text-gray-600">
                <li className="flex items-start gap-3"><CheckCircle className="w-4 h-4 text-[#F26522] mt-0.5" /> Get paid for your authentic content</li>
                <li className="flex items-start gap-3"><CheckCircle className="w-4 h-4 text-[#F26522] mt-0.5" /> Find brand partnerships that match your niche</li>
                <li className="flex items-start gap-3"><CheckCircle className="w-4 h-4 text-[#F26522] mt-0.5" /> Access exclusive campaigns from top brands</li>
                <li className="flex items-start gap-3"><CheckCircle className="w-4 h-4 text-[#F26522] mt-0.5" /> Grow your audience and professional network</li>
              </ul>
            </div>
            <div className="bg-[#F5F5F5] rounded-2xl p-8 hover:shadow-lg transition-all duration-300">
              <div className="w-14 h-14 rounded-full bg-[#F26522]/10 flex items-center justify-center mb-4">
                <Building2 className="w-7 h-7 text-[#F26522]" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">For Brands</h3>
              <ul className="space-y-3 text-sm text-gray-600">
                <li className="flex items-start gap-3"><CheckCircle className="w-4 h-4 text-[#F26522] mt-0.5" /> Reach your target audience through trusted creators</li>
                <li className="flex items-start gap-3"><CheckCircle className="w-4 h-4 text-[#F26522] mt-0.5" /> Access real-time campaign analytics and ROI tracking</li>
                <li className="flex items-start gap-3"><CheckCircle className="w-4 h-4 text-[#F26522] mt-0.5" /> Scale your influencer marketing with AI-powered matching</li>
                <li className="flex items-start gap-3"><CheckCircle className="w-4 h-4 text-[#F26522] mt-0.5" /> Manage all your campaigns from a single dashboard</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-[#F5F5F5] py-16 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="text-center mb-12">
            <span className="text-xs text-gray-500 uppercase tracking-[0.3em]">Why choose us</span>
            <h2 className="text-3xl sm:text-4xl font-medium text-gray-900 mt-3">The smarter way to collaborate</h2>
            <p className="text-sm text-gray-600 mt-2 max-w-md mx-auto">Everything you need to connect, collaborate, and create impact.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Target, title: 'Smart matching', desc: 'Our AI connects brands with creators who genuinely align with their values and audience.' },
              { icon: BarChart3, title: 'Real-time analytics', desc: 'Track campaign performance, engagement, and ROI across all your collaborations.' },
              { icon: Crown, title: 'Premium network', desc: 'Access curated creators across 50+ content categories, from lifestyle to tech.' },
              { icon: Shield, title: 'Secure payments', desc: 'All transactions are protected and processed securely through our platform.' },
              { icon: Globe, title: 'Global reach', desc: 'Connect with creators and brands from around the world, breaking geographic barriers.' },
              { icon: Zap, title: 'Fast turnaround', desc: 'Launch campaigns in minutes with our streamlined workflow and AI-powered matching.' },
            ].map((item, i) => (
              <div key={i} className="group bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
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

      {/* Featured Campaigns Section */}
      <section className="bg-[#F5F5F5] pt-0 pb-16 sm:pb-20 lg:pb-28">
        <div className="max-w-[1440px] mx-auto">
          <div className="px-5 sm:px-8 lg:px-12 flex items-center gap-3 mb-6">
            <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-gray-900 text-white text-[11px] sm:text-xs font-semibold flex items-center justify-center">2</div>
            <span className="text-xs sm:text-[13px] font-medium border border-gray-300 rounded-full px-3 sm:px-4 py-1 sm:py-1.5">Featured campaigns</span>
          </div>

          <h2 className="px-5 sm:px-8 lg:px-12 text-[clamp(1.75rem,7vw,4.2rem)] sm:text-[clamp(2.5rem,5vw,4.2rem)] font-medium leading-[1.08] tracking-[-0.03em] text-gray-900 mb-10 sm:mb-14 lg:mb-16">
            Live campaigns
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 lg:gap-7 px-5 sm:px-8 lg:px-12">
            {campaigns.map((campaign, i) => (
              <div key={i} className="group bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{campaign.brand}</h3>
                    <p className="text-sm text-gray-500">{campaign.type}</p>
                  </div>
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                    campaign.tag === 'Trending' ? 'bg-blue-100 text-blue-700' : 
                    campaign.tag === 'Hot' ? 'bg-red-100 text-red-700' : 
                    campaign.tag === 'Featured' ? 'bg-purple-100 text-purple-700' : 
                    'bg-green-100 text-green-700'
                  }`}>
                    {campaign.tag}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-sm">
                  <div>
                    <p className="text-gray-500 text-xs">Budget</p>
                    <p className="font-medium text-gray-900">{campaign.budget}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs">Creators</p>
                    <p className="font-medium text-gray-900">{campaign.creators}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs">Impressions</p>
                    <p className="font-medium text-gray-900">{campaign.impressions}</p>
                  </div>
                </div>
                <button className="mt-4 w-full bg-[#F26522] text-white text-sm font-medium rounded-full py-2.5 hover:bg-[#e05a1a] transition-colors">
                  View campaign
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="text-center mb-12">
            <span className="text-xs text-gray-500 uppercase tracking-[0.3em]">Testimonials</span>
            <h2 className="text-3xl sm:text-4xl font-medium text-gray-900 mt-3">What our community says</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { quote: "Creators Economy helped us find the perfect influencers for our brand. The campaign exceeded our expectations by 200%.", name: "Sarah Chen", role: "CMO, GlowLifestyle" },
              { quote: "As a creator, I've found amazing brand partnerships through this platform. It's been a game-changer for my career.", name: "Marcus Rivera", role: "Lifestyle Creator, 500K followers" },
              { quote: "The analytics and reporting tools are incredible. We can see exactly what's working and optimize in real-time.", name: "David Kim", role: "Head of Marketing, AuraBeauty" },
            ].map((testimonial, i) => (
              <div key={i} className="bg-[#F5F5F5] rounded-2xl p-6 hover:shadow-lg transition-all duration-300">
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-[#F26522] text-[#F26522]" />
                  ))}
                </div>
                <p className="text-sm text-gray-700 leading-relaxed">"{testimonial.quote}"</p>
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-xs text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="bg-[#F5F5F5] py-16 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="text-center mb-12">
            <span className="text-xs text-gray-500 uppercase tracking-[0.3em]">Pricing</span>
            <h2 className="text-3xl sm:text-4xl font-medium text-gray-900 mt-3">Simple, transparent pricing</h2>
            <p className="text-sm text-gray-600 mt-2 max-w-md mx-auto">Free for creators. Flexible plans for brands.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { tier: 'Creator', price: '$0', desc: 'For individual creators', features: ['Profile & portfolio', 'Apply to campaigns', 'Analytics dashboard', 'Community access'] },
              { tier: 'Brand Starter', price: '$99/mo', desc: 'For small brands', features: ['Campaign management', 'AI matching', 'Basic analytics', '5 campaigns/month'] },
              { tier: 'Brand Pro', price: '$299/mo', desc: 'For growing brands', features: ['Advanced analytics', 'Team accounts', 'Priority matching', 'Unlimited campaigns'] },
            ].map((plan, i) => (
              <div key={i} className={`bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 ${i === 2 ? 'bg-[#F26522] text-white' : ''}`}>
                <h3 className={`text-lg font-semibold ${i === 2 ? 'text-white' : 'text-gray-900'}`}>{plan.tier}</h3>
                <div className={`text-3xl font-bold mt-2 ${i === 2 ? 'text-white' : 'text-gray-900'}`}>{plan.price}</div>
                <p className={`text-sm mt-1 ${i === 2 ? 'text-white/80' : 'text-gray-500'}`}>{plan.desc}</p>
                <ul className="mt-4 space-y-2">
                  {plan.features.map((feature, j) => (
                    <li key={j} className={`flex items-center gap-2 text-sm ${i === 2 ? 'text-white/90' : 'text-gray-600'}`}>
                      <CheckCircle className={`w-4 h-4 ${i === 2 ? 'text-white' : 'text-[#F26522]'}`} />
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className={`mt-6 w-full rounded-full py-2.5 text-sm font-medium transition-colors ${i === 2 ? 'bg-white text-[#F26522] hover:bg-gray-100' : 'bg-[#F26522] text-white hover:bg-[#e05a1a]'}`}>
                  Get started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 max-w-3xl">
          <div className="text-center mb-12">
            <span className="text-xs text-gray-500 uppercase tracking-[0.3em]">FAQ</span>
            <h2 className="text-3xl sm:text-4xl font-medium text-gray-900 mt-3">Frequently asked questions</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-gray-200 rounded-xl overflow-hidden">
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
            Ready to grow your brand?
          </h2>
          <p className="text-white/80 text-base max-w-md mx-auto mb-8">
            Join 5,200+ creators and 2,400+ campaigns already powered by Creators Economy.
          </p>
          <a href="#" className="group inline-flex items-center gap-2 bg-white text-[#F26522] text-sm font-medium rounded-full pl-6 pr-2 py-2 hover:scale-105 transition-transform">
            <TextRoll text="Get started today" />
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
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-gray-900 text-sm font-bold tracking-tight mb-4">
                CE
              </div>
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
    </>
  )
}