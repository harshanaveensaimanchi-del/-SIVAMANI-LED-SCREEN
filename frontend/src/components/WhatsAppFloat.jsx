import { FaWhatsapp } from "react-icons/fa";

const WhatsAppFloat = () => {
    return (
        <a
            href="https://wa.me/919866804074"
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-8 left-8 z-50 flex items-center gap-3 bg-brand-green hover:bg-green-600 text-white px-5 py-3 rounded-full shadow-2xl transition-all hover:scale-105 border border-white/20 animate-bounce"
            style={{ backgroundColor: '#25D366' }} // Ensure brand color specifically
        >
            <FaWhatsapp size={24} />
            <span className="font-bold">Contact Us</span>
        </a>
    );
};

export default WhatsAppFloat;
