import { useEffect, useState } from 'react';
import { fetchPlans } from '../api';
import { MapPin, Loader2 } from 'lucide-react';

const Locations = () => {
    const [locations, setLocations] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadLocations = async () => {
            setLoading(true);
            const data = await fetchPlans();
            setLocations(data);
            setLoading(false);
        };
        loadLocations();
    }, []);

    const openMap = (query) => {
        window.open(
            `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`,
            "_blank"
        );
    };

    return (
        <section className="bg-gray-50 min-h-[60vh]">
            {/* Page Header */}
            <div className="bg-[#0a0a0a] py-16 text-center">
                <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight">
                    Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">Locations</span>
                </h1>
                <p className="mt-4 text-gray-400 text-lg max-w-xl mx-auto px-4">
                    Premium LED screen locations across Markapur. Click any location to view on Google Maps.
                </p>
            </div>

            <div className="max-w-7xl mx-auto px-6 py-12">
                {loading ? (
                    <div className="flex flex-col items-center justify-center py-20">
                        <Loader2 className="w-10 h-10 text-red-600 animate-spin mb-4" />
                        <p className="text-gray-500 font-medium">Loading locations...</p>
                    </div>
                ) : locations.length > 0 ? (
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {locations.map((loc) => (
                            <div
                                key={loc.id}
                                onClick={() => openMap(loc.location)}
                                title="Click to view on Google Maps"
                                className="bg-white rounded-xl p-6 shadow-sm cursor-pointer border border-gray-100
                                     hover:shadow-lg hover:border-red-100 hover:-translate-y-1 transition-all duration-300"
                            >
                                <div className="flex items-start gap-4">
                                    <div className="bg-red-50 p-3 rounded-xl flex-shrink-0">
                                        <MapPin className="h-6 w-6 text-red-600" />
                                    </div>

                                    <div className="flex-1">
                                        <h3 className="text-lg font-bold text-gray-900 mb-1">
                                            {loc.location}
                                        </h3>
                                        <p className="text-sm font-medium mb-2">
                                            Status:{' '}
                                            <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold ${
                                                loc.status === 'Available'
                                                    ? 'bg-green-100 text-green-700'
                                                    : 'bg-red-100 text-red-700'
                                            }`}>
                                                {loc.status}
                                            </span>
                                        </p>
                                        <div className="flex items-center gap-3 text-sm text-gray-500">
                                            <span>📐 {loc.size}</span>
                                            <span>👥 {loc.traffic_count}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20">
                        <MapPin className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                        <p className="text-gray-500 text-lg font-medium">No locations available at the moment.</p>
                        <p className="text-gray-400 text-sm mt-2">Please check back later or contact us directly.</p>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Locations;
