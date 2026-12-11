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
    User,
    Image as ImageIcon,
    Calendar,
    PlayCircle,
    Pencil,
    Plus,
    HandCoins
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { API_BASE_URL } from '../config';

const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5MB original file limit

const EMPTY_EVENT_FORM = {
    title: '',
    category: '',
    description: '',
    date: '',
    dateLabel: '',
    time: '',
    location: '',
    price: '',
    isPublished: true
};

const EMPTY_SERMON_FORM = {
    title: '',
    preacher: '',
    category: '',
    description: '',
    date: '',
    duration: '',
    videoUrl: '',
    isPublished: true
};

const PURPOSE_LABELS = {
    tithe: 'Tithe',
    offering: 'Offering',
    pledge: 'Pledge',
    special_project: 'Special Project',
    other: 'Other'
};

const formatMoney = (amount, currency) =>
    `${Number(amount || 0).toLocaleString('en-US')} ${currency || 'ETB'}`;

// Read a picked image file, downscale it and return a compact data URL.
// Keeps the stored post small so pages stay fast.
function readImageAsDataUrl(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
            const img = new Image();
            img.onload = () => {
                const maxWidth = 1200;
                const scale = Math.min(1, maxWidth / img.width);
                const canvas = document.createElement('canvas');
                canvas.width = Math.round(img.width * scale);
                canvas.height = Math.round(img.height * scale);
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                resolve(canvas.toDataURL('image/jpeg', 0.8));
            };
            img.onerror = () => reject(new Error('invalid-image'));
            img.src = reader.result;
        };
        reader.onerror = () => reject(new Error('read-failed'));
        reader.readAsDataURL(file);
    });
}

const Dashboard = () => {
    const [activeTab, setActiveTab] = useState('overview');
    const [stats, setStats] = useState(null);
    const [testimonies, setTestimonies] = useState([]);
    const [contacts, setContacts] = useState([]);
    const [contactStats, setContactStats] = useState([]);
    const [contactsLoading, setContactsLoading] = useState(false);
    const [members, setMembers] = useState([]);
    const [membersLoading, setMembersLoading] = useState(false);
    const [posts, setPosts] = useState([]);
    const [postsLoading, setPostsLoading] = useState(false);
    const [postSubmitting, setPostSubmitting] = useState(false);
    const [postMessage, setPostMessage] = useState('');
    const [postForm, setPostForm] = useState({
        title: '',
        summary: '',
        content: '',
        category: 'news',
        coverImage: '',
        isPublished: true
    });
    const [imageError, setImageError] = useState('');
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
    const [events, setEvents] = useState([]);
    const [eventsLoading, setEventsLoading] = useState(false);
    const [eventSubmitting, setEventSubmitting] = useState(false);
    const [eventMessage, setEventMessage] = useState('');
    const [editingEventId, setEditingEventId] = useState(null);
    const [eventForm, setEventForm] = useState({ ...EMPTY_EVENT_FORM });

    const [sermons, setSermons] = useState([]);
    const [sermonsLoading, setSermonsLoading] = useState(false);
    const [sermonSubmitting, setSermonSubmitting] = useState(false);
    const [sermonMessage, setSermonMessage] = useState('');
    const [editingSermonId, setEditingSermonId] = useState(null);
    const [sermonForm, setSermonForm] = useState({ ...EMPTY_SERMON_FORM });

    const [donations, setDonations] = useState([]);
    const [donationsLoading, setDonationsLoading] = useState(false);
    const [receiptPreview, setReceiptPreview] = useState(null);

    const { getToken } = useAuth();

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const API_BASE = API_BASE_URL;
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
                const API_BASE = API_BASE_URL;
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
                const API_BASE = API_BASE_URL;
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
        if (activeTab === 'posts') {
            fetchPosts();
        }
        if (activeTab === 'events') {
            fetchEvents();
        }
        if (activeTab === 'sermons') {
            fetchSermons();
        }
        if (activeTab === 'donations') {
            fetchDonations();
        }
    }, [activeTab, pagination.page, filters, memberPagination.page, memberFilters]);

    const updateTestimonyStatus = async (id, newStatus) => {
        try {
            const API_BASE = API_BASE_URL;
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
            const API_BASE = API_BASE_URL;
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
            const API_BASE = API_BASE_URL;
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
            const API_BASE = API_BASE_URL;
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
            const API_BASE = API_BASE_URL;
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
            const API_BASE = API_BASE_URL;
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
            const API_BASE = API_BASE_URL;
            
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

    // Posts (news / events) management
    const fetchPosts = async () => {
        setPostsLoading(true);
        try {
            const API_BASE = API_BASE_URL;
            const token = await getToken();
            const res = await fetch(`${API_BASE}/api/posts/admin/all`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    ...(token && { 'Authorization': `Bearer ${token}` })
                }
            });
            const data = await res.json();
            if (data.success) {
                setPosts(data.data);
            }
        } catch (err) {
            console.error('Failed to fetch posts:', err);
        } finally {
            setPostsLoading(false);
        }
    };

    const handleImagePick = async (e) => {
        const file = e.target.files?.[0];
        e.target.value = ''; // allow picking the same file again
        if (!file) return;

        setImageError('');
        if (!file.type.startsWith('image/')) {
            setImageError('Please choose an image file.');
            return;
        }
        if (file.size > MAX_IMAGE_BYTES) {
            setImageError('Image is too large. Please choose a file under 5MB.');
            return;
        }

        try {
            const dataUrl = await readImageAsDataUrl(file);
            setPostForm(prev => ({ ...prev, coverImage: dataUrl }));
        } catch {
            setImageError('Could not read that image. Please try another file.');
        }
    };

    const createPost = async (e) => {
        e.preventDefault();
        if (!postForm.title.trim() || !postForm.content.trim()) return;

        setPostSubmitting(true);
        setPostMessage('');
        try {
            const API_BASE = API_BASE_URL;
            const token = await getToken();
            const res = await fetch(`${API_BASE}/api/posts`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    ...(token && { 'Authorization': `Bearer ${token}` })
                },
                body: JSON.stringify({
                    title: postForm.title,
                    summary: postForm.summary,
                    content: postForm.content,
                    category: postForm.category,
                    coverImage: postForm.coverImage || undefined,
                    isPublished: postForm.isPublished
                })
            });
            const data = await res.json();
            if (data.success) {
                setPostMessage(postForm.isPublished ? 'ተቀርጿል እና ታትሟል ✓' : 'ተቀርጿል (ረቂቅ) ✓');
                setPostForm({ title: '', summary: '', content: '', category: 'news', coverImage: '', isPublished: true });
                setImageError('');
                fetchPosts();
            } else {
                setPostMessage(data.message || 'ስህተት ተፈጥሯል');
            }
        } catch (err) {
            console.error('Failed to create post:', err);
            setPostMessage('ስህተት ተፈጥሯል');
        } finally {
            setPostSubmitting(false);
        }
    };

    const authHeaders = () => {
        const token = getToken();
        return {
            'Content-Type': 'application/json',
            ...(token && { 'Authorization': `Bearer ${token}` })
        };
    };

    // Drop blank optional fields so the API never receives an invalid empty date, etc.
    const cleanPayload = (form) =>
        Object.fromEntries(Object.entries(form).filter(([, value]) => value !== ''));

    const fetchEvents = async () => {
        setEventsLoading(true);
        try {
            const res = await fetch(`${API_BASE_URL}/api/events/admin/all`, { headers: authHeaders() });
            const data = await res.json();
            if (data.success) setEvents(data.data);
        } catch (err) {
            console.error('Failed to fetch events:', err);
        } finally {
            setEventsLoading(false);
        }
    };

    const handleEventSubmit = async (e) => {
        e.preventDefault();
        if (!eventForm.title.trim() || !eventForm.date) return;

        setEventSubmitting(true);
        setEventMessage('');
        try {
            const isEdit = Boolean(editingEventId);
            const url = isEdit
                ? `${API_BASE_URL}/api/events/${editingEventId}`
                : `${API_BASE_URL}/api/events`;
            const res = await fetch(url, {
                method: isEdit ? 'PATCH' : 'POST',
                headers: authHeaders(),
                body: JSON.stringify(cleanPayload(eventForm))
            });
            const data = await res.json();
            if (data.success) {
                setEventMessage(isEdit ? 'ተስተካክሏል ✓' : 'ተፈጥሯል ✓');
                setEventForm({ ...EMPTY_EVENT_FORM });
                setEditingEventId(null);
                fetchEvents();
            } else {
                setEventMessage(data.message || 'ስህተት ተፈጥሯል');
            }
        } catch (err) {
            console.error('Failed to save event:', err);
            setEventMessage('ስህተት ተፈጥሯል');
        } finally {
            setEventSubmitting(false);
        }
    };

    const startEditEvent = (event) => {
        setEditingEventId(event._id);
        setEventForm({
            title: event.title || '',
            category: event.category || '',
            description: event.description || '',
            date: event.date ? new Date(event.date).toISOString().slice(0, 10) : '',
            dateLabel: event.dateLabel || '',
            time: event.time || '',
            location: event.location || '',
            price: event.price || '',
            isPublished: event.isPublished !== false
        });
        setEventMessage('');
    };

    const deleteEvent = async (id) => {
        if (!window.confirm('Delete this event?')) return;
        try {
            const res = await fetch(`${API_BASE_URL}/api/events/${id}`, {
                method: 'DELETE',
                headers: authHeaders()
            });
            const data = await res.json();
            if (data.success) fetchEvents();
        } catch (err) {
            console.error('Failed to delete event:', err);
        }
    };

    const fetchSermons = async () => {
        setSermonsLoading(true);
        try {
            const res = await fetch(`${API_BASE_URL}/api/sermons/admin/all`, { headers: authHeaders() });
            const data = await res.json();
            if (data.success) setSermons(data.data);
        } catch (err) {
            console.error('Failed to fetch sermons:', err);
        } finally {
            setSermonsLoading(false);
        }
    };

    const handleSermonSubmit = async (e) => {
        e.preventDefault();
        if (!sermonForm.title.trim()) return;

        setSermonSubmitting(true);
        setSermonMessage('');
        try {
            const isEdit = Boolean(editingSermonId);
            const url = isEdit
                ? `${API_BASE_URL}/api/sermons/${editingSermonId}`
                : `${API_BASE_URL}/api/sermons`;
            const res = await fetch(url, {
                method: isEdit ? 'PATCH' : 'POST',
                headers: authHeaders(),
                body: JSON.stringify(cleanPayload(sermonForm))
            });
            const data = await res.json();
            if (data.success) {
                setSermonMessage(isEdit ? 'ተስተካክሏል ✓' : 'ተፈጥሯል ✓');
                setSermonForm({ ...EMPTY_SERMON_FORM });
                setEditingSermonId(null);
                fetchSermons();
            } else {
                setSermonMessage(data.message || 'ስህተት ተፈጥሯል');
            }
        } catch (err) {
            console.error('Failed to save sermon:', err);
            setSermonMessage('ስህተት ተፈጥሯል');
        } finally {
            setSermonSubmitting(false);
        }
    };

    const startEditSermon = (sermon) => {
        setEditingSermonId(sermon._id);
        setSermonForm({
            title: sermon.title || '',
            preacher: sermon.preacher || '',
            category: sermon.category || '',
            description: sermon.description || '',
            date: sermon.date ? new Date(sermon.date).toISOString().slice(0, 10) : '',
            duration: sermon.duration || '',
            videoUrl: sermon.videoUrl || '',
            isPublished: sermon.isPublished !== false
        });
        setSermonMessage('');
    };

    const deleteSermon = async (id) => {
        if (!window.confirm('Delete this sermon?')) return;
        try {
            const res = await fetch(`${API_BASE_URL}/api/sermons/${id}`, {
                method: 'DELETE',
                headers: authHeaders()
            });
            const data = await res.json();
            if (data.success) fetchSermons();
        } catch (err) {
            console.error('Failed to delete sermon:', err);
        }
    };

    const fetchDonations = async () => {
        setDonationsLoading(true);
        try {
            const res = await fetch(`${API_BASE_URL}/api/transactions/all`, { headers: authHeaders() });
            const data = await res.json();
            if (data.success) setDonations(data.data);
        } catch (err) {
            console.error('Failed to fetch donations:', err);
        } finally {
            setDonationsLoading(false);
        }
    };

    const updateMemberRole = async (memberId, updates) => {
        try {
            const API_BASE = API_BASE_URL;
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
            const API_BASE = API_BASE_URL;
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
            const API_BASE = API_BASE_URL;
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
        { id: 'posts', label: 'Posts', icon: Layers },
        { id: 'events', label: 'Events', icon: Calendar },
        { id: 'sermons', label: 'Videos', icon: PlayCircle },
        { id: 'testimonies', label: 'Testimonies', icon: Heart, count: stats?.stats?.pendingTestimonies },
        { id: 'donations', label: 'Donations', icon: HandCoins },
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

                        {/* Posts Tab */}
                        {activeTab === 'posts' && (
                            <div className="space-y-6">
                                <div>
                                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Publish Posts</h3>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">Create news and announcements that appear on the public news page.</p>
                                </div>

                                <form onSubmit={createPost} className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 p-5 space-y-4">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">Title</label>
                                            <input
                                                type="text"
                                                required
                                                value={postForm.title}
                                                onChange={(e) => setPostForm(prev => ({ ...prev, title: e.target.value }))}
                                                placeholder="Post title"
                                                className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-300 dark:border-zinc-700 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-500"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">Category</label>
                                            <select
                                                value={postForm.category}
                                                onChange={(e) => setPostForm(prev => ({ ...prev, category: e.target.value }))}
                                                className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-300 dark:border-zinc-700 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-500"
                                            >
                                                <option value="news">News</option>
                                                <option value="event">Event</option>
                                                <option value="announcement">Announcement</option>
                                                <option value="editorial">Editorial</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">Summary</label>
                                        <input
                                            type="text"
                                            value={postForm.summary}
                                            onChange={(e) => setPostForm(prev => ({ ...prev, summary: e.target.value }))}
                                            placeholder="Short summary shown in the news list (optional)"
                                            className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-300 dark:border-zinc-700 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-500"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">Content</label>
                                        <textarea
                                            rows={6}
                                            required
                                            value={postForm.content}
                                            onChange={(e) => setPostForm(prev => ({ ...prev, content: e.target.value }))}
                                            placeholder="Write the full post content..."
                                            className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-300 dark:border-zinc-700 rounded-lg p-3 text-sm outline-none focus:border-indigo-500 resize-none"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">Cover image</label>
                                        <div className="flex items-center gap-3">
                                            {postForm.coverImage ? (
                                                <img
                                                    src={postForm.coverImage}
                                                    alt="Cover preview"
                                                    className="w-20 h-20 object-cover rounded-lg border border-gray-200 dark:border-zinc-700"
                                                />
                                            ) : (
                                                <div className="w-20 h-20 rounded-lg border border-dashed border-gray-300 dark:border-zinc-700 flex items-center justify-center text-[10px] text-gray-400">
                                                    No image
                                                </div>
                                            )}
                                            <div className="flex flex-col items-start gap-2">
                                                <label className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium bg-gray-100 dark:bg-zinc-800 text-gray-700 dark:text-gray-200 cursor-pointer hover:bg-gray-200 dark:hover:bg-zinc-700 transition-colors">
                                                    <ImageIcon className="w-3.5 h-3.5" />
                                                    Choose image
                                                    <input
                                                        type="file"
                                                        accept="image/*"
                                                        className="hidden"
                                                        onChange={handleImagePick}
                                                    />
                                                </label>
                                                {postForm.coverImage && (
                                                    <button
                                                        type="button"
                                                        onClick={() => { setPostForm(prev => ({ ...prev, coverImage: '' })); setImageError(''); }}
                                                        className="text-xs text-red-500 hover:underline"
                                                    >
                                                        Remove image
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                        {imageError && <p className="text-xs text-red-500 mt-2">{imageError}</p>}
                                    </div>

                                    <div className="flex items-center justify-between gap-4 pt-1">
                                        <label className="inline-flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                                            <input
                                                type="checkbox"
                                                checked={postForm.isPublished}
                                                onChange={(e) => setPostForm(prev => ({ ...prev, isPublished: e.target.checked }))}
                                                className="w-4 h-4 accent-indigo-600"
                                            />
                                            Publish immediately
                                        </label>
                                        <div className="flex items-center gap-3">
                                            {postMessage && <span className="text-xs text-gray-500 dark:text-gray-400">{postMessage}</span>}
                                            <button
                                                type="submit"
                                                disabled={postSubmitting}
                                                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-sm rounded-lg transition-colors disabled:opacity-50"
                                            >
                                                {postSubmitting ? 'Publishing...' : 'Publish Post'}
                                            </button>
                                        </div>
                                    </div>
                                </form>

                                <div className="rounded-xl border border-gray-200 dark:border-zinc-800 overflow-x-auto bg-white dark:bg-zinc-900">
                                    <table className="w-full text-left text-sm">
                                        <thead className="bg-gray-50 dark:bg-zinc-950 border-b border-gray-200 dark:border-zinc-800 text-xs text-gray-500 dark:text-gray-400">
                                            <tr>
                                                <th className="px-5 py-3">Title</th>
                                                <th className="px-5 py-3">Category</th>
                                                <th className="px-5 py-3">Status</th>
                                                <th className="px-5 py-3">Date</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-100 dark:divide-zinc-800">
                                            {postsLoading ? (
                                                <tr><td colSpan="4" className="px-5 py-8 text-center text-gray-500 text-sm">Loading posts...</td></tr>
                                            ) : posts.length === 0 ? (
                                                <tr><td colSpan="4" className="px-5 py-8 text-center text-gray-500 text-sm">No posts yet.</td></tr>
                                            ) : posts.map((post) => (
                                                <tr key={post._id} className="hover:bg-gray-50 dark:hover:bg-zinc-800/50">
                                                    <td className="px-5 py-3.5 font-medium text-gray-900 dark:text-white">{post.title}</td>
                                                    <td className="px-5 py-3.5 text-gray-500 dark:text-gray-400 capitalize">{post.category}</td>
                                                    <td className="px-5 py-3.5">
                                                        <span className={`text-xs font-medium px-2 py-0.5 rounded-md ${
                                                            post.isPublished
                                                                ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
                                                                : 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300'
                                                        }`}>
                                                            {post.isPublished ? 'Published' : 'Draft'}
                                                        </span>
                                                    </td>
                                                    <td className="px-5 py-3.5 text-gray-500 dark:text-gray-400">
                                                        {new Date(post.publishedAt || post.createdAt).toLocaleDateString()}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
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

                        {/* Events Tab */}
                        {activeTab === 'events' && (
                            <div className="space-y-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Manage Events</h3>
                                        <p className="text-xs text-gray-500 dark:text-gray-400">Create and edit events shown on the public events page.</p>
                                    </div>
                                    {editingEventId && (
                                        <button
                                            type="button"
                                            onClick={() => { setEditingEventId(null); setEventForm({ ...EMPTY_EVENT_FORM }); setEventMessage(''); }}
                                            className="text-xs text-gray-500 hover:underline"
                                        >
                                            Cancel edit
                                        </button>
                                    )}
                                </div>

                                <form onSubmit={handleEventSubmit} className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 p-5 space-y-4">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">Title</label>
                                            <input
                                                type="text"
                                                required
                                                value={eventForm.title}
                                                onChange={(e) => setEventForm(prev => ({ ...prev, title: e.target.value }))}
                                                placeholder="Event title"
                                                className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-300 dark:border-zinc-700 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-500"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">Category</label>
                                            <input
                                                type="text"
                                                value={eventForm.category}
                                                onChange={(e) => setEventForm(prev => ({ ...prev, category: e.target.value }))}
                                                placeholder="e.g. Conference"
                                                className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-300 dark:border-zinc-700 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-500"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        <div>
                                            <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">Date</label>
                                            <input
                                                type="date"
                                                required
                                                value={eventForm.date}
                                                onChange={(e) => setEventForm(prev => ({ ...prev, date: e.target.value }))}
                                                className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-300 dark:border-zinc-700 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-500"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">Time</label>
                                            <input
                                                type="text"
                                                value={eventForm.time}
                                                onChange={(e) => setEventForm(prev => ({ ...prev, time: e.target.value }))}
                                                placeholder="10:00 AM"
                                                className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-300 dark:border-zinc-700 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-500"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">Location</label>
                                            <input
                                                type="text"
                                                value={eventForm.location}
                                                onChange={(e) => setEventForm(prev => ({ ...prev, location: e.target.value }))}
                                                placeholder="Main Hall"
                                                className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-300 dark:border-zinc-700 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-500"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">Price</label>
                                            <input
                                                type="text"
                                                value={eventForm.price}
                                                onChange={(e) => setEventForm(prev => ({ ...prev, price: e.target.value }))}
                                                placeholder="Free"
                                                className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-300 dark:border-zinc-700 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-500"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">Date label (optional)</label>
                                            <input
                                                type="text"
                                                value={eventForm.dateLabel}
                                                onChange={(e) => setEventForm(prev => ({ ...prev, dateLabel: e.target.value }))}
                                                placeholder="15 መጋቢት"
                                                className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-300 dark:border-zinc-700 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-500"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">Description</label>
                                        <textarea
                                            rows={3}
                                            value={eventForm.description}
                                            onChange={(e) => setEventForm(prev => ({ ...prev, description: e.target.value }))}
                                            placeholder="Event details..."
                                            className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-300 dark:border-zinc-700 rounded-lg p-3 text-sm outline-none focus:border-indigo-500 resize-none"
                                        />
                                    </div>

                                    <div className="flex items-center justify-between gap-4 pt-1">
                                        <label className="inline-flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                                            <input
                                                type="checkbox"
                                                checked={eventForm.isPublished}
                                                onChange={(e) => setEventForm(prev => ({ ...prev, isPublished: e.target.checked }))}
                                                className="w-4 h-4 accent-indigo-600"
                                            />
                                            Published
                                        </label>
                                        <div className="flex items-center gap-3">
                                            {eventMessage && <span className="text-xs text-gray-500 dark:text-gray-400">{eventMessage}</span>}
                                            <button
                                                type="submit"
                                                disabled={eventSubmitting}
                                                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-sm rounded-lg transition-colors disabled:opacity-50 inline-flex items-center gap-2"
                                            >
                                                {editingEventId ? <Pencil className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                                                {eventSubmitting ? 'Saving...' : editingEventId ? 'Save Event' : 'Create Event'}
                                            </button>
                                        </div>
                                    </div>
                                </form>

                                <div className="rounded-xl border border-gray-200 dark:border-zinc-800 overflow-x-auto bg-white dark:bg-zinc-900">
                                    <table className="w-full text-left text-sm">
                                        <thead className="bg-gray-50 dark:bg-zinc-950 border-b border-gray-200 dark:border-zinc-800 text-xs text-gray-500 dark:text-gray-400">
                                            <tr>
                                                <th className="px-5 py-3">Title</th>
                                                <th className="px-5 py-3">Category</th>
                                                <th className="px-5 py-3">Date</th>
                                                <th className="px-5 py-3">Location</th>
                                                <th className="px-5 py-3">Status</th>
                                                <th className="px-5 py-3 text-right">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-100 dark:divide-zinc-800">
                                            {eventsLoading ? (
                                                <tr><td colSpan="6" className="px-5 py-8 text-center text-gray-500 text-sm">Loading events...</td></tr>
                                            ) : events.length === 0 ? (
                                                <tr><td colSpan="6" className="px-5 py-8 text-center text-gray-500 text-sm">No events yet.</td></tr>
                                            ) : events.map((event) => (
                                                <tr key={event._id} className="hover:bg-gray-50 dark:hover:bg-zinc-800/50">
                                                    <td className="px-5 py-3.5 font-medium text-gray-900 dark:text-white">{event.title}</td>
                                                    <td className="px-5 py-3.5 text-gray-500 dark:text-gray-400">{event.category || '—'}</td>
                                                    <td className="px-5 py-3.5 text-gray-500 dark:text-gray-400">
                                                        {event.date ? new Date(event.date).toLocaleDateString() : '—'}
                                                    </td>
                                                    <td className="px-5 py-3.5 text-gray-500 dark:text-gray-400">{event.location || '—'}</td>
                                                    <td className="px-5 py-3.5">
                                                        <span className={`text-xs font-medium px-2 py-0.5 rounded-md ${
                                                            event.isPublished
                                                                ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
                                                                : 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300'
                                                        }`}>
                                                            {event.isPublished ? 'Published' : 'Draft'}
                                                        </span>
                                                    </td>
                                                    <td className="px-5 py-3.5">
                                                        <div className="flex items-center justify-end gap-1.5">
                                                            <button
                                                                title="Edit"
                                                                onClick={() => startEditEvent(event)}
                                                                className="p-1.5 text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 rounded-lg"
                                                            >
                                                                <Pencil className="w-4 h-4" />
                                                            </button>
                                                            <button
                                                                title="Delete"
                                                                onClick={() => deleteEvent(event._id)}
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

                        {/* Sermons Tab */}
                        {activeTab === 'sermons' && (
                            <div className="space-y-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Manage Videos</h3>
                                        <p className="text-xs text-gray-500 dark:text-gray-400">Create and edit videos shown on the public videos page. Use the Category field to group them (e.g. ስብከት, መዝሙር, ማስታወቂያ).</p>
                                    </div>
                                    {editingSermonId && (
                                        <button
                                            type="button"
                                            onClick={() => { setEditingSermonId(null); setSermonForm({ ...EMPTY_SERMON_FORM }); setSermonMessage(''); }}
                                            className="text-xs text-gray-500 hover:underline"
                                        >
                                            Cancel edit
                                        </button>
                                    )}
                                </div>

                                <form onSubmit={handleSermonSubmit} className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 p-5 space-y-4">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">Title</label>
                                            <input
                                                type="text"
                                                required
                                                value={sermonForm.title}
                                                onChange={(e) => setSermonForm(prev => ({ ...prev, title: e.target.value }))}
                                                placeholder="Video title"
                                                className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-300 dark:border-zinc-700 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-500"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">Channel / Speaker</label>
                                            <input
                                                type="text"
                                                value={sermonForm.preacher}
                                                onChange={(e) => setSermonForm(prev => ({ ...prev, preacher: e.target.value }))}
                                                placeholder="Channel or speaker name"
                                                className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-300 dark:border-zinc-700 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-500"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        <div>
                                            <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">Category</label>
                                            <input
                                                type="text"
                                                value={sermonForm.category}
                                                onChange={(e) => setSermonForm(prev => ({ ...prev, category: e.target.value }))}
                                                placeholder="e.g. ስብከት / መዝሙር / ማስታወቂያ"
                                                className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-300 dark:border-zinc-700 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-500"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">Date</label>
                                            <input
                                                type="date"
                                                value={sermonForm.date}
                                                onChange={(e) => setSermonForm(prev => ({ ...prev, date: e.target.value }))}
                                                className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-300 dark:border-zinc-700 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-500"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">Duration</label>
                                            <input
                                                type="text"
                                                value={sermonForm.duration}
                                                onChange={(e) => setSermonForm(prev => ({ ...prev, duration: e.target.value }))}
                                                placeholder="45 ደቂቃ"
                                                className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-300 dark:border-zinc-700 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-500"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">Video URL</label>
                                        <input
                                            type="text"
                                            value={sermonForm.videoUrl}
                                            onChange={(e) => setSermonForm(prev => ({ ...prev, videoUrl: e.target.value }))}
                                            placeholder="https://..."
                                            className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-300 dark:border-zinc-700 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-500"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">Description</label>
                                        <textarea
                                            rows={3}
                                            value={sermonForm.description}
                                            onChange={(e) => setSermonForm(prev => ({ ...prev, description: e.target.value }))}
                                            placeholder="Video description..."
                                            className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-300 dark:border-zinc-700 rounded-lg p-3 text-sm outline-none focus:border-indigo-500 resize-none"
                                        />
                                    </div>

                                    <div className="flex items-center justify-between gap-4 pt-1">
                                        <label className="inline-flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                                            <input
                                                type="checkbox"
                                                checked={sermonForm.isPublished}
                                                onChange={(e) => setSermonForm(prev => ({ ...prev, isPublished: e.target.checked }))}
                                                className="w-4 h-4 accent-indigo-600"
                                            />
                                            Published
                                        </label>
                                        <div className="flex items-center gap-3">
                                            {sermonMessage && <span className="text-xs text-gray-500 dark:text-gray-400">{sermonMessage}</span>}
                                            <button
                                                type="submit"
                                                disabled={sermonSubmitting}
                                                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-sm rounded-lg transition-colors disabled:opacity-50 inline-flex items-center gap-2"
                                            >
                                                {editingSermonId ? <Pencil className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                                                {sermonSubmitting ? 'Saving...' : editingSermonId ? 'Save Video' : 'Create Video'}
                                            </button>
                                        </div>
                                    </div>
                                </form>

                                <div className="rounded-xl border border-gray-200 dark:border-zinc-800 overflow-x-auto bg-white dark:bg-zinc-900">
                                    <table className="w-full text-left text-sm">
                                        <thead className="bg-gray-50 dark:bg-zinc-950 border-b border-gray-200 dark:border-zinc-800 text-xs text-gray-500 dark:text-gray-400">
                                            <tr>
                                                <th className="px-5 py-3">Title</th>
                                                <th className="px-5 py-3">Channel</th>
                                                <th className="px-5 py-3">Category</th>
                                                <th className="px-5 py-3">Date</th>
                                                <th className="px-5 py-3">Status</th>
                                                <th className="px-5 py-3 text-right">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-100 dark:divide-zinc-800">
                                            {sermonsLoading ? (
                                                <tr><td colSpan="6" className="px-5 py-8 text-center text-gray-500 text-sm">Loading videos...</td></tr>
                                            ) : sermons.length === 0 ? (
                                                <tr><td colSpan="6" className="px-5 py-8 text-center text-gray-500 text-sm">No videos yet.</td></tr>
                                            ) : sermons.map((sermon) => (
                                                <tr key={sermon._id} className="hover:bg-gray-50 dark:hover:bg-zinc-800/50">
                                                    <td className="px-5 py-3.5 font-medium text-gray-900 dark:text-white">{sermon.title}</td>
                                                    <td className="px-5 py-3.5 text-gray-500 dark:text-gray-400">{sermon.preacher || '—'}</td>
                                                    <td className="px-5 py-3.5 text-gray-500 dark:text-gray-400">{sermon.category || '—'}</td>
                                                    <td className="px-5 py-3.5 text-gray-500 dark:text-gray-400">
                                                        {sermon.date ? new Date(sermon.date).toLocaleDateString() : '—'}
                                                    </td>
                                                    <td className="px-5 py-3.5">
                                                        <span className={`text-xs font-medium px-2 py-0.5 rounded-md ${
                                                            sermon.isPublished
                                                                ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
                                                                : 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300'
                                                        }`}>
                                                            {sermon.isPublished ? 'Published' : 'Draft'}
                                                        </span>
                                                    </td>
                                                    <td className="px-5 py-3.5">
                                                        <div className="flex items-center justify-end gap-1.5">
                                                            <button
                                                                title="Edit"
                                                                onClick={() => startEditSermon(sermon)}
                                                                className="p-1.5 text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 rounded-lg"
                                                            >
                                                                <Pencil className="w-4 h-4" />
                                                            </button>
                                                            <button
                                                                title="Delete"
                                                                onClick={() => deleteSermon(sermon._id)}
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

                        {/* Donations Tab */}
                        {activeTab === 'donations' && (() => {
                            const totalAmount = donations.reduce((sum, d) => sum + Number(d.amount || 0), 0);
                            const currency = donations[0]?.currency || 'ETB';
                            return (
                                <div className="space-y-6">
                                    <div>
                                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Donations & Offerings</h3>
                                        <p className="text-xs text-gray-500 dark:text-gray-400">Tithes, offerings and gifts submitted through the public giving page.</p>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div className="p-6 rounded-xl bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 shadow-sm flex items-center justify-between">
                                            <div>
                                                <p className="text-xs font-medium text-gray-500 dark:text-gray-400">Total Received</p>
                                                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{formatMoney(totalAmount, currency)}</h3>
                                            </div>
                                            <div className="w-10 h-10 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                                                <HandCoins className="w-5 h-5" />
                                            </div>
                                        </div>
                                        <div className="p-6 rounded-xl bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 shadow-sm flex items-center justify-between">
                                            <div>
                                                <p className="text-xs font-medium text-gray-500 dark:text-gray-400">Number of Gifts</p>
                                                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{donations.length}</h3>
                                            </div>
                                            <div className="w-10 h-10 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                                                <TrendingUp className="w-5 h-5" />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="rounded-xl border border-gray-200 dark:border-zinc-800 overflow-x-auto bg-white dark:bg-zinc-900">
                                        <table className="w-full text-left text-sm">
                                            <thead className="bg-gray-50 dark:bg-zinc-950 border-b border-gray-200 dark:border-zinc-800 text-xs text-gray-500 dark:text-gray-400">
                                                <tr>
                                                    <th className="px-5 py-3">Date</th>
                                                    <th className="px-5 py-3">Donor</th>
                                                    <th className="px-5 py-3">Purpose</th>
                                                    <th className="px-5 py-3">Method</th>
                                                    <th className="px-5 py-3">Amount</th>
                                                    <th className="px-5 py-3">Status</th>
                                                    <th className="px-5 py-3">Receipt</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-gray-100 dark:divide-zinc-800">
                                                {donationsLoading ? (
                                                    <tr><td colSpan="7" className="px-5 py-8 text-center text-gray-500 text-sm">Loading donations...</td></tr>
                                                ) : donations.length === 0 ? (
                                                    <tr><td colSpan="7" className="px-5 py-8 text-center text-gray-500 text-sm">No donations yet.</td></tr>
                                                ) : donations.map((txn) => (
                                                    <tr key={txn._id} className="hover:bg-gray-50 dark:hover:bg-zinc-800/50">
                                                        <td className="px-5 py-3.5 text-gray-500 dark:text-gray-400">
                                                            {txn.createdAt ? new Date(txn.createdAt).toLocaleDateString() : '—'}
                                                        </td>
                                                        <td className="px-5 py-3.5 text-gray-900 dark:text-white">
                                                            <div className="font-medium">
                                                                {[txn.firstName, txn.lastName].filter(Boolean).join(' ') || txn.user?.firstName || 'Anonymous'}
                                                            </div>
                                                            <div className="text-xs text-gray-500 dark:text-gray-400">{txn.email || txn.user?.email || '—'}</div>
                                                        </td>
                                                        <td className="px-5 py-3.5 text-gray-500 dark:text-gray-400">{PURPOSE_LABELS[txn.purpose] || txn.purpose}</td>
                                                        <td className="px-5 py-3.5 text-gray-500 dark:text-gray-400">{(txn.paymentMethod || '—').replace(/_/g, ' ')}</td>
                                                        <td className="px-5 py-3.5 font-medium text-gray-900 dark:text-white">{formatMoney(txn.amount, txn.currency)}</td>
                                                        <td className="px-5 py-3.5">
                                                            <span className={`text-xs font-medium px-2 py-0.5 rounded-md ${
                                                                txn.status === 'completed'
                                                                    ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
                                                                    : txn.status === 'failed'
                                                                        ? 'bg-red-50 text-red-700 dark:bg-red-950/50 dark:text-red-300'
                                                                        : 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300'
                                                            }`}>
                                                                {txn.status || 'pending'}
                                                            </span>
                                                        </td>
                                                        <td className="px-5 py-3.5">
                                                            {txn.receiptImage ? (
                                                                <button
                                                                    type="button"
                                                                    title="View receipt"
                                                                    onClick={() => setReceiptPreview(txn.receiptImage)}
                                                                    className="block"
                                                                >
                                                                    <img
                                                                        src={txn.receiptImage}
                                                                        alt="Receipt"
                                                                        className="w-12 h-12 object-cover rounded-lg border border-gray-200 dark:border-zinc-700 hover:opacity-80 transition-opacity"
                                                                    />
                                                                </button>
                                                            ) : (
                                                                <span className="text-gray-400 dark:text-gray-500 text-xs">—</span>
                                                            )}
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            );
                        })()}

                        {activeTab !== 'overview' && activeTab !== 'posts' && activeTab !== 'events' && activeTab !== 'sermons' && activeTab !== 'testimonies' && activeTab !== 'contacts' && activeTab !== 'members' && activeTab !== 'donations' && (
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

            {/* Receipt Preview Modal */}
            {receiptPreview && (
                <div
                    className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4"
                    onClick={() => setReceiptPreview(null)}
                >
                    <div
                        className="relative max-w-3xl w-full max-h-[90vh] bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl p-3 shadow-xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between pb-3 mb-2 border-b border-gray-200 dark:border-zinc-800">
                            <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Payment Receipt</h3>
                            <button
                                onClick={() => setReceiptPreview(null)}
                                className="p-1.5 text-gray-500 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-lg"
                            >
                                <XIcon className="w-4 h-4" />
                            </button>
                        </div>
                        <img src={receiptPreview} alt="Payment receipt" className="w-full max-h-[75vh] object-contain rounded-lg" />
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
