import React from "react";
import "./Capabilities.css";

function Capabilities() {
  return (
    <div className="capabilities-page">

       
      <div className="capabilities-banner"style={{ backgroundImage: "url('/pic/cap.jpg')" }}>
        <h1>Capabilities</h1>
      </div>

       
      <div className="capabilities-content container">

        <div className="capability-box">
          <h2>Cybersecurity</h2>
          <p>
            PRNX provides secure engineering, threat assessment and IT operational
            services. Our experienced team ensures safe digital transformations
            with modern security frameworks and compliance across all systems.
          </p>
        </div>

        <div className="capability-box">
          <h2>Big Data</h2>
          <p>
            PRNX enhances data-driven decision making with scalable and secure
            big-data solutions. We help organizations harness structured and
            unstructured data for meaningful insights.
          </p>
        </div>

        <div className="capability-box">
          <h2>Application Development</h2>
          <p>
            We design and develop modern applications. Our solutions deliver
            high performance, reliability, and seamless user experiences across
            multiple platforms.
          </p>
        </div>

        <div className="capability-box">
          <h2>Program Management & PMO Support</h2>
          <p>
            Our team provides end-to-end program management support, ensuring
            alignment, resource optimization, and successful delivery of complex
            projects.
          </p>
        </div>

      </div>
    </div>
  );
}

export default Capabilities;