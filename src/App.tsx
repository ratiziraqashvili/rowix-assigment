import './App.css'
import { Navbar } from './components/navbar'
import { HomePage } from './home-page'
import { ReasonsPage } from './reasons'
import { ServicesPage } from './services-page'
import { WorksPage } from './works-page'

function App() {

  return (
    <div className="p-4">
      <Navbar />
      <HomePage />
      <ReasonsPage />
      <ServicesPage />
      <WorksPage />
    </div>
  )
}

export default App
