import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ManageAppointments from "./pages/ManageAppointments";
import ClinicSettings from "./pages/ClinicSettings";



function App() {
  return (
    <Router>
       <Navbar />
      <Routes>
        <Route path="/ManageAppointments" element={<ManageAppointments />} />
        <Route path="/ClinicSettings" element={<ClinicSettings />} />
        
      </Routes>
       <Footer />
    </Router>
  );
}

export default App;
