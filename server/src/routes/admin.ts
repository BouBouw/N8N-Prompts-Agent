import { Router } from 'express';
import { 
  getPendingUsers, 
  getAllUsers, 
  approveUser, 
  rejectUser,
  deleteUser 
} from '../controllers/adminController';
import { authenticateToken, requireAdmin } from '../middleware/auth';

const router = Router();

// Toutes les routes admin nécessitent l'authentification et le rôle admin
router.use(authenticateToken);
router.use(requireAdmin);

// Routes d'administration
router.get('/users/pending', getPendingUsers);
router.get('/users', getAllUsers);
router.patch('/users/:userId/approve', approveUser);
router.patch('/users/:userId/reject', rejectUser);
router.delete('/users/:userId', deleteUser);

export default router;
