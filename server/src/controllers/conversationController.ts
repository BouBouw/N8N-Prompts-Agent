import { Response } from 'express';
import pool from '../config/database';
import { RowDataPacket } from 'mysql2';
import { AuthRequest } from '../middleware/auth';

// Obtenir toutes les conversations de l'utilisateur
export const getConversations = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;

    const [conversations] = await pool.query<RowDataPacket[]>(
      'SELECT id, title, createdAt, updatedAt FROM conversations WHERE userId = ? ORDER BY updatedAt DESC',
      [userId]
    );

    res.json(conversations);
  } catch (error) {
    console.error('Erreur lors de la récupération des conversations:', error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

// Créer une nouvelle conversation
export const createConversation = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    const { title } = req.body;

    if (!title) {
      return res.status(400).json({ message: 'Le titre est requis' });
    }

    const [result] = await pool.query(
      'INSERT INTO conversations (userId, title) VALUES (?, ?)',
      [userId, title]
    );

    const conversationId = (result as any).insertId;

    res.status(201).json({
      id: conversationId,
      title,
      createdAt: new Date().toISOString()
    });
  } catch (error) {
    console.error('Erreur lors de la création de la conversation:', error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

// Supprimer une conversation
export const deleteConversation = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    const { conversationId } = req.params;

    // Vérifier que la conversation appartient à l'utilisateur
    const [conversations] = await pool.query<RowDataPacket[]>(
      'SELECT id FROM conversations WHERE id = ? AND userId = ?',
      [conversationId, userId]
    );

    if (conversations.length === 0) {
      return res.status(404).json({ message: 'Conversation non trouvée' });
    }

    await pool.query('DELETE FROM conversations WHERE id = ?', [conversationId]);

    res.json({ message: 'Conversation supprimée avec succès' });
  } catch (error) {
    console.error('Erreur lors de la suppression de la conversation:', error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

// Obtenir tous les messages d'une conversation
export const getMessages = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    const { conversationId } = req.params;

    // Vérifier que la conversation appartient à l'utilisateur
    const [conversations] = await pool.query<RowDataPacket[]>(
      'SELECT id FROM conversations WHERE id = ? AND userId = ?',
      [conversationId, userId]
    );

    if (conversations.length === 0) {
      return res.status(404).json({ message: 'Conversation non trouvée' });
    }

    const [messages] = await pool.query<RowDataPacket[]>(
      'SELECT id, role, content, createdAt FROM messages WHERE conversationId = ? ORDER BY createdAt ASC',
      [conversationId]
    );

    res.json(messages);
  } catch (error) {
    console.error('Erreur lors de la récupération des messages:', error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

// Créer un nouveau message et générer une réponse
export const createMessage = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    const { conversationId } = req.params;
    const { content } = req.body;

    if (!content) {
      return res.status(400).json({ message: 'Le contenu est requis' });
    }

    // Vérifier que la conversation appartient à l'utilisateur
    const [conversations] = await pool.query<RowDataPacket[]>(
      'SELECT id FROM conversations WHERE id = ? AND userId = ?',
      [conversationId, userId]
    );

    if (conversations.length === 0) {
      return res.status(404).json({ message: 'Conversation non trouvée' });
    }

    // Sauvegarder le message de l'utilisateur
    await pool.query(
      'INSERT INTO messages (conversationId, role, content) VALUES (?, ?, ?)',
      [conversationId, 'user', content]
    );

    // Générer une réponse de l'assistant (pour l'instant, une réponse simple)
    // TODO: Intégrer avec n8n ou un LLM
    const assistantResponse = generateAssistantResponse(content);

    const [result] = await pool.query(
      'INSERT INTO messages (conversationId, role, content) VALUES (?, ?, ?)',
      [conversationId, 'assistant', assistantResponse]
    );

    const messageId = (result as any).insertId;

    // Mettre à jour la date de modification de la conversation
    await pool.query(
      'UPDATE conversations SET updatedAt = CURRENT_TIMESTAMP WHERE id = ?',
      [conversationId]
    );

    res.json({
      assistantMessage: {
        id: messageId,
        role: 'assistant',
        content: assistantResponse,
        createdAt: new Date().toISOString()
      }
    });
  } catch (error) {
    console.error('Erreur lors de la création du message:', error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

// Fonction temporaire pour générer une réponse
// TODO: Remplacer par une vraie intégration avec n8n ou un LLM
function generateAssistantResponse(userMessage: string): string {
  const responses = [
    "C'est une excellente question ! Laissez-moi y réfléchir...",
    "Je comprends ce que vous voulez dire. Voici ce que je pense...",
    "Intéressant ! Voici quelques idées à ce sujet...",
    "D'accord, je vais vous aider avec ça.",
    "C'est un sujet passionnant ! Voici mon analyse..."
  ];

  const randomResponse = responses[Math.floor(Math.random() * responses.length)];
  
  return `${randomResponse}\n\n[Note: Cette réponse est temporaire. L'intégration avec n8n ou un LLM est à venir pour des réponses plus intelligentes et contextuelles.]`;
}
