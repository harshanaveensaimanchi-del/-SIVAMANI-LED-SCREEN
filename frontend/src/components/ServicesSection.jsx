import { ArrowRight } from 'lucide-react';
import servicesPoster from '../assets/services-poster-final.jpg';

const ServicesSection = () => {
    const services = [
        "Hospitals & Healthcare",
        "Restaurants & Hotels",
        "Shopping Malls",
        "Educational Ads",
        "Marriages & Events",
        "General Branding"
    ];

    return (
        <section className="py-24 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

                    {/* Left Column: Content */}
                    <div className="order-2 lg:order-1">
                        <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 leading-tight tracking-tight">
                            Diverse <span className="text-red-600">Advertising</span> Options
                        </h2>

                        <p className="text-lg text-gray-500 mb-10 leading-relaxed font-medium max-w-lg">
                            We offer tailored advertising solutions for every industry.
                            Whether you are launching a new product, promoting a hospital, or announcing a grand event,
                            our LED screens ensure your message reaches the right audience.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 mb-10">
                            {services.map((service, index) => (
                                <div key={index} className="flex items-center gap-3 group p-3 rounded-lg hover:bg-red-50 transition-colors">
                                    <div className="flex-shrink-0 text-red-600">
                                        <div className="w-2 h-2 bg-red-600 rounded-full shadow-[0_0_8px_rgba(220,38,38,0.5)]"></div>
                                    </div>
                                    <span className="text-gray-900 font-bold text-base group-hover:text-red-700 transition-colors">
                                        {service}
                                    </span>
                                </div>
                            ))}
                        </div>

                        <a
                            href="/contact"
                            className="inline-flex items-center gap-2 bg-gray-900 text-white px-8 py-4 rounded-full font-bold text-sm uppercase tracking-wider hover:bg-gray-800 hover:gap-4 transition-all shadow-lg"
                        >
                            Start Campaign <ArrowRight className="w-4 h-4" />
                        </a>
                    </div>

                    {/* Right Column: Image */}
                    <div className="order-1 lg:order-2 relative">
                        {/* Decorative Elements */}
                        <div className="absolute top-0 right-0 w-72 h-72 bg-red-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
                        <div className="absolute -bottom-8 -left-8 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>

                        <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-100 bg-white p-2">
                            <img
                                src={servicesPoster}
                                alt="Sivamani LED Screen Ads - Shivmani Portrait and Plans"
                                className="w-full h-auto rounded-xl object-contain"
                            />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default ServicesSection;
