import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './component/Header'
import HeroSection from './component/HeroSection'
import SolarSection from './component/SolarSection'
import Footer from './component/Footer'
import ContactSection from './component/ContactSection'
import ChargerInstallers from './component/ChargerInstallers'
import CustomerReviews from './component/CustomerReviews'
import ElectriciansSection from './component/ElectriciansSection'
import QuoteSection from './component/QuoteSection'
import HeatPumpSection from './component/HeatPumpSection'
import TeamDifferent from './component/TeamDifferent'
import MCSCertified from './component/MCSCertified'
import StepsSection from './component/StepsSection'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
 <Header/>
 <HeroSection/>
 <SolarSection/>
 <StepsSection/>
 <MCSCertified/>
 <TeamDifferent/>
 <HeatPumpSection/>
 <QuoteSection/>
 <ElectriciansSection/>
 <CustomerReviews/>
 <ChargerInstallers/>
 <ContactSection/>
 <Footer/>
    </>
  )
}

export default App
