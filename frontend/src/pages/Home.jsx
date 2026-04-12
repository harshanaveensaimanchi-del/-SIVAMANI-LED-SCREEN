import Hero from "../components/Hero";
import ServicesSection from "../components/ServicesSection";
import WhatsAppFloat from "../components/WhatsAppFloat";
import PreFooterCarousel from "../components/PreFooterCarousel";

const Home = () => {
    return (
        <div className="font-sans">
            <Hero />
            <ServicesSection />
            <PreFooterCarousel />
            <WhatsAppFloat />
        </div>
    );
};

export default Home;
