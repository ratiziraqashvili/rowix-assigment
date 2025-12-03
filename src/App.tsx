import './App.css'
import { Navbar } from './components/navbar'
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
    </div>
  )
}

export default App
