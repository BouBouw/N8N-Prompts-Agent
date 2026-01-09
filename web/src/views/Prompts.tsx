import React from 'react';
import { useParams, useOutletContext } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Loader2, Sparkles, Bot, User } from 'lucide-react';

interface Message {
    id: number;
    role: 'user' | 'assistant';
    content: string;
    createdAt: string;
}

interface OutletContext {
    loadConversations: () => void;
}

export default function Prompts() {
    const { conversationId } = useParams();
    const { loadConversations } = useOutletContext<OutletContext>();
    const [messages, setMessages] = React.useState<Message[]>([]);
    const [input, setInput] = React.useState('');
    const [isLoading, setIsLoading] = React.useState(false);
    const [currentConversationId, setCurrentConversationId] = React.useState<number | null>(
        conversationId ? parseInt(conversationId) : null
    );
    const messagesEndRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
        if (conversationId) {
            loadConversation(parseInt(conversationId));
        } else {
            setMessages([]);
            setCurrentConversationId(null);
        }
    }, [conversationId]);

    React.useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    const loadConversation = async (convId: number) => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`http://localhost:3001/api/conversations/${convId}/messages`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.ok) {
                const data = await response.json();
                setMessages(data);
                setCurrentConversationId(convId);
            }
        } catch (error) {
            console.error('Erreur lors du chargement de la conversation:', error);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMessage = input.trim();
        setInput('');
        setIsLoading(true);

        try {
            const token = localStorage.getItem('token');
            
            // Si pas de conversation, en créer une nouvelle
            let convId = currentConversationId;
            if (!convId) {
                const createResponse = await fetch('http://localhost:3001/api/conversations', {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        title: userMessage.substring(0, 50) + (userMessage.length > 50 ? '...' : '')
                    })
                });

                if (!createResponse.ok) throw new Error('Erreur lors de la création de la conversation');
                
                const newConv = await createResponse.json();
                convId = newConv.id;
                setCurrentConversationId(convId);
                loadConversations(); // Recharger la liste des conversations
            }

            // Ajouter le message utilisateur localement
            const tempUserMessage: Message = {
                id: Date.now(),
                role: 'user',
                content: userMessage,
                createdAt: new Date().toISOString()
            };
            setMessages(prev => [...prev, tempUserMessage]);

            // Envoyer le message au serveur
            const response = await fetch(`http://localhost:3001/api/conversations/${convId}/messages`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    content: userMessage
                })
            });

            if (!response.ok) throw new Error('Erreur lors de l\'envoi du message');

            const data = await response.json();
            
            // Ajouter la réponse de l'assistant
            setMessages(prev => [...prev, data.assistantMessage]);

        } catch (error) {
            console.error('Erreur lors de l\'envoi du message:', error);
            // Retirer le message temporaire en cas d'erreur
            setMessages(prev => prev.slice(0, -1));
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-full relative">
            {/* Background Effects */}
            <motion.div
                animate={{ opacity: [0.3, 0.5, 0.3], scale: [1, 1.1, 1] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="fixed top-0 right-0 w-[600px] h-[600px] bg-purple-900/10 rounded-full blur-[120px] -z-10 pointer-events-none"
            />
            <div className="fixed inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:100px_100px] pointer-events-none -z-20" />

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto px-4 py-8">
                <div className="max-w-4xl mx-auto space-y-6">
                    {messages.length === 0 ? (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-center py-20"
                        >
                            <motion.div
                                animate={{ rotate: [0, 360] }}
                                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center shadow-lg shadow-purple-500/50"
                            >
                                <Sparkles className="w-10 h-10" />
                            </motion.div>
                            <h2 className="text-3xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60">
                                Comment puis-je vous aider ?
                            </h2>
                            <p className="text-gray-400 max-w-md mx-auto">
                                Commencez une conversation en posant une question ou en partageant une idée.
                            </p>
                        </motion.div>
                    ) : (
                        <AnimatePresence>
                            {messages.map((message, index) => (
                                <motion.div
                                    key={message.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                    className={`flex gap-4 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                                >
                                    {message.role === 'assistant' && (
                                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center flex-shrink-0">
                                            <Bot className="w-5 h-5" />
                                        </div>
                                    )}
                                    
                                    <div className={`max-w-[70%] ${
                                        message.role === 'user'
                                            ? 'bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl rounded-tr-md'
                                            : 'bg-white/5 border border-white/10 rounded-2xl rounded-tl-md'
                                    } px-5 py-3`}>
                                        <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
                                        <p className="text-xs text-gray-400 mt-2">
                                            {new Date(message.createdAt).toLocaleTimeString('fr-FR', {
                                                hour: '2-digit',
                                                minute: '2-digit'
                                            })}
                                        </p>
                                    </div>

                                    {message.role === 'user' && (
                                        <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                                            <User className="w-5 h-5" />
                                        </div>
                                    )}
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    )}

                    {isLoading && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex gap-4"
                        >
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center flex-shrink-0">
                                <Bot className="w-5 h-5" />
                            </div>
                            <div className="bg-white/5 border border-white/10 rounded-2xl rounded-tl-md px-5 py-3">
                                <Loader2 className="w-5 h-5 animate-spin text-purple-400" />
                            </div>
                        </motion.div>
                    )}

                    <div ref={messagesEndRef} />
                </div>
            </div>

            {/* Input Area */}
            <div className="border-t border-white/5 bg-[#0C0915]/50 backdrop-blur-xl p-4">
                <div className="max-w-4xl mx-auto">
                    <form onSubmit={handleSubmit} className="relative">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Envoyez un message..."
                            disabled={isLoading}
                            className="w-full pl-6 pr-14 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all text-white placeholder-gray-500 disabled:opacity-50"
                        />
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            type="submit"
                            disabled={!input.trim() || isLoading}
                            className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40"
                        >
                            <Send className="w-5 h-5" />
                        </motion.button>
                    </form>
                    <p className="text-xs text-gray-500 text-center mt-3">
                        Les réponses peuvent contenir des erreurs. Vérifiez les informations importantes.
                    </p>
                </div>
            </div>
        </div>
    );
}
