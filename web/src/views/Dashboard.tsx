import React from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router';
import { Users, UserCheck, UserX, Trash2, ArrowLeft, Shield, Clock, CheckCircle, XCircle } from 'lucide-react';

interface User {
    id: number;
    email: string;
    firstName: string;
    lastName: string;
    role: string;
    status: 'pending' | 'approved' | 'rejected';
    createdAt: string;
}

export default function Dashboard() {
    const navigate = useNavigate();
    const [users, setUsers] = React.useState<User[]>([]);
    const [isLoading, setIsLoading] = React.useState(true);
    const [activeTab, setActiveTab] = React.useState<'pending' | 'all'>('pending');
    const [currentUser, setCurrentUser] = React.useState<any>(null);

    React.useEffect(() => {
        // Vérifier si l'utilisateur est admin
        const token = localStorage.getItem('token');
        const userData = localStorage.getItem('user');
        
        if (!token || !userData) {
            navigate('/login');
            return;
        }

        try {
            const user = JSON.parse(userData);
            setCurrentUser(user);
            
            if (user.role !== 'admin') {
                navigate('/prompts');
                return;
            }

            loadUsers();
        } catch (error) {
            console.error('Erreur:', error);
            navigate('/login');
        }
    }, [navigate, activeTab]);

    const loadUsers = async () => {
        try {
            const token = localStorage.getItem('token');
            const endpoint = activeTab === 'pending' 
                ? 'http://localhost:3001/api/admin/users/pending'
                : 'http://localhost:3001/api/admin/users';

            const response = await fetch(endpoint, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.ok) {
                const data = await response.json();
                setUsers(data);
            }
        } catch (error) {
            console.error('Erreur lors du chargement des utilisateurs:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleApprove = async (userId: number) => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`http://localhost:3001/api/admin/users/${userId}/approve`, {
                method: 'PATCH',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.ok) {
                setUsers(users.filter(u => u.id !== userId));
            }
        } catch (error) {
            console.error('Erreur lors de l\'approbation:', error);
        }
    };

    const handleReject = async (userId: number) => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`http://localhost:3001/api/admin/users/${userId}/reject`, {
                method: 'PATCH',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.ok) {
                setUsers(users.filter(u => u.id !== userId));
            }
        } catch (error) {
            console.error('Erreur lors du rejet:', error);
        }
    };

    const handleDelete = async (userId: number) => {
        if (!confirm('Voulez-vous vraiment supprimer cet utilisateur ?')) return;

        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`http://localhost:3001/api/admin/users/${userId}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.ok) {
                setUsers(users.filter(u => u.id !== userId));
            }
        } catch (error) {
            console.error('Erreur lors de la suppression:', error);
        }
    };

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'pending':
                return (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-yellow-500/10 border border-yellow-500/20 rounded-full text-xs font-medium text-yellow-400">
                        <Clock className="w-3 h-3" />
                        En attente
                    </span>
                );
            case 'approved':
                return (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-500/10 border border-green-500/20 rounded-full text-xs font-medium text-green-400">
                        <CheckCircle className="w-3 h-3" />
                        Approuvé
                    </span>
                );
            case 'rejected':
                return (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-red-500/10 border border-red-500/20 rounded-full text-xs font-medium text-red-400">
                        <XCircle className="w-3 h-3" />
                        Rejeté
                    </span>
                );
            default:
                return null;
        }
    };

    return (
        <div className="min-h-screen bg-[#090611] text-white">
            {/* Background Effects */}
            <motion.div
                animate={{ opacity: [0.3, 0.5, 0.3], scale: [1, 1.1, 1] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="fixed top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-purple-900/20 rounded-full blur-[120px] -z-10 pointer-events-none"
            />
            <div className="fixed inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:100px_100px] pointer-events-none -z-20" />

            {/* Header */}
            <div className="border-b border-white/5 bg-[#0C0915]/50 backdrop-blur-xl">
                <div className="max-w-7xl mx-auto px-6 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => navigate('/prompts')}
                                className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-sm font-medium transition-all cursor-pointer group"
                            >
                                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                                Retour aux conversations
                            </motion.button>
                        </div>
                        <div className="flex items-center gap-3">
                            <Shield className="w-5 h-5 text-purple-400" />
                            <h1 className="text-xl font-bold">Dashboard Admin</h1>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-6 py-8">
                {/* Tabs */}
                <div className="flex gap-4 mb-8">
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setActiveTab('pending')}
                        className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
                            activeTab === 'pending'
                                ? 'bg-gradient-to-r from-purple-600 to-blue-600 shadow-lg shadow-purple-500/25'
                                : 'bg-white/5 hover:bg-white/10 border border-white/10'
                        }`}
                    >
                        <Clock className="w-5 h-5" />
                        En attente
                    </motion.button>
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setActiveTab('all')}
                        className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
                            activeTab === 'all'
                                ? 'bg-gradient-to-r from-purple-600 to-blue-600 shadow-lg shadow-purple-500/25'
                                : 'bg-white/5 hover:bg-white/10 border border-white/10'
                        }`}
                    >
                        <Users className="w-5 h-5" />
                        Tous les utilisateurs
                    </motion.button>
                </div>

                {/* Users List */}
                {isLoading ? (
                    <div className="space-y-4">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="h-24 bg-white/5 rounded-xl animate-pulse" />
                        ))}
                    </div>
                ) : users.length === 0 ? (
                    <div className="text-center py-20">
                        <Users className="w-16 h-16 mx-auto mb-4 text-gray-600" />
                        <p className="text-gray-400">
                            {activeTab === 'pending' 
                                ? 'Aucun utilisateur en attente'
                                : 'Aucun utilisateur trouvé'
                            }
                        </p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {users.map((user) => (
                            <motion.div
                                key={user.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-white/[0.02] border border-white/10 rounded-xl p-6 hover:bg-white/[0.05] transition-all"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center">
                                            <span className="text-lg font-bold">
                                                {user.firstName[0]}{user.lastName[0]}
                                            </span>
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-3">
                                                <h3 className="text-lg font-semibold">
                                                    {user.firstName} {user.lastName}
                                                </h3>
                                                {getStatusBadge(user.status)}
                                                {user.role === 'admin' && (
                                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-purple-500/10 border border-purple-500/20 rounded-full text-xs font-medium text-purple-400">
                                                        <Shield className="w-3 h-3" />
                                                        Admin
                                                    </span>
                                                )}
                                            </div>
                                            <p className="text-sm text-gray-400 mt-1">{user.email}</p>
                                            <p className="text-xs text-gray-500 mt-1">
                                                Inscrit le {new Date(user.createdAt).toLocaleDateString('fr-FR', {
                                                    day: 'numeric',
                                                    month: 'long',
                                                    year: 'numeric'
                                                })}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Actions */}
                                    {user.id !== currentUser?.id && (
                                        <div className="flex items-center gap-2">
                                            {user.status === 'pending' && (
                                                <>
                                                    <motion.button
                                                        whileHover={{ scale: 1.05 }}
                                                        whileTap={{ scale: 0.95 }}
                                                        onClick={() => handleApprove(user.id)}
                                                        className="flex items-center gap-2 px-4 py-2 bg-green-500/10 hover:bg-green-500/20 border border-green-500/20 rounded-lg text-sm font-medium transition-all cursor-pointer text-green-400"
                                                    >
                                                        <UserCheck className="w-4 h-4" />
                                                        Approuver
                                                    </motion.button>
                                                    <motion.button
                                                        whileHover={{ scale: 1.05 }}
                                                        whileTap={{ scale: 0.95 }}
                                                        onClick={() => handleReject(user.id)}
                                                        className="flex items-center gap-2 px-4 py-2 bg-yellow-500/10 hover:bg-yellow-500/20 border border-yellow-500/20 rounded-lg text-sm font-medium transition-all cursor-pointer text-yellow-400"
                                                    >
                                                        <UserX className="w-4 h-4" />
                                                        Rejeter
                                                    </motion.button>
                                                </>
                                            )}
                                            <motion.button
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                                onClick={() => handleDelete(user.id)}
                                                className="flex items-center gap-2 px-4 py-2 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 rounded-lg text-sm font-medium transition-all cursor-pointer text-red-400"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                                Supprimer
                                            </motion.button>
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
