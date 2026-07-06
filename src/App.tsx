import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Hero from './components/Hero'
import ForInfluencers from './pages/ForInfluencers'
import ForBrands from './pages/ForBrands'
import Campaigns from './pages/Campaigns'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/influencers" element={<ForInfluencers />} />
        <Route path="/brands" element={<ForBrands />} />
        <Route path="/campaigns" element={<Campaigns />} />
        <Route path="/connect" element={<Hero />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App