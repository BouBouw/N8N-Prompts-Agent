# Backend Server - API d'authentification

Serveur backend Node.js avec authentification et système d'approbation des utilisateurs.

## 🚀 Installation

```bash
cd server
npm install
```

## ⚙️ Configuration

1. Copiez le fichier `.env.example` vers `.env`:
```bash
copy .env.example .env
```

2. Modifiez les variables dans `.env`:
```env
PORT=3001
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=votre_mot_de_passe
DB_NAME=n8n_prompts_db
JWT_SECRET=votre_cle_secrete_jwt
```

3. Créez la base de données MySQL:
```bash
mysql -u root -p < schema.sql
```

## 🏃 Lancement

### Mode développement
```bash
npm run dev
```

### Mode production
```bash
npm run build
npm start
```

## 📡 Endpoints API

### Authentification

#### POST `/api/auth/register`
Inscription d'un nouvel utilisateur (statut: pending)
```json
{
  "email": "user@example.com",
  "password": "motdepasse",
  "firstName": "Jean",
  "lastName": "Dupont"
}
```

#### POST `/api/auth/login`
Connexion (uniquement pour les utilisateurs approuvés)
```json
{
  "email": "user@example.com",
  "password": "motdepasse"
}
```

Réponse:
```json
{
  "message": "Connexion réussie",
  "token": "jwt_token...",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "firstName": "Jean",
    "lastName": "Dupont",
    "role": "user",
    "status": "approved"
  }
}
```

#### GET `/api/auth/profile`
Récupérer le profil de l'utilisateur connecté
Headers: `Authorization: Bearer <token>`

### Administration (rôle admin requis)

#### GET `/api/admin/users`
Liste de tous les utilisateurs

#### GET `/api/admin/users/pending`
Liste des utilisateurs en attente d'approbation

#### PATCH `/api/admin/users/:userId/approve`
Approuver un utilisateur

#### PATCH `/api/admin/users/:userId/reject`
Rejeter un utilisateur

#### DELETE `/api/admin/users/:userId`
Supprimer un utilisateur

## 🔐 Système d'authentification

1. **Inscription**: Les nouveaux utilisateurs s'inscrivent avec le statut "pending"
2. **Approbation**: Un administrateur doit approuver le compte
3. **Connexion**: Seuls les utilisateurs avec statut "approved" peuvent se connecter
4. **JWT**: Token JWT valide 24h pour l'authentification

## 🗄️ Base de données

### Table: users
- `id`: Identifiant unique
- `email`: Email unique
- `password`: Mot de passe hashé (bcrypt)
- `firstName`: Prénom
- `lastName`: Nom
- `role`: 'user' | 'admin'
- `status`: 'pending' | 'approved' | 'rejected'
- `createdAt`: Date de création
- `updatedAt`: Date de mise à jour

## 🛡️ Sécurité

- Mots de passe hashés avec bcrypt
- Authentification JWT
- Protection des routes admin
- Validation des données
- CORS activé
