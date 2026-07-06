import { useState, useEffect } from 'react'
import { Shader, ChromaFlow, FilmGrain, FlutedGlass, Swirl } from 'shaders/react'
import { 
  ArrowRight, Clock, Menu, X, Filter, Search, TrendingUp, 
  Users, Zap, Sparkles, Star, Eye, ThumbsUp, Calendar, 
  MapPin, DollarSign, ChevronDown, ChevronUp, Twitter, 
  Linkedin, Instagram, Youtube, CheckCircle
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

const allCampaigns = [
  { 
    id: 1, brand: 'GlowLifestyle', type: 'Lifestyle', budget: '$5K', 
    creators: 15, impressions: '2M+', tag: 'Trending', 
    desc: 'Looking for lifestyle creators to showcase our new wellness products.', 
    location: 'Remote', posted: '2 days ago' 
  },
  { 
    id: 2, brand: 'AuraBeauty', type: 'Beauty', budget: '$12K', 
    creators: 40, impressions: '5M+', tag: 'Hot', 
    desc: 'Beauty brand seeking diverse creators for our new skincare line launch.', 
    location: 'Remote', posted: '1 day ago' 
  },
  { 
    id: 3, brand: 'VerveFashion', type: 'Fashion', budget: '$8K', 
    creators: 25, impressions: '3.5M+', tag: 'Featured', 
    desc: 'Fashion campaign for sustainable clothing line. Looking for eco-conscious creators.', 
    location: 'Remote', posted: '3 days ago' 
  },
  { 
    id: 4, brand: 'ZenWellness', type: 'Wellness', budget: '$6K', 
    creators: 20, impressions: '1.8M+', tag: 'New', 
    desc: 'Wellness brand seeking creators for meditation and mindfulness content.', 
    location: 'Remote', posted: '5 days ago' 
  },
  { 
    id: 5, brand: 'TechSphere', type: 'Tech', budget: '$15K', 
    creators: 12, impressions: '4M+', tag: 'Hot', 
    desc: 'Tech product launch looking for creators in the tech and gadget space.', 
    location: 'Remote', posted: '4 days ago' 
  },
  { 
    id: 6, brand: 'PureFoods', type: 'Food', budget: '$4K', 
    creators: 10, impressions: '1.2M+', tag: 'New', 
    desc: 'Organic food brand seeking food creators for recipe content.', 
    location: 'Remote', posted: '6 days ago' 
  },
]

export default function Campaigns() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [time, setTime] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [filterTag, setFilterTag] = useState('All')
  const [campaigns, setCampaigns] = useState(allCampaigns)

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

  useEffect(() => {
    let filtered = allCampaigns
    if (searchTerm) {
      filtered = filtered.filter(c => 
        c.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.desc.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }
    if (filterTag !== 'All') {
      filtered = filtered.filter(c => c.tag === filterTag)
    }
    setCampaigns(filtered)
  }, [searchTerm, filterTag])

  const tags = ['All', 'Trending', 'Hot', 'Featured', 'New']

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
                <a href="/brands" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">For Brands</a>
                <a href="/campaigns" className="text-sm text-gray-900 font-medium transition-colors">Campaigns</a>
                <a href="/connect" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">Connect</a>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-4">
              <span className="hidden lg:block text-[13px] text-gray-600">Find your next campaign</span>
              {/* <div className="flex items-center gap-2 text-[13px] text-gray-600">
                <Clock className="w-3.5 h-3.5" />
                <span>{time} in London</span>
              </div> */}
              <a href="#" className="group bg-gray-900 text-white text-[13px] font-medium rounded-full pl-5 pr-2 py-2 flex items-center gap-2">
                <TextRoll text="Apply now" />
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
              Apply now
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
              Discover campaigns{' '}
              <br className="hidden sm:block" /><span className="sm:hidden"> </span>
              <span className="relative">
                that match your
                <span className="absolute -bottom-2 left-0 w-full h-1 bg-[#F26522]/30 rounded-full" />
              </span>
              {' '}
              <br className="hidden sm:block" /><span className="sm:hidden"> </span>
              creative style.
            </h1>

            <div className="mt-8 sm:mt-12 flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-sm flex-1 max-w-md">
                <Search className="w-4 h-4 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Search campaigns, brands, or categories..." 
                  className="flex-1 outline-none text-sm bg-transparent"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="flex items-center gap-2">
                {tags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setFilterTag(tag)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                      filterTag === tag 
                        ? 'bg-[#F26522] text-white' 
                        : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center gap-4 text-sm text-gray-500">
              <span>{campaigns.length} campaigns found</span>
            </div>
          </div>
        </div>
      </section>

      {/* Campaigns Grid */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          {campaigns.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500">No campaigns found matching your criteria.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {campaigns.map((campaign) => (
                <div key={campaign.id} className="group bg-[#F5F5F5] rounded-2xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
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

                  <p className="text-sm text-gray-600 mb-4">{campaign.desc}</p>

                  <div className="grid grid-cols-4 gap-2 text-sm">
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
                    <div>
                      <p className="text-gray-500 text-xs">Posted</p>
                      <p className="font-medium text-gray-900">{campaign.posted}</p>
                    </div>
                  </div>

                  <button className="mt-4 w-full bg-[#F26522] text-white text-sm font-medium rounded-full py-2.5 hover:bg-[#e05a1a] transition-colors">
                    View campaign
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-[#F5F5F5] py-16 md:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: '200+', label: 'Active Campaigns' },
              { number: '2,400+', label: 'Total Campaigns' },
              { number: '5,200+', label: 'Creators' },
              { number: '50+', label: 'Categories' },
            ].map((stat, i) => (
              <div key={i} className="text-center bg-white rounded-2xl p-6 shadow-sm">
                <div className="text-3xl md:text-4xl font-semibold text-gray-900">{stat.number}</div>
                <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#F26522] py-16 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium text-white mb-4">
            Ready to find your next campaign?
          </h2>
          <p className="text-white/80 text-base max-w-md mx-auto mb-8">
            Join 5,200+ creators already discovering campaigns on Creators Economy.
          </p>
          <a href="#" className="group inline-flex items-center gap-2 bg-white text-[#F26522] text-sm font-medium rounded-full pl-6 pr-2 py-2 hover:scale-105 transition-transform">
            <TextRoll text="Browse all campaigns" />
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