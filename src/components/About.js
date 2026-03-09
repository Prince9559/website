import React from "react";
import "./About.css";

function About() {
  return (
    <>

      <div className="about-banner"style={{backgroundImage: "url('/pic/l.jpg')"}}>

        <div className="about-overlay"><h1>About Us</h1></div>
        
      </div>


      <div className="container about-section">

        <h2>Proven IT Expertise and Problem Solving</h2>

        <p>
          Pernix Consulting, dba PRNX, is a SDVOSB with a decade of experience
          providing IT expertise to Federal agencies. We specialize in
          delivering cybersecurity, big data, application development and
          program management solutions.
        </p>

        <p>
          We leverage current and emerging technologies to solve problems
          quickly, allowing our clients to focus on their mission.
        </p>

        <h2>Backed by Best Practices</h2>

        <p>
          PRNX is committed to quality and continuous improvement. We
          consistently evaluate our processes and systems to ensure that we
          provide the best services to our clients.
        </p>

        <p>
          We are continuing towards additional certifications that will provide
          increased value on all our projects.
        </p>

        <h4>PRNX Certifications:</h4>

        <ul className="cert-list">
          <li>ISO 9001:2015</li>
          <li>ISO 27001</li>
          <li>CMMI-DEV Level III (In-Progress)</li>
          <li>CMMI-SVC Level III (In-Progress)</li>
        </ul>

      </div>


      <div className="leadership container">

        <h2 className="text-center">Our Leadership</h2>

        <div className="leader-grid">

          <div className="leader-card">
            <img src="/pic/girl.jpg" alt="Mike Dillard" />
            <h4>Mike Dillard</h4>
            <p>Founder & CEO</p>
          </div>

          <div className="leader-card">
            <img src="/pic/gi.jpg" alt="Ben Hall" />
            <h4>Ben Hall</h4>
            <p>Founder</p>
          </div>

        </div>

      </div>
    </>
  );
}

export default About;