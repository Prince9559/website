import React from "react";
import "./Contact.css";

function Contact() {
  return (
    <div className="contact-page">

       

      <div className="contact-banner" style={{ backgroundImage: "url('/pic/city.jpg')" }}>
        <h1>Contact Us</h1>
      </div>


       

      <div className="contact-info container">

        <div className="contact-details">
          <h3>PRNX Headquarters</h3>

          <p>
            12030 Sunrise Valley Drive,<br/>
            Ste. 210<br/>
            Reston, VA 20191
          </p>

          <p>📞 703-829-9499</p>
          <p>✉ info@prnx.com</p>
        </div>


         

        <div className="contact-map">

          <iframe
            title="map"
            src="https://www.google.com/maps?q=Reston,VA&output=embed"
            width="300"
            height="200"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"></iframe>

        </div>

      </div>


       

      <div className="contact-form container">

        <h3>Contact Us</h3>
        <form>
          <input type="text" placeholder="Name" required />
          <input type="email" placeholder="Email" required />
          <textarea placeholder="Add a message"></textarea>
          <button type="submit">Submit</button>
        </form>

      </div>

    </div>
  );
}

export default Contact;