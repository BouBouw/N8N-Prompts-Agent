-- Création de la base de données
CREATE DATABASE IF NOT EXISTS n8n_prompts_db;
USE n8n_prompts_db;

-- Table des utilisateurs
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  firstName VARCHAR(100) NOT NULL,
  lastName VARCHAR(100) NOT NULL,
  role ENUM('user', 'admin') DEFAULT 'user',
  status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_status (status)
);

-- Créer un utilisateur admin par défaut (mot de passe: admin123)
-- Hash bcrypt de "admin123": $2a$10$...
INSERT INTO users (email, password, firstName, lastName, role, status) 
VALUES (
  'admin@example.com', 
  '$2a$10$YourHashedPasswordHere', 
  'Admin', 
  'User', 
  'admin', 
  'approved'
);
