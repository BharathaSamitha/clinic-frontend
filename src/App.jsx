import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home"; // Import your Home page
import ManageAppointments from "./pages/ManageAppointments";
import ClinicSettings from "./pages/ClinicSettings";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        {/* Default route (Home page) */}
        <Route path="/" element={<Home />} />
        <Route path="/ManageAppointments" element={<ManageAppointments />} />
        <Route path="/ClinicSettings" element={<ClinicSettings />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
