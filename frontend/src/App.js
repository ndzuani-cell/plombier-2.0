import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "./components/ui/toaster";
import HomePage from "./components/HomePage";
import PlomberiePage from "./components/PlomberiePage";
import ChauffagePage from "./components/ChauffagePage";
import ClimatisationPage from "./components/ClimatisationPage";
import ContactPage from "./components/ContactPage";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/plomberie" element={<PlomberiePage />} />
          <Route path="/chauffage" element={<ChauffagePage />} />
          <Route path="/climatisation" element={<ClimatisationPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </BrowserRouter>
      <Toaster />
    </div>
  );
}

export default App;