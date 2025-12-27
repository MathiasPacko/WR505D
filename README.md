# Rellflix - Frontend Vue.js

Application de gestion de films style Netflix développée avec Vue 3 et Tailwind CSS.

## 🎯 Prérequis

- Node.js 18+ et npm
- Backend Symfony (wr506d) configuré et lancé sur `http://127.0.0.1:8000`

## 📦 Installation

```bash
# Installer les dépendances
npm install
```

## 🚀 Lancement

```bash
# Mode développement (avec hot-reload)
npm run dev
```

L'application sera accessible sur : `http://localhost:5173`

## 🔐 Comptes de test

### Administrateur
- Email : `admin@example.com`
- Mot de passe : `admin123`

### Utilisateur
- Email : `test@example.com`
- Mot de passe : `password123`

## 🏗️ Structure du projet

```
src/
├── assets/         # CSS (Tailwind + thème Netflix)
├── components/     # Composants Vue réutilisables
├── router/         # Configuration des routes
├── services/       # Services API (axios)
├── stores/         # State management (Pinia)
└── views/
    ├── public/     # Pages publiques (accueil, films, acteurs)
    └── admin/      # Pages admin (CRUD)
```

## 🎨 Fonctionnalités

### Pages publiques
- 🏠 Accueil avec films en tendance
- 🎬 Liste et détails des films
- 👤 Liste et détails des acteurs
- 🔍 Recherche de films

### Pages admin (authentification requise)
- 📊 Dashboard avec statistiques
- ✏️ CRUD Films (nom, description, durée, budget, catégories, acteurs)
- ✏️ CRUD Acteurs (prénom, nom, date de naissance, nationalité)
- ✏️ CRUD Catégories
- ✏️ CRUD Utilisateurs

## 🔗 Intégration avec le backend

Le frontend communique avec l'API Symfony via :
- URL de base : `http://127.0.0.1:8000/api`
- Authentification : JWT Bearer Token
- Format : JSON-LD (Hydra)

## 🧪 Tests

```bash
# Lancer Cypress (tests E2E)
npm run test:e2e
```

## 📝 Technologies

- Vue 3 (Composition API)
- Vite
- Vue Router 4
- Pinia (state management)
- Axios (HTTP client)
- Tailwind CSS
- Cypress (tests E2E)

## 🎨 Design

Thème inspiré de Netflix avec :
- Fond noir (#141414)
- Couleur principale rouge (#E50914)
- Gradients colorés pour les films et acteurs
- Design responsive

---

**⚠️ Important** : Assurez-vous que le backend Symfony (wr506d) est lancé avant de démarrer le frontend.
