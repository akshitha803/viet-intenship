import Navbar from './components/Navbar'
import Hero from './components/Hero'
import CardList from './components/CardList'
import Footer from './components/Footer'
import ContactForm from './components/ContactForm'
import './App.css'

function App() {
  return (
    <>
      <Navbar title="My UI Page" />
      <Hero heading="Learn UI Basics" sub="Colours, Fonts, Spacing, Flexbox, Grid & Phone Layout" />
      <CardList />
      <ContactForm />
      <Footer text="© 2026 My UI Page - Built with React + Vite" />
    </>
  )
}
export default App