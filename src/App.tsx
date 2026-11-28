import { Header } from './components/Header'
import { Notice } from './components/Notice'
import { Hero } from './components/Hero'
import { Services } from './components/Services'
import { Why } from './components/Why'
import { How } from './components/How'
import { Team } from './components/Team'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <>
      <Header />
      <Notice />
      <main id="main">
        <Hero />
        <Services />
        <Why />
        <How />
        <Team />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
