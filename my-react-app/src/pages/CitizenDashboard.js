import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { PlusCircle, AlertCircle, Clock, CheckCircle2, MapPin, X, ArrowRight, Star } from 'lucide-react';

const CitizenDashboard = () => {
    const [issues, setIssues] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({ title: '', description: '', area: '', severity: 'Low' });
    const [message, setMessage] = useState({ text: '', type: '' });
    const [loading, setLoading] = useState(true);

    const fetchIssues = async () => {
        setLoading(true);
        try {
            const res = await api.get('/my-issues');
            setIssues(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchIssues();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/issues', formData);
            setMessage({ text: 'Issue reported successfully!', type: 'success' });
            setFormData({ title: '', description: '', area: '', severity: 'Low' });
            setShowForm(false);
            fetchIssues();
            setTimeout(() => setMessage({ text: '', type: '' }), 3000);
        } catch (err) {
            setMessage({ text: 'Error reporting issue.', type: 'error' });
            setTimeout(() => setMessage({ text: '', type: '' }), 3000);
        }
    };

    const handleUpdatePriority = async (issueId, newSeverity) => {
        try {
            await api.put(`/issues/${issueId}/priority`, { severity: newSeverity });
            setMessage({ text: 'Priority updated successfully!', type: 'success' });
            fetchIssues();
            setTimeout(() => setMessage({ text: '', type: '' }), 3000);
        } catch (err) {
            setMessage({ text: 'Error updating priority.', type: 'error' });
            setTimeout(() => setMessage({ text: '', type: '' }), 3000);
        }
    };

    const handleFeedback = async (issueId, rating) => {
        try {
            await api.post(`/issues/${issueId}/feedback`, { rating });
            setMessage({ text: 'Thank you for your feedback!', type: 'success' });
            fetchIssues();
            setTimeout(() => setMessage({ text: '', type: '' }), 3000);
        } catch (err) {
            setMessage({ text: err.response?.data?.message || 'Error submitting feedback.', type: 'error' });
            setTimeout(() => setMessage({ text: '', type: '' }), 3000);
        }
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case 'Open': return <span className="flex items-center gap-1.5 px-3 py-1 bg-red-100 text-red-700 text-xs font-bold rounded-full lowercase"><AlertCircle size={12}/> {status}</span>;
            case 'In Progress': return <span className="flex items-center gap-1.5 px-3 py-1 bg-yellow-100 text-yellow-700 text-xs font-bold rounded-full lowercase"><Clock size={12}/> {status}</span>;
            case 'Resolved': return <span className="flex items-center gap-1.5 px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full lowercase"><CheckCircle2 size={12}/> {status}</span>;
            default: return <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-bold rounded-full lowercase">{status}</span>;
        }
    };

    const getPriorityBadge = (severity, score) => {
        let colors = '';
        switch (severity) {
            case 'High': colors = 'text-red-600 bg-red-50 border-red-200'; break;
            case 'Medium': colors = 'text-orange-600 bg-orange-50 border-orange-200'; break;
            case 'Low': colors = 'text-primary bg-blue-50 border-blue-200'; break;
            default: colors = 'text-gray-600 bg-gray-50 border-gray-200';
        }
        return <span className={`px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider rounded border ${colors}`}>{severity} (pt: {score || 0})</span>;
    };

    return (
        <div className="min-h-[calc(100vh-80px)] bg-gray-50/50 py-10 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                    <div>
                        <h2 className="text-3xl font-extrabold text-dark tracking-tight">My Civic Issues</h2>
                        <p className="text-gray-500 mt-1">Track the status of your reported grievances.</p>
                    </div>
                    <button 
                        onClick={() => setShowForm(!showForm)} 
                        className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all shadow-md ${showForm ? 'bg-white text-dark border border-gray-200 hover:bg-gray-50' : 'bg-primary text-white hover:bg-blue-600 hover:-translate-y-0.5'}`}
                    >
                        {showForm ? <><X size={20} /> Close Form</> : <><PlusCircle size={20} /> Report New Issue</>}
                    </button>
                </div>

                {message.text && (
                    <div className={`mb-6 p-4 rounded-xl flex items-start gap-3 animate-fade-in shadow-sm border-l-4 ${
                        message.type === 'success' ? 'bg-green-50 border-green-500 text-green-800' : 'bg-red-50 border-red-500 text-red-800'
                    }`}>
                        {message.type === 'success' ? <CheckCircle2 className="text-green-500 mt-0.5" size={20} /> : <AlertCircle className="text-red-500 mt-0.5" size={20} />}
                        <p className="font-medium">{message.text}</p>
                    </div>
                )}
                

                {showForm && (
                    <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-soft mb-10 border border-gray-100 relative overflow-hidden animate-slide-down">
                        <div className="absolute top-0 left-0 w-2 h-full bg-primary"></div>
                        <h3 className="text-2xl font-bold text-dark mb-6">File a new grievance</h3>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Issue Title</label>
                                    <input type="text" required className="w-full p-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary/50 outline-none transition-colors text-sm" placeholder="e.g. Broken street light on Main St." value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Category</label>
                                    <div className="relative">
                                        <select className="w-full p-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary/50 outline-none transition-colors text-sm appearance-none font-medium text-gray-700 cursor-pointer" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}>
                                            <option value="Roads">Roads</option>
                                            <option value="Water">Water</option>
                                            <option value="Sanitation">Sanitation</option>
                                            <option value="Electricity">Electricity</option>
                                            <option value="Parks">Parks</option>
                                            <option value="Others">Others</option>
                                        </select>
                                        <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                                            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Area / Location</label>
                                    <input type="text" required className="w-full p-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary/50 outline-none transition-colors text-sm" placeholder="Specific area or landmark" value={formData.area} onChange={e => setFormData({...formData, area: e.target.value})} />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Severity Level</label>
                                    <div className="relative">
                                        <select className="w-full p-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary/50 outline-none transition-colors text-sm appearance-none font-medium text-gray-700 cursor-pointer" value={formData.severity} onChange={e => setFormData({...formData, severity: e.target.value})}>
                                            <option value="Low">Low - Minor inconvenience</option>
                                            <option value="Medium">Medium - Disturbs daily life</option>
                                            <option value="High">High - Dangerous/Critical</option>
                                        </select>
                                        <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                                            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Detailed Description</label>
                                <textarea required className="w-full p-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary/50 outline-none transition-colors text-sm resize-none" rows="3" placeholder="Describe the issue in detail..." value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})}></textarea>
                            </div>
                            <div className="flex justify-end pt-2">
                                <button type="submit" className="flex items-center gap-2 px-8 py-3.5 bg-dark text-white font-bold rounded-xl hover:bg-gray-800 transition shadow-md">
                                    Submit Issue <ArrowRight size={18} />
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {loading ? (
                        <div className="col-span-full flex justify-center py-12"><div className="h-10 w-10 border-4 border-gray-200 border-t-primary rounded-full animate-spin"></div></div>
                    ) : issues.length === 0 ? (
                        <div className="col-span-full glass p-12 rounded-3xl text-center flex flex-col items-center">
                            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                                <AlertCircle size={32} className="text-gray-400" />
                            </div>
                            <h3 className="text-xl font-bold text-dark mb-2">No issues reported</h3>
                            <p className="text-gray-500 max-w-sm mx-auto">You haven't filed any grievances yet. If you spot a problem in your area, report it here.</p>
                            {!showForm && (
                                <button onClick={() => setShowForm(true)} className="mt-6 text-primary font-bold hover:underline">Report an issue</button>
                            )}
                        </div>
                    ) : (
                        issues.map(issue => (
                            <div key={issue.issue_id} className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-soft transition-all border border-gray-100 flex flex-col group relative overflow-hidden">
                                {issue.status === 'Resolved' && <div className="absolute top-0 right-0 w-16 h-16 bg-green-50 rounded-bl-[100px] z-0"></div>}
                                
                                <div className="flex justify-between items-start mb-4 relative z-10">
                                    <div className="flex flex-col gap-2">
                                        <div className="flex items-center gap-2">
                                            {getPriorityBadge(issue.severity, issue.priority_score)}
                                            {issue.status !== 'Resolved' && (
                                                <select 
                                                    className="text-[10px] bg-white border border-gray-200 rounded px-1 py-0.5 outline-none focus:ring-1 focus:ring-primary/30 cursor-pointer"
                                                    value={issue.severity}
                                                    onChange={(e) => handleUpdatePriority(issue.issue_id, e.target.value)}
                                                >
                                                    <option value="Low">Low</option>
                                                    <option value="Medium">Medium</option>
                                                    <option value="High">High</option>
                                                </select>
                                            )}
                                        </div>
                                        <span className="px-2 py-0.5 text-[10px] font-bold bg-gray-100 text-gray-600 rounded border border-gray-200 w-fit uppercase tracking-wider">{issue.category}</span>
                                    </div>
                                    {getStatusBadge(issue.status)}
                                </div>
                                
                                <h4 className="font-extrabold text-dark text-lg mb-2 leading-tight group-hover:text-primary transition-colors">{issue.title}</h4>
                                <p className="text-sm text-gray-500 mb-6 flex-grow line-clamp-3">{issue.description}</p>
                                
                                <div className="flex flex-col gap-2 pt-4 border-t border-gray-100 mt-auto">
                                    {issue.status === 'Resolved' && (
                                        <div className="mb-3 p-3 bg-gray-50 rounded-2xl border border-gray-100">
                                            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2">Rate Resolution</p>
                                            <div className="flex gap-1">
                                                {[1, 2, 3, 4, 5].map((star) => (
                                                    <button
                                                        key={star}
                                                        disabled={issue.user_rating}
                                                        onClick={() => handleFeedback(issue.issue_id, star)}
                                                        className={`transition-all ${issue.user_rating ? 'cursor-default' : 'hover:scale-110 hover:text-yellow-500'}`}
                                                    >
                                                        <Star 
                                                            size={18} 
                                                            className={`${(issue.user_rating || 0) >= star ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
                                                        />
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                    <div className="flex items-center text-xs text-gray-500 font-medium">
                                        <MapPin size={14} className="mr-1.5 text-gray-400" /> {issue.area}
                                    </div>
                                    <div className="flex items-center text-xs text-gray-500 font-medium">
                                        <Clock size={14} className="mr-1.5 text-gray-400" /> {new Date(issue.report_date).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default CitizenDashboard;
