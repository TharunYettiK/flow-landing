import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ScrollProgress } from "./components/ScrollComponents";
import { Navbar } from "./components/Navbar";
import { HeroHealthcare } from "./components/HeroHealthcare";
import { ProblemStatement } from "./components/ProblemStatement";
import { MultiAgentArchitecture } from "./components/MultiAgentArchitecture";
import { WorkflowBuilder } from "./components/WorkflowBuilder";
import { TaskAutomation } from "./components/TaskAutomation";
import { LanguageIntelligence } from "./components/LanguageIntelligence";
import { TechnologyInfrastructure } from "./components/TechnologyInfrastructure";
import { ValueCreation } from "./components/ValueCreation";
import { InstantDeployment } from "./components/InstantDeployment";
import { HealthcareFAQ } from "./components/HealthcareFAQ";
import { TrustSocialProof } from "./components/TrustSocialProof";
import { FinalCTA } from "./components/FinalCTA";
import { HealthcareFooter } from "./components/HealthcareFooter";
import { FloatingActionButton } from "./components/ScrollComponents";
import { ScrollToTop } from "./components/ScrollToTop";

function App() {
  return (
    <Router>
      <ScrollToTop />
      <main className="min-h-screen bg-white text-black overflow-x-hidden relative">
        <ScrollProgress />
        <div className="relative z-10">
          <Navbar />

          {/* Routes */}
          <Routes>
            <Route path="/" element={
              <>
                <HeroHealthcare />
                <ProblemStatement />
                <TaskAutomation />
                <TechnologyInfrastructure />
                <ValueCreation />
                <InstantDeployment />
                <HealthcareFAQ />
                <FinalCTA />
              </>
            } />

            <Route path="/multi-agent" element={<MultiAgentArchitecture />} />
            <Route path="/workflow-builder" element={<WorkflowBuilder />} />
            <Route path="/language-intelligence" element={<LanguageIntelligence />} />
            <Route path="/trust-social-proof" element={<TrustSocialProof />} />
          </Routes>
          <HealthcareFooter />
        </div>
        <FloatingActionButton />
      </main>
    </Router>
  );
}

export default App;
