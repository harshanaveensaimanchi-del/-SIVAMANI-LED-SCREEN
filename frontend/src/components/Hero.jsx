import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative bg-[#0a0a0a] overflow-hidden py-24 lg:py-32">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -right-[10%] w-[600px] h-[600px] bg-red-600/10 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[0%] left-[0%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[100px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">

        {/* Subtle Badge */}
        <div className="inline-block mb-8 px-5 py-2 rounded-full border border-gray-800 bg-gray-900/50 backdrop-blur-sm">
          <span className="text-gray-300 text-xs md:text-sm font-bold tracking-widest uppercase">
            MARKAPUR'S PREMIER ADVERTISING
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl font-black text-white tracking-tight mb-8 leading-[1.1]">
          High-Impact <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">LED Screen</span> <br className="hidden md:block" />
          Advertising in Markapur
        </h1>

        <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-400 mb-12 leading-relaxed font-medium">
          Command attention with our massive 4K digital billboards.
          Strategically located to guarantee maximum daily impressions for your business.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            to="/contact"
            className="group flex items-center justify-center gap-2 bg-white text-black px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all hover:scale-105"
          >
            Contact Us
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>

          <a
            href="https://wa.me/919866804074"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-gray-900 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-800 transition-all border border-gray-800"
          >
            WhatsApp Now
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
