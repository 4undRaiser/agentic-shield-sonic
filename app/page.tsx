import HeroSection from './components/HeroSection';
import NavigationBar from './components/NavigationBar';
import HowItWorks from './components/HowItWorks';
import AgentCapabilities from './components/AgentCapabilities';
import Footer from './components/Footer';


export default function Home() {
  return (
    <main>
    <NavigationBar />
    <HeroSection />
    <HowItWorks />
    <AgentCapabilities />
    <Footer />
  
  </main>
  );
}
