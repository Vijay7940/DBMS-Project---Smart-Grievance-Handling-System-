import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/api';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, Mail, Lock, User, Phone, MapPin, Shield, AlertCircle } from 'lucide-react';

const Register = () => {
    const { login } = useContext(AuthContext);
    const [formData, setFormData] = useState({ name: '', email: '', mobile: '', area: '', password: '', role: 'citizen' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const res = await api.post('/register', formData);
            login(res.data);
            navigate(res.data.role === 'admin' ? '/admin' : '/citizen');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed. Please check your details.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[calc(100vh-80px)] flex flex-col justify-center items-center py-12 px-4 relative overflow-hidden bg-gray-50">
            {/* Background elements */}
            <div className="absolute top-[10%] left-[-10%] w-96 h-96 bg-primary/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-secondary/10 rounded-full blur-3xl"></div>
            
            <div className="w-full max-w-2xl z-10">
                <div className="text-center mb-10">
                    <h2 className="text-4xl font-extrabold text-dark tracking-tight">Create Account</h2>
                    <p className="text-gray-500 mt-3 text-lg">Join us to report and track civic issues efficiently.</p>
                </div>

                <div className="glass bg-white/90 p-8 sm:p-12 rounded-3xl relative">
                    {error && (
                        <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-xl mb-8 flex items-start gap-3 animate-fade-in">
                            <AlertCircle className="text-red-500 mt-0.5" size={20} />
                            <p className="text-red-700 text-sm font-medium">{error}</p>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Name */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                                    <User size={20} />
                                </div>
                                <input 
                                    type="text" 
                                    required 
                                    placeholder="e.g. Ramesh Patel"
                                    className="block w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:bg-white focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-300 outline-none sm:text-sm text-dark placeholder-gray-400 font-medium" 
                                    onChange={e => setFormData({...formData, name: e.target.value})} 
                                />
                            </div>
                        </div>

                        {/* Email & Mobile Row */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                                        <Mail size={20} />
                                    </div>
                                    <input 
                                        type="email" 
                                        required 
                                        placeholder="name@example.com"
                                        className="block w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:bg-white focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-300 outline-none sm:text-sm text-dark placeholder-gray-400 font-medium" 
                                        onChange={e => setFormData({...formData, email: e.target.value})} 
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Mobile Number</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                                        <Phone size={20} />
                                    </div>
                                    <input 
                                        type="text" 
                                        required 
                                        placeholder="+91 XXXXX XXXXX"
                                        className="block w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:bg-white focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-300 outline-none sm:text-sm text-dark placeholder-gray-400 font-medium" 
                                        onChange={e => setFormData({...formData, mobile: e.target.value})} 
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Area */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Area / Ward</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                                    <MapPin size={20} />
                                </div>
                                <input 
                                    type="text" 
                                    required 
                                    placeholder="e.g. Baner, Pune"
                                    className="block w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:bg-white focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-300 outline-none sm:text-sm text-dark placeholder-gray-400 font-medium" 
                                    onChange={e => setFormData({...formData, area: e.target.value})} 
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Password</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                                    <Lock size={20} />
                                </div>
                                <input 
                                    type="password" 
                                    required 
                                    placeholder="Create a strong password"
                                    className="block w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:bg-white focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-300 outline-none sm:text-sm text-dark placeholder-gray-400 font-medium" 
                                    onChange={e => setFormData({...formData, password: e.target.value})} 
                                />
                            </div>
                        </div>

                        <button 
                            type="submit" 
                            disabled={loading}
                            className="w-full bg-primary hover:bg-blue-600 focus:ring-4 focus:ring-blue-100 text-white font-bold py-4 rounded-2xl transition-all duration-300 flex justify-center items-center gap-2 shadow-lg mt-8 disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            ) : (
                                <>Create Account <UserPlus size={20} /></>
                            )}
                        </button>
                    </form>

                    <div className="mt-8 text-center pt-8 border-t border-gray-100">
                        <p className="text-gray-500 font-medium">
                            Already have an account?{' '}
                            <Link to="/login" className="text-primary font-bold hover:underline transition-all">
                                Log in
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
