import HeroSection from "./ui/landing-page/HeroSection"

import MotorCycleGallery from "./ui/landing-page/MotorcycleGallery"
import { useState } from "react"
import TopBar from "./ui/landing-page/TopBar"

function App() {
  const [query,setQuery] = useState("")
  return (
   <div>
     <TopBar query={query} onQueryChange={setQuery} />
    <HeroSection />
    
    <MotorCycleGallery query={query} />
   </div>
  )
}

export default App
