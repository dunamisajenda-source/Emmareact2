import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Home from './Home'
import Header from './Header'
import About from './About'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Box from './Box'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Header/>
      <Routes>
        <Route path='/' element={ <Box/>}/>
        <Route path='/about' element={ <About/>}/>
      </Routes>
    </BrowserRouter>

  </StrictMode>,
)
