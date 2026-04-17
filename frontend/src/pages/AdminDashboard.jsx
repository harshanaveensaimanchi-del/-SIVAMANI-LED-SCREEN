import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchLeads, fetchPlans, logoutUser } from '../api';
import { Loader2, LogOut, Users, Monitor } from 'lucide-react';

const AdminDashboard = () => {
    const [leads, setLeads] = useState([]);
    const [screens, setScreens] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem('access_token');
        if (!token) {
            navigate('/login');
            return;
        }

        const loadData = async () => {
            setLoading(true);
            try {
                const leadsData = await fetchLeads();
                setLeads(leadsData);
                const screensData = await fetchPlans();
                setScreens(screensData);
            } catch (error) {
                console.error("Failed to fetch data");
                if (error.response && error.response.status === 401) {
                    logoutUser();
                    navigate('/login');
                }
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, [navigate]);

    const handleLogout = () => {
        logoutUser();
        navigate('/login');
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center">
                    <Loader2 className="w-10 h-10 text-red-600 animate-spin mx-auto mb-4" />
                    <p className="text-gray-500 font-medium">Loading dashboard...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Dashboard Header */}
            <div className="bg-[#0a0a0a] py-10">
                <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-black text-white tracking-tight">
                            Admin <span className="text-red-500">Dashboard</span>
                        </h1>
                        <p className="text-gray-400 text-sm mt-1">Manage your leads and screens</p>
                    </div>
                    <button
                        onClick={handleLogout}
                        id="logout-btn"
                        className="flex items-center gap-2 bg-gray-800 text-gray-300 px-5 py-2.5 rounded-lg font-medium text-sm hover:bg-red-600 hover:text-white transition-colors"
                    >
                        <LogOut className="w-4 h-4" />
                        Logout
                    </button>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 py-8">
                {/* Stats Row */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
                        <div className="flex items-center gap-3">
                            <div className="bg-blue-50 p-2 rounded-lg">
                                <Users className="w-5 h-5 text-blue-600" />
                            </div>
                            <div>
                                <p className="text-2xl font-black text-gray-900">{leads.length}</p>
                                <p className="text-xs text-gray-500 font-medium">Total Leads</p>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
                        <div className="flex items-center gap-3">
                            <div className="bg-green-50 p-2 rounded-lg">
                                <Monitor className="w-5 h-5 text-green-600" />
                            </div>
                            <div>
                                <p className="text-2xl font-black text-gray-900">{screens.length}</p>
                                <p className="text-xs text-gray-500 font-medium">Total Screens</p>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
                        <div className="flex items-center gap-3">
                            <div className="bg-emerald-50 p-2 rounded-lg">
                                <Monitor className="w-5 h-5 text-emerald-600" />
                            </div>
                            <div>
                                <p className="text-2xl font-black text-gray-900">
                                    {screens.filter(s => s.status === 'Available').length}
                                </p>
                                <p className="text-xs text-gray-500 font-medium">Available</p>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
                        <div className="flex items-center gap-3">
                            <div className="bg-red-50 p-2 rounded-lg">
                                <Monitor className="w-5 h-5 text-red-600" />
                            </div>
                            <div>
                                <p className="text-2xl font-black text-gray-900">
                                    {screens.filter(s => s.status === 'Booked').length}
                                </p>
                                <p className="text-xs text-gray-500 font-medium">Booked</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Leads Section */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-2">
                            <Users className="w-5 h-5 text-red-600" />
                            <h2 className="text-lg font-bold text-gray-900">Recent Leads</h2>
                        </div>
                        <div className="p-6">
                            {leads.length === 0 ? (
                                <p className="text-gray-400 text-center py-8">No leads found.</p>
                            ) : (
                                <div className="space-y-4 max-h-[400px] overflow-y-auto">
                                    {leads.map((lead) => (
                                        <div key={lead.id} className="border border-gray-100 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                                            <p className="font-bold text-gray-900">{lead.name}</p>
                                            <p className="text-sm text-gray-600 mt-1">{lead.phone}</p>
                                            <p className="text-sm text-gray-500">{lead.address} - {lead.pincode}</p>
                                            <p className="text-xs text-gray-400 mt-2">{new Date(lead.created_at).toLocaleString()}</p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Screens Section */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-2">
                            <Monitor className="w-5 h-5 text-red-600" />
                            <h2 className="text-lg font-bold text-gray-900">Manage Screens</h2>
                        </div>
                        <div className="p-6">
                            {screens.length === 0 ? (
                                <p className="text-gray-400 text-center py-8">No screens available.</p>
                            ) : (
                                <div className="space-y-4 max-h-[400px] overflow-y-auto">
                                    {screens.map((screen) => (
                                        <div key={screen.id} className="border border-gray-100 rounded-lg p-4 flex justify-between items-center hover:bg-gray-50 transition-colors">
                                            <div>
                                                <p className="font-bold text-gray-900">{screen.location}</p>
                                                <p className="text-sm text-gray-600 mt-1">{screen.size} | ₹{screen.price}</p>
                                            </div>
                                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                                                screen.status === 'Available'
                                                    ? 'bg-green-100 text-green-800'
                                                    : 'bg-red-100 text-red-800'
                                            }`}>
                                                {screen.status}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
