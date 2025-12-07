import React from 'react'
import { Routes , Route} from 'react-router-dom'
import { Toaster } from "react-hot-toast";
import Home from './pages/Home.jsx'
import Navbar from './components/Navbar.jsx'
const App = () => {
  return (
    <>
  <Toaster
  position="top-right"
  toastOptions={{
    style: {
      zIndex: 9999999
    }
  }}
/>
  <Navbar/>
  <Routes>
    <Route path="/" element={<Home />} />
  </Routes>
</>

  )
}

export default App
