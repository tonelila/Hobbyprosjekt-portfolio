import Nav from './components/Nav/Nav'
import Hero from './components/Hero/Hero'
import LaceDivider from './components/LaceDivider/LaceDivider'
import Projects from './components/Projects/Projects'
import Divider from './components/Divider/Divider'
import About from './components/About/About'
import Verv from './components/Verv/Verv'
import Contact from './components/Contact/Contact'

function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <LaceDivider />
        <Projects />
        <Divider variant="waves" />
        <About />
        <Divider variant="torn" />
        <Verv />
        <Divider variant="ribbon" />
        <Contact />
      </main>
    </>
  )
}

export default App
