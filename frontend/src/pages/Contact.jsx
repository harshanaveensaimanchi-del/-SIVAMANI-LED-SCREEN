import React, { useState } from 'react';
import { Phone, MapPin, Send, Loader2 } from 'lucide-react';
import { createLead } from '../api';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        address: '',
        pincode: ''
    });
    const [status, setStatus] = useState('idle'); // idle, loading, success, error

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('loading');
        try {
            await createLead(formData);
            setStatus('success');
            setFormData({ name: '', phone: '', address: '', pincode: '' });
        } catch (error) {
            setStatus('error');
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 mt-10">
            <div className="max-w-md w-full bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
                {/* Header */}
                <div className="px-8 pt-8 pb-6 text-center">
                    <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
                        Contact <span className="text-red-600">SIVAMANI</span> LED
                    </h2>
                    <p className="mt-2 text-sm text-gray-600">
                        Get in touch with us for LED screen advertising
                    </p>
                </div>

                {/* Form Section */}
                <div className="px-8 pb-8">
                    {status === 'success' ? (
                        <div className="text-center py-10">
                            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100">
                                <Send className="h-6 w-6 text-green-600" />
                            </div>
                            <h3 className="mt-2 text-lg font-medium text-gray-900">Message Sent!</h3>
                            <p className="mt-1 text-sm text-gray-500">We will contact you shortly.</p>
                            <button
                                onClick={() => setStatus('idle')}
                                className="mt-6 text-red-600 font-bold hover:text-red-800 text-sm"
                            >
                                Send another message
                            </button>
                        </div>
                    ) : (
                        <form className="space-y-6" onSubmit={handleSubmit}>
                            {/* Full Name */}
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                                    Full Name
                                </label>
                                <div className="mt-1">
                                    <input
                                        type="text"
                                        name="name"
                                        id="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="focus:ring-red-500 focus:border-red-500 block w-full pl-3 sm:text-sm border-gray-300 rounded-md py-3 shadow-sm border"
                                        placeholder="Enter your full name"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Contact Number */}
                            <div>
                                <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
                                    Contact Number (Call & WhatsApp)
                                </label>
                                <div className="mt-1">
                                    <input
                                        type="tel"
                                        name="phone"
                                        id="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="focus:ring-red-500 focus:border-red-500 block w-full pl-3 sm:text-sm border-gray-300 rounded-md py-3 shadow-sm border"
                                        placeholder="+91 98765 43210"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Pincode */}
                            <div>
                                <label htmlFor="pincode" className="block text-sm font-medium text-gray-700">
                                    Pincode
                                </label>
                                <div className="mt-1">
                                    <input
                                        type="text"
                                        name="pincode"
                                        id="pincode"
                                        value={formData.pincode}
                                        onChange={handleChange}
                                        className="focus:ring-red-500 focus:border-red-500 block w-full pl-3 sm:text-sm border-gray-300 rounded-md py-3 shadow-sm border"
                                        placeholder="523316"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Address */}
                            <div>
                                <label htmlFor="address" className="block text-sm font-medium text-gray-700">
                                    Address (Area/City)
                                </label>
                                <div className="mt-1">
                                    <textarea
                                        name="address"
                                        id="address"
                                        rows="3"
                                        value={formData.address}
                                        onChange={handleChange}
                                        className="focus:ring-red-500 focus:border-red-500 block w-full pl-3 sm:text-sm border-gray-300 rounded-md py-3 shadow-sm border"
                                        placeholder="Enter your location details"
                                        required
                                    ></textarea>
                                </div>
                            </div>

                            {status === 'error' && (
                                <p className="text-red-500 text-sm text-center">Something went wrong. Please try again.</p>
                            )}

                            {/* Submit Button */}
                            <div>
                                <button
                                    type="submit"
                                    disabled={status === 'loading'}
                                    className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors disabled:opacity-50"
                                >
                                    {status === 'loading' ? (
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                    ) : (
                                        'Contact Us'
                                    )}
                                </button>
                                <div className="mt-3 text-center">
                                    <span className="text-gray-500 text-xs">Or call us directly</span>
                                </div>
                            </div>
                        </form>
                    )}

                    {/* Contact Details Footer */}
                    <div className="mt-8 pt-6 border-t border-gray-100 grid gap-4">
                        <div className="flex items-center justify-center space-x-3 text-gray-700">
                            <Phone className="h-5 w-5 text-red-500" />
                            <a href="tel:9866804074" className="font-semibold hover:text-red-600 transition-colors">
                                +91 98668 04074
                            </a>
                        </div>
                        <div className="flex items-start justify-center space-x-3 text-gray-700">
                            <MapPin className="h-5 w-5 text-red-500 mt-1" />
                            <p className="text-center font-medium max-w-[200px]">
                                Markapur, Andhra Pradesh – 523316
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
