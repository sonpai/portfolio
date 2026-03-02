import { useState } from 'react'
import { Routes, Route, Link } from "react-router-dom";
import './App.css'
import ProjectsPage from './pages/ProjectsPage'
import Contact from './pages/Contact'


function Home() {
  return (
    <div className='header'>
      <h1>Welcome to My Portfolio</h1>
      <Link to="/projects" className='links'>Projects</Link>
      <Link to="/contacts" className='links'>Contacts</Link>
    </div>
  );
}

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/projects" element={<ProjectsPage/>} />
        <Route path="/contacts" element={<Contact/>} />

      </Routes>  

  

    </>
  )
}

export default App
