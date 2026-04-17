import { useState, useEffect } from 'react';
import { Phone, MapPin, Send, Loader2 } from 'lucide-react';
import { createLead, fetchAdvertisingPlans } from '../api';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        address: '',
        pincode: '',
        plan: ''
    });
    const [plans, setPlans] = useState([]);
    const [status, setStatus] = useState('idle');

    useEffect(() => {
        const loadPlans = async () => {
            const data = await fetchAdvertisingPlans();
            setPlans(data);
        };
        loadPlans();
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('loading');
        try {
            const submitData = { ...formData };
            if (!submitData.plan) {
                submitData.plan = null;
            }
            await createLead(submitData);
            setStatus('success');
            setFormData({ name: '', phone: '', address: '', pincode: '', plan: '' });
        } catch (error) {
            setStatus('error');
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Page Header */}
            <div className="bg-[#0a0a0a] py-16 text-center">
                <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight">
                    Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">Touch</span>
                </h1>
                <p className="mt-4 text-gray-400 text-lg max-w-xl mx-auto px-4">
                    Ready to advertise? Fill out the form and we'll get back to you within 24 hours.
                </p>
            </div>

            <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
                    <div className="px-8 pt-8 pb-4 text-center">
                        <h2 className="text-2xl font-extrabold text-gray-900 tracking-tight">
                            Contact <span className="text-red-600">SIVAMANI</span> LED
                        </h2>
                        <p className="mt-2 text-sm text-gray-500">
                            Get in touch with us for LED screen advertising
                        </p>
                    </div>

                    <div className="px-8 pb-8">
                        {status === 'success' ? (
                            <div className="text-center py-10">
                                <div className="mx-auto flex items-center justify-center h-14 w-14 rounded-full bg-green-100 mb-4">
                                    <Send className="h-6 w-6 text-green-600" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900">Message Sent!</h3>
                                <p className="mt-2 text-sm text-gray-500">We will contact you shortly.</p>
                                <button
                                    onClick={() => setStatus('idle')}
                                    className="mt-6 text-red-600 font-bold hover:text-red-800 text-sm transition-colors"
                                >
                                    Send another message
                                </button>
                            </div>
                        ) : (
                            <form className="space-y-5" onSubmit={handleSubmit}>
                                <div>
                                    <label htmlFor="contact-name" className="block text-sm font-medium text-gray-700">Full Name</label>
                                    <input
                                        type="text" name="name" id="contact-name"
                                        value={formData.name} onChange={handleChange}
                                        className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-red-500 focus:border-red-500 sm:text-sm transition-colors"
                                        placeholder="Enter your full name" required
                                    />
                                </div>

                                <div>
                                    <label htmlFor="contact-phone" className="block text-sm font-medium text-gray-700">Contact Number</label>
                                    <input
                                        type="tel" name="phone" id="contact-phone"
                                        value={formData.phone} onChange={handleChange}
                                        className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-red-500 focus:border-red-500 sm:text-sm transition-colors"
                                        placeholder="+91 98765 43210" required
                                    />
                                </div>

                                <div>
                                    <label htmlFor="contact-pincode" className="block text-sm font-medium text-gray-700">Pincode</label>
                                    <input
                                        type="text" name="pincode" id="contact-pincode"
                                        value={formData.pincode} onChange={handleChange}
                                        className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-red-500 focus:border-red-500 sm:text-sm transition-colors"
                                        placeholder="523316" required
                                    />
                                </div>

                                {/* Plan Selection */}
                                {plans.length > 0 && (
                                    <div>
                                        <label htmlFor="contact-plan" className="block text-sm font-medium text-gray-700">Interested Plan</label>
                                        <select
                                            name="plan" id="contact-plan"
                                            value={formData.plan} onChange={handleChange}
                                            className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-red-500 focus:border-red-500 sm:text-sm transition-colors bg-white"
                                        >
                                            <option value="">Select a plan (optional)</option>
                                            {plans.map((plan) => (
                                                <option key={plan.id} value={plan.id}>
                                                    {plan.name} - ₹{new Intl.NumberFormat('en-IN').format(plan.price)}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                )}

                                <div>
                                    <label htmlFor="contact-address" className="block text-sm font-medium text-gray-700">Address (Area/City)</label>
                                    <textarea
                                        name="address" id="contact-address" rows="3"
                                        value={formData.address} onChange={handleChange}
                                        className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-red-500 focus:border-red-500 sm:text-sm transition-colors"
                                        placeholder="Enter your location details" required
                                    ></textarea>
                                </div>

                                {status === 'error' && (
                                    <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                                        <p className="text-red-600 text-sm text-center font-medium">Something went wrong. Please try again.</p>
                                    </div>
                                )}

                                <button
                                    type="submit" disabled={status === 'loading'} id="contact-submit-btn"
                                    className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors disabled:opacity-50"
                                >
                                    {status === 'loading' ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Contact Us'}
                                </button>
                                <div className="text-center">
                                    <span className="text-gray-400 text-xs">Or call us directly</span>
                                </div>
                            </form>
                        )}

                        <div className="mt-8 pt-6 border-t border-gray-100 grid gap-4">
                            <div className="flex items-center justify-center space-x-3 text-gray-700">
                                <Phone className="h-5 w-5 text-red-500" />
                                <a href="tel:9866804074" className="font-semibold hover:text-red-600 transition-colors">+91 98668 04074</a>
                            </div>
                            <div className="flex items-start justify-center space-x-3 text-gray-700">
                                <MapPin className="h-5 w-5 text-red-500 mt-1" />
                                <p className="text-center font-medium max-w-[200px]">Markapur, Andhra Pradesh – 523316</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
