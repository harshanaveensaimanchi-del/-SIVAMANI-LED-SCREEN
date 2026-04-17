import { MessageCircle } from 'lucide-react';

const WhatsAppFloat = () => {
    return (
        <a
            href="https://wa.me/919866804074"
            target="_blank"
            rel="noopener noreferrer"
            id="whatsapp-float-btn"
            className="fixed bottom-8 left-8 z-50 flex items-center gap-3 text-white px-5 py-3 rounded-full shadow-2xl transition-all hover:scale-105 border border-white/20 animate-pulse"
            style={{ backgroundColor: '#25D366' }}
        >
            <MessageCircle size={24} />
            <span className="font-bold hidden sm:inline">Contact Us</span>
        </a>
    );
};

export default WhatsAppFloat;
