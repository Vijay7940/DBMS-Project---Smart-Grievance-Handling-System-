import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { Filter, CheckCircle2, Clock, AlertCircle, Search, ShieldCheck, MapPin } from 'lucide-react';

const AdminDashboard = () => {
    const [issues, setIssues] = useState([]);
    const [filterStatus, setFilterStatus] = useState('All');
    const [filterArea, setFilterArea] = useState('');
    const [loading, setLoading] = useState(true);

    const fetchIssues = async () => {
        setLoading(true);
        try {
            const res = await api.get('/issues');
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

    const updateStatus = async (id, newStatus) => {
        try {
            await api.put(`/issues/${id}/status`, { status: newStatus });
            fetchIssues();
        } catch (err) {
            alert('Failed to update status');
        }
    };

    const updatePriority = async (id, newSeverity) => {
        try {
            await api.put(`/issues/${id}/priority`, { severity: newSeverity });
            fetchIssues();
        } catch (err) {
            alert('Failed to update priority');
        }
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case 'Open': return <span className="flex items-center gap-1.5 px-3 py-1 bg-red-100 text-red-700 text-xs font-bold rounded-full w-min lowercase"><AlertCircle size={12}/> {status}</span>;
            case 'In Progress': return <span className="flex items-center gap-1.5 px-3 py-1 bg-yellow-100 text-yellow-700 text-xs font-bold rounded-full w-min lowercase whitespace-nowrap"><Clock size={12}/> {status}</span>;
            case 'Resolved': return <span className="flex items-center gap-1.5 px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full w-min lowercase"><CheckCircle2 size={12}/> {status}</span>;
            default: return <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-bold rounded-full w-min lowercase whitespace-nowrap">{status}</span>;
        }
    };

    const filteredIssues = issues.filter(issue => {
        const matchesStatus = filterStatus === 'All' || issue.status === filterStatus;
        const matchesArea = issue.area.toLowerCase().includes(filterArea.toLowerCase());
        return matchesStatus && matchesArea;
    });

    return (
        <div className="min-h-[calc(100vh-80px)] bg-gray-50/50 py-10 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                    <div className="flex items-center gap-3">
                        <div className="bg-primary/10 p-3 rounded-2xl text-primary">
                            <ShieldCheck size={28} />
                        </div>
                        <div>
                            <h2 className="text-3xl font-extrabold text-dark tracking-tight">Admin Portal</h2>
                            <p className="text-gray-500 mt-1 sm:text-sm text-xs">Manage, prioritize, and resolve civic issues.</p>
                        </div>
                    </div>
                </div>
                
                <div className="glass bg-white p-5 rounded-3xl shadow-soft mb-8 flex flex-col sm:flex-row gap-4 items-center border border-gray-100">
                    <div className="flex items-center gap-2 text-gray-600 font-bold px-2 whitespace-nowrap">
                        <Filter size={18} /> Filters:
                    </div>
                    <div className="w-full sm:w-auto">
                        <select 
                            className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary/50 outline-none transition-colors text-sm font-medium cursor-pointer"
                            value={filterStatus}
                            onChange={e => setFilterStatus(e.target.value)}
                        >
                            <option value="All">All Statuses</option>
                            <option value="Open">Open</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Resolved">Resolved</option>
                        </select>
                    </div>
                    <div className="flex-1 w-full relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                            <Search size={18} />
                        </div>
                        <input 
                            type="text" 
                            placeholder="Search by Area..." 
                            className="w-full pl-11 p-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary/50 outline-none transition-colors text-sm font-medium"
                            value={filterArea}
                            onChange={e => setFilterArea(e.target.value)}
                        />
                    </div>
                </div>

                <div className="bg-white rounded-3xl shadow-soft overflow-hidden border border-gray-100">
                    {loading ? (
                        <div className="flex justify-center flex-col items-center py-20 text-gray-500">
                            <div className="h-10 w-10 border-4 border-gray-200 border-t-primary rounded-full animate-spin mb-4"></div>
                            <p className="font-medium animate-pulse">Loading civil records...</p>
                        </div>
                    ) : filteredIssues.length === 0 ? (
                        <div className="p-16 text-center text-gray-500 flex flex-col items-center">
                            <CheckCircle2 size={56} className="text-green-300 mb-4 bg-green-50 p-3 rounded-full" />
                            <h3 className="text-xl font-bold text-dark mb-2">Queue is empty</h3>
                            <p>No issues found matching your current filters.</p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-gray-50 text-gray-600 border-b border-gray-100 text-sm uppercase tracking-wider font-bold">
                                        <th className="p-5 min-w-[350px]">Issue Details</th>
                                        <th className="p-5">Category</th>
                                        <th className="p-5">Location</th>
                                        <th className="p-5 text-center">Score</th>
                                        <th className="p-5">Status</th>
                                        <th className="p-5 text-right rounded-tr-3xl">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredIssues.map(issue => (
                                        <tr key={issue.issue_id} className="border-b border-gray-50 hover:bg-blue-50/30 transition-colors">
                                            <td className="p-5">
                                                <div className="font-extrabold text-dark text-base mb-1">{issue.title}</div>
                                                <div className="text-sm text-gray-500 line-clamp-2 max-w-sm mb-2">{issue.description}</div>
                                                <div className="text-xs text-gray-400 font-medium">Logged by <span className="text-primary">{issue.citizen_name}</span></div>
                                            </td>
                                            <td className="p-5">
                                                <span className="px-2 py-1 text-xs font-bold bg-gray-100 text-gray-700 rounded-lg border border-gray-200 uppercase tracking-widest">{issue.category}</span>
                                            </td>
                                            <td className="p-5 text-gray-600 font-medium text-sm">
                                                <span className="flex items-center gap-1.5"><MapPin size={14} className="text-gray-400"/> {issue.area}</span>
                                            </td>
                                            <td className="p-5 text-center">
                                                <div className="mx-auto">
                                                    <div className={`inline-flex flex-col items-center justify-center w-12 h-12 rounded-full font-black text-lg shadow-sm ${
                                                        issue.priority_score >= 90 ? 'bg-red-50 text-red-600 border border-red-200 shadow-red-100' : 
                                                        issue.priority_score >= 60 ? 'bg-orange-50 text-orange-600 border border-orange-200 shadow-orange-100' : 
                                                        'bg-blue-50 text-primary border border-blue-200 shadow-blue-100'
                                                    }`}>
                                                        {Math.round(issue.priority_score)}
                                                    </div>
                                                    <div className="mt-1 flex flex-col items-center">
                                                        <div className="text-[10px] uppercase font-bold text-gray-400">{issue.severity}</div>
                                                        {issue.status !== 'Resolved' && (
                                                            <select 
                                                                className="text-[10px] bg-white border border-gray-200 rounded px-1 py-0.5 mt-1 outline-none focus:ring-1 focus:ring-primary/30 cursor-pointer"
                                                                value={issue.severity}
                                                                onChange={(e) => updatePriority(issue.issue_id, e.target.value)}
                                                            >
                                                                <option value="Low">Low</option>
                                                                <option value="Medium">Medium</option>
                                                                <option value="High">High</option>
                                                            </select>
                                                        )}
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="p-5">
                                                {getStatusBadge(issue.status)}
                                            </td>
                                            <td className="p-5 text-right">
                                                {issue.status !== 'Resolved' ? (
                                                    <div className="flex flex-col gap-2 items-end">
                                                        {issue.status === 'Open' && (
                                                            <button onClick={() => updateStatus(issue.issue_id, 'In Progress')} className="px-4 py-2 text-xs font-bold text-yellow-700 bg-yellow-100 rounded-xl hover:bg-yellow-200 transition shadow-sm border border-yellow-200 w-32 justify-center flex items-center gap-1">
                                                                <Clock size={12}/> Start Fix
                                                            </button>
                                                        )}
                                                        {issue.status === 'In Progress' && (
                                                            <button onClick={() => updateStatus(issue.issue_id, 'Resolved')} className="px-4 py-2 text-xs font-bold text-green-700 bg-green-100 rounded-xl hover:bg-green-200 transition shadow-sm border border-green-200 w-32 justify-center flex items-center gap-1">
                                                                <CheckCircle2 size={12}/> Resolve
                                                            </button>
                                                        )}
                                                    </div>
                                                ) : (
                                                    <div className="text-xs font-bold text-gray-400 uppercase tracking-widest px-2">Archived</div>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
