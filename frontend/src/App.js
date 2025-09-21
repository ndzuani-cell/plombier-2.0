import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "./components/ui/toaster";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import FeaturesSection from "./components/FeaturesSection";
import ServicesSection from "./components/ServicesSection";
import StatsSection from "./components/StatsSection";
import ProcessSection from "./components/ProcessSection";
import CTASection from "./components/CTASection";
import ClientTypesSection from "./components/ClientTypesSection";
import TestimonialsSection from "./components/TestimonialsSection";
import BlogSection from "./components/BlogSection";
import Footer from "./components/Footer";
import PlomberiePage from "./components/PlomberiePage";
import ChauffagePage from "./components/ChauffagePage";
import ClimatisationPage from "./components/ClimatisationPage";

const HomePage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      <FeaturesSection />
      <ServicesSection />
      <StatsSection />
      <ProcessSection />
      <CTASection />
      <ClientTypesSection />
      <TestimonialsSection />
      <BlogSection />
      <Footer />
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/plomberie" element={<PlomberiePage />} />
          <Route path="/chauffage" element={<ChauffagePage />} />
          <Route path="/climatisation" element={<ClimatisationPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </BrowserRouter>
      <Toaster />
    </div>
  );
}

export default App;