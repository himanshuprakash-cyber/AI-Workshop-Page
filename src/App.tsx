import { ThemeProvider } from './context/ThemeContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import WorkshopDetails from './components/WorkshopDetails'
import LearningOutcomes from './components/LearningOutcomes'
import FAQ from './components/FAQ'
import RegistrationForm from './components/RegistrationForm'
import Footer from './components/Footer'

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0F172A] transition-colors duration-300">
        <Navbar />
        <main>
          <Hero />
          <WorkshopDetails />
          <LearningOutcomes />
          <FAQ />
          <RegistrationForm />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  )
}

export default App
