import React from "react";
import "./ProductGrid.css";

const products = [
  {
    icon: "🎓",
    title: "Student Management",
    desc: "Maintain complete student records including admission details, class allocation, academic history, and personal information in one place."
  },
  {
    icon: "💳",
    title: "Fee Management",
    desc: "Easily manage fee collection, track pending fees, generate receipts, and maintain financial records with advanced filters."
  },
  {
    icon: "📅",
    title: "Attendance Management",
    desc: "Track daily student attendance using biometric, RFID cards, or manual entry with detailed reports."
  },
  {
    icon: "🚌",
    title: "Transport Management",
    desc: "Manage school buses, routes, drivers, and track student transport information efficiently."
  },
  {
    icon: "📝",
    title: "Exam Management",
    desc: "Create exams, manage marks, generate results and report cards with customizable grading systems."
  },
  {
    icon: "📊",
    title: "Report Card System",
    desc: "Automatically generate digital report cards with subject-wise marks, grades, and performance analysis."
  },
  {
    icon: "👨‍🏫",
    title: "Teacher Management",
    desc: "Manage teacher records, subjects, schedules, and track teaching performance."
  },
  {
    icon: "📚",
    title: "Homework & Assignments",
    desc: "Teachers can assign homework online while students and parents can track assignments anytime."
  }
];

export default function ProductsGrid() {
  return (
    <section className="products-section">
      <div className="products-container">

        <h2 className="title">
          Smart <span className="highlight">School ERP Modules</span> for Every Learning Need
        </h2>

        <div className="products-grid">

          {products.map((item, index) => (
            <div className="product-card" key={index}>
              <div className="product-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}