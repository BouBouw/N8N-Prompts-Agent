import React from 'react';
import { Sparkles, ChevronDown, Check, Menu, X, ArrowRight, Github, Twitter, Linkedin, Play, Monitor, Shield, Zap, Plus, Minus, User, LogOut } from 'lucide-react';
import { motion } from 'motion/react';
import InteractiveCore from '../components/InteractiveCore';

interface UserInfo {
    id: number;
    email: string;
    firstName: string;
    lastName: string;
    role: string;
    status: string;
}

export default function Welcome() {
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);
    const [openFaq, setOpenFaq] = React.useState<number | null>(null);
    const [user, setUser] = React.useState<UserInfo | null>(null);

    // Vérifier si un utilisateur est connecté au chargement
    React.useEffect(() => {
        const token = localStorage.getItem('token');
        const userData = localStorage.getItem('user');
        if (token && userData) {
            try {
                setUser(JSON.parse(userData));
            } catch (error) {
                console.error('Erreur lors de la récupération des données utilisateur:', error);
            }
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
    };

    const toggleFaq = (index: number) => {
        setOpenFaq(openFaq === index ? null : index);
    }

    const fadeInUp = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
    };

    const staggerContainer = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    return (
        <div className="min-h-screen relative selection:bg-purple-500/30 bg-[#090611] text-white overflow-x-hidden">
            {/* Ambient Background Glows */}
            <motion.div
                animate={{ opacity: [0.5, 0.8, 0.5], scale: [1, 1.1, 1] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="fixed top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-purple-900/20 rounded-full blur-[120px] -z-10 pointer-events-none"
            />
            <div className="fixed bottom-0 right-0 w-[800px] h-[600px] bg-blue-900/10 rounded-full blur-[100px] -z-10 pointer-events-none" />

            {/* Background Grid Lines */}
            <div className="fixed inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:100px_100px] pointer-events-none -z-20" />

            {/* Navbar */}
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5 }}
                className="fixed top-0 w-full z-50 border-b border-white/5 bg-[#090611]/80 backdrop-blur-md"
            >
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-12">
                        <a href="#" className="text-xl font-bold tracking-tight">Gilberto.</a>
                        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
                            <a href="#" className="hover:text-white transition-colors">Accueil</a>
                            <a href="#" className="hover:text-white transition-colors">À propos</a>
                            <a href="#" className="hover:text-white transition-colors">Fonctionnalités</a>
                            <a href="#" className="hover:text-white transition-colors">Tarifs</a>
                            <button className="flex items-center gap-1 hover:text-white transition-colors group">
                                Ressources
                                <ChevronDown className="w-3 h-3 transition-transform group-hover:rotate-180" />
                            </button>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        {user ? (
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="flex items-center gap-3"
                            >
                                <div className="hidden md:flex items-center gap-3 px-4 py-2 bg-white/5 border border-white/10 rounded-full">
                                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center">
                                        <User className="w-4 h-4" />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-sm font-medium">{user.firstName} {user.lastName}</span>
                                        <span className="text-xs text-gray-400">{user.email}</span>
                                    </div>
                                </div>
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={handleLogout}
                                    className="flex items-center gap-2 px-4 py-2 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 rounded-full text-sm font-medium transition-all cursor-pointer"
                                >
                                    <LogOut className="w-4 h-4" />
                                    <span className="hidden md:inline">Déconnexion</span>
                                </motion.button>
                            </motion.div>
                        ) : (
                            <div className="hidden md:flex items-center gap-3">
                                <motion.a
                                    href="/login"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="flex items-center gap-2 px-5 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-sm font-medium transition-all cursor-pointer"
                                >
                                    Connexion
                                </motion.a>
                                <motion.a
                                    href="/register"
                                    whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(124, 58, 237, 0.4)" }}
                                    whileTap={{ scale: 0.95 }}
                                    className="flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full text-sm font-medium transition-all shadow-lg shadow-purple-500/25 cursor-pointer"
                                >
                                    <Sparkles className="w-4 h-4" />
                                    Créer un compte
                                </motion.a>
                            </div>
                        )}
                        <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                            {isMenuOpen ? <X /> : <Menu />}
                        </button>
                    </div>
                </div>
            </motion.nav>

            <main className="pt-32 pb-20">
                {/* Hero Section */}
                <div className="px-6 max-w-7xl mx-auto">
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={staggerContainer}
                        className="max-w-5xl mx-auto text-center space-y-8"
                    >
                        <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-gray-300">
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                            Workflow plus intelligent. Idéal pour les startups
                        </motion.div>

                        <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl lg:text-[80px] leading-[1.1] font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60 pb-2">
                            Améliorez votre écriture. <br />
                            Optimisez votre workflow.
                        </motion.h1>

                        <motion.p variants={fadeInUp} className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
                            Un développeur web passionné par la performance, la sécurité et une excellente expérience utilisateur. Du concept au code propre.
                        </motion.p>

                        <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                            <motion.button
                                whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(124, 58, 237, 0.5)" }}
                                whileTap={{ scale: 0.95 }}
                                className="px-8 py-3.5 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-medium transition-all shadow-lg shadow-purple-500/25 cursor-pointer"
                            >
                                COMMENCER GRATUITEMENT
                            </motion.button>
                            <motion.button
                                whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
                                whileTap={{ scale: 0.95 }}
                                className="px-8 py-3.5 rounded-full bg-white/5 border border-white/10 text-white font-medium transition-all cursor-pointer"
                            >
                                VOIR LES PLANS
                            </motion.button>
                        </motion.div>

                        {/* Browser Mockup */}
                        <motion.div
                            initial={{ opacity: 0, y: 50, rotateX: 10 }}
                            animate={{ opacity: 1, y: 0, rotateX: 0 }}
                            transition={{ duration: 1, delay: 0.5 }}
                            className="mt-20 relative mx-auto w-full max-w-6xl group perspective-[2000px]"
                        >
                            {/* Glow behind mockup */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-purple-600/20 blur-[100px] rounded-full -z-10" />

                            <div className="relative rounded-xl border border-white/10 bg-[#0C0915] overflow-hidden shadow-2xl transition-transform duration-700 hover:rotate-x-1 hover:scale-[1.01]">
                                {/* Browser Header */}
                                <div className="h-10 border-b border-white/5 bg-[#15121E] flex items-center px-4 gap-2">
                                    <div className="flex gap-1.5">
                                        <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
                                        <div className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
                                        <div className="w-3 h-3 rounded-full bg-[#28C840]" />
                                    </div>
                                    <div className="mx-auto px-4 py-1 rounded-md bg-[#090611] text-[10px] text-gray-500 flex items-center gap-2 min-w-[200px] justify-center border border-white/5">
                                        <span className="w-2 h-2 rounded-full bg-green-500/50" />
                                        gilberto.framer.website
                                    </div>
                                </div>

                                {/* Browser Content (Dashboard Mockup) */}
                                <div className="p-8 grid grid-cols-12 gap-8 h-[600px] bg-[#0C0915]">
                                    {/* Sidebar */}
                                    <div className="col-span-2 border-r border-white/5 pr-4 space-y-6">
                                        <div className="h-8 w-8 rounded bg-gradient-to-br from-purple-500 to-blue-500 mb-8" />
                                        <div className="space-y-4 opacity-50">
                                            {[1, 2, 3, 4, 5, 6].map((i) => (
                                                <motion.div
                                                    key={i}
                                                    initial={{ opacity: 0, x: -20 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    transition={{ delay: 1 + i * 0.1 }}
                                                    className="h-2 w-full bg-white/10 rounded-full"
                                                />
                                            ))}
                                        </div>
                                    </div>
                                    {/* Main Content */}
                                    <div className="col-span-10 space-y-8">
                                        <div className="flex justify-between items-center border-b border-white/5 pb-8">
                                            <div className="space-y-2">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    animate={{ width: "12rem" }}
                                                    transition={{ duration: 1, delay: 1.5 }}
                                                    className="h-8 w-48 bg-white/10 rounded"
                                                />
                                                <div className="h-4 w-96 bg-white/5 rounded" />
                                            </div>
                                            <div className="flex gap-3">
                                                <div className="h-10 w-32 rounded-full bg-white/5" />
                                                <div className="h-10 w-10 rounded-full bg-purple-500/20" />
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-3 gap-6">
                                            {[1, 2, 3].map((i) => (
                                                <motion.div
                                                    key={i}
                                                    initial={{ opacity: 0, y: 20 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ delay: 1.8 + i * 0.1 }}
                                                    whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.05)" }}
                                                    className="h-40 rounded-xl bg-white/[0.02] border border-white/5 p-5 space-y-4 transition-colors cursor-pointer"
                                                >
                                                    <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${i === 1 ? 'bg-purple-500/10 text-purple-400' : i === 2 ? 'bg-blue-500/10 text-blue-400' : 'bg-green-500/10 text-green-400'}`}>
                                                        {i === 1 ? <Zap className="w-5 h-5" /> : i === 2 ? <Shield className="w-5 h-5" /> : <Monitor className="w-5 h-5" />}
                                                    </div>
                                                    <div className="h-2 w-20 bg-white/10 rounded" />
                                                    <div className="h-2 w-full bg-white/5 rounded" />
                                                    <div className="h-2 w-2/3 bg-white/5 rounded" />
                                                </motion.div>
                                            ))}
                                        </div>

                                        <div className="grid grid-cols-3 gap-6 h-64">
                                            <motion.div
                                                initial={{ opacity: 0, scale: 0.9 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                transition={{ delay: 2.2 }}
                                                className="col-span-2 rounded-xl bg-gradient-to-br from-white/[0.02] to-transparent border border-white/5 p-6 relative overflow-hidden"
                                            >
                                                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-purple-500/10 to-transparent" />
                                                <div className="space-y-3">
                                                    <div className="h-4 w-32 bg-white/10 rounded" />
                                                    <div className="h-32 w-full flex items-end gap-2 px-2 pb-2">
                                                        {[40, 70, 45, 90, 60, 80, 50, 75, 65, 85].map((h, idx) => (
                                                            <motion.div
                                                                key={idx}
                                                                initial={{ height: "0%" }}
                                                                animate={{ height: `${h}%` }}
                                                                transition={{ type: "spring", delay: 2.5 + idx * 0.05 }}
                                                                className="w-full bg-purple-500/30 rounded-t-sm"
                                                            />
                                                        ))}
                                                    </div>
                                                </div>
                                            </motion.div>
                                            <div className="col-span-1 rounded-xl bg-white/[0.02] border border-white/5 p-6 space-y-4">
                                                <div className="h-4 w-24 bg-white/10 rounded" />
                                                <div className="space-y-2 pt-4">
                                                    {[1, 2, 3, 4].map(j => (
                                                        <div key={j} className="flex items-center gap-3 p-2 rounded bg-white/5">
                                                            <div className="w-6 h-6 rounded-full bg-white/10" />
                                                            <div className="h-2 w-16 bg-white/10 rounded" />
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>

                {/* Logo Cloud section */}
                <div className="py-24 border-y border-white/5 bg-white/[0.01]">
                    <div className="max-w-7xl mx-auto px-6 text-center space-y-8">
                        <p className="text-sm font-medium text-gray-500 uppercase tracking-widest">Rejoignez les leaders du produit et de l'ingénierie</p>
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={staggerContainer}
                            className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-50 grayscale hover:grayscale-0 transition-all duration-500"
                        >
                            {[18, 19, 20, 21, 22].map((num) => (
                                <motion.img
                                    key={num}
                                    variants={fadeInUp}
                                    src={`https://logoipsum.com/logo/logo-${num}.svg`}
                                    className="h-8"
                                    alt="Logo"
                                    whileHover={{ scale: 1.1, filter: "grayscale(0%)" }}
                                />
                            ))}
                        </motion.div>
                    </div>
                </div>

                {/* Additional Features Grid */}
                <div className="max-w-7xl mx-auto px-6 py-32">
                    <div className="mb-16">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-5xl font-bold mb-4"
                        >
                            Fonctionnalités pour un workflow rapide.
                        </motion.h2>
                        <p className="text-xl text-gray-400">Tout ce dont vous avez besoin pour construire plus vite.</p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Large Left Card */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="rounded-3xl border border-white/10 bg-[#0F0B18] p-10 flex flex-col justify-between overflow-hidden relative group"
                        >
                            <div className="absolute top-0 right-0 p-40 bg-purple-600/10 rounded-full blur-[80px] group-hover:bg-purple-600/20 transition-colors" />
                            <div className="space-y-6 relative z-10">
                                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10">
                                    <Sparkles className="w-7 h-7 text-white" />
                                </div>
                                <h3 className="text-3xl font-bold">Commencez avec des blocs de construction.</h3>
                                <p className="text-gray-400 text-lg leading-relaxed max-w-md">
                                    Accélérez votre développement avec nos composants et mises en page pré-construits. Conçus pour la vitesse et la cohérence.
                                </p>
                                <button className="flex items-center gap-2 text-white font-medium hover:gap-3 transition-all mt-4 cursor-pointer">
                                    ESSAYER GRATUITEMENT <ArrowRight className="w-4 h-4" />
                                </button>
                            </div>
                        </motion.div>

                        {/* Right Grid */}
                        <motion.div
                            variants={staggerContainer}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="grid grid-cols-1 md:grid-cols-2 gap-8"
                        >
                            {[
                                { title: "Reformater le texte", icon: <Monitor className="w-5 h-5" />, color: "text-blue-400" },
                                { title: "Support d'intégration", icon: <Play className="w-5 h-5" />, color: "text-green-400" },
                                { title: "100% Sécurisé", icon: <Shield className="w-5 h-5" />, color: "text-purple-400" },
                                { title: "Solutions IA", icon: <Zap className="w-5 h-5" />, color: "text-yellow-400" }
                            ].map((feature, i) => (
                                <motion.div
                                    key={i}
                                    variants={fadeInUp}
                                    whileHover={{ y: -5, borderColor: "rgba(255,255,255,0.2)" }}
                                    className="rounded-3xl border border-white/10 bg-[#0F0B18] p-8 space-y-4 transition-colors group"
                                >
                                    <div className={`w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 ${feature.color} group-hover:scale-110 transition-transform`}>
                                        {feature.icon}
                                    </div>
                                    <h4 className="text-xl font-semibold">{feature.title}</h4>
                                    <p className="text-sm text-gray-400">Optimisé pour la performance et l'échelle.</p>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </div>

                {/* How It Works Section */}
                <div className="py-32 bg-[#050308] relative overflow-hidden">
                    {/* Starfield background effect */}
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/10 via-[#050308] to-[#050308]" />

                    <div className="max-w-7xl mx-auto px-6 relative z-10">
                        <div className="text-center mb-20 space-y-4">
                            <motion.h2
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50"
                            >
                                Comment nous réalisons cela
                            </motion.h2>
                            <p className="text-gray-400 text-lg">Un processus simple pour des problèmes complexes.</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {[
                                { step: "01", title: "Connecter", desc: "Liez vos sources de données en toute sécurité." },
                                { step: "02", title: "Analyser", desc: "Notre IA traite vos données instantanément." },
                                { step: "03", title: "Déployer", desc: "Publiez les changements en un seul clic." }
                            ].map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.2 }}
                                    whileHover={{ y: -10 }}
                                    className="relative p-8 rounded-2xl bg-white/[0.02] border border-white/10 backdrop-blur-sm transition-transform duration-500 group"
                                >
                                    <div className="text-7xl font-bold text-white/5 mb-6 group-hover:text-purple-500/50 group-hover:drop-shadow-[0_0_15px_rgba(168,85,247,0.5)] transition-all duration-500">{item.step}</div>
                                    <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                                    <p className="text-gray-400">{item.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Interactive Diagram Section */}
                <div className="py-32 relative overflow-hidden">
                    <div className="max-w-7xl mx-auto px-6 flex justify-center">
                        <div className="relative w-full max-w-3xl aspect-video flex items-center justify-center">
                            {/* Center Node */}
                            <motion.div
                                animate={{
                                    boxShadow: [
                                        "0 0 50px rgba(168,85,247,0.4)",
                                        "0 0 80px rgba(168,85,247,0.6)",
                                        "0 0 50px rgba(168,85,247,0.4)"
                                    ]
                                }}
                                transition={{ duration: 3, repeat: Infinity }}
                                className="absolute inset-0 z-20 flex items-center justify-center rounded-3xl overflow-visible"
                            >
                                <InteractiveCore />
                            </motion.div>

                            {/* Connecting Lines removed */}
                        </div>
                    </div>
                </div>

                {/* Testimonials & Stats */}
                <div className="max-w-7xl mx-auto px-6 py-32 border-t border-white/5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                        <div className="space-y-6">
                            <h2 className="text-4xl md:text-5xl font-bold leading-tight">Histoires réelles. <br />Résultats réels.</h2>
                            <p className="text-gray-400 text-lg">Nous aidons les startups à évoluer plus vite et plus efficacement que jamais.</p>
                        </div>
                        <div className="grid grid-cols-3 gap-8">
                            {[
                                { val: "40%", label: "Efficacité" },
                                { val: "10k+", label: "Utilisateurs" },
                                { val: "200+", label: "Intégrations" }
                            ].map((stat, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="text-center md:text-left space-y-2"
                                >
                                    <div className="text-4xl md:text-5xl font-bold text-white">{stat.val}</div>
                                    <div className="text-sm text-gray-500 uppercase tracking-wider">{stat.label}</div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Pricing Section */}
                <div className="py-32 bg-[#050308]">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="text-center mb-16 space-y-4">
                            <h2 className="text-4xl font-bold">Choisissez le bon plan</h2>
                            <div className="inline-flex items-center p-1 rounded-full bg-white/5 border border-white/10">
                                <button className="px-6 py-2 rounded-full bg-white/10 text-white font-medium text-sm">Mensuel</button>
                                <button className="px-6 py-2 rounded-full text-gray-400 font-medium text-sm hover:text-white transition-colors">Annuel</button>
                            </div>
                        </div>

                        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
                            {/* Starter Plan */}
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="p-8 rounded-3xl bg-[#0F0B18] border border-white/5 hover:border-white/10 transition-colors"
                            >
                                <h3 className="text-xl font-medium text-gray-400 mb-4">Starter</h3>
                                <div className="text-5xl font-bold mb-6">29$<span className="text-lg text-gray-500 font-normal">/mois</span></div>
                                <button className="w-full py-3 rounded-xl bg-white/5 border border-white/10 text-white font-medium hover:bg-white/10 transition-colors mb-8 cursor-pointer">Commencer</button>
                                <ul className="space-y-4">
                                    {['Utilisateur unique', '5 Projets', 'Support communautaire', 'Analytique de base'].map((feat, i) => (
                                        <li key={i} className="flex items-center gap-3 text-gray-400">
                                            <Check className="w-5 h-5 text-gray-600" />
                                            {feat}
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>

                            {/* Team Plan */}
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="relative p-8 rounded-3xl bg-[#0F0B18] border border-purple-500/30 overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 px-4 py-1 bg-purple-600 text-xs font-bold text-white rounded-bl-xl">POPULAIRE</div>
                                <h3 className="text-xl font-medium text-purple-400 mb-4">Équipe</h3>
                                <div className="text-5xl font-bold mb-6">99$<span className="text-lg text-gray-500 font-normal">/mois</span></div>
                                <button className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-medium hover:opacity-90 transition-opacity mb-8 shadow-lg shadow-purple-900/40 cursor-pointer">Commencer</button>
                                <ul className="space-y-4">
                                    {['Utilisateurs illimités', 'Projets illimités', 'Support prioritaire', 'Analytique avancée', 'Domaines personnalisés'].map((feat, i) => (
                                        <li key={i} className="flex items-center gap-3 text-gray-300">
                                            <div className="p-1 rounded-full bg-purple-500/20">
                                                <Check className="w-3 h-3 text-purple-400" />
                                            </div>
                                            {feat}
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        </div>
                    </div>
                </div>

                {/* FAQ Section */}
                <div className="max-w-3xl mx-auto px-6 py-32">
                    <h2 className="text-4xl font-bold text-center mb-16">Toutes vos questions. Répondues.</h2>
                    <div className="space-y-4">
                        {[
                            "Comment commencer avec Gilberto ?",
                            "Y a-t-il un essai gratuit disponible ?",
                            "Puis-je annuler mon abonnement à tout moment ?",
                            "Offrez-vous un support technique ?",
                            "Quelles intégrations supportez-vous actuellement ?"
                        ].map((q, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="rounded-xl border border-white/5 bg-white/[0.02] overflow-hidden"
                            >
                                <button onClick={() => toggleFaq(i)} className="w-full flex items-center justify-between p-6 text-left hover:bg-white/[0.02] transition-colors cursor-pointer">
                                    <span className="font-medium text-lg">{q}</span>
                                    {openFaq === i ? <Minus className="w-5 h-5 text-purple-400" /> : <Plus className="w-5 h-5 text-gray-500" />}
                                </button>
                                <motion.div
                                    initial={false}
                                    animate={{ height: openFaq === i ? "auto" : 0 }}
                                    className="overflow-hidden"
                                >
                                    <div className="px-6 pb-6 text-gray-400 leading-relaxed">
                                        Oui, absolument. Nous avons conçu notre plateforme pour être aussi flexible que possible pour répondre à vos besoins.
                                    </div>
                                </motion.div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Bottom CTA Banner */}
                <div className="px-6 pb-20">
                    <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="max-w-7xl mx-auto rounded-[3rem] bg-gradient-to-b from-[#1A1527] to-[#090611] border border-white/10 p-12 md:p-24 text-center relative overflow-hidden"
                    >
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-purple-500/10 via-transparent to-transparent pointer-events-none" />

                        <div className="relative z-10 space-y-8">
                            <h2 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-8">
                                Boostez la créativité. <br />
                                Maximisez l'efficacité.
                            </h2>
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                                <button className="px-8 py-4 rounded-full bg-white text-black font-bold hover:bg-gray-200 transition-colors cursor-pointer">
                                    COMMENCER GRATUITEMENT
                                </button>
                                <button className="px-8 py-4 rounded-full bg-transparent border border-white/20 text-white font-medium hover:bg-white/5 transition-colors cursor-pointer">
                                    VOIR LES PLANS
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </div>

            </main >
            <footer className="border-t border-white/5 bg-[#050308] py-20 px-6">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 text-sm">
                    <div className="space-y-4">
                        <h4 className="text-xl font-bold">Gilberto.</h4>
                        <p className="text-gray-400">Rendre le web plus rapide, un site à la fois.</p>
                        <div className="flex gap-4 pt-2">
                            <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors"><Twitter className="w-4 h-4" /></a>
                            <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors"><Github className="w-4 h-4" /></a>
                            <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors"><Linkedin className="w-4 h-4" /></a>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h5 className="font-semibold text-white">Pages</h5>
                        <ul className="space-y-2 text-gray-400">
                            <li><a href="#" className="hover:text-white transition-colors">Accueil</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">À propos</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Fonctionnalités</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Intégrations</a></li>
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h5 className="font-semibold text-white">Utilitaires</h5>
                        <ul className="space-y-2 text-gray-400">
                            <li><a href="#" className="hover:text-white transition-colors">Détails du blog</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Détails de l'intégration</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Erreur 404</a></li>
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h5 className="font-semibold text-white">Légal</h5>
                        <ul className="space-y-2 text-gray-400">
                            <li><a href="#" className="hover:text-white transition-colors">Politique de confidentialité</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Conditions d'utilisation</a></li>
                        </ul>
                    </div>
                </div>
                <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 text-center text-gray-500 text-sm">
                    <p>© Gilberto 2025. Tous droits réservés.</p>
                </div>
            </footer>
        </div >
    );
}