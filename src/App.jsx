import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Explore from './pages/Explore'
import Profile from './pages/Profile'
import Settings from './pages/Settings'
import MobileContainer from './components/MobileContainer'

function App() {
  return (
    <div className="app">
      <MobileContainer>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Explore />} />
          <Route path="/register" element={<Profile />} />
          <Route path="/account" element={<Settings />} />
        </Routes>
      </MobileContainer>
    </div>
  )
}

export default App