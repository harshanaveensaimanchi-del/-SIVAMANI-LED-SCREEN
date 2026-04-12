import React, { useEffect, useState } from 'react';
import { fetchPlans } from '../api';

const Locations = () => {
    const [locations, setLocations] = useState([]);

    useEffect(() => {
        const loadLocations = async () => {
            const data = await fetchPlans();
            setLocations(data);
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
        <section className="bg-gray-50 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-6">

                {/* Section Header */}
                <div className="border-l-4 border-red-600 pl-4 mb-10">
                    <h2 className="text-3xl font-black text-gray-900">Our Locations</h2>
                </div>

                <div className="grid gap-6">
                    {locations.length > 0 ? (
                        locations.map((loc) => (
                            <div
                                key={loc.id}
                                onClick={() => openMap(loc.location)}
                                title="Click to view on Google Maps"
                                className="bg-white rounded-xl p-6 shadow cursor-pointer 
                                     hover:shadow-lg transition duration-300 max-w-3xl"
                            >
                                <div className="flex items-center gap-5">
                                    <div className="bg-red-100 p-4 rounded-full flex-shrink-0">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            className="h-6 w-6 text-red-600"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M12 11c1.38 0 2.5-1.12 2.5-2.5S13.38 6 12 6 9.5 7.12 9.5 8.5 10.62 11 12 11z"
                                            />
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M19 8.5C19 14 12 20 12 20S5 14 5 8.5a7 7 0 1114 0z"
                                            />
                                        </svg>
                                    </div>

                                    <div>
                                        <h3 className="text-xl font-semibold text-gray-900">
                                            {loc.location}
                                        </h3>
                                        <p className="text-gray-600 font-medium">
                                            Status: <span className={loc.status === 'Available' ? 'text-green-600' : 'text-red-600'}>{loc.status}</span>
                                        </p>
                                        <p className="text-sm text-gray-500 mt-1">
                                            Size: {loc.size} | Traffic: {loc.traffic_count}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="text-gray-500">Loading locations...</p>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Locations;
