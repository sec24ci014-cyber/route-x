import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProblemSection from "@/components/ProblemSection";
import SolutionSection from "@/components/SolutionSection";
import FeaturesSection from "@/components/FeaturesSection";
import ArchitectureSection from "@/components/ArchitectureSection";
import WorkflowSection from "@/components/WorkflowSection";
import DashboardSection from "@/components/DashboardSection";
import ComponentsSection from "@/components/ComponentsSection";
import AdvantagesLimitationsSection from "@/components/AdvantagesLimitationsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <HeroSection />
    <ProblemSection />
    <SolutionSection />
    <FeaturesSection />
    <ArchitectureSection />
    <WorkflowSection />
    <DashboardSection />
    <ComponentsSection />
    <AdvantagesLimitationsSection />
    <ContactSection />
    <Footer />
  </div>
);

export default Index;
