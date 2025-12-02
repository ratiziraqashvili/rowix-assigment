import './App.css'
import { Navbar } from './components/navbar'
import { HomePage } from './home-page'
import { ReasonsPage } from './reasons'

function App() {

  return (
    <div className="p-4">
      <Navbar />
      <HomePage />
      <ReasonsPage />
    </div>
  )
}

export default App
