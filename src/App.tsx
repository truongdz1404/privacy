import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import RewallyPolicy from './pages/RewallyPolicy'

// Add one <Route> per app here as new privacy policies are added.
// Each app gets its own page under src/pages/, keyed by its own path.
function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/rewally" element={<RewallyPolicy />} />
    </Routes>
  )
}

export default App
