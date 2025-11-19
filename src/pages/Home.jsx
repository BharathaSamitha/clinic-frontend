import React, { useState } from "react";
import "./Home.css";

export default function Home() {
  const [greeting] = useState(() => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    else if (hour < 18) return "Good Afternoon";
    else return "Good Evening";
  });

  return (
    <div className="home-root">
      {/* Header */}
      <header className="home-header">
        <div>
          <h2 className="greeting">{greeting}, Dr. Smitha</h2>
          <p className="sub-text">
            Here is a summary of your clinic's activity today.
          </p>
        </div>

        <button className="appointment-btn">
          <span className="material-symbols-outlined">add</span>
          Book a New Appointment
        </button>
      </header>

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-box">
          <p className="stat-title">Today's Appointments</p>
          <h1 className="stat-number">12</h1>
        </div>

        <div className="stat-box">
          <p className="stat-title">Upcoming this Week</p>
          <h1 className="stat-number">45</h1>
        </div>

        <div className="stat-box">
          <p className="stat-title">Patient Messages</p>
          <h1 className="stat-number">8</h1>
        </div>
      </div>

      {/* Appointment + Quick Links */}
      <div className="main-grid">
        {/* Next Appointments */}
        <div className="appointments-section">
          <h3 className="section-title">Your Next Appointments</h3>

          <div className="appointments-list">
            {[
              {
                name: "Jane Doe",
                type: "Routine Check-up",
                time: "09:30 AM",
                status: "Confirmed",
                img: "https://i.pravatar.cc/150?img=32",
              },
              {
                name: "John Smith",
                type: "Follow-up Consultation",
                time: "10:15 AM",
                status: "Confirmed",
                img: "https://i.pravatar.cc/150?img=12",
              },
              {
                name: "Emily White",
                type: "Dental Cleaning",
                time: "11:00 AM",
                status: "Pending",
                img: "https://i.pravatar.cc/150?img=47",
              },
            ].map((appt, i) => (
              <div className="appointment-item" key={i}>
                <div className="appt-left">
                  <img src={appt.img} className="avatar" />
                  <div>
                    <p className="appt-name">{appt.name}</p>
                    <p className="appt-type">{appt.type}</p>
                  </div>
                </div>

                <div className="appt-right">
                  <p className="appt-time">{appt.time}</p>
                  <p
                    className={`appt-status ${
                      appt.status === "Pending" ? "pending" : "confirmed"
                    }`}
                  >
                    {appt.status}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="section-title">Quick Links</h3>

          <div className="quick-links">
            {[
              { icon: "calendar_month", label: "View Full Calendar", color: "#4ade80" },
              { icon: "person_add", label: "Add New Patient", color: "#60a5fa" },
              { icon: "analytics", label: "Generate Reports", color: "#facc15" },
            ].map((link, i) => (
              <div className="quick-item" key={i}>
                <div
                  className="quick-icon"
                  style={{ background: link.color + "30", color: link.color }}
                >
                  <span className="material-symbols-outlined icon-style">
                    {link.icon}
                  </span>
                </div>
                <p className="quick-label">{link.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
