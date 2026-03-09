import React, { useState } from "react";
import "./Services.css";
import {FaSchool,FaUserGraduate,FaChalkboardTeacher,FaBook,FaClipboardList,FaBus,FaMoneyBill,FaLaptopCode,FaMobileAlt,FaChartBar,FaBell} from "react-icons/fa";

const services = [
  {
    icon: <FaSchool />,
    title: "School ERP System",
    desc: "Complete School ERP solution to manage students, teachers, attendance, fees, exams, and reports in one platform."
  },
  {
    icon: <FaUserGraduate />,
    title: "Student Information System",
    desc: "Maintain complete student records including admission details, academic history, and performance tracking."
  },
  {
    icon: <FaChalkboardTeacher />,
    title: "Teacher Management",
    desc: "Manage teacher profiles, class schedules, subjects, and staff performance efficiently."
  },
  {
    icon: <FaClipboardList />,
    title: "Attendance Management",
    desc: "Track student attendance using biometric, RFID, or manual attendance systems with detailed reports."
  },
  {
    icon: <FaBook />,
    title: "Exam & Result Management",
    desc: "Conduct exams, manage marks, and generate digital report cards with customizable grading systems."
  },
  {
    icon: <FaBus />,
    title: "Transport Management",
    desc: "Manage school transport routes, buses, drivers, and track student transport usage."
  },
  {
    icon: <FaMoneyBill />,
    title: "Fee Management System",
    desc: "Automate fee collection, generate receipts, track pending fees, and maintain financial reports."
  },
  {
    icon: <FaLaptopCode />,
    title: "School Website Development",
    desc: "Modern responsive websites for schools, colleges, and educational institutes."
  },
  {
    icon: <FaMobileAlt />,
    title: "Mobile App for Schools",
    desc: "Dedicated mobile apps for parents, students, and teachers to access school updates anytime."
  },
  {
    icon: <FaChartBar />,
    title: "Analytics & Reports",
    desc: "Advanced analytics and performance reports for students, teachers, and school administration."
  },
  {
    icon: <FaBell />,
    title: "Notification & Communication",
    desc: "Send instant notifications, SMS, and announcements to parents, students, and staff."
  }
];

export default function ServicesSection() 
{
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="services-container">
      <h2 className="services-title">Education Services</h2>
      <p className="services-subtitle">
        We provide smart digital solutions for schools, colleges, and educational institutions.
      </p>

      <div className="services-list">
        {services.map((service, index) => (
          <div className="service-item" key={index}>
            <div className="service-header" onClick={() => toggleAccordion(index)}>
              <div className="service-icon">{service.icon}</div>
              <div className="service-name">{service.title}</div>
              <div className={`arrow ${activeIndex === index ? "open" : ""}`}>⌄</div>
            </div>

            {activeIndex === index && (
              <div className="service-desc">
                {service.desc}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}