import React from "react";
import "./Solution.css";

function Solution() {
  return (
    <div className="solution-page">

      <h1 className="solution-title">Solutions</h1>

      <div className="solution-grid">

         
        <div className="solution-img">
        <img src="/pic/cyber.jpg" alt="Cyber Security" />
        </div>

         
        <div className="solution-text">
          <h3>cyberPX</h3>

          <p>
            Many agencies struggle with completing annual A&A
            assessments or other required cybersecurity tasks.
            Our process helps our clients speed up the assessment
            process and achieve security compliance efficiently.
          </p>

          <a href="#">Download our cyberPX Information Sheet</a>
        </div>

         
        <div className="solution-text center">
          <h3>identityPX</h3>
          <p>More information coming soon.</p>
        </div>

         
        <div className="solution-img">
          <img src="/pic/c.jpg" alt="Identity Security" />
        </div>

      </div>

    </div>
  );
}

export default Solution;