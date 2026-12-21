import './home.css'
import Hero from '../components/Hero'
import Projects from '../components/Project'
import Services from '../components/Service'
import Contact from '../components/Contact'

export default function Home(){
  return(
    <>
      <Hero />
      <Projects />
      <Services />
      <Contact />
    </>
  )
}