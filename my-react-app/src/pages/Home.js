import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import api from '../utils/api';
import { CheckCircle2, Hourglass, Zap, Star, Edit, UploadCloud, Bell, Activity, AlertCircle, Droplets, Trash2, Zap as Electricity, TreePine, MapPin, Clock } from 'lucide-react';

const Home = () => {
    const [stats, setStats] = useState({ resolved: 0, active: 0, avgResponseTime: '24 Hrs', rating: '4.8/5' });
    const [liveUpdates, setLiveUpdates] = useState([]);
    const [filteredIssues, setFilteredIssues] = useState([]);
    const [activeCategory, setActiveCategory] = useState('All');
    const [loading, setLoading] = useState(true);
    const [filterLoading, setFilterLoading] = useState(false);
    const location = useLocation();

    const fetchPublicData = async () => {
        setLoading(true);
        try {
            const [statsRes, liveRes] = await Promise.all([
                api.get('/public/stats'),
                api.get('/public/recent')
            ]);
            setStats(statsRes.data);
            setLiveUpdates(liveRes.data);
        } catch (err) {
            console.error("Error fetching public data:", err);
        } finally {
            setLoading(false);
        }
    };

    const fetchByCategory = async (category) => {
        setFilterLoading(true);
        setActiveCategory(category);
        try {
            const res = await api.get(`/public/issues?category=${category}`);
            setFilteredIssues(res.data);
            // Scroll to results
            const element = document.getElementById('category-results');
            if (element) element.scrollIntoView({ behavior: 'smooth' });
        } catch (err) {
            console.error("Error filtering issues:", err);
        } finally {
            setFilterLoading(false);
        }
    };

    useEffect(() => {
        fetchPublicData();
    }, []);

    useEffect(() => {
        const hash = location.hash;
        if (hash) {
            const element = document.getElementById(hash.replace('#', ''));
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }
    }, [location]);

    const handleScroll = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const getTimeAgo = (dateString) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        const now = new Date();
        const diffInMs = now - date;
        const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
        const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
        
        if (diffInDays > 0) return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
        if (diffInHours > 0) return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;
        return 'Just now';
    };

    return (
        <div className="flex flex-col min-h-screen bg-white">
            {/* Hero Section */}
            <section className="pt-20 pb-32 px-6 md:px-12 max-w-7xl mx-auto w-full flex flex-col md:flex-row items-center justify-between">
                <div className="md:w-1/2 mb-12 md:mb-0">
                    <div className="inline-flex items-center gap-2 bg-blue-50 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-6 shadow-sm">
                        <Activity size={16} /> CITY INITIATIVE PROGRAM
                    </div>
                    <h1 className="text-5xl md:text-6xl font-extrabold text-dark leading-tight mb-6">
                        Building a Better <br />
                        <span className="text-primary">City</span> <span className="text-secondary">Together.</span>
                    </h1>
                    <p className="text-gray-600 text-lg mb-8 max-w-lg leading-relaxed">
                        Report civic issues, suggest improvements, and track real-time progress. Your voice directly reaches the municipal authority.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <Link to="/login" className="bg-primary hover:bg-blue-500 text-white font-bold py-3.5 px-8 rounded-full shadow-lg transition-transform transform hover:-translate-y-0.5 text-center flex items-center justify-center gap-2">
                            <Edit size={18} /> Submit Grievance
                        </Link>
                        <Link to="/login" className="bg-white hover:bg-gray-50 text-dark border-2 border-gray-200 font-bold py-3.5 px-8 rounded-full shadow transition-transform transform hover:-translate-y-0.5 text-center flex items-center justify-center gap-2">
                            <AlertCircle size={18} /> Track My Complaint
                        </Link>
                    </div>
                </div>
                
                {/* Hero Graphic - Abstract modern illustration */}
                <div className="md:w-1/2 flex justify-center lg:justify-end">
                    <div className="relative w-full max-w-md h-80 bg-gradient-to-tr from-blue-50 to-orange-50 rounded-3xl p-8 shadow-inner-soft border border-white">
                        <div className="absolute bottom-0 w-full h-8 bg-gray-300 rounded-b-3xl">
                            <div className="flex justify-around items-center h-full px-8">
                                <div className="w-8 h-1 bg-white rounded-full opacity-50"></div>
                                <div className="w-8 h-1 bg-white rounded-full opacity-50"></div>
                                <div className="w-8 h-1 bg-white rounded-full opacity-50"></div>
                                <div className="w-8 h-1 bg-white rounded-full opacity-50"></div>
                            </div>
                        </div>
                        {/* Mock Buildings */}
                        <div className="absolute bottom-8 left-8 w-16 h-40 bg-blue-200 rounded-t-md border border-blue-300">
                             <div className="grid grid-cols-2 gap-2 p-2 mt-2">
                                <div className="w-full h-4 bg-blue-400"></div><div className="w-full h-4 bg-blue-400"></div>
                                <div className="w-full h-4 bg-blue-400"></div><div className="w-full h-4 bg-blue-400"></div>
                             </div>
                        </div>
                        <div className="absolute bottom-8 left-28 w-20 h-56 bg-primary rounded-t-md shadow-lg border border-blue-400 relative">
                            <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-secondary text-white w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold animate-bounce shadow-md">!</div>
                            <div className="grid grid-cols-3 gap-2 p-3 mt-4">
                                <div className="w-full h-5 bg-blue-200 rounded-sm"></div><div className="w-full h-5 bg-blue-200 rounded-sm"></div><div className="w-full h-5 bg-blue-200 rounded-sm"></div>
                                <div className="w-full h-5 bg-blue-200 rounded-sm"></div><div className="w-full h-5 bg-blue-200 rounded-sm"></div><div className="w-full h-5 bg-blue-200 rounded-sm"></div>
                            </div>
                            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-10 bg-blue-900 rounded-t-sm"></div>
                        </div>
                        <div className="absolute bottom-8 right-16 w-16 h-48 bg-blue-400 rounded-t-md shadow-md">
                            <div className="grid grid-cols-2 gap-2 p-2 mt-4">
                                <div className="w-full h-4 bg-blue-200"></div><div className="w-full h-4 bg-blue-200"></div>
                                <div className="w-full h-4 bg-blue-200"></div><div className="w-full h-4 bg-blue-200"></div>
                            </div>
                            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-8 bg-blue-800 rounded-t-sm"></div>
                            <div className="absolute top-1/2 -right-4 bg-green-500 w-6 h-6 outline outline-2 outline-white rounded-full flex items-center justify-center text-white"><CheckCircle2 size={12}/></div>
                        </div>
                        <div className="absolute bottom-8 right-4 w-6 h-12 bg-green-200 rounded-t-full border border-green-300"></div>
                    </div>
                </div>
            </section>

            {/* Dashboard & Live Updates Section */}
            {/* City Stats Section */}
            <section id="stats" className="bg-gray-50 py-24 border-y border-gray-100 relative">
                <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
                    <div className="mb-12">
                         <span className="bg-blue-50 text-primary px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase mb-4 inline-block">Impact Metrics</span>
                         <h2 className="text-4xl font-extrabold text-dark mb-4 text-center">City Overview</h2>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 animate-fade-in mb-3">
                        <div className="glass p-6 rounded-3xl flex flex-col items-center justify-center text-center transition-transform hover:-translate-y-1">
                            <CheckCircle2 size={32} className="text-green-500 mb-4" />
                            <h3 className="text-3xl font-bold text-dark mb-1">{loading ? '...' : stats.resolved.toLocaleString()}+</h3>
                            <p className="text-xs text-gray-500 font-bold tracking-widest uppercase">Complaints Resolved</p>
                        </div>
                        <div className="glass p-6 rounded-3xl flex flex-col items-center justify-center text-center transition-transform hover:-translate-y-1 bg-orange-50/50">
                            <Hourglass size={32} className="text-orange-600 mb-4" />
                            <h3 className="text-3xl font-bold text-orange-600 mb-1">{loading ? '...' : stats.active.toLocaleString()}</h3>
                            <p className="text-xs text-orange-600/70 font-bold tracking-widest uppercase">Active Issues</p>
                        </div>
                        <div className="glass p-6 rounded-3xl flex flex-col items-center justify-center text-center transition-transform hover:-translate-y-1 bg-blue-50/50">
                            <Zap size={32} className="text-primary mb-4" />
                            <h3 className="text-3xl font-bold text-primary mb-1">{loading ? '...' : stats.avgResponseTime}</h3>
                            <p className="text-xs text-primary/70 font-bold tracking-widest uppercase">Avg. Response Time</p>
                        </div>
                        <div className="glass p-6 rounded-3xl flex flex-col items-center justify-center text-center transition-transform hover:-translate-y-1 bg-yellow-50/50">
                            <Star size={32} className="text-yellow-500 mb-4 fill-yellow-500" />
                            <h3 className="text-3xl font-bold text-yellow-600 mb-1">{stats.rating}</h3>
                            <p className="text-xs text-yellow-600/70 font-bold tracking-widest uppercase">Citizen Rating</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section id="how-it-works" className="py-24 max-w-7xl mx-auto px-6 md:px-12text-center">
                <div className="text-center mb-16">
                    <span className="bg-blue-50 text-primary px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase mb-4 inline-block">Simple Process</span>
                    <h2 className="text-4xl font-extrabold text-dark mb-4">How It Works</h2>
                    <p className="text-gray-500 max-w-xl mx-auto">Three easy steps to report and track your civic complaint</p>
                </div>
                
                <div className="grid md:grid-cols-3 gap-8 relative">
                    <div className="hidden md:block absolute top-[40%] left-[16%] right-[16%] h-0.5 bg-gray-100 z-0 border-t-2 border-dashed border-gray-200"></div>
                    
                    <div className="glass p-10 rounded-3xl z-10 flex flex-col items-center text-center bg-white shadow-sm border border-gray-100">
                        <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-200 mb-6">
                            <Edit size={28} />
                        </div>
                        <span className="text-orange-500 text-sm font-bold tracking-widest uppercase mb-2">Step 01</span>
                        <h3 className="text-xl font-bold text-dark mb-3">Register & Login</h3>
                        <p className="text-gray-500 text-sm">Create your free account using your details and verify your identity.</p>
                    </div>

                    <div className="glass p-10 rounded-3xl z-10 flex flex-col items-center text-center bg-white shadow-sm border border-gray-100">
                        <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-200 mb-6">
                            <UploadCloud size={28} />
                        </div>
                        <span className="text-orange-500 text-sm font-bold tracking-widest uppercase mb-2">Step 02</span>
                        <h3 className="text-xl font-bold text-dark mb-3">Submit Your Grievance</h3>
                        <p className="text-gray-500 text-sm">Describe your issue, select a category, attach details and submit.</p>
                    </div>

                    <div className="glass p-10 rounded-3xl z-10 flex flex-col items-center text-center bg-white shadow-sm border border-gray-100">
                        <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-200 mb-6">
                            <Bell size={28} />
                        </div>
                        <span className="text-orange-500 text-sm font-bold tracking-widest uppercase mb-2">Step 03</span>
                        <h3 className="text-xl font-bold text-dark mb-3">Track & Get Resolved</h3>
                        <p className="text-gray-500 text-sm">Receive real-time status updates as authorities review and resolve your complaint.</p>
                    </div>
                </div>
            </section>

            {/* Services (What Can You Report) */}
            <section id="services" className="bg-gray-50 py-24 border-t border-gray-100">
                <div className="max-w-5xl mx-auto px-6 md:px-12 text-center">
                    <span className="bg-orange-100 text-orange-600 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase mb-4 inline-block">Departments</span>
                    <h2 className="text-4xl font-extrabold text-dark mb-4">What Can You Report?</h2>
                    <p className="text-gray-500 mb-12">Select a category to see recent complaints in that area</p>
                    
                    <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                        {[
                            { name: 'Roads', icon: '🛣️', color: 'blue' },
                            { name: 'Water', icon: '💧', color: 'cyan' },
                            { name: 'Sanitation', icon: '🗑️', color: 'orange' },
                            { name: 'Electricity', icon: '⚡', color: 'purple' },
                            { name: 'Parks', icon: '🌳', color: 'green' },
                            { name: 'Others', icon: '📋', color: 'gray' },
                        ].map((cat) => (
                            <div 
                                key={cat.name}
                                onClick={() => fetchByCategory(cat.name)}
                                className={`${activeCategory === cat.name ? 'bg-white shadow-lg ring-2 ring-primary' : 'bg-gray-100/50'} border border-gray-100 p-6 rounded-2xl flex flex-col items-center justify-center transition-all hover:scale-105 hover:bg-white hover:shadow-md cursor-pointer group`}
                            >
                                <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">{cat.icon}</div>
                                <span className={`text-sm font-extrabold ${activeCategory === cat.name ? 'text-primary' : 'text-gray-600'}`}>{cat.name}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Category Filtering Results */}
                {activeCategory !== 'All' && (
                    <div id="category-results" className="max-w-7xl mx-auto px-6 md:px-12 mt-16 animate-fade-in">
                        <div className="flex justify-between items-center mb-8">
                            <h3 className="text-2xl font-bold flex items-center gap-2">
                                <span className="w-1 h-8 bg-primary rounded-full"></span>
                                Recent {activeCategory} Issues
                            </h3>
                            <button onClick={() => setActiveCategory('All')} className="text-sm font-bold text-gray-400 hover:text-dark">Clear Filter</button>
                        </div>
                        
                        {filterLoading ? (
                            <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary"></div></div>
                        ) : filteredIssues.length > 0 ? (
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {filteredIssues.map((issue) => (
                                    <div key={issue.issue_id} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-all">
                                        <div className="flex justify-between items-start mb-4">
                                            <span className={`px-2 py-0.5 text-[10px] font-black uppercase rounded ${
                                                issue.severity === 'High' ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-primary'
                                            }`}>{issue.severity}</span>
                                            <span className="text-[10px] font-bold text-gray-400">ID-{issue.issue_id}</span>
                                        </div>
                                        <h4 className="font-bold text-dark mb-2 text-lg">{issue.title}</h4>
                                        <p className="text-sm text-gray-500 line-clamp-2 mb-4">{issue.description}</p>
                                        <div className="pt-4 border-t border-gray-50 flex items-center justify-between text-xs font-semibold text-gray-400">
                                            <span className="flex items-center gap-1"><MapPin size={12}/> {issue.area}</span>
                                            <span className="flex items-center gap-1"><Clock size={12}/> {issue.status}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-gray-100">
                                <p className="text-gray-400 font-bold">No issues found in this category.</p>
                            </div>
                        )}
                    </div>
                )}
            </section>

            {/* Live Updates Section */}
            <section id="live" className="py-24 max-w-7xl mx-auto px-6 md:px-12">
                <div className="text-center mb-16">
                     <span className="bg-green-50 text-green-600 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase mb-4 inline-block">Real-time Activity</span>
                     <h2 className="text-4xl font-extrabold text-dark mb-4">Live Activity Feed</h2>
                     <p className="text-gray-500 max-w-xl mx-auto">Latest reports and resolutions from across the city</p>
                </div>
                
                <div className="max-w-3xl mx-auto space-y-8 animate-fade-in">
                    {liveUpdates.length > 0 ? liveUpdates.map((issue, index) => (
                        <div key={issue.issue_id} className="relative flex gap-6 group">
                            {index !== liveUpdates.length - 1 && (
                                <div className="absolute left-4 top-8 bottom-[-24px] w-0.5 bg-gray-200"></div>
                            )}
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center z-10 shrink-0 ${
                                issue.status === 'Resolved' ? 'bg-green-500 text-white shadow-lg shadow-green-100' : 'bg-primary text-white shadow-lg shadow-blue-100'
                            }`}>
                                {issue.status === 'Resolved' ? <CheckCircle2 size={16}/> : <Activity size={16}/>}
                            </div>
                            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-soft transition-all w-full relative">
                                {issue.status === 'Resolved' && <div className="absolute top-0 right-0 w-12 h-12 bg-green-50 rounded-bl-[40px] z-0"></div>}
                                <div className="flex justify-between items-start mb-3 relative z-10">
                                    <span className="text-[10px] font-black p-1 px-2 rounded bg-gray-50 text-gray-400 uppercase tracking-tighter">ID-{issue.issue_id}</span>
                                    <span className="text-xs font-bold text-gray-400 flex items-center gap-1"><Clock size={12}/> {getTimeAgo(issue.report_date)}</span>
                                </div>
                                <h4 className="font-extrabold text-dark text-lg tracking-tight leading-snug relative z-10">
                                    {issue.status === 'Resolved' ? 'Resolved: ' : 'New Report: '} 
                                    <span className={issue.status === 'Resolved' ? 'text-green-600' : 'text-primary'}>{issue.title}</span>
                                </h4>
                                <div className="mt-4 flex items-center gap-4 text-xs font-bold text-gray-400 relative z-10">
                                    <span className="px-2 py-0.5 bg-blue-50 text-primary rounded-lg truncate max-w-[100px] uppercase tracking-widest">{issue.category}</span>
                                    <span className="flex items-center gap-1.5"><MapPin size={14} className="text-gray-300"/> {issue.area}</span>
                                </div>
                            </div>
                        </div>
                    )) : (
                        <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
                            <p className="text-gray-400 font-extrabold uppercase tracking-widest">No recent activity found.</p>
                        </div>
                    )}
                </div>
            </section>
            
            {/* CTA */}
            <section className="bg-primary text-white py-20 text-center px-6">
                <h2 className="text-4xl font-extrabold mb-4">Your City Needs Your Voice</h2>
                <p className="text-blue-100 max-w-2xl mx-auto mb-10 text-lg">
                    Join thousands of citizens actively improving the city. Every complaint filed makes the city better.
                </p>
                <Link to="/register" className="bg-secondary hover:bg-orange-500 text-white font-bold py-4 px-10 rounded-full shadow-lg transition-transform transform hover:-translate-y-1 inline-flex items-center gap-2 text-lg">
                    🚀 Register for Free
                </Link>
            </section>

            {/* Footer */}
            <footer className="bg-dark text-gray-400 py-16 px-6 md:px-12 border-t-4 border-primary">
                <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center gap-2 mb-6">
                            <div className="bg-secondary rounded text-white font-bold w-8 h-8 flex items-center justify-center">C</div>
                            <h2 className="text-xl font-bold text-white tracking-wide">CityVoice</h2>
                        </div>
                        <p className="text-sm leading-relaxed text-gray-500 pr-4">
                            A smart city initiative to bridge citizens and municipal authorities for faster civic issue resolution.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-white font-bold mb-6 tracking-wide uppercase text-sm">Quick Links</h4>
                        <ul className="space-y-3 text-sm">
                            <li><Link to="/login" className="hover:text-white transition">Submit Grievance</Link></li>
                            <li><Link to="/login" className="hover:text-white transition">Track Status</Link></li>
                            <li><button onClick={() => handleScroll('how-it-works')} className="hover:text-white transition">How It Works</button></li>
                            <li><button onClick={() => handleScroll('services')} className="hover:text-white transition">Services</button></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-bold mb-6 tracking-wide uppercase text-sm">Departments</h4>
                        <ul className="space-y-3 text-sm">
                            <li><span className="cursor-pointer hover:text-white transition">Roads & Infrastructure</span></li>
                            <li><span className="cursor-pointer hover:text-white transition">Water Supply</span></li>
                            <li><span className="cursor-pointer hover:text-white transition">Sanitation</span></li>
                            <li><span className="cursor-pointer hover:text-white transition">Electricity</span></li>
                            <li><span className="cursor-pointer hover:text-white transition">Parks & Gardens</span></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-bold mb-6 tracking-wide uppercase text-sm">Contact</h4>
                        <ul className="space-y-4 text-sm">
                            <li className="flex items-start gap-3"><span className="text-gray-500">📞</span> 020-2742-5600</li>
                            <li className="flex items-start gap-3"><span className="text-gray-500">✉️</span> grievance@smartcity.gov.in</li>
                            <li className="flex items-start gap-3"><span className="text-gray-500">📍</span> Main Building, City Center</li>
                        </ul>
                        <div className="mt-6 pt-4 border-t border-gray-800">
                             <p className="text-secondary font-bold text-sm mb-1">Helpline: 1800-XXX-XXXX</p>
                             <p className="text-xs text-gray-500">Mon-Sat, 9am-6pm</p>
                        </div>
                    </div>
                </div>
                <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-gray-800 text-xs text-gray-500 flex flex-col md:flex-row justify-between items-center">
                    <p>© 2026 Smart City Corporation. All Rights Reserved.</p>
                    <div className="flex gap-4 mt-4 md:mt-0">
                        <span className="cursor-pointer hover:text-white transition">Privacy Policy</span>
                        <span className="cursor-pointer hover:text-white transition">Terms of Use</span>
                        <span className="cursor-pointer hover:text-white transition">RTI</span>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Home;
