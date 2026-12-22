import React from "react"


export default function About() {
    return(
        <section id="about" className="about-section" aria-labelledby="about-title">
           <div className="about-me">
               <h2 id="about-title">About Me</h2>
               <p>
                I’m based in Kuwait. I enjoy turning real workflows into web apps people can use
                with confidence. My projects cover shopping, rentals, and
                freelance work. I build reusable React components, style them
                with CSS, and connect them to the data each screen needs.
               </p>

            
              <h3>My Skills</h3>
              <ul className="about-skills">
                <li>HTML</li>
                <li>CSS</li>
                <li>JavaScript</li>
                <li>React</li>
                <li>Responsive Design</li>
                <li>React Router</li>
                <li>React Context</li>
                <li>GitHub</li>
                <li>Supabase</li>
                <li>Firebase (Cloud Firestore)</li>
              </ul>
           
           </div>
          
        </section>
    )
}
