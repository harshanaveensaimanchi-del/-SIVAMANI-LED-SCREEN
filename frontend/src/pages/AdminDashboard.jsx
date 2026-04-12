import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchLeads, fetchPlans } from '../api';

const AdminDashboard = () => {
    const [leads, setLeads] = useState([]);
    const [screens, setScreens] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem('access_token');
        if (!token) {
            navigate('/login');
            return;
        }

        const loadData = async () => {
            try {
                const leadsData = await fetchLeads();
                setLeads(leadsData);
                const screensData = await fetchPlans();
                setScreens(screensData);
            } catch (error) {
                console.error("Failed to fetch data");
                // if unauthorized, maybe redirect to login
                if (error.response && error.response.status === 401) {
                    navigate('/login');
                }
            }
        };
        loadData();
    }, [navigate]);

    return (
        <div className="pt-24 px-4 max-w-7xl mx-auto min-h-screen">
            <h1 className="text-3xl font-bold mb-8 text-gray-800">Admin Dashboard</h1>

            <div className="grid md:grid-cols-2 gap-8">
                {/* Leads Section */}
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-xl font-bold mb-4 text-red-600">Recent Leads</h2>
                    {leads.length === 0 ? (
                        <p className="text-gray-500">No leads found.</p>
                    ) : (
                        <div className="space-y-4">
                            {leads.map((lead) => (
                                <div key={lead.id} className="border-b pb-3 last:border-0">
                                    <p className="font-semibold">{lead.name}</p>
                                    <p className="text-sm text-gray-600">{lead.phone}</p>
                                    <p className="text-sm text-gray-500">{lead.address} - {lead.pincode}</p>
                                    <p className="text-xs text-gray-400 mt-1">{new Date(lead.created_at).toLocaleString()}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Screens Section */}
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-xl font-bold mb-4 text-red-600">Manage Screens</h2>
                    {screens.length === 0 ? (
                        <p className="text-gray-500">No screens available.</p>
                    ) : (
                        <div className="space-y-4">
                            {screens.map((screen) => (
                                <div key={screen.id} className="border p-3 rounded flex justify-between items-center">
                                    <div>
                                        <p className="font-semibold">{screen.location}</p>
                                        <p className="text-sm text-gray-600">{screen.size} | ₹{screen.price}</p>
                                    </div>
                                    <span className={`px-2 py-1 rounded text-xs font-bold ${screen.status === 'Available' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                        {screen.status}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
export default AdminDashboard;
