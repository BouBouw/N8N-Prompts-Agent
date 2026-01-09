import { Response } from 'express';
import pool from '../config/database';
import { RowDataPacket } from 'mysql2';
import { AuthRequest } from '../middleware/auth';

export const getPendingUsers = async (req: AuthRequest, res: Response) => {
  try {
    const [users] = await pool.query<RowDataPacket[]>(
      'SELECT id, email, firstName, lastName, status, createdAt FROM users WHERE status = ? ORDER BY createdAt DESC',
      ['pending']
    );

    res.json(users);
  } catch (error) {
    console.error('Erreur lors de la récupération des utilisateurs en attente:', error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

export const getAllUsers = async (req: AuthRequest, res: Response) => {
  try {
    const [users] = await pool.query<RowDataPacket[]>(
      'SELECT id, email, firstName, lastName, role, status, createdAt FROM users ORDER BY createdAt DESC'
    );

    res.json(users);
  } catch (error) {
    console.error('Erreur lors de la récupération des utilisateurs:', error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

export const approveUser = async (req: AuthRequest, res: Response) => {
  try {
    const { userId } = req.params;

    const [result] = await pool.query(
      'UPDATE users SET status = ? WHERE id = ?',
      ['approved', userId]
    );

    res.json({ message: 'Utilisateur approuvé avec succès' });
  } catch (error) {
    console.error('Erreur lors de l\'approbation de l\'utilisateur:', error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

export const rejectUser = async (req: AuthRequest, res: Response) => {
  try {
    const { userId } = req.params;

    const [result] = await pool.query(
      'UPDATE users SET status = ? WHERE id = ?',
      ['rejected', userId]
    );

    res.json({ message: 'Utilisateur rejeté' });
  } catch (error) {
    console.error('Erreur lors du rejet de l\'utilisateur:', error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

export const deleteUser = async (req: AuthRequest, res: Response) => {
  try {
    const { userId } = req.params;

    // Empêcher la suppression de son propre compte
    if (req.user?.id === parseInt(userId)) {
      return res.status(400).json({ message: 'Vous ne pouvez pas supprimer votre propre compte' });
    }

    const [result] = await pool.query(
      'DELETE FROM users WHERE id = ?',
      [userId]
    );

    res.json({ message: 'Utilisateur supprimé avec succès' });
  } catch (error) {
    console.error('Erreur lors de la suppression de l\'utilisateur:', error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};
