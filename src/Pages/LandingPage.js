import HeroSection from '../Components/Sections/HeroSection';
import HowWorks from '../Components/Sections/HowWorks';
import Features from '../Components/Sections/Features';
import State from '../Components/Sections/State';
import Stories from '../Components/Sections/stories';
import Investment from '../Components/Sections/investment';
import Questions from '../Components/Sections/questions';
import Contact from '../Components/Sections/contact';
const LandingPage = () => {
  return (
    <>
     <HeroSection />
      <HowWorks />
      <Features />
      <State />
      <Stories/>
      <Investment/>
      <Questions />
      <Contact />
    </>
  );
};

export default LandingPage;