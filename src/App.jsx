import React from 'react'
import Header from './components/Header'
import Hero from './sections/Hero'
import Projects from './sections/Projects'
import ProjectDetails from './sections/ProjectDetails'
import { projects } from './sections/projectData'
import About from './sections/About'
import Contact from "./sections/Contact"
import Footer from "./components/Footer"
function App() {
  const projectId = new URLSearchParams(window.location.search).get('project')
  const project = projects.find((item) => item.id === projectId)
  
return(
    <>
       <Header onProjectPage={Boolean(project)} />
     <main>
       {project ? <ProjectDetails project={project} /> : (
         <>
           <Hero />
           <Projects />
           <About />
           <Contact />
         </>
       )}
      </main>    
      <Footer />
    </>
)
 
}

export default App
