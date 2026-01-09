import { Router } from 'express';
import {
  getConversations,
  createConversation,
  deleteConversation,
  getMessages,
  createMessage
} from '../controllers/conversationController';
import { authenticateToken } from '../middleware/auth';

const router = Router();

// Toutes les routes nécessitent l'authentification
router.use(authenticateToken);

// Routes pour les conversations
router.get('/', getConversations);
router.post('/', createConversation);
router.delete('/:conversationId', deleteConversation);

// Routes pour les messages
router.get('/:conversationId/messages', getMessages);
router.post('/:conversationId/messages', createMessage);

export default router;
