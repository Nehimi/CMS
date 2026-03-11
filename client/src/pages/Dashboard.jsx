import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    LayoutDashboard,
    MessageSquare,
    Heart,
    Users,
    Settings,
    Bell,
    Search,
    TrendingUp,
    Clock,
    ShieldCheck,
    CheckCircle2,
    XCircle,
    Eye,
    ChevronRight,
    ArrowUpRight,
    Layers,
    Activity,
    Trash2,
    Check,
    X as XIcon,
    User
} from 'lucide-react';
import { useAuth } from '@clerk/clerk-react';
import Navbar from '../components/Navbar';

const Dashboard = () => {
    const [activeTab, setActiveTab] = useState('overview');
    const [stats, setStats] = useState(null);
    const [testimonies, setTestimonies] = useState([]);
    const [contacts, setContacts] = useState([]);
    const [contactStats, setContactStats] = useState([]);
    const [contactsLoading, setContactsLoading] = useState(false);
    const [loading, setLoading] = useState(true);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [selectedContact, setSelectedContact] = useState(null);
    const [showResponseModal, setShowResponseModal] = useState(false);
    const [responseText, setResponseText] = useState('');
    const [sendEmail, setSendEmail] = useState(false);
    const [filters, setFilters] = useState({
        status: '',
        category: '',
        priority: '',
        search: ''
    });
    const [pagination, setPagination] = useState({
        page: 1,
        limit: 10,
        total: 0,
        pages: 0
    });
    const { getToken } = useAuth();

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';
                const res = await fetch(`${API_BASE}/api/admin/stats`);
                const data = await res.json();
                if (data.success) {
                    setStats(data.data);
                }
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        const fetchTestimonies = async () => {
            try {
                const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';
                const res = await fetch(`${API_BASE}/api/testimonies/admin/all`);
                const data = await res.json();
                if (data.success) {
                    setTestimonies(data.data);
                }
            } catch (err) {
                console.error("Failed to fetch testimonies", err);
            }
        };

        const fetchContacts = async () => {
            setContactsLoading(true);
            try {
                const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';
                const queryParams = new URLSearchParams({
                    page: pagination.page,
                    limit: pagination.limit,
                    ...filters
                });
                
                console.log('API URL:', `${API_BASE}/api/contacts?${queryParams}`);
                
                const res = await fetch(`${API_BASE}/api/contacts?${queryParams}`, {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json'
                    }
                });
                
                console.log('Response status:', res.status);
                const data = await res.json();
                console.log('Response data:', data);
                
                if (data.success) {
                    console.log('Setting contacts state:', data.data);
                    setContacts(data.data);
                    setPagination(data.pagination);
                    setContactStats(data.stats || []);
                    console.log('Contacts state updated');
                } else {
                    console.error('API returned error:', data.message);
                }
            } catch (err) {
                console.error("Failed to fetch contacts", err);
            } finally {
                setContactsLoading(false);
            }
        };

        fetchStats();
        fetchTestimonies();
        if (activeTab === 'contacts') {
            fetchContacts();
        }
    }, [activeTab, pagination.page, filters]);

    const updateTestimonyStatus = async (id, newStatus) => {
        try {
            const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';
            const res = await fetch(`${API_BASE}/api/testimonies/${id}/status`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ status: newStatus })
            });
            const data = await res.json();
            if (data.success) {
                setTestimonies(testimonies.map(t => t._id === id ? { ...t, status: newStatus } : t));
                setStats(prev => ({
                    ...prev,
                    stats: {
                        ...prev.stats,
                        pendingTestimonies: newStatus === 'approved' || newStatus === 'rejected'
                            ? prev.stats.pendingTestimonies - 1
                            : prev.stats.pendingTestimonies
                    }
                }));
            }
        } catch (err) {
            console.error(err);
        }
    };

    const deleteTestimony = async (id) => {
        if (!window.confirm("Are you sure you want to permanently delete this testimony?")) return;
        try {
            const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';
            const res = await fetch(`${API_BASE}/api/testimonies/${id}`, {
                method: 'DELETE'
            });
            const data = await res.json();
            if (data.success) {
                setTestimonies(testimonies.filter(t => t._id !== id));
            }
        } catch (err) {
            console.error(err);
        }
    };

    const updateContactStatus = async (id, updates) => {
        try {
            const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';
            const token = await getToken();
            const res = await fetch(`${API_BASE}/api/contacts/${id}/status`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                    ...(token && { 'Authorization': `Bearer ${token}` })
                },
                body: JSON.stringify(updates)
            });
            const data = await res.json();
            if (data.success) {
                setContacts(contacts.map(c => c._id === id ? { ...c, ...updates } : c));
            }
        } catch (err) {
            console.error(err);
        }
    };

    const sendContactResponse = async () => {
        if (!selectedContact || !responseText.trim()) return;
        
        try {
            const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';
            const token = await getToken();
            const res = await fetch(`${API_BASE}/api/contacts/${selectedContact._id}/response`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    ...(token && { 'Authorization': `Bearer ${token}` })
                },
                body: JSON.stringify({ 
                    message: responseText, 
                    sendEmail 
                })
            });
            const data = await res.json();
            if (data.success) {
                setContacts(contacts.map(c => c._id === selectedContact._id ? data.data : c));
                setShowResponseModal(false);
                setResponseText('');
                setSelectedContact(null);
                setSendEmail(false);
            }
        } catch (err) {
            console.error(err);
        }
    };

    const deleteContact = async (id) => {
        if (!window.confirm("Are you sure you want to permanently delete this contact?")) return;
        try {
            const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';
            const token = await getToken();
            const res = await fetch(`${API_BASE}/api/contacts/${id}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                    ...(token && { 'Authorization': `Bearer ${token}` })
                }
            });
            const data = await res.json();
            if (data.success) {
                setContacts(contacts.filter(c => c._id !== id));
            }
        } catch (err) {
            console.error(err);
        }
    };

    const sidebarItems = [
        { id: 'overview', label: 'Overview', icon: LayoutDashboard },
        { id: 'testimonies', label: 'Testimonies', icon: Heart, count: stats?.stats?.pendingTestimonies },
        { id: 'contacts', label: 'Interactions', icon: MessageSquare, count: stats?.stats?.newContacts },
        { id: 'members', label: 'Members', icon: Users },
        { id: 'settings', label: 'Settings', icon: Settings },
    ];

    if (loading) {
        return (
            <div className="min-h-screen bg-[#050505] flex items-center justify-center">
                <div className="w-16 h-16 border-4 border-yellow-500 border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#050505] text-white selection:bg-yellow-500 selection:text-black">
            <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

            <div className="pt-24 flex h-screen overflow-hidden">
                {/* --- Sidebar --- */}
                <aside className="w-80 border-r border-white/5 bg-black/40 backdrop-blur-3xl hidden lg:flex flex-col p-6 space-y-8">
                    <div className="space-y-2">
                        <p className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-500 px-4">Management</p>
                        <nav className="space-y-1">
                            {sidebarItems.map(item => (
                                <button
                                    key={item.id}
                                    onClick={() => setActiveTab(item.id)}
                                    className={`w-full flex items-center justify-between px-4 py-4 rounded-2xl transition-all group ${activeTab === item.id
                                        ? 'bg-yellow-500 text-black shadow-lg shadow-yellow-500/10'
                                        : 'text-gray-400 hover:bg-white/5 hover:text-white'
                                        }`}
                                >
                                    <div className="flex items-center gap-4">
                                        <item.icon className={`w-5 h-5 ${activeTab === item.id ? 'text-black' : 'group-hover:text-yellow-500 transition-colors'}`} />
                                        <span className="font-bold tracking-tight italic">{item.label}</span>
                                    </div>
                                    {item.count > 0 && (
                                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${activeTab === item.id ? 'bg-black text-yellow-500' : 'bg-yellow-500 text-black'
                                            }`}>
                                            {item.count}
                                        </span>
                                    )}
                                </button>
                            ))}
                        </nav>
                    </div>

                    <div className="mt-auto p-6 rounded-3xl bg-gradient-to-br from-yellow-500/10 to-transparent border border-yellow-500/10">
                        <ShieldCheck className="w-8 h-8 text-yellow-500 mb-4" />
                        <h4 className="font-black italic uppercase text-xs tracking-widest mb-2">Admin Security</h4>
                        <p className="text-[10px] text-gray-500 leading-relaxed font-medium">Your session is protected with end-to-end encryption and biometric-compatible auth.</p>
                    </div>
                </aside>

                {/* --- Main Content --- */}
                <main className="flex-1 overflow-y-auto no-scrollbar p-8 md:p-12">
                    <div className="max-w-7xl mx-auto space-y-12 pb-24">

                        {/* Header Area */}
                        <header className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                            <div className="space-y-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-[2px] bg-yellow-500" />
                                    <span className="text-[10px] font-black uppercase tracking-[0.5em] text-yellow-500">System Core</span>
                                </div>
                                <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase leading-none">
                                    Admin <span className="text-gray-400/20">Control.</span>
                                </h1>
                            </div>
                            <div className="flex items-center gap-4 bg-white/5 p-2 rounded-2xl border border-white/5">
                                <div className="p-4 bg-black rounded-xl border border-white/5">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-1">Total Members</p>
                                    <p className="text-2xl font-black italic">{stats?.stats?.totalUsers || 0}</p>
                                </div>
                                <button className="p-4 hover:bg-white/5 rounded-xl transition-all">
                                    <Bell className="w-6 h-6 text-gray-400" />
                                </button>
                            </div>
                        </header>

                        {/* --- Overview Grid --- */}
                        {activeTab === 'overview' && (
                            <div className="space-y-12">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                    {[
                                        { label: "New Testimonies", value: stats?.stats?.pendingTestimonies, icon: Heart, color: "from-pink-500/20" },
                                        { label: "New Interactions", value: stats?.stats?.newContacts, icon: MessageSquare, color: "from-blue-500/20" },
                                        { label: "Growth Potential", value: "+12%", icon: TrendingUp, color: "from-emerald-500/20" },
                                    ].map((card, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: i * 0.1 }}
                                            className={`relative p-8 rounded-[32px] bg-gradient-to-br ${card.color} to-black/40 border border-white/5 group hover:border-white/10 transition-all cursor-default overflow-hidden`}
                                        >
                                            <div className="absolute top-0 right-0 p-8">
                                                <card.icon className="w-12 h-12 text-white/5 group-hover:text-white/10 transition-all scale-150 rotate-12" />
                                            </div>
                                            <div className="relative z-10 space-y-4">
                                                <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">{card.label}</p>
                                                <h3 className="text-5xl font-black italic tracking-tighter">{card.value}</h3>
                                                <div className="flex items-center gap-2 text-xs font-bold text-yellow-500 italic">
                                                    Manage Now <ChevronRight className="w-4 h-4" />
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>

                                {/* Recent Activity Table */}
                                <div className="space-y-6">
                                    <div className="flex items-center justify-between">
                                        <div className="space-y-1">
                                            <h3 className="text-2xl font-black italic uppercase tracking-tight">Recent Activity Stream</h3>
                                            <p className="text-xs text-gray-500 font-medium">Real-time update from core data nodes.</p>
                                        </div>
                                        <button className="px-6 py-3 rounded-xl bg-white/5 border border-white/5 text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all">
                                            View Archive
                                        </button>
                                    </div>

                                    <div className="rounded-[40px] border border-white/5 overflow-hidden bg-black/40">
                                        <table className="w-full text-left">
                                            <thead className="bg-white/5 border-b border-white/5">
                                                <tr>
                                                    <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">Event Signature</th>
                                                    <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">Entity</th>
                                                    <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">Status</th>
                                                    <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">Time</th>
                                                    <th className="px-8 py-6"></th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-white/5">
                                                {[1, 2, 3, 4].map((_, i) => (
                                                    <tr key={i} className="hover:bg-white/5 transition-colors group">
                                                        <td className="px-8 py-6">
                                                            <div className="flex items-center gap-4">
                                                                <div className="w-10 h-10 rounded-xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center">
                                                                    <Layers className="w-5 h-5 text-yellow-500" />
                                                                </div>
                                                                <div>
                                                                    <p className="font-bold text-sm tracking-tight">System Integrity Check</p>
                                                                    <p className="text-[10px] text-gray-500 font-medium">Node: Alpha-Core-01</p>
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td className="px-8 py-6">
                                                            <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 bg-white/5 px-3 py-1 rounded-full border border-white/5">Core-Sys</span>
                                                        </td>
                                                        <td className="px-8 py-6">
                                                            <div className="flex items-center gap-2 text-emerald-500">
                                                                <CheckCircle2 className="w-4 h-4" />
                                                                <span className="text-[10px] font-black uppercase tracking-widest">Active</span>
                                                            </div>
                                                        </td>
                                                        <td className="px-8 py-6 text-xs font-medium text-gray-500">
                                                            2 min ago
                                                        </td>
                                                        <td className="px-8 py-6 text-right">
                                                            <button className="p-3 opacity-0 group-hover:opacity-100 transition-all hover:bg-white/10 rounded-xl">
                                                                <ArrowUpRight className="w-5 h-5" />
                                                            </button>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* --- Testimonies Tab --- */}
                        {/* --- Contacts/Interactions Tab --- */}
                        {activeTab === 'contacts' && (
                            <>
                                {console.log('Rendering contacts tab, contacts:', contacts, 'loading:', contactsLoading)}
                                <div className="space-y-6">
                                <div className="flex items-center justify-between">
                                    <div className="space-y-1">
                                        <h3 className="text-2xl font-black italic uppercase tracking-tight">Manage Interactions</h3>
                                        <p className="text-xs text-gray-500 font-medium">Review and respond to contact submissions.</p>
                                    </div>
                                </div>

                                {/* Filters and Search */}
                                <div className="bg-black/40 rounded-[32px] p-6 border border-white/5">
                                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                        <input
                                            type="text"
                                            placeholder="Search contacts..."
                                            value={filters.search}
                                            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                                            className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:border-yellow-500 focus:outline-none"
                                        />
                                        <select
                                            value={filters.status}
                                            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                                            className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-yellow-500 focus:outline-none"
                                        >
                                            <option value="">All Status</option>
                                            <option value="new">New</option>
                                            <option value="read">Read</option>
                                            <option value="responded">Responded</option>
                                            <option value="archived">Archived</option>
                                        </select>
                                        <select
                                            value={filters.category}
                                            onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                                            className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-yellow-500 focus:outline-none"
                                        >
                                            <option value="">All Categories</option>
                                            <option value="general">General</option>
                                            <option value="prayer_request">Prayer Request</option>
                                            <option value="feedback">Feedback</option>
                                            <option value="support">Support</option>
                                            <option value="partnership">Partnership</option>
                                            <option value="other">Other</option>
                                        </select>
                                        <select
                                            value={filters.priority}
                                            onChange={(e) => setFilters({ ...filters, priority: e.target.value })}
                                            className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-yellow-500 focus:outline-none"
                                        >
                                            <option value="">All Priority</option>
                                            <option value="low">Low</option>
                                            <option value="medium">Medium</option>
                                            <option value="high">High</option>
                                            <option value="urgent">Urgent</option>
                                        </select>
                                    </div>
                                </div>

                                {/* Contact Analytics */}
                                {contactStats.length > 0 && (
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                        {contactStats.map((stat, i) => (
                                            <div key={i} className="bg-black/40 rounded-[32px] p-6 border border-white/5">
                                                <h4 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-2">
                                                    {stat._id.replace('_', ' ')}
                                                </h4>
                                                <p className="text-3xl font-black italic">{stat.count}</p>
                                                <p className="text-xs text-gray-500 mt-2">
                                                    Avg Response: {stat.avgResponseTime ? Math.round(stat.avgResponseTime / (1000 * 60 * 60)) + 'h' : 'N/A'}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {/* Contacts Table */}
                                <div className="rounded-[40px] border border-white/5 overflow-hidden bg-black/40">
                                    <table className="w-full text-left">
                                        <thead className="bg-white/5 border-b border-white/5">
                                            <tr>
                                                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">Contact</th>
                                                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">Category</th>
                                                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">Priority</th>
                                                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">Status</th>
                                                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">Date</th>
                                                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 text-right">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-white/5">
                                            {contactsLoading ? (
                                                <tr><td colSpan="6" className="px-8 py-10 text-center text-gray-500 text-sm italic font-medium">
                                                    <div className="flex items-center justify-center gap-2">
                                                        <div className="w-4 h-4 border-2 border-yellow-500 border-t-transparent rounded-full animate-spin" />
                                                        Loading contacts...
                                                    </div>
                                                </td></tr>
                                            ) : contacts.length === 0 ? (
                                                <tr><td colSpan="6" className="px-8 py-10 text-center text-gray-500 text-sm italic font-medium">No contacts found.</td></tr>
                                            ) : contacts.map((contact) => (
                                                <tr key={contact._id} className="hover:bg-white/5 transition-colors group">
                                                    <td className="px-8 py-6">
                                                        <div>
                                                            <p className="font-bold text-sm tracking-tight mb-1">{contact.name}</p>
                                                            <p className="text-[10px] text-gray-400 font-medium">{contact.email}</p>
                                                            <p className="text-[10px] text-gray-500 font-medium mt-1 line-clamp-2">{contact.subject}</p>
                                                        </div>
                                                    </td>
                                                    <td className="px-8 py-6">
                                                        <span className={`text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full border ${
                                                            contact.category === 'prayer_request' ? 'bg-purple-500/10 text-purple-500 border-purple-500/20' :
                                                            contact.category === 'feedback' ? 'bg-blue-500/10 text-blue-500 border-blue-500/20' :
                                                            contact.category === 'support' ? 'bg-orange-500/10 text-orange-500 border-orange-500/20' :
                                                            contact.category === 'partnership' ? 'bg-green-500/10 text-green-500 border-green-500/20' :
                                                            'bg-gray-500/10 text-gray-500 border-gray-500/20'
                                                        }`}>
                                                            {contact.category.replace('_', ' ')}
                                                        </span>
                                                    </td>
                                                    <td className="px-8 py-6">
                                                        <span className={`text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full border ${
                                                            contact.priority === 'urgent' ? 'bg-red-500/10 text-red-500 border-red-500/20' :
                                                            contact.priority === 'high' ? 'bg-orange-500/10 text-orange-500 border-orange-500/20' :
                                                            contact.priority === 'medium' ? 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20' :
                                                            'bg-green-500/10 text-green-500 border-green-500/20'
                                                        }`}>
                                                            {contact.priority}
                                                        </span>
                                                    </td>
                                                    <td className="px-8 py-6">
                                                        <span className={`text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full border ${
                                                            contact.status === 'new' ? 'bg-blue-500/10 text-blue-500 border-blue-500/20' :
                                                            contact.status === 'read' ? 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20' :
                                                            contact.status === 'responded' ? 'bg-green-500/10 text-green-500 border-green-500/20' :
                                                            'bg-gray-500/10 text-gray-500 border-gray-500/20'
                                                        }`}>
                                                            {contact.status}
                                                        </span>
                                                    </td>
                                                    <td className="px-8 py-6 text-xs font-medium text-gray-500">
                                                        {new Date(contact.createdAt).toLocaleDateString()}
                                                    </td>
                                                    <td className="px-8 py-6 text-right">
                                                        <div className="flex items-center justify-end gap-2">
                                                            <button
                                                                title="View & Respond"
                                                                onClick={() => {
                                                                    setSelectedContact(contact);
                                                                    setShowResponseModal(true);
                                                                }}
                                                                className="p-2 border border-blue-500/20 text-blue-500 hover:bg-blue-500/10 rounded-xl transition-all"
                                                            >
                                                                <Eye className="w-4 h-4" />
                                                            </button>
                                                            {contact.status !== 'responded' && (
                                                                <button
                                                                    title="Mark as Responded"
                                                                    onClick={() => updateContactStatus(contact._id, { status: 'responded' })}
                                                                    className="p-2 border border-green-500/20 text-green-500 hover:bg-green-500/10 rounded-xl transition-all"
                                                                >
                                                                    <Check className="w-4 h-4" />
                                                                </button>
                                                            )}
                                                            <button
                                                                title="Delete"
                                                                onClick={() => deleteContact(contact._id)}
                                                                className="p-2 border border-red-500/20 text-red-500 hover:bg-red-500/10 rounded-xl transition-all"
                                                            >
                                                                <Trash2 className="w-4 h-4" />
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>

                                {/* Pagination */}
                                {pagination.pages > 1 && (
                                    <div className="flex items-center justify-center gap-4">
                                        <button
                                            onClick={() => setPagination({ ...pagination, page: Math.max(1, pagination.page - 1) })}
                                            disabled={pagination.page === 1}
                                            className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white disabled:opacity-50"
                                        >
                                            Previous
                                        </button>
                                        <span className="text-sm text-gray-400">
                                            Page {pagination.page} of {pagination.pages}
                                        </span>
                                        <button
                                            onClick={() => setPagination({ ...pagination, page: Math.min(pagination.pages, pagination.page + 1) })}
                                            disabled={pagination.page === pagination.pages}
                                            className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white disabled:opacity-50"
                                        >
                                            Next
                                        </button>
                                    </div>
                                )}
                            </div>
                            </>
                        )}

                        {/* Response Modal */}
                        <AnimatePresence>
                            {showResponseModal && selectedContact && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6"
                                    onClick={() => setShowResponseModal(false)}
                                >
                                    <motion.div
                                        initial={{ scale: 0.95, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        exit={{ scale: 0.95, opacity: 0 }}
                                        className="bg-black/90 border border-white/10 rounded-[40px] p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        <div className="flex items-center justify-between mb-6">
                                            <h3 className="text-2xl font-black italic uppercase tracking-tight">Respond to Contact</h3>
                                            <button
                                                onClick={() => setShowResponseModal(false)}
                                                className="p-2 hover:bg-white/10 rounded-xl transition-all"
                                            >
                                                <XIcon className="w-5 h-5" />
                                            </button>
                                        </div>

                                        <div className="space-y-6">
                                            <div className="bg-white/5 rounded-xl p-4">
                                                <h4 className="text-sm font-bold text-yellow-500 mb-2">Original Message</h4>
                                                <p className="text-sm text-gray-300 mb-2"><strong>From:</strong> {selectedContact.name} ({selectedContact.email})</p>
                                                <p className="text-sm text-gray-300 mb-2"><strong>Subject:</strong> {selectedContact.subject}</p>
                                                <p className="text-sm text-gray-300">{selectedContact.message}</p>
                                            </div>

                                            <div>
                                                <label className="block text-sm font-bold tracking-widest uppercase mb-2 text-gray-400">Your Response</label>
                                                <textarea
                                                    value={responseText}
                                                    onChange={(e) => setResponseText(e.target.value)}
                                                    rows={6}
                                                    className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white placeholder-gray-500 focus:border-yellow-500 focus:outline-none resize-none"
                                                    placeholder="Type your response here..."
                                                />
                                            </div>

                                            <div className="flex items-center gap-3">
                                                <input
                                                    type="checkbox"
                                                    id="sendEmail"
                                                    checked={sendEmail}
                                                    onChange={(e) => setSendEmail(e.target.checked)}
                                                    className="w-4 h-4 rounded border-white/10 bg-white/5 text-yellow-500 focus:ring-yellow-500"
                                                />
                                                <label htmlFor="sendEmail" className="text-sm text-gray-300">
                                                    Send response via email
                                                </label>
                                            </div>

                                            <div className="flex items-center gap-4">
                                                <button
                                                    onClick={sendContactResponse}
                                                    disabled={!responseText.trim()}
                                                    className="flex-1 py-3 bg-yellow-500 hover:bg-yellow-600 text-black font-black italic uppercase text-sm tracking-[0.2em] rounded-xl transition-all disabled:opacity-50"
                                                >
                                                    Send Response
                                                </button>
                                                <button
                                                    onClick={() => setShowResponseModal(false)}
                                                    className="px-6 py-3 bg-white/5 hover:bg-white/10 text-white font-black uppercase text-sm tracking-widest rounded-xl transition-all"
                                                >
                                                    Cancel
                                                </button>
                                            </div>
                                        </div>
                                    </motion.div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                        {activeTab === 'testimonies' && (
                            <div className="space-y-6">
                                <div className="flex items-center justify-between">
                                    <div className="space-y-1">
                                        <h3 className="text-2xl font-black italic uppercase tracking-tight">Manage Testimonies</h3>
                                        <p className="text-xs text-gray-500 font-medium">Review, approve, or reject user testimonies.</p>
                                    </div>
                                </div>

                                <div className="rounded-[40px] border border-white/5 overflow-hidden bg-black/40">
                                    <table className="w-full text-left">
                                        <thead className="bg-white/5 border-b border-white/5">
                                            <tr>
                                                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 w-1/3">Content</th>
                                                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">Author</th>
                                                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">Status</th>
                                                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 text-right">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-white/5">
                                            {testimonies.length === 0 ? (
                                                <tr><td colSpan="4" className="px-8 py-10 text-center text-gray-500 text-sm italic font-medium">No testimonies found.</td></tr>
                                            ) : testimonies.map((testimony) => (
                                                <tr key={testimony._id} className="hover:bg-white/5 transition-colors group">
                                                    <td className="px-8 py-6">
                                                        <div 
                                                            onClick={() => navigate(`/testimony/${testimony._id}`)}
                                                            className="cursor-pointer"
                                                        >
                                                            <p className="font-bold text-sm tracking-tight mb-1">{testimony.title}</p>
                                                            <p className="text-[10px] text-gray-400 font-medium line-clamp-2 leading-relaxed">{testimony.content}</p>
                                                        </div>
                                                    </td>
                                                    <td className="px-8 py-6">
                                                        <div className="flex items-center gap-3">
                                                            <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center overflow-hidden">
                                                                {testimony.author?.profileImageUrl ? (
                                                                    <img src={testimony.author.profileImageUrl} alt="Author" className="w-full h-full object-cover" />
                                                                ) : (
                                                                    <User className="w-4 h-4 text-indigo-400" />
                                                                )}
                                                            </div>
                                                            <div>
                                                                <p className="text-xs font-bold">{testimony.isAnonymous ? "ግለሰብ (Anonymous)" : `${testimony.author?.firstName || 'Unknown'} ${testimony.author?.lastName || ''}`}</p>
                                                                <p className="text-[9px] text-gray-500 uppercase tracking-widest">{testimony.category}</p>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="px-8 py-6">
                                                        <span className={`text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full border ${testimony.status === 'pending' ? 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20' :
                                                            testimony.status === 'approved' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' :
                                                                'bg-red-500/10 text-red-500 border-red-500/20'
                                                            }`}>
                                                            {testimony.status}
                                                        </span>
                                                    </td>
                                                    <td className="px-8 py-6 text-right">
                                                        <div className="flex items-center justify-end gap-2">
                                                            {testimony.status !== 'approved' && (
                                                                <button
                                                                    title="Approve"
                                                                    onClick={() => updateTestimonyStatus(testimony._id, 'approved')}
                                                                    className="p-2 border border-emerald-500/20 text-emerald-500 hover:bg-emerald-500/10 rounded-xl transition-all"
                                                                >
                                                                    <Check className="w-4 h-4" />
                                                                </button>
                                                            )}
                                                            {testimony.status !== 'rejected' && (
                                                                <button
                                                                    title="Reject"
                                                                    onClick={() => updateTestimonyStatus(testimony._id, 'rejected')}
                                                                    className="p-2 border border-orange-500/20 text-orange-500 hover:bg-orange-500/10 rounded-xl transition-all"
                                                                >
                                                                    <XIcon className="w-4 h-4" />
                                                                </button>
                                                            )}
                                                            <button
                                                                title="Delete"
                                                                onClick={() => deleteTestimony(testimony._id)}
                                                                className="p-2 border border-red-500/20 text-red-500 hover:bg-red-500/10 rounded-xl transition-all"
                                                            >
                                                                <Trash2 className="w-4 h-4" />
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}

                        {/* Additional tabs would be implemented here */}
                        {activeTab !== 'overview' && activeTab !== 'testimonies' && (
                            <div className="min-h-[400px] flex flex-col items-center justify-center text-center space-y-6">
                                <Activity className="w-16 h-16 text-yellow-500/20 animate-pulse" />
                                <div className="space-y-2">
                                    <h3 className="text-2xl font-black italic uppercase tracking-tight text-gray-400">Section Under Encryption</h3>
                                    <p className="max-w-md text-sm text-gray-600 font-medium">This module is currently establishing a secure handshake with the primary database. Access will be granted shortly.</p>
                                </div>
                            </div>
                        )}

                    </div>
                </main>
            </div>
        </div>
    );
};

export default Dashboard;
