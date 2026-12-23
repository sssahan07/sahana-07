import Agents from './agents/Agents.jsx'
import Toolbar from './agents/Toolbar.jsx'
import useAgents from './agents/useAgents.js'
import Marquee from './components/Marquee.jsx'
import Nav from './components/Nav.jsx'
import ScrollLine from './components/ScrollLine.jsx'
import About from './sections/About.jsx'
import Contact from './sections/Contact.jsx'
import Hackathon from './sections/Hackathon.jsx'
import Home from './sections/Home.jsx'
import Projects from './sections/Projects.jsx'
import VideoEditing from './sections/VideoEditing.jsx'

export default function App() {
  const { run } = useAgents()
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      {/* The blank canvas the page is built on; it fades as the hero appears. */}
      <div key={`canvas-${run}`} className="canvas" aria-hidden="true" />
      <ScrollLine />
      <Nav />
      {/* A new key clears the page so a replay builds it from nothing. */}
      <main id="main" key={run} tabIndex={-1}>
        <Home />
        <Projects />
        <Marquee />
        <VideoEditing />
        <Hackathon />
        <About />
        <Contact />
      </main>
      <Agents />
      <Toolbar />
    </>
  )
}
