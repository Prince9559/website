import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <>
       
      <div
        id="demo"
        className="carousel slide carousel-fade"
        data-bs-ride="carousel"
        data-bs-interval="2000">

        <div className="carousel-indicators">
          <button type="button" data-bs-target="#demo" data-bs-slide-to="0" className="active"></button>
          <button type="button" data-bs-target="#demo" data-bs-slide-to="1"></button>
          <button type="button" data-bs-target="#demo" data-bs-slide-to="2"></button>
          <button type="button" data-bs-target="#demo" data-bs-slide-to="3"></button>
          <button type="button" data-bs-target="#demo" data-bs-slide-to="4"></button>
        </div>

        <div className="carousel-inner">
          <div className="carousel-item active">
            <img
              src="/pic/stu.jpg"
              alt="Slide 1"
              className="d-block w-100"
              style={{ height: "390px", objectFit: "cover" }}
            />
          </div>

          <div className="carousel-item">
            <img
              src="/pic/j.jpg"
              alt="Slide 2"
              className="d-block w-100"
              style={{ height: "390px", objectFit: "cover" }}
            />
          </div>

          <div className="carousel-item">
            <img
              src="/pic/student.jpg"
              alt="Slide 3"
              className="d-block w-100"
              style={{ height: "390px", objectFit: "cover" }}
            />
          </div>

          <div className="carousel-item">
            <img
              src="/pic/school.jpg"
              alt="Slide 4"
              className="d-block w-100"
              style={{ height: "390px", objectFit: "cover" }}
            />
          </div>

          <div className="carousel-item">
            <img
              src="/pic/schools.jpg"
              alt="Slide 5"
              className="d-block w-100"
              style={{ height: "390px", objectFit: "cover" }}
            />
          </div>
        </div>

        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#demo"
          data-bs-slide="prev">
          <span className="carousel-control-prev-icon"></span>
        </button>

        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#demo"
          data-bs-slide="next">
          <span className="carousel-control-next-icon"></span>
        </button>
      </div>

      <section className="why-section">
        <h2 className="why-title">Why Choose Our Institute</h2>

        <div className="container">
          <div className="row text-center">

            <div className="col-md-4 feature-box">
              <i className="bi bi-laptop"></i>
              <h5>Computer Education</h5>
              <p>Learn modern computer skills and software.</p>
            </div>

            <div className="col-md-4 feature-box">
              <i className="bi bi-book"></i>
              <h5>Quality Learning</h5>
              <p>Experienced teachers and practical training.</p>
            </div>

            <div className="col-md-4 feature-box">
              <i className="bi bi-mortarboard"></i>
              <h5>Certified Courses</h5>
              <p>Government approved certification programs.</p>
            </div>

            <div className="col-md-4 feature-box">
              <i className="bi bi-people"></i>
              <h5>Expert Trainers</h5>
              <p>Professional instructors with industry knowledge.</p>
            </div>

            <div className="col-md-4 feature-box">
              <i className="bi bi-pc-display"></i>
              <h5>Practical Training</h5>
              <p>Hands-on computer lab practice.</p>
            </div>

            <div className="col-md-4 feature-box">
              <i className="bi bi-briefcase"></i>
              <h5>Career Support</h5>
              <p>Guidance for jobs and career development.</p>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}

export default Home;