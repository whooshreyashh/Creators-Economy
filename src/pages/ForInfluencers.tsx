import { useState, useEffect } from 'react'
import { Shader, ChromaFlow, FilmGrain, FlutedGlass, Swirl } from 'shaders/react'
import { 
  ArrowRight, Clock, Menu, X, Users, TrendingUp, Sparkles, 
  Award, BarChart3, CheckCircle, Star, Zap, Shield, Heart, 
  Globe, Camera, Video, PenTool, MessageCircle, DollarSign,
  ChevronDown, ChevronUp, Twitter, Linkedin, Instagram, Youtube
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

export default function ForInfluencers() {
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
    { q: "Do I need a large following to join?", a: "Not at all. Creators Economy welcomes creators of all sizes. Whether you have 1,000 followers or 1 million, we have brand partners looking for authentic voices like yours." },
    { q: "How do I get paid?", a: "Payments are processed securely through our platform. Once your campaign is approved, funds are transferred to your account within 48 hours." },
    { q: "Can I choose which brands I work with?", a: "Absolutely. You have full control over which campaigns you apply for and which brands you collaborate with." },
    { q: "Is there a fee to join?", a: "No. Creators Economy is completely free for creators. We only charge brands a small service fee on successful campaigns." },
  ]

  const benefits = [
    { icon: DollarSign, title: "Earn real income", desc: "Get paid for creating authentic content that resonates with your audience. Set your own rates and negotiate with brands." },
    { icon: Users, title: "Grow your audience", desc: "Partner with brands that introduce you to new audiences and help you expand your reach and influence." },
    { icon: Award, title: "Build your portfolio", desc: "Work with premium brands to build an impressive portfolio that attracts even more opportunities." },
    { icon: Shield, title: "Safe & secure", desc: "All collaborations are vetted and payments are secured through our platform, giving you peace of mind." },
    { icon: Zap, title: "Fast matching", desc: "Our AI matches you with relevant campaigns in minutes, not weeks. No more cold pitching." },
    { icon: Globe, title: "Global opportunities", desc: "Connect with brands from around the world. Work on campaigns in your niche, regardless of location." },
  ]

  const steps = [
    { step: "01", title: "Create your profile", desc: "Showcase your content style, audience demographics, and niche expertise. Add your best work and social links." },
    { step: "02", title: "Get discovered", desc: "Brands search for creators like you. Our AI also recommends you for campaigns that match your profile." },
    { step: "03", title: "Apply & collaborate", desc: "Apply to campaigns that excite you. Once selected, create authentic content and share it with your audience." },
    { step: "04", title: "Get paid & grow", desc: "Receive payment within 48 hours of campaign completion. Build your reputation and unlock premium opportunities." },
  ]

  const successStories = [
    { name: "Maya Patel", niche: "Lifestyle & Travel", followers: "45K", result: "Earned $8,500 in 3 months, grew audience by 22%", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=300&fit=crop" },
    { name: "Rahul Sharma", niche: "Tech & Gadgets", followers: "28K", result: "Partnered with 5 major brands, doubled engagement rate", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop" },
    { name: "Priya Singh", niche: "Fashion & Beauty", followers: "120K", result: "Featured in 3 major campaigns, earned $12,000", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=300&fit=crop" },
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
                <a href="/influencers" className="text-sm text-gray-900 font-medium transition-colors">For Influencers</a>
                <a href="/brands" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">For Brands</a>
                <a href="/campaigns" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">Campaigns</a>
                <a href="/connect" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">Connect</a>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-4">
              <span className="hidden lg:block text-[13px] text-gray-600">Empowering creators worldwide</span>
              {/* <div className="flex items-center gap-2 text-[13px] text-gray-600">
                <Clock className="w-3.5 h-3.5" />
                <span>{time} in London</span>
              </div> */}
              <a href="#" className="group bg-gray-900 text-white text-[13px] font-medium rounded-full pl-5 pr-2 py-2 flex items-center gap-2">
                <TextRoll text="Join as creator" />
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
              Join as creator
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
              Turn your passion{' '}
              <br className="hidden sm:block" /><span className="sm:hidden"> </span>
              into a thriving{' '}
              <br className="hidden sm:block" /><span className="sm:hidden"> </span>
              <span className="relative">
                creator career.
                <span className="absolute -bottom-2 left-0 w-full h-1 bg-[#F26522]/30 rounded-full" />
              </span>
            </h1>

            <div className="mt-8 sm:mt-12 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-5">
              <a href="#" className="group bg-[#F26522] hover:bg-[#e05a1a] text-white text-[13px] sm:text-sm rounded-full pl-5 sm:pl-6 pr-2 py-2 flex items-center gap-2 transition-colors">
                <TextRoll text="Start creating" />
                <span className="w-7 h-7 sm:w-8 sm:h-8 bg-white rounded-full flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:-rotate-45">
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#F26522]" />
                </span>
              </a>

              <a href="#" className="flex items-center gap-2 bg-white rounded-[4px] px-3 py-2 shadow-[0_2px_8px_rgba(0,0,0,0.08)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.12)] transition-shadow">
                <Users className="w-4 h-4 text-[#E8704E]" />
                <span className="text-[13px] sm:text-sm font-medium">5,200+ creators</span>
                <span className="text-[10px] sm:text-[11px] bg-gray-900 text-white px-1.5 sm:px-2 py-0.5 rounded font-medium">Active</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="text-center mb-12">
            <span className="text-xs text-gray-500 uppercase tracking-[0.3em]">Why join</span>
            <h2 className="text-3xl sm:text-4xl font-medium text-gray-900 mt-3">Everything you need to succeed</h2>
            <p className="text-sm text-gray-600 mt-2 max-w-md mx-auto">We provide the tools, connections, and support to help you grow.</p>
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

      {/* How It Works */}
      <section className="bg-[#F5F5F5] py-16 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="text-center mb-12">
            <span className="text-xs text-gray-500 uppercase tracking-[0.3em]">How it works</span>
            <h2 className="text-3xl sm:text-4xl font-medium text-gray-900 mt-3">Your path to earning</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <div key={i} className="text-center">
                <div className="text-4xl font-bold text-[#F26522]/20 mb-2">{step.step}</div>
                <div className="w-14 h-14 rounded-full bg-[#F26522] text-white text-xl font-bold flex items-center justify-center mx-auto mb-4">
                  {i + 1}
                </div>
                <h3 className="text-lg font-semibold text-gray-900">{step.title}</h3>
                <p className="text-sm text-gray-600 mt-2">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-16 md:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: '5,200+', label: 'Active Creators' },
              { number: '2,400+', label: 'Campaigns Completed' },
              { number: '$4.2M+', label: 'Total Creator Earnings' },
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

      {/* Success Stories */}
      <section className="bg-[#F5F5F5] py-16 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="text-center mb-12">
            <span className="text-xs text-gray-500 uppercase tracking-[0.3em]">Success stories</span>
            <h2 className="text-3xl sm:text-4xl font-medium text-gray-900 mt-3">Creators like you</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {successStories.map((story, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300">
                <img src={story.image} alt={story.name} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900">{story.name}</h3>
                  <p className="text-sm text-gray-500">{story.niche} · {story.followers} followers</p>
                  <p className="text-sm text-gray-700 mt-2 flex items-start gap-2">
                    <Award className="w-4 h-4 text-[#F26522] mt-0.5 flex-shrink-0" />
                    {story.result}
                  </p>
                </div>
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
            Ready to start creating?
          </h2>
          <p className="text-white/80 text-base max-w-md mx-auto mb-8">
            Join 5,200+ creators already earning on Creators Economy.
          </p>
          <a href="#" className="group inline-flex items-center gap-2 bg-white text-[#F26522] text-sm font-medium rounded-full pl-6 pr-2 py-2 hover:scale-105 transition-transform">
            <TextRoll text="Join now — it's free" />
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