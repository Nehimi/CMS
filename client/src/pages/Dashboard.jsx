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
    const [members, setMembers] = useState([]);
    const [membersLoading, setMembersLoading] = useState(false);
    const [memberFilters, setMemberFilters] = useState({
        search: '',
        role: '',
        isActive: ''
    });
    const [memberPagination, setMemberPagination] = useState({
        page: 1,
        limit: 10,
        total: 0,
        pages: 0
    });
    const [loading, setLoading] = useState(true);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [selectedContact, setSelectedContact] = useState(null);
    const [selectedContacts, setSelectedContacts] = useState([]);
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
        if (activeTab === 'members') {
            fetchMembers();
        }
    }, [activeTab, pagination.page, filters, memberPagination.page, memberFilters]);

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
            const res = await fetch(`${API_BASE}/api/contacts/${id}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            
            const data = await res.json();
            if (res.ok && data.success) {
                // Remove from local state immediately
                setContacts(prevContacts => prevContacts.filter(c => c._id !== id));
            }
        } catch (err) {
            console.error('Delete error:', err);
        }
    };

    const markContactsAsSeen = async () => {
        if (selectedContacts.length === 0) {
            alert('Please select contacts to mark as seen');
            return;
        }
        
        try {
            const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';
            const response = await fetch(`${API_BASE}/api/contacts/mark-seen`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ contactIds: selectedContacts })
            });
            
            if (response.ok) {
                setSelectedContacts([]);
                fetchContacts();
            }
        } catch (error) {
            console.error('Mark as seen error:', error);
        }
    };

    // Member management functions
    const fetchMembers = async () => {
        setMembersLoading(true);
        try {
            const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';
            
            // Only include filters that have values
            const filters = {};
            if (memberFilters.search) filters.search = memberFilters.search;
            if (memberFilters.role) filters.role = memberFilters.role;
            if (memberFilters.isActive !== '') filters.isActive = memberFilters.isActive;
            
            const queryParams = new URLSearchParams({
                page: memberPagination.page,
                limit: memberPagination.limit,
                ...filters
            });
            
            const token = await getToken();
            const res = await fetch(`${API_BASE}/api/users?${queryParams}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    ...(token && { 'Authorization': `Bearer ${token}` })
                }
            });
            
            const data = await res.json();
            if (data.success) {
                setMembers(data.data);
                setMemberPagination(prev => ({
                    ...prev,
                    total: data.pagination.total,
                    pages: data.pagination.pages
                }));
            }
        } catch (err) {
            console.error('Failed to fetch members:', err);
        } finally {
            setMembersLoading(false);
        }
    };

    const updateMemberRole = async (memberId, updates) => {
        try {
            const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';
            const token = await getToken();
            const res = await fetch(`${API_BASE}/api/users/${memberId}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                    ...(token && { 'Authorization': `Bearer ${token}` })
                },
                body: JSON.stringify(updates)
            });
            
            const data = await res.json();
            if (data.success) {
                setMembers(prev => 
                    prev.map(member => 
                        member._id === memberId ? data.data : member
                    )
                );
            }
        } catch (err) {
            console.error('Failed to update member:', err);
        }
    };

    const deleteMember = async (memberId) => {
        if (!window.confirm("Are you sure you want to delete this member?")) return;
        
        try {
            const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';
            const token = await getToken();
            const res = await fetch(`${API_BASE}/api/users/${memberId}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                    ...(token && { 'Authorization': `Bearer ${token}` })
                }
            });
            
            const data = await res.json();
            if (data.success) {
                setMembers(prev => prev.filter(member => member._id !== memberId));
            }
        } catch (err) {
            console.error('Failed to delete member:', err);
        }
    };

    const toggleContactSelection = (contactId) => {
        setSelectedContacts(prev => 
            prev.includes(contactId) 
                ? prev.filter(id => id !== contactId)
                : [...prev, contactId]
        );
    };

    const markSingleContactAsSeen = async (contactId) => {
        try {
            const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';
            const response = await fetch(`${API_BASE}/api/contacts/mark-seen`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ contactIds: [contactId] })
            });
            
            const data = await response.json();
            
            if (response.ok && data.success) {
                // Update local state immediately for better UX
                setContacts(prevContacts => 
                    prevContacts.map(contact => 
                        contact._id === contactId 
                            ? { ...contact, status: 'read' }
                            : contact
                    )
                );
                // Also refresh to ensure consistency
                fetchContacts();
            }
        } catch (error) {
            console.error('Mark as seen error:', error);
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
                        <p className="text-xs font-bold uppercase tracking-wide text-gray-400 px-4">Management</p>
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
                                        <span className="font-semibold tracking-normal">{item.label}</span>
                                    </div>
                                    {item.count > 0 && (
                                        <span className={`px-2 py-1 rounded-full text-xs font-bold ${activeTab === item.id ? 'bg-black text-yellow-500' : 'bg-yellow-500 text-black'
                                            }`}>
                                            {item.count}
                                        </span>
                                    )}
                                </button>
                            ))}
                        </nav>
                    </div>

                                    </aside>

                {/* --- Main Content --- */}
                <main className="flex-1 overflow-y-auto no-scrollbar p-8 md:p-12">
                    <div className="max-w-7xl mx-auto space-y-12 pb-24">

                        {/* Header Area */}
                        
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
                                                <p className="text-xs font-bold uppercase tracking-wide text-gray-400">{card.label}</p>
                                                <h3 className="text-4xl font-bold tracking-tight">{card.value}</h3>
                                                <div className="flex items-center gap-2 text-sm font-semibold text-yellow-500">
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
                                            <h3 className="text-xl font-bold uppercase tracking-normal">Recent Activity Stream</h3>
                                            <p className="text-sm text-gray-400">Real-time update from core data nodes.</p>
                                        </div>
                                        <button className="px-4 py-2 rounded-lg bg-white/5 border border-white/5 text-xs font-bold uppercase tracking-wide hover:bg-white/10 transition-all">
                                            View Archive
                                        </button>
                                    </div>

                                    <div className="rounded-[40px] border border-white/5 overflow-hidden bg-black/40">
                                        <table className="w-full text-left">
                                            <thead className="bg-white/5 border-b border-white/5">
                                                <tr>
                                                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wide text-gray-400">Event Signature</th>
                                                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wide text-gray-400">Entity</th>
                                                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wide text-gray-400">Status</th>
                                                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wide text-gray-400">Time</th>
                                                    <th className="px-8 py-6"></th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-white/5">
                                                {[1, 2, 3, 4].map((_, i) => (
                                                    <tr key={i} className="hover:bg-white/5 transition-colors group">
                                                        <td className="px-6 py-4">
                                                            <div className="flex items-center gap-3">
                                                                <div className="w-8 h-8 rounded-lg bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center">
                                                                    <Layers className="w-4 h-4 text-yellow-500" />
                                                                </div>
                                                                <div>
                                                                    <p className="font-semibold text-sm">System Integrity Check</p>
                                                                    <p className="text-xs text-gray-400">Node: Alpha-Core-01</p>
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td className="px-6 py-4">
                                                            <span className="text-xs font-bold uppercase tracking-wide text-gray-300 bg-white/5 px-2 py-1 rounded-full border border-white/5">Core-Sys</span>
                                                        </td>
                                                        <td className="px-6 py-4">
                                                            <div className="flex items-center gap-2 text-emerald-400">
                                                                <CheckCircle2 className="w-4 h-4" />
                                                                <span className="text-xs font-bold uppercase tracking-wide">Active</span>
                                                            </div>
                                                        </td>
                                                        <td className="px-6 py-4 text-sm text-gray-400">
                                                            2 min ago
                                                        </td>
                                                        <td className="px-6 py-4 text-center">
                                                            <button className="p-2 opacity-0 group-hover:opacity-100 transition-all hover:bg-white/10 rounded-lg">
                                                                <ArrowUpRight className="w-4 h-4" />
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

                        {/* --- Contacts/Interactions Tab --- */}
                        {activeTab === 'contacts' && (
                            <div className="space-y-6">
                                <div className="flex items-center justify-between">
                                    <div className="space-y-1">
                                        <h3 className="text-xl font-bold uppercase tracking-normal">Manage Interactions</h3>
                                        <p className="text-sm text-gray-400">Review and respond to contact submissions.</p>
                                    </div>
                                </div>

    

                                {/* Modern Contacts Grid */}
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {contactsLoading ? (
                                        <div className="col-span-full flex items-center justify-center py-20">
                                            <div className="relative">
                                                <div className="w-12 h-12 border-2 border-yellow-500/30 border-t-yellow-500 rounded-full animate-spin"></div>
                                                <div className="absolute inset-0 w-12 h-12 border-2 border-transparent border-t-yellow-500/20 rounded-full animate-spin animation-delay-150"></div>
                                            </div>
                                            <span className="ml-4 text-gray-400 font-medium">Loading contacts...</span>
                                        </div>
                                    ) : contacts.length === 0 ? (
                                        <div className="col-span-full text-center py-20">
                                            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gray-800/50 flex items-center justify-center">
                                                <span className="text-3xl opacity-30">📭</span>
                                            </div>
                                            <div className="text-gray-500 font-medium">No contacts found</div>
                                            <div className="text-gray-600 text-sm mt-1">No prayer requests or messages yet</div>
                                        </div>
                                    ) : contacts.map((contact, index) => (
                                        <div key={contact._id || index} className="group relative">
                                            {/* Glow Effect */}
                                            <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/10 to-blue-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"></div>
                                            
                                            {/* Card Content */}
                                            <div className="relative bg-gradient-to-br from-gray-900/80 via-gray-800/60 to-gray-900/80 backdrop-blur-sm rounded-2xl border border-gray-800/50 p-6 hover:border-yellow-500/30 transition-all duration-300 hover:shadow-2xl hover:shadow-yellow-500/20 transform hover:-translate-y-1">
                                                {/* Status Badge */}
                                                <div className="absolute top-4 right-4">
                                            <span className={`text-xs font-bold px-2 py-1 rounded-full border backdrop-blur-sm ${
                                                        contact.status === 'new' ? 'bg-gradient-to-r from-blue-500/30 to-blue-600/30 text-blue-300 border-blue-400/30 shadow-blue-500/20' :
                                                        contact.status === 'read' ? 'bg-gradient-to-r from-gray-500/30 to-gray-600/30 text-gray-300 border-gray-400/30' :
                                                        contact.status === 'responded' ? 'bg-gradient-to-r from-green-500/30 to-green-600/30 text-green-300 border-green-400/30 shadow-green-500/20' :
                                                        'bg-gradient-to-r from-purple-500/30 to-purple-600/30 text-purple-300 border-purple-400/30 shadow-purple-500/20'
                                                    }`}>
                                                        {contact.status === 'new' ? '🔔 New' :
                                                         contact.status === 'read' ? '📖 Read' :
                                                         contact.status === 'responded' ? '✅ Responded' :
                                                         '📁 Archived'}
                                                    </span>
                                                </div>

                                                {/* Header */}
                                                <div className="mb-4">
                                                    <div className="flex items-center mb-2">
                                                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 flex items-center justify-center mr-3">
                                                            <span className="text-lg">👤</span>
                                                        </div>
                                                        <div className="flex-1">
                                                            <h4 className="font-bold text-white text-base">{contact.name || 'Unknown'}</h4>
                                                            <div className="text-xs text-gray-400">Contact</div>
                                                        </div>
                                                    </div>
                                                    <p className="text-gray-300 text-sm leading-relaxed line-clamp-2" title={contact.subject || 'No subject'}>
                                                        {contact.subject?.length > 60 ? `${contact.subject.substring(0, 60)}...` : (contact.subject || 'No subject')}
                                                    </p>
                                                </div>

                                                {/* Contact Info */}
                                                <div className="space-y-3 mb-6">
                                                    <div className="flex items-center text-gray-400 text-sm">
                                                        <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center mr-3">
                                                            <span className="text-xs">📧</span>
                                                        </div>
                                                        <div className="flex-1">
                                                                <div className="text-xs text-gray-400">Email</div>
                                                            <div className="text-gray-300 truncate">{contact.email || 'No email'}</div>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center text-gray-400 text-sm">
                                                        <div className="w-8 h-8 rounded-lg bg-green-500/10 flex items-center justify-center mr-3">
                                                            <span className="text-xs">📱</span>
                                                        </div>
                                                        <div className="flex-1">
                                                            <div className="text-xs text-gray-400">Phone</div>
                                                            <div className="text-gray-300">{contact.phone || 'No phone'}</div>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center text-gray-400 text-sm">
                                                        <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center mr-3">
                                                            <span className="text-xs">📅</span>
                                                        </div>
                                                        <div className="flex-1">
                                                            <div className="text-xs text-gray-400">Date</div>
                                                            <div className="text-gray-300">{contact.createdAt ? new Date(contact.createdAt).toLocaleDateString() : 'No date'}</div>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Actions */}
                                                <div className="flex items-center gap-2 pt-4 border-t border-gray-700/50">
                                                    <button
                                                        onClick={() => {
                                                            setSelectedContact(contact);
                                                            setShowResponseModal(true);
                                                        }}
                                                        className="flex-1 bg-gradient-to-r from-blue-500/20 to-blue-600/20 hover:from-blue-500/30 hover:to-blue-600/30 text-blue-300 py-2.5 px-4 rounded-xl text-sm font-semibold transition-all duration-200 border border-blue-400/20 hover:border-blue-400/40"
                                                    >
                                                        👁 View Details
                                                    </button>
                                                    {contact.status === 'new' && (
                                                        <button
                                                            onClick={() => markSingleContactAsSeen(contact._id)}
                                                            className="flex-1 bg-gradient-to-r from-green-500/20 to-green-600/20 hover:from-green-500/30 hover:to-green-600/30 text-green-300 py-2.5 px-4 rounded-xl text-sm font-semibold transition-all duration-200 border border-green-400/20 hover:border-green-400/40"
                                                        >
                                                            Mark Read
                                                        </button>
                                                    )}
                                                    <button
                                                        onClick={() => deleteContact(contact._id)}
                                                        className="bg-gradient-to-r from-red-500/20 to-red-600/20 hover:from-red-500/30 hover:to-red-600/30 text-red-300 py-2.5 px-4 rounded-xl text-sm font-semibold transition-all duration-200 border border-red-400/20 hover:border-red-400/40"
                                                    >
                                                        🗑
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* --- Testimonies Tab --- */}
                        {activeTab === 'testimonies' && (
                            <div className="space-y-6">
                                <div className="flex items-center justify-between">
                                    <div className="space-y-1">
                                        <h3 className="text-xl font-bold uppercase tracking-normal">Manage Testimonies</h3>
                                        <p className="text-sm text-gray-400">Review, approve, or reject user testimonies.</p>
                                    </div>
                                </div>

                                <div className="rounded-[40px] border border-white/5 overflow-hidden bg-black/40">
                                    <table className="w-full text-left">
                                        <thead className="bg-white/5 border-b border-white/5">
                                            <tr>
                                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wide text-gray-400 w-1/3">Content</th>
                                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wide text-gray-400">Author</th>
                                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wide text-gray-400">Status</th>
                                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wide text-gray-400 text-right">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-white/5">
                                            {testimonies.length === 0 ? (
                                                <tr><td colSpan="4" className="px-6 py-8 text-center text-gray-400 text-sm italic">No testimonies found.</td></tr>
                                            ) : testimonies.map((testimony) => (
                                                <tr key={testimony._id} className="hover:bg-white/5 transition-colors group">
                                                    <td className="px-6 py-4">
                                                        <div>
                                                            <p className="font-semibold text-sm mb-1">{testimony.title}</p>
                                                            <p className="text-xs text-gray-300 leading-relaxed">{testimony.content}</p>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <div className="flex items-center gap-3">
                                                            <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center overflow-hidden">
                                                                {testimony.author?.profileImageUrl ? (
                                                                    <img src={testimony.author.profileImageUrl} alt="Author" className="w-full h-full object-cover" />
                                                                ) : (
                                                                    <User className="w-4 h-4 text-indigo-400" />
                                                                )}
                                                            </div>
                                                            <div>
                                                                <p className="text-sm font-semibold">{testimony.isAnonymous ? "Anonymous" : `${testimony.author?.firstName || 'Unknown'} ${testimony.author?.lastName || ''}`}</p>
                                                                <p className="text-xs text-gray-400 uppercase tracking-wide">{testimony.category}</p>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <span className={`text-xs font-bold uppercase tracking-wide px-2 py-1 rounded-full border ${testimony.status === 'pending' ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20' :
                                                            testimony.status === 'approved' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                                                                'bg-red-500/10 text-red-400 border-red-500/20'
                                                            }`}>
                                                            {testimony.status}
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4 text-center">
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

                        {/* --- Members Tab --- */}
                        {activeTab === 'members' && (
                            <div className="space-y-8">
                                
                                {/* Advanced Filters */}
                                <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-6">
                                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
                                        <div className="relative">
                                            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-purple-400">
                                                <span className="text-sm">🔍</span>
                                            </div>
                                            <input
                                                type="text"
                                                placeholder="Search members by name or email..."
                                                value={memberFilters.search}
                                                onChange={(e) => setMemberFilters(prev => ({ ...prev, search: e.target.value }))}
                                                        className="flex-1 bg-gray-800/50 border border-gray-700/50 rounded-xl pl-10 pr-4 py-3 text-white placeholder-gray-400 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all"
                                            />
                                        </div>
                                        
                                        <div className="relative">
                                            <div className="relative">
                                                <select
                                                    value={memberFilters.role}
                                                    onChange={(e) => setMemberFilters(prev => ({ ...prev, role: e.target.value }))}
                                                    className="w-full bg-gradient-to-br from-gray-800/60 to-gray-700/40 border border-gray-600/50 rounded-xl px-4 py-3 text-white focus:border-purple-500 focus:outline-none appearance-none cursor-pointer backdrop-blur-sm transition-all duration-200 hover:border-purple-400/60"
                                                >
                                                    <option value="" className="text-purple-300">🎭 All Roles</option>
                                                    <option value="member" className="text-gray-300">👤 Member</option>
                                                    <option value="editor" className="text-blue-300">✏️ Editor</option>
                                                    <option value="admin" className="text-red-300">👑 Admin</option>
                                                    <option value="pastore" className="text-yellow-300">🎤 pastore</option>
                                                    <option value="singeer" className="text-green-300">🎤 singeer</option>
                                                    <option value="choir" className="text-pink-300">🎤 choir</option>
                                                </select>
                                                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                                                    <svg className="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7 7" />
                                                    </svg>
                                                </div>
                                            </div>
                                        </div>
                                        
                                        <div className="relative">
                                            <select
                                                value={memberFilters.isActive}
                                                onChange={(e) => setMemberFilters(prev => ({ ...prev, isActive: e.target.value }))}
                                                className="w-full bg-gray-800/50 border border-gray-700/50 rounded-xl px-4 py-3 text-white focus:border-purple-500 focus:outline-none appearance-none cursor-pointer"
                                            >
                                                <option value="">⚡ All Status</option>
                                                <option value="true">✅ Active</option>
                                                <option value="false">❌ Inactive</option>
                                            </select>
                                        </div>
                                        
                                        <button
                                            onClick={fetchMembers}
                                            className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-3 px-6 rounded-xl transition-all duration-200 shadow-lg shadow-purple-500/20 hover:shadow-purple-500/30"
                                        >
                                            <span className="flex items-center justify-center gap-2">
                                                <span>🔍</span>
                                                <span>Search</span>
                                            </span>
                                        </button>
                                    </div>
                                </div>

                                {/* Members Showcase */}
                                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                                    {membersLoading ? (
                                        <div className="col-span-full flex flex-col items-center justify-center py-32">
                                            <div className="relative">
                                                <div className="w-16 h-16 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin"></div>
                                                <div className="absolute inset-0 w-16 h-16 border-4 border-transparent border-t-purple-500/20 rounded-full animate-spin animation-delay-150"></div>
                                            </div>
                                            <span className="mt-6 text-purple-300 font-medium">Loading amazing members...</span>
                                        </div>
                                    ) : members.length === 0 ? (
                                        <div className="col-span-full flex flex-col items-center justify-center py-32">
                                            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-purple-500/20 to-pink-600/20 flex items-center justify-center">
                                                <span className="text-4xl opacity-50">👥</span>
                                            </div>
                                            <div className="text-purple-300 font-medium text-lg">No members found</div>
                                            <div className="text-gray-500 text-sm mt-2">Try adjusting your search filters</div>
                                        </div>
                                    ) : members.map((member, index) => (
                                        <div key={member._id || index} className="group relative">
                                            {/* Glow Effect */}
                                            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-purple-500/10 rounded-3xl opacity-0 group-hover:opacity-50 transition-all duration-400 blur-xl transform scale-105"></div>
                                            
                                            {/* Card */}
                                            <div className="relative bg-gradient-to-br from-gray-900/90 via-purple-900/20 to-gray-900/90 backdrop-blur-xl rounded-3xl border border-purple-500/20 p-8 hover:border-purple-400/30 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20 transform hover:-translate-y-1">

                                                {/* Profile Section */}
                                                <div className="mb-6">
                                                    <div className="flex items-start gap-4 mb-6">
                                                        <div className="relative flex-shrink-0">
                                                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 via-pink-500/15 to-purple-600/20 flex items-center justify-center backdrop-blur-sm border border-purple-500/20">
                                                                <span className="text-2xl">👤</span>
                                                            </div>
                                                            <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full border-3 border-gray-900 transition-all duration-300 ${
                                                                member.isActive 
                                                                    ? 'bg-gradient-to-br from-emerald-400 to-emerald-600 shadow-lg shadow-emerald-500/50' 
                                                                    : 'bg-gradient-to-br from-red-400 to-red-600 shadow-lg shadow-red-500/50'
                                                            }`}>
                                                                {member.isActive && (
                                                                    <div className="absolute inset-1 bg-emerald-300 rounded-full animate-pulse"></div>
                                                                )}
                                                            </div>
                                                        </div>
                                                        <div className="flex-1 min-w-0">
                                                            <h4 className="font-bold text-white text-lg mb-2 leading-tight">
                                                                {member.firstName || 'Unknown'} {member.lastName || ''}
                                                            </h4>
                                                            <div className="flex items-center gap-3 mb-3">
                                                                <div className="h-px bg-gradient-to-r from-purple-500/50 to-transparent flex-1"></div>
                                                                <span className="text-xs text-gray-400 font-medium tracking-wide uppercase">Team Member</span>
                                                                <div className="h-px bg-gradient-to-l from-purple-500/50 to-transparent flex-1"></div>
                                                            </div>
                                                            <div className="flex items-center gap-2">
                                                                <span className={`text-sm font-bold px-3 py-1.5 rounded-xl border backdrop-blur-sm transition-all duration-300 ${
                                                                    member.role === 'admin' ? 'bg-gradient-to-r from-red-500/30 to-red-600/30 text-red-300 border-red-400/30 shadow-red-500/20' :
                                                                    member.role === 'editor' ? 'bg-gradient-to-r from-blue-500/30 to-blue-600/30 text-blue-300 border-blue-400/30 shadow-blue-500/20' :
                                                                    'bg-gradient-to-r from-gray-500/30 to-gray-600/30 text-gray-300 border-gray-400/30 shadow-gray-500/20'
                                                                }`}>
                                                                    {member.role === 'admin' ? '👑' : member.role === 'editor' ? '✏️' : '👤'} {member.role}
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    
                                                    <div className="space-y-2">
                                                        <div className="flex items-center text-gray-300 text-sm">
                                                            <span className="text-purple-400 mr-3">📧</span>
                                                            <span className="truncate">{member.email}</span>
                                                        </div>
                                                        <div className="flex items-center text-gray-400 text-sm">
                                                            <span className="text-purple-400 mr-3">📅</span>
                                                            <span>Joined {new Date(member.createdAt).toLocaleDateString()}</span>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Action Panel */}
                                                <div className="space-y-3">
                                                    {/* Role Selector */}
                                                    <div>
                                                        <select
                                                            value={member.role}
                                                            onChange={(e) => updateMemberRole(member._id, { role: e.target.value })}
                                                            className="w-full bg-gray-800/50 border border-gray-700/50 rounded-xl px-4 py-3 text-sm text-white focus:border-purple-500 focus:outline-none appearance-none cursor-pointer"
                                                        >
                                                            <option value="member">👤 Member</option>
                                                            <option value="editor">✏️ Editor</option>
                                                            <option value="admin">👑 Admin</option>
                                                        </select>
                                                    </div>
                                                    
                                                    {/* Compact Actions */}
                                                    <div className="flex items-center gap-2">
                                                        <button
                                                            onClick={() => updateMemberRole(member._id, { isActive: !member.isActive })}
                                                            className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 ${
                                                                member.isActive 
                                                                    ? 'bg-gradient-to-r from-red-500/20 to-red-600/20 hover:from-red-500/30 hover:to-red-600/30 text-red-400 border border-red-500/30 hover:border-red-400/40' 
                                                                    : 'bg-gradient-to-r from-emerald-500/20 to-emerald-600/20 hover:from-emerald-500/30 hover:to-emerald-600/30 text-emerald-400 border border-emerald-500/30 hover:border-emerald-400/40'
                                                            }`}
                                                        >
                                                            <span className="flex items-center justify-center gap-2">
                                                                <span className="text-xs">{member.isActive ? 'Deactivate' : 'Activate'}</span>
                                                            </span>
                                                        </button>
                                                        
                                                        <button
                                                            onClick={() => deleteMember(member._id)}
                                                            className="bg-gradient-to-r from-red-500/20 to-red-600/20 hover:from-red-500/30 hover:to-red-600/30 text-red-400 py-2.5 px-4 rounded-xl text-sm font-bold transition-all duration-200 border border-red-500/30 hover:border-red-400/40"
                                                        >
                                                            <span className="flex items-center justify-center gap-2">
                                                                <span>🗑️</span>
                                                                <span className="text-xs">Remove</span>
                                                            </span>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Additional tabs would be implemented here */}
                        {activeTab !== 'overview' && activeTab !== 'testimonies' && activeTab !== 'contacts' && activeTab !== 'members' && (
                            <div className="min-h-[400px] flex flex-col items-center justify-center text-center space-y-6">
                                <Activity className="w-16 h-16 text-yellow-500/20 animate-pulse" />
                                <div className="space-y-2">
                                    <h3 className="text-xl font-bold uppercase tracking-normal text-gray-400">Section Under Encryption</h3>
                                    <p className="max-w-md text-sm text-gray-500">This module is currently establishing a secure handshake with the primary database. Access will be granted shortly.</p>
                                </div>
                            </div>
                        )}

                    </div>
                </main>
            </div>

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
                                <h3 className="text-xl font-bold uppercase tracking-normal">Respond to Contact</h3>
                                <button
                                    onClick={() => setShowResponseModal(false)}
                                    className="p-2 hover:bg-white/10 rounded-xl transition-all"
                                >
                                    <XIcon className="w-5 h-5" />
                                </button>
                            </div>

                            <div className="space-y-6">
                                <div className="bg-white/5 rounded-xl p-4">
                                    <h4 className="text-sm font-bold text-yellow-400 mb-2">Original Message</h4>
                                    <p className="text-sm text-gray-300 mb-2"><strong>From:</strong> {selectedContact.name} ({selectedContact.email})</p>
                                    <p className="text-sm text-gray-300 mb-2"><strong>Subject:</strong> {selectedContact.subject}</p>
                                    <p className="text-sm text-gray-300">{selectedContact.message}</p>
                                </div>

                                <div>
                                    <label className="block text-sm font-bold tracking-wide uppercase mb-2 text-gray-400">Your Response</label>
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
                                    <label htmlFor="sendEmail" className="text-sm text-gray-400">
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
        </div>
    );
};

export default Dashboard;
