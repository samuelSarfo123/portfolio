import React from "react";
import portrait from "../assets/images/samuel-sarfo.png";
export default function Hero() {
    return(
       <section id="home" className="home-hero" aria-labelledby="hero-title">
      <div className="home-hero-content">
        <div className="home-hero__mouse-scroll-cont" aria-hidden="true">
            <div className="mouse" />
         </div>
        <div>
        <h1 id="hero-title">Hi, I’m Samuel Sarfo.</h1>

        <p className="home-hero-intro">
          I’m a frontend developer who builds responsive web apps with{" "}
          <strong>React</strong>, <strong>JavaScript</strong>, and <strong>CSS</strong>.
          I focus on making everyday tasks easy to complete, from finding the right
          product to managing a project.
        </p>

        <a href="#projects" className="home-hero-cta">
          See my projects
        </a>
        </div>
          <img
          className="home-hero-portrait"
          src={portrait}
          alt="Samuel Sarfo"
        />

        
      </div>
    
    </section>
    )
}
