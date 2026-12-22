import React from "react";
import portrait from "../assets/images/samuel-sarfo.png";

const resumeUrl = "";

export default function Hero() {
    return(
       <section id="home" className="home-hero" aria-labelledby="hero-title">
      <div className="home-hero-content">
        <div className="home-hero__mouse-scroll-cont" aria-hidden="true">
            <div className="mouse" />
         </div>
        <div>
        <h1 id="hero-title">Hi, I’m Samuel Sarfo.</h1>
        <p className="home-hero-role">Frontend Developer</p>

        <p className="home-hero-intro">
          I build responsive web apps with{" "}
          <strong>React</strong>, <strong>JavaScript</strong>, and <strong>CSS</strong>.
          I focus on making everyday tasks easy to complete, from finding the right
          product to managing a project.
        </p>

        <div className="home-hero-actions">
          <a href="#projects" className="home-hero-cta">
            See my projects
          </a>
          {resumeUrl && (
            <a href={resumeUrl} className="home-hero-cta home-hero-resume">
              View résumé
            </a>
          )}
        </div>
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
