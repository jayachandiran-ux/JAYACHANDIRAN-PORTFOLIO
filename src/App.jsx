import About from './components/About.jsx'
import Portfolio from './components/Portfolio.jsx'
import './App.css'

function App() {
  return <Portfolio contentAfterHero={<About />} />
}

export default App