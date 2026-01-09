import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import pool from '../config/database';
import { User, UserResponse } from '../types/User';
import { RowDataPacket } from 'mysql2';

export const register = async (req: Request, res: Response) => {
  try {
    const { email, password, firstName, lastName } = req.body;

    // Validation
    if (!email || !password || !firstName || !lastName) {
      return res.status(400).json({ message: 'Tous les champs sont requis' });
    }

    // Vérifier si l'email existe déjà
    const [existingUsers] = await pool.query<RowDataPacket[]>(
      'SELECT id FROM users WHERE email = ?',
      [email]
    );

    if (existingUsers.length > 0) {
      return res.status(400).json({ message: 'Cet email est déjà utilisé' });
    }

    // Hash du mot de passe
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insertion de l'utilisateur avec status 'pending'
    const [result] = await pool.query(
      'INSERT INTO users (email, password, firstName, lastName, status) VALUES (?, ?, ?, ?, ?)',
      [email, hashedPassword, firstName, lastName, 'pending']
    );

    res.status(201).json({ 
      message: 'Inscription réussie. Votre compte est en attente d\'approbation par un administrateur.' 
    });
  } catch (error) {
    console.error('Erreur lors de l\'inscription:', error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({ message: 'Email et mot de passe requis' });
    }

    // Récupérer l'utilisateur
    const [users] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );

    if (users.length === 0) {
      return res.status(401).json({ message: 'Email ou mot de passe incorrect' });
    }

    const user = users[0] as User;

    // Vérifier le statut du compte
    if (user.status === 'pending') {
      return res.status(403).json({ 
        message: 'Votre compte est en attente d\'approbation par un administrateur.' 
      });
    }

    if (user.status === 'rejected') {
      return res.status(403).json({ 
        message: 'Votre compte a été rejeté. Veuillez contacter un administrateur.' 
      });
    }

    // Vérifier le mot de passe
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({ message: 'Email ou mot de passe incorrect' });
    }

    // Créer le token JWT
    const token = jwt.sign(
      { 
        id: user.id, 
        email: user.email, 
        role: user.role,
        status: user.status 
      },
      process.env.JWT_SECRET!,
      { expiresIn: '24h' }
    );

    // Retourner les informations de l'utilisateur (sans le mot de passe)
    const userResponse: UserResponse = {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
      status: user.status
    };

    res.json({ 
      message: 'Connexion réussie',
      token,
      user: userResponse 
    });
  } catch (error) {
    console.error('Erreur lors de la connexion:', error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

export const getProfile = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;

    const [users] = await pool.query<RowDataPacket[]>(
      'SELECT id, email, firstName, lastName, role, status, createdAt FROM users WHERE id = ?',
      [userId]
    );

    if (users.length === 0) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }

    res.json(users[0]);
  } catch (error) {
    console.error('Erreur lors de la récupération du profil:', error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};
