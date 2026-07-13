

import AnalyticsSection from "../home/AnalyticsSection";
import BudgetSection from "../home/BudgetSection";
import CategoriesSection from "../home/CategoriesSection";
import CTASection from "../home/CTASection";
import DashboardPreview from "../home/DashboardPreview";
import FAQ from "../home/FAQ";
import FeaturesSection from "../home/FeaturesSection";
import Footer from "../home/Footer";
import HeroSection from "../home/HeroSection";
import Testimonials from "../home/Testimonials";

const Home = () => {
  return (
    <main className=" bg-white dark:bg-slate-950">
      <HeroSection />
      <FeaturesSection />
      {/* <DashboardPreview />
      <CategoriesSection /> */}
      <AnalyticsSection />
      <BudgetSection />
      <Testimonials />
      <FAQ />
      <CTASection />
      <Footer />
      
    </main>
  );
};

export default Home;