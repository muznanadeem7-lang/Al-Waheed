import { Routes, Route } from 'react-router-dom'
import StyleGuide from './pages/StyleGuide'

function App() {
  return (
    <Routes>
      <Route path="/" element={<StyleGuide />} />
      <Route path="/style-guide" element={<StyleGuide />} />
    </Routes>
  )
}

export default App
