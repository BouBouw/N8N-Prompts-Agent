import React from 'react';
import { Outlet, useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Plus, User, LogOut, Menu, X, Trash2, Edit2, Shield } from 'lucide-react';

interface Conversation {
    id: number;
    title: string;
    createdAt: string;
}

interface UserInfo {
    id: number;
    email: string;
    firstName: string;
    lastName: string;
    role: string;
}

export default function ChatLayout() {
    const navigate = useNavigate();
    const [user, setUser] = React.useState<UserInfo | null>(null);
    const [conversations, setConversations] = React.useState<Conversation[]>([]);
    const [isSidebarOpen, setIsSidebarOpen] = React.useState(true);
    const [isLoading, setIsLoading] = React.useState(true);

    React.useEffect(() => {
        // Vérifier l'authentification
        const token = localStorage.getItem('token');
        const userData = localStorage.getItem('user');
        
        if (!token || !userData) {
            navigate('/login');
            return;
        }

        try {
            setUser(JSON.parse(userData));
            loadConversations();
        } catch (error) {
            console.error('Erreur lors de la récupération des données:', error);
            navigate('/login');
        }
    }, [navigate]);

    const loadConversations = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch('http://localhost:3001/api/conversations', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.ok) {
                const data = await response.json();
                setConversations(data);
            }
        } catch (error) {
            console.error('Erreur lors du chargement des conversations:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleNewConversation = () => {
        navigate('/prompts');
        window.location.reload(); // Recharger pour créer une nouvelle conversation
    };

    const handleSelectConversation = (conversationId: number) => {
        navigate(`/prompts/${conversationId}`);
    };

    const handleDeleteConversation = async (conversationId: number, e: React.MouseEvent) => {
        e.stopPropagation();
        if (!confirm('Voulez-vous vraiment supprimer cette conversation ?')) return;

        try {
            const token = localStorage.getItem('token');
            await fetch(`http://localhost:3001/api/conversations/${conversationId}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            
            setConversations(conversations.filter(c => c.id !== conversationId));
            navigate('/prompts');
        } catch (error) {
            console.error('Erreur lors de la suppression:', error);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/');
    };

    return (
        <div className="flex h-screen bg-[#090611] text-white overflow-hidden">
            {/* Sidebar */}
            <AnimatePresence>
                {isSidebarOpen && (
                    <motion.aside
                        initial={{ x: -300 }}
                        animate={{ x: 0 }}
                        exit={{ x: -300 }}
                        transition={{ type: "spring", damping: 20 }}
                        className="w-80 bg-[#0C0915] border-r border-white/5 flex flex-col"
                    >
                        {/* Header */}
                        <div className="p-4 border-b border-white/5">
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={handleNewConversation}
                                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg font-medium transition-all shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 cursor-pointer"
                            >
                                <Plus className="w-5 h-5" />
                                Nouvelle conversation
                            </motion.button>
                        </div>

                        {/* Conversations List */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-2">
                            {isLoading ? (
                                <div className="space-y-2">
                                    {[1, 2, 3].map((i) => (
                                        <div key={i} className="h-12 bg-white/5 rounded-lg animate-pulse" />
                                    ))}
                                </div>
                            ) : conversations.length === 0 ? (
                                <div className="text-center text-gray-500 text-sm py-8">
                                    Aucune conversation
                                </div>
                            ) : (
                                conversations.map((conv) => (
                                    <motion.div
                                        key={conv.id}
                                        whileHover={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
                                        onClick={() => handleSelectConversation(conv.id)}
                                        className="group relative flex items-center gap-3 px-3 py-3 bg-white/[0.02] hover:bg-white/5 rounded-lg cursor-pointer transition-all border border-transparent hover:border-white/10"
                                    >
                                        <MessageSquare className="w-4 h-4 text-gray-400 flex-shrink-0" />
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-medium truncate">{conv.title}</p>
                                            <p className="text-xs text-gray-500 truncate">
                                                {new Date(conv.createdAt).toLocaleDateString('fr-FR')}
                                            </p>
                                        </div>
                                        <button
                                            onClick={(e) => handleDeleteConversation(conv.id, e)}
                                            className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-red-500/20 rounded transition-all"
                                        >
                                            <Trash2 className="w-4 h-4 text-red-400" />
                                        </button>
                                    </motion.div>
                                ))
                            )}
                        </div>

                        {/* User Info */}
                        {user && (
                            <div className="p-4 border-t border-white/5">
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center flex-shrink-0">
                                        <User className="w-5 h-5" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium truncate">
                                            {user.firstName} {user.lastName}
                                        </p>
                                        <p className="text-xs text-gray-400 truncate">{user.email}</p>
                                    </div>
                                </div>
                                {user.role === 'admin' && (
                                    <motion.button
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={() => navigate('/dashboard')}
                                        className="w-full flex items-center justify-center gap-2 px-4 py-2 mb-2 bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/20 rounded-lg text-sm font-medium transition-all cursor-pointer"
                                    >
                                        <Shield className="w-4 h-4" />
                                        Dashboard Admin
                                    </motion.button>
                                )}
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={handleLogout}
                                    className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 rounded-lg text-sm font-medium transition-all cursor-pointer"
                                >
                                    <LogOut className="w-4 h-4" />
                                    Déconnexion
                                </motion.button>
                            </div>
                        )}
                    </motion.aside>
                )}
            </AnimatePresence>

            {/* Main Content */}
            <div className="flex-1 flex flex-col relative">
                {/* Toggle Sidebar Button */}
                <button
                    onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                    className="absolute top-4 left-4 z-10 p-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-all"
                >
                    {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>

                {/* Page Content */}
                <Outlet context={{ loadConversations }} />
            </div>
        </div>
    );
}
