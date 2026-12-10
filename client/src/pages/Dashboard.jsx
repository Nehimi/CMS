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
            <div className="min-h-screen bg-gray-50 dark:bg-zinc-950 flex items-center justify-center">
                <div className="w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-zinc-950 text-gray-900 dark:text-white transition-colors">
            <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

            <div className="pt-16 flex min-h-screen">
                {/* Sidebar */}
                <aside className="w-64 border-r border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hidden lg:flex flex-col p-4 shrink-0">
                    <div className="space-y-2">
                        <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 px-3 py-2">Management</p>
                        <nav className="space-y-1">
                            {sidebarItems.map(item => (
                                <button
                                    key={item.id}
                                    onClick={() => setActiveTab(item.id)}
                                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${activeTab === item.id
                                        ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300'
                                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-zinc-800 hover:text-gray-900 dark:hover:text-white'
                                        }`}
                                >
                                    <div className="flex items-center gap-3">
                                        <item.icon className="w-4 h-4" />
                                        <span>{item.label}</span>
                                    </div>
                                    {item.count > 0 && (
                                        <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-indigo-600 text-white">
                                            {item.count}
                                        </span>
                                    )}
                                </button>
                            ))}
                        </nav>
                    </div>
                </aside>

                {/* Main Content */}
                <main className="flex-1 overflow-y-auto p-4 sm:p-8">
                    <div className="max-w-6xl mx-auto space-y-6 pb-16">
                        {/* Mobile Tabs */}
                        <div className="flex lg:hidden items-center gap-2 overflow-x-auto no-scrollbar pb-2 border-b border-gray-200 dark:border-zinc-800">
                            {sidebarItems.map(item => (
                                <button
                                    key={item.id}
                                    onClick={() => setActiveTab(item.id)}
                                    className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${activeTab === item.id
                                        ? 'bg-indigo-600 text-white'
                                        : 'bg-white dark:bg-zinc-900 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-zinc-800'
                                        }`}
                                >
                                    {item.label}
                                </button>
                            ))}
                        </div>

                        {/* Overview Grid */}
                        {activeTab === 'overview' && (
                            <div className="space-y-8">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    {[
                                        { label: "New Testimonies", value: stats?.stats?.pendingTestimonies ?? 0, icon: Heart },
                                        { label: "New Interactions", value: stats?.stats?.newContacts ?? 0, icon: MessageSquare },
                                        { label: "Growth Potential", value: "+12%", icon: TrendingUp },
                                    ].map((card, i) => (
                                        <div
                                            key={i}
                                            className="p-6 rounded-xl bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 shadow-sm flex items-center justify-between"
                                        >
                                            <div>
                                                <p className="text-xs font-medium text-gray-500 dark:text-gray-400">{card.label}</p>
                                                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{card.value}</h3>
                                            </div>
                                            <div className="w-10 h-10 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                                                <card.icon className="w-5 h-5" />
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Recent Activity Table */}
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Activity</h3>
                                            <p className="text-xs text-gray-500 dark:text-gray-400">Latest system updates</p>
                                        </div>
                                        <button className="px-3 py-1.5 rounded-lg bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 text-xs font-medium hover:bg-gray-50 dark:hover:bg-zinc-800">
                                            View Archive
                                        </button>
                                    </div>

                                    <div className="rounded-xl border border-gray-200 dark:border-zinc-800 overflow-x-auto bg-white dark:bg-zinc-900">
                                        <table className="w-full text-left text-sm">
                                            <thead className="bg-gray-50 dark:bg-zinc-950 border-b border-gray-200 dark:border-zinc-800 text-xs text-gray-500 dark:text-gray-400">
                                                <tr>
                                                    <th className="px-5 py-3">Event</th>
                                                    <th className="px-5 py-3">Entity</th>
                                                    <th className="px-5 py-3">Status</th>
                                                    <th className="px-5 py-3">Time</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-gray-100 dark:divide-zinc-800">
                                                {[1, 2, 3, 4].map((_, i) => (
                                                    <tr key={i} className="hover:bg-gray-50 dark:hover:bg-zinc-800/50">
                                                        <td className="px-5 py-3.5 font-medium text-gray-900 dark:text-white">System Integrity Check</td>
                                                        <td className="px-5 py-3.5 text-gray-500 dark:text-gray-400">Core-Sys</td>
                                                        <td className="px-5 py-3.5">
                                                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                                                                <CheckCircle2 className="w-3.5 h-3.5" /> Active
                                                            </span>
                                                        </td>
                                                        <td className="px-5 py-3.5 text-gray-500 dark:text-gray-400">2 min ago</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Contacts/Interactions Tab */}
                        {activeTab === 'contacts' && (
                            <div className="space-y-6">
                                <div>
                                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Manage Interactions</h3>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">Review and respond to contact submissions.</p>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                    {contactsLoading ? (
                                        <div className="col-span-full py-12 text-center text-sm text-gray-500">Loading contacts...</div>
                                    ) : contacts.length === 0 ? (
                                        <div className="col-span-full text-center py-12 bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 text-sm text-gray-500">
                                            No contacts found.
                                        </div>
                                    ) : contacts.map((contact, index) => (
                                        <div key={contact._id || index} className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 p-5 shadow-sm flex flex-col justify-between space-y-4">
                                            <div>
                                                <div className="flex items-start justify-between gap-2 mb-3">
                                                    <div>
                                                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{contact.name || 'Unknown'}</h4>
                                                        <p className="text-xs text-gray-500 dark:text-gray-400">{contact.email || 'No email'}</p>
                                                    </div>
                                                    <span className={`text-xs font-medium px-2 py-0.5 rounded-md ${
                                                        contact.status === 'new' ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300' :
                                                        contact.status === 'responded' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300' :
                                                        'bg-gray-100 text-gray-700 dark:bg-zinc-800 dark:text-gray-300'
                                                    }`}>
                                                        {contact.status || 'new'}
                                                    </span>
                                                </div>
                                                <p className="text-sm text-gray-700 dark:text-gray-300 line-clamp-2 mb-2" title={contact.subject || 'No subject'}>
                                                    {contact.subject || 'No subject'}
                                                </p>
                                                <div className="text-xs text-gray-500 dark:text-gray-400 space-y-1">
                                                    <div>Phone: {contact.phone || 'N/A'}</div>
                                                    <div>Date: {contact.createdAt ? new Date(contact.createdAt).toLocaleDateString() : 'N/A'}</div>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-2 pt-3 border-t border-gray-100 dark:border-zinc-800">
                                                <button
                                                    onClick={() => {
                                                        setSelectedContact(contact);
                                                        setShowResponseModal(true);
                                                    }}
                                                    className="flex-1 bg-indigo-50 dark:bg-indigo-950/50 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 py-1.5 px-3 rounded-lg text-xs font-medium transition-colors"
                                                >
                                                    View Details
                                                </button>
                                                {contact.status === 'new' && (
                                                    <button
                                                        onClick={() => markSingleContactAsSeen(contact._id)}
                                                        className="bg-emerald-50 dark:bg-emerald-950/50 hover:bg-emerald-100 text-emerald-700 dark:text-emerald-300 py-1.5 px-3 rounded-lg text-xs font-medium transition-colors"
                                                    >
                                                        Mark Read
                                                    </button>
                                                )}
                                                <button
                                                    onClick={() => deleteContact(contact._id)}
                                                    className="p-1.5 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/50 rounded-lg transition-colors"
                                                    title="Delete"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Testimonies Tab */}
                        {activeTab === 'testimonies' && (
                            <div className="space-y-6">
                                <div>
                                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Manage Testimonies</h3>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">Review, approve, or reject user testimonies.</p>
                                </div>

                                <div className="rounded-xl border border-gray-200 dark:border-zinc-800 overflow-x-auto bg-white dark:bg-zinc-900">
                                    <table className="w-full text-left text-sm">
                                        <thead className="bg-gray-50 dark:bg-zinc-950 border-b border-gray-200 dark:border-zinc-800 text-xs text-gray-500 dark:text-gray-400">
                                            <tr>
                                                <th className="px-5 py-3 w-1/3">Content</th>
                                                <th className="px-5 py-3">Author</th>
                                                <th className="px-5 py-3">Status</th>
                                                <th className="px-5 py-3 text-right">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-100 dark:divide-zinc-800">
                                            {testimonies.length === 0 ? (
                                                <tr><td colSpan="4" className="px-5 py-8 text-center text-gray-500 text-sm">No testimonies found.</td></tr>
                                            ) : testimonies.map((testimony) => (
                                                <tr key={testimony._id} className="hover:bg-gray-50 dark:hover:bg-zinc-800/50">
                                                    <td className="px-5 py-4">
                                                        <p className="font-semibold text-gray-900 dark:text-white mb-1">{testimony.title}</p>
                                                        <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2">{testimony.content}</p>
                                                    </td>
                                                    <td className="px-5 py-4">
                                                        <div className="flex items-center gap-2.5">
                                                            <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-zinc-800 flex items-center justify-center overflow-hidden shrink-0">
                                                                {testimony.author?.profileImageUrl ? (
                                                                    <img src={testimony.author.profileImageUrl} alt="Author" className="w-full h-full object-cover" />
                                                                ) : (
                                                                    <User className="w-4 h-4 text-gray-500" />
                                                                )}
                                                            </div>
                                                            <div>
                                                                <p className="text-sm font-medium text-gray-900 dark:text-white">{testimony.isAnonymous ? "Anonymous" : `${testimony.author?.firstName || 'Unknown'} ${testimony.author?.lastName || ''}`}</p>
                                                                <p className="text-xs text-gray-500">{testimony.category}</p>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="px-5 py-4">
                                                        <span className={`text-xs font-medium px-2 py-0.5 rounded-md ${
                                                            testimony.status === 'pending' ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300' :
                                                            testimony.status === 'approved' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300' :
                                                            'bg-red-50 text-red-700 dark:bg-red-950/50 dark:text-red-300'
                                                        }`}>
                                                            {testimony.status}
                                                        </span>
                                                    </td>
                                                    <td className="px-5 py-4">
                                                        <div className="flex items-center justify-end gap-1.5">
                                                            {testimony.status !== 'approved' && (
                                                                <button
                                                                    title="Approve"
                                                                    onClick={() => updateTestimonyStatus(testimony._id, 'approved')}
                                                                    className="p-1.5 text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 rounded-lg"
                                                                >
                                                                    <Check className="w-4 h-4" />
                                                                </button>
                                                            )}
                                                            {testimony.status !== 'rejected' && (
                                                                <button
                                                                    title="Reject"
                                                                    onClick={() => updateTestimonyStatus(testimony._id, 'rejected')}
                                                                    className="p-1.5 text-orange-600 hover:bg-orange-50 dark:hover:bg-orange-950/50 rounded-lg"
                                                                >
                                                                    <XIcon className="w-4 h-4" />
                                                                </button>
                                                            )}
                                                            <button
                                                                title="Delete"
                                                                onClick={() => deleteTestimony(testimony._id)}
                                                                className="p-1.5 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/50 rounded-lg"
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

                        {/* Members Tab */}
                        {activeTab === 'members' && (
                            <div className="space-y-6">
                                <div className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 p-4">
                                    <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                                        <div className="relative">
                                            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                                            <input
                                                type="text"
                                                placeholder="Search members..."
                                                value={memberFilters.search}
                                                onChange={(e) => setMemberFilters(prev => ({ ...prev, search: e.target.value }))}
                                                className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-300 dark:border-zinc-700 rounded-lg pl-9 pr-3 py-2 text-sm outline-none focus:border-indigo-500"
                                            />
                                        </div>

                                        <select
                                            value={memberFilters.role}
                                            onChange={(e) => setMemberFilters(prev => ({ ...prev, role: e.target.value }))}
                                            className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-300 dark:border-zinc-700 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-500"
                                        >
                                            <option value="">All Roles</option>
                                            <option value="member">Member</option>
                                            <option value="editor">Editor</option>
                                            <option value="admin">Admin</option>
                                            <option value="pastore">Pastor</option>
                                            <option value="singeer">Singer</option>
                                            <option value="choir">Choir</option>
                                        </select>

                                        <select
                                            value={memberFilters.isActive}
                                            onChange={(e) => setMemberFilters(prev => ({ ...prev, isActive: e.target.value }))}
                                            className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-300 dark:border-zinc-700 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-500"
                                        >
                                            <option value="">All Status</option>
                                            <option value="true">Active</option>
                                            <option value="false">Inactive</option>
                                        </select>

                                        <button
                                            onClick={fetchMembers}
                                            className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg text-sm transition-colors"
                                        >
                                            Search
                                        </button>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                    {membersLoading ? (
                                        <div className="col-span-full py-12 text-center text-sm text-gray-500">Loading members...</div>
                                    ) : members.length === 0 ? (
                                        <div className="col-span-full py-12 text-center bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 text-sm text-gray-500">
                                            No members found.
                                        </div>
                                    ) : members.map((member, index) => (
                                        <div key={member._id || index} className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 p-5 shadow-sm space-y-4">
                                            <div className="flex items-start justify-between gap-3">
                                                <div className="flex items-center gap-3 min-w-0">
                                                    <div className="w-10 h-10 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                                                        <User className="w-5 h-5" />
                                                    </div>
                                                    <div className="min-w-0">
                                                        <h4 className="font-semibold text-sm text-gray-900 dark:text-white truncate">
                                                            {member.firstName || 'Unknown'} {member.lastName || ''}
                                                        </h4>
                                                        <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{member.email}</p>
                                                    </div>
                                                </div>
                                                <span className={`text-xs font-medium px-2 py-0.5 rounded-md ${
                                                    member.isActive
                                                        ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                                                        : 'bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-300'
                                                }`}>
                                                    {member.isActive ? 'Active' : 'Inactive'}
                                                </span>
                                            </div>

                                            <div className="text-xs text-gray-500 dark:text-gray-400">
                                                Joined {new Date(member.createdAt).toLocaleDateString()}
                                            </div>

                                            <div className="space-y-2 pt-2 border-t border-gray-100 dark:border-zinc-800">
                                                <select
                                                    value={member.role}
                                                    onChange={(e) => updateMemberRole(member._id, { role: e.target.value })}
                                                    className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-300 dark:border-zinc-700 rounded-lg px-3 py-1.5 text-xs outline-none focus:border-indigo-500"
                                                >
                                                    <option value="member">Member</option>
                                                    <option value="editor">Editor</option>
                                                    <option value="admin">Admin</option>
                                                </select>

                                                <div className="flex items-center gap-2">
                                                    <button
                                                        onClick={() => updateMemberRole(member._id, { isActive: !member.isActive })}
                                                        className={`flex-1 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                                                            member.isActive
                                                                ? 'border-red-200 text-red-600 hover:bg-red-50 dark:border-red-900/50 dark:hover:bg-red-950/40'
                                                                : 'border-emerald-200 text-emerald-600 hover:bg-emerald-50 dark:border-emerald-900/50 dark:hover:bg-emerald-950/40'
                                                        }`}
                                                    >
                                                        {member.isActive ? 'Deactivate' : 'Activate'}
                                                    </button>
                                                    <button
                                                        onClick={() => deleteMember(member._id)}
                                                        className="py-1.5 px-3 rounded-lg text-xs font-medium border border-gray-200 dark:border-zinc-700 text-gray-600 dark:text-gray-300 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/40 transition-colors"
                                                    >
                                                        Remove
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeTab !== 'overview' && activeTab !== 'testimonies' && activeTab !== 'contacts' && activeTab !== 'members' && (
                            <div className="py-16 text-center bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 space-y-2">
                                <Settings className="w-8 h-8 text-gray-400 mx-auto" />
                                <h3 className="text-base font-semibold text-gray-900 dark:text-white">Settings</h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400">System settings will be available here soon.</p>
                            </div>
                        )}
                    </div>
                </main>
            </div>

            {/* Response Modal */}
            {showResponseModal && selectedContact && (
                <div
                    className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
                    onClick={() => setShowResponseModal(false)}
                >
                    <div
                        className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl p-6 max-w-lg w-full max-h-[85vh] overflow-y-auto shadow-xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between pb-4 mb-4 border-b border-gray-200 dark:border-zinc-800">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Respond to Contact</h3>
                            <button
                                onClick={() => setShowResponseModal(false)}
                                className="p-1.5 text-gray-500 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-lg"
                            >
                                <XIcon className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div className="bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-lg p-4 text-sm space-y-1">
                                <p className="font-medium text-gray-900 dark:text-white">From: {selectedContact.name} ({selectedContact.email})</p>
                                <p className="text-gray-600 dark:text-gray-400">Subject: {selectedContact.subject}</p>
                                <p className="text-gray-700 dark:text-gray-300 pt-2">{selectedContact.message}</p>
                            </div>

                            <div>
                                <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">Your Response</label>
                                <textarea
                                    value={responseText}
                                    onChange={(e) => setResponseText(e.target.value)}
                                    rows={4}
                                    className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-300 dark:border-zinc-700 rounded-lg p-3 text-sm outline-none focus:border-indigo-500 resize-none"
                                    placeholder="Type your response here..."
                                />
                            </div>

                            <div className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    id="sendEmail"
                                    checked={sendEmail}
                                    onChange={(e) => setSendEmail(e.target.checked)}
                                    className="w-4 h-4 accent-indigo-600"
                                />
                                <label htmlFor="sendEmail" className="text-sm text-gray-600 dark:text-gray-400">
                                    Send response via email
                                </label>
                            </div>

                            <div className="flex items-center gap-3 pt-2">
                                <button
                                    onClick={sendContactResponse}
                                    disabled={!responseText.trim()}
                                    className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-sm rounded-lg transition-colors disabled:opacity-50"
                                >
                                    Send Response
                                </button>
                                <button
                                    onClick={() => setShowResponseModal(false)}
                                    className="px-4 py-2.5 border border-gray-300 dark:border-zinc-700 text-gray-700 dark:text-gray-200 font-medium text-sm rounded-lg hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors"
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
