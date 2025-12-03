import './App.css'
import { FollowUs } from './components/follow-us'
import { FooterCard } from './components/footer-card'
import { Navbar } from './components/navbar'
import { Footer } from './footer'
import { HomePage } from './home-page'
import { QuestionsAndForm } from './questions-and-form'
import { ReasonsPage } from './reasons'
import { ServicesPage } from './services-page'
import { Testimonials } from './testimonials'
import { WorksPage } from './works-page'

function App() {

  return (
    <div className="p-4">
      <Navbar />
      <HomePage />
      <ReasonsPage />
      <ServicesPage />
      <WorksPage />
      <Testimonials />
      <QuestionsAndForm />
      <FooterCard />
      <FollowUs />
      <Footer />
    </div>
  )
}

export default App
