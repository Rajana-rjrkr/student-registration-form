import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import LandingPage from './pages/LandingPage'
import { Route, Routes } from 'react-router-dom'
import RegistrationForm from './pages/RegistrationForm'
function App() {
  
  return (
    <>
      <Header/>
      <Routes>
        <Route path='/' element={<LandingPage/>}/>
        <Route path='/registrationform' element={<RegistrationForm/>}/>
      </Routes>
      <Footer/>
    </>
  )
}

export default App
