import { useState, useEffect } from 'react';
import { Check, ArrowRight, Loader2 } from 'lucide-react';
import { fetchAdvertisingPlans } from '../api';

const AdvertisingPlans = () => {
    const [plans, setPlans] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadPlans = async () => {
            setLoading(true);
            const data = await fetchAdvertisingPlans();
            setPlans(data);
            setLoading(false);
        };
        loadPlans();
    }, []);

    // Features per plan type (based on duration)
    const getFeatures = (durationDays) => {
        if (durationDays <= 1) {
            return ["Ideal for birthdays & openings", "High-frequency rotation", "Immediate reach"];
        } else if (durationDays <= 30) {
            return ["Consistent daily visibility", "Repeated audience exposure", "Best for local business"];
        } else {
            return ["Maximum brand authority", "Lowest daily cost", "Prime slots guaranteed"];
        }
    };

    const formatPrice = (price) => {
        return new Intl.NumberFormat('en-IN').format(price);
    };

    // Fallback plans if API returns empty
    const displayPlans = plans.length > 0 ? plans : [
        { id: 1, name: '1 Day Plan', duration_days: 1, description: 'Events & Announcements', price: 500, is_popular: false },
        { id: 2, name: '1 Month Plan', duration_days: 30, description: 'Branding & Awareness', price: 10000, is_popular: true },
        { id: 3, name: '365 Days Plan', duration_days: 365, description: 'Long Term Dominance', price: 80000, is_popular: false },
    ];

    if (loading) {
        return (
            <div className="bg-gray-50 py-16" id="plans">
                <div className="flex justify-center items-center py-20">
                    <Loader2 className="w-8 h-8 text-red-600 animate-spin" />
                </div>
            </div>
        );
    }

    return (
        <div className="bg-gray-50 py-16" id="plans">
            <div className="max-w-7xl mx-auto px-6">

                {/* Section Header */}
                <div className="border-l-4 border-red-600 pl-4 mb-10">
                    <h2 className="text-3xl font-black text-gray-900">Advertising Plans</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {displayPlans.map((plan) => {
                        const isPopular = plan.is_popular;
                        const features = getFeatures(plan.duration_days);

                        return (
                            <div
                                key={plan.id}
                                className={`rounded-2xl p-8 flex flex-col h-full relative overflow-hidden transition-all duration-300 ${
                                    isPopular
                                        ? 'bg-gray-900 shadow-2xl transform md:-translate-y-2'
                                        : 'bg-white border border-gray-100 shadow-lg hover:shadow-xl'
                                }`}
                            >
                                {isPopular && (
                                    <div className="absolute top-0 right-0 p-3 bg-red-600 rounded-bl-xl text-white text-xs font-bold">
                                        POPULAR
                                    </div>
                                )}

                                <div className="mb-4">
                                    <h4 className={`text-2xl font-black mb-1 ${isPopular ? 'text-white' : 'text-gray-900'}`}>
                                        {plan.name}
                                    </h4>
                                    <p className={`font-medium ${isPopular ? 'text-gray-400' : 'text-gray-500'}`}>
                                        {plan.description}
                                    </p>
                                </div>

                                {/* Price */}
                                <div className="mb-6">
                                    <span className={`text-3xl font-black ${isPopular ? 'text-white' : 'text-gray-900'}`}>
                                        ₹{formatPrice(plan.price)}
                                    </span>
                                    <span className={`text-sm ml-1 ${isPopular ? 'text-gray-400' : 'text-gray-500'}`}>
                                        / {plan.duration_days === 1 ? 'day' : plan.duration_days === 30 ? 'month' : 'year'}
                                    </span>
                                </div>

                                <div className="flex-grow">
                                    <ul className="space-y-4 mb-8">
                                        {features.map((item, i) => (
                                            <li key={i} className={`flex items-center gap-3 text-sm font-medium ${
                                                isPopular ? 'text-gray-300' : 'text-gray-700'
                                            }`}>
                                                <Check className={`w-5 h-5 ${isPopular ? 'text-red-500' : 'text-green-500'}`} />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <a
                                    href={`https://wa.me/919866804074?text=Hi%2C%20I'm%20interested%20in%20the%20${encodeURIComponent(plan.name)}%20(₹${formatPrice(plan.price)})`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`flex items-center justify-center gap-2 w-full rounded-lg py-3 font-bold transition-colors ${
                                        isPopular
                                            ? 'bg-red-600 text-white hover:bg-red-700'
                                            : 'bg-gray-900 text-white hover:bg-black'
                                    }`}
                                >
                                    Enquire Now
                                </a>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default AdvertisingPlans;
