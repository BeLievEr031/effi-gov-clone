import Features from "./components/Features"
import Footer from "./components/Footer"
import Hero from "./components/Hero"

import Navbar from "./components/Navbar"

function App() {
  return (
    <main className="bg-black text-white min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <Footer />
    </main>
  )
}

export default App