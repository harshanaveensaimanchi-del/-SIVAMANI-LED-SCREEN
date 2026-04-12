import { Check, ArrowRight } from 'lucide-react';

const AdvertisingPlans = () => {
    return (
        <div className="bg-gray-50 py-16" id="plans">
            <div className="max-w-7xl mx-auto px-6">

                {/* Section Header */}
                <div className="border-l-4 border-red-600 pl-4 mb-10">
                    <h2 className="text-3xl font-black text-gray-900">Advertising Plans</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* 1 Day Plan */}
                    <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col h-full">
                        <div className="mb-6">
                            <h4 className="text-2xl font-black text-gray-900 mb-2">1 Day Plan</h4>
                            <p className="text-gray-500 font-medium">Events & Announcements</p>
                        </div>

                        <div className="flex-grow">
                            <ul className="space-y-4 mb-8">
                                {[
                                    "Ideal for birthdays & openings",
                                    "High-frequency rotation",
                                    "Immediate reach"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-gray-700 text-sm font-medium">
                                        <Check className="w-5 h-5 text-green-500" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <a
                            href="https://wa.me/919866804074"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-2 w-full bg-gray-900 text-white rounded-lg py-3 font-bold hover:bg-black transition-colors"
                        >
                            Enquire Now
                        </a>
                    </div>

                    {/* 1 Month Plan */}
                    <div className="bg-gray-900 rounded-2xl p-8 shadow-2xl flex flex-col h-full relative overflow-hidden transform md:-translate-y-2">
                        <div className="absolute top-0 right-0 p-3 bg-red-600 rounded-bl-xl text-white text-xs font-bold">POPULAR</div>

                        <div className="mb-6">
                            <h4 className="text-2xl font-black text-white mb-2">1 Month Plan</h4>
                            <p className="text-gray-400 font-medium">Branding & Awareness</p>
                        </div>

                        <div className="flex-grow">
                            <ul className="space-y-4 mb-8">
                                {[
                                    "Consistent daily visibility",
                                    "Repeated audience exposure",
                                    "Best for local business"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-gray-300 text-sm font-medium">
                                        <Check className="w-5 h-5 text-red-500" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <a
                            href="https://wa.me/919866804074"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-2 w-full bg-red-600 text-white rounded-lg py-3 font-bold hover:bg-red-700 transition-colors"
                        >
                            Enquire Now
                        </a>
                    </div>

                    {/* 365 Days Plan */}
                    <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col h-full">
                        <div className="mb-6">
                            <h4 className="text-2xl font-black text-gray-900 mb-2">365 Days Plan</h4>
                            <p className="text-gray-500 font-medium">Long Term Dominance</p>
                        </div>

                        <div className="flex-grow">
                            <ul className="space-y-4 mb-8">
                                {[
                                    "Maximum brand authority",
                                    "Lowest daily cost",
                                    "Prime slots guaranteed"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-gray-700 text-sm font-medium">
                                        <Check className="w-5 h-5 text-green-500" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <a
                            href="https://wa.me/919866804074"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-2 w-full bg-gray-900 text-white rounded-lg py-3 font-bold hover:bg-black transition-colors"
                        >
                            Enquire Now
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdvertisingPlans;
