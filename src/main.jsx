import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter as Router, Routes,Route } from 'react-router-dom';
import './index.css'
import App from './App.jsx'
import Contact from './pages/Contact.jsx'
import Navbar from './layout/Navbar.jsx';
import Experience from './pages/Experience.jsx';
import Project from './pages/Project.jsx';


createRoot(document.getElementById('root')).render(
  <StrictMode>
  <Router>
      <Navbar /> 
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/projects" element={<Project />} />
      </Routes>
    </Router>
  </StrictMode>,
)
