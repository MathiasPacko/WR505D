# WR505D - MovieDB Frontend

Application Vue.js 3 pour la gestion de films et d'acteurs, avec authentification JWT et interface d'administration.

## Technologies utilisées

- **Vue 3** - Framework JavaScript progressif
- **Vite** - Build tool et dev server
- **Vue Router 4** - Gestion du routing
- **Pinia** - Store de gestion d'état
- **Axios** - Client HTTP pour les appels API
- **TailwindCSS** - Framework CSS utilitaire
- **Cypress** - Tests E2E (End-to-End)

## Fonctionnalités

### Partie Publique
- **Page d'accueil** - Présentation et films en vedette
- **Liste des films** - Navigation paginée avec recherche
- **Détail d'un film** - Informations complètes, acteurs, catégories
- **Liste des acteurs** - Navigation paginée
- **Détail d'un acteur** - Informations et filmographie
- **Connexion** - Authentification JWT

### Partie Administration (Authentification requise)
- **Dashboard** - Statistiques et actions rapides
- **Gestion des films** - CRUD complet (Create, Read, Update, Delete)
- **Gestion des acteurs** - CRUD complet
- **Gestion des catégories** - CRUD complet
- **Gestion des utilisateurs** - CRUD complet avec rôles

## Prérequis

- Node.js (version 18 ou supérieure)
- npm ou yarn
- Backend API wr506d fonctionnel (Symfony + API Platform)

## Installation

1. **Cloner le projet**
```bash
cd /root/buts5/www/html/wr505d
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Configuration de l'API**

Le fichier `src/services/api.js` contient la configuration de l'URL de l'API backend :
```javascript
const API_URL = 'http://localhost:8000/api'
const AUTH_URL = 'http://localhost:8000'
```

Modifiez ces URLs si votre backend est hébergé ailleurs.

## Démarrage

### Mode développement

```bash
npm run dev
```

L'application sera accessible sur `http://localhost:5173`

### Build de production

```bash
npm run build
```

Les fichiers de production seront générés dans le dossier `dist/`.

### Prévisualisation du build

```bash
npm run preview
```

## Tests E2E avec Cypress

### Ouvrir Cypress en mode interactif

```bash
npm run test:e2e
```

### Exécuter les tests en mode headless

```bash
npm run test:e2e:headless
```

### Tests disponibles

Les tests sont organisés dans le dossier `cypress/e2e/` :

**Tests publics** (`cypress/e2e/public/`)
- `home.cy.js` - Tests de la page d'accueil
- `movies.cy.js` - Tests de la liste et recherche de films
- `actors.cy.js` - Tests de la liste d'acteurs

**Tests d'authentification** (`cypress/e2e/auth/`)
- `login.cy.js` - Tests de connexion, déconnexion et protection des routes

## Structure du projet

```
wr505d/
├── cypress/                    # Tests E2E Cypress
│   ├── e2e/
│   │   ├── auth/              # Tests d'authentification
│   │   └── public/            # Tests de la partie publique
│   ├── fixtures/              # Données de test
│   └── support/               # Commandes et configuration Cypress
├── public/                    # Assets statiques
├── src/
│   ├── assets/               # Assets (CSS, images)
│   ├── components/           # Composants Vue réutilisables
│   ├── router/               # Configuration Vue Router
│   │   └── index.js         # Routes et guards
│   ├── services/            # Services API
│   │   ├── api.js          # Configuration Axios
│   │   ├── authService.js  # Service d'authentification
│   │   ├── movieService.js # Service films
│   │   ├── actorService.js # Service acteurs
│   │   ├── categoryService.js
│   │   ├── userService.js
│   │   └── mediaService.js
│   ├── stores/              # Stores Pinia
│   │   └── auth.js         # Store d'authentification
│   ├── views/               # Composants de pages
│   │   ├── public/         # Vues publiques
│   │   │   ├── HomePage.vue
│   │   │   ├── LoginPage.vue
│   │   │   ├── MovieList.vue
│   │   │   ├── MovieDetail.vue
│   │   │   ├── ActorList.vue
│   │   │   └── ActorDetail.vue
│   │   └── admin/          # Vues admin
│   │       ├── AdminDashboard.vue
│   │       ├── AdminMovies.vue
│   │       ├── AdminMovieForm.vue
│   │       ├── AdminActors.vue
│   │       ├── AdminActorForm.vue
│   │       ├── AdminCategories.vue
│   │       └── AdminUsers.vue
│   ├── App.vue             # Composant racine
│   └── main.js             # Point d'entrée
├── index.html
├── package.json
├── vite.config.js          # Configuration Vite
├── tailwind.config.js      # Configuration TailwindCSS
├── postcss.config.js       # Configuration PostCSS
└── cypress.config.js       # Configuration Cypress
```

## Authentification

### Comptes de test

L'application utilise JWT pour l'authentification. Voici les comptes de test disponibles :

**Administrateur**
- Email: `admin@example.com`
- Mot de passe: `admin123`
- Accès: Toutes les fonctionnalités

**Utilisateur**
- Email: `test@example.com`
- Mot de passe: `password123`
- Accès: Lecture seule

### Gestion des rôles

L'application gère trois niveaux de rôles :
- `ROLE_USER` - Accès en lecture aux ressources
- `ROLE_ADMIN` - Accès complet (CRUD) aux ressources
- `ROLE_SUPER_ADMIN` - Tous les privilèges admin + switch user

## Routes

### Routes publiques
- `/` - Page d'accueil
- `/movies` - Liste des films
- `/movies/:id` - Détail d'un film
- `/actors` - Liste des acteurs
- `/actors/:id` - Détail d'un acteur
- `/login` - Page de connexion

### Routes protégées (authentification requise)
- `/admin` - Dashboard admin
- `/admin/movies` - Gestion des films
- `/admin/movies/new` - Créer un film
- `/admin/movies/edit/:id` - Modifier un film
- `/admin/actors` - Gestion des acteurs
- `/admin/actors/new` - Créer un acteur
- `/admin/actors/edit/:id` - Modifier un acteur
- `/admin/categories` - Gestion des catégories
- `/admin/users` - Gestion des utilisateurs

## API Backend

L'application communique avec l'API backend Symfony (wr506d) sur les endpoints suivants :

- `POST /auth` - Authentification (login)
- `GET /api/me` - Informations utilisateur connecté
- `GET /api/movies` - Liste des films
- `GET /api/movies/{id}` - Détail d'un film
- `POST /api/movies` - Créer un film (ROLE_ADMIN)
- `PATCH /api/movies/{id}` - Modifier un film (ROLE_ADMIN)
- `DELETE /api/movies/{id}` - Supprimer un film (ROLE_ADMIN)
- `GET /api/actors` - Liste des acteurs
- `GET /api/actors/{id}` - Détail d'un acteur
- `POST /api/actors` - Créer un acteur (ROLE_ADMIN)
- `PATCH /api/actors/{id}` - Modifier un acteur (ROLE_ADMIN)
- `DELETE /api/actors/{id}` - Supprimer un acteur (ROLE_ADMIN)
- `GET /api/categories` - Liste des catégories
- `POST /api/categories` - Créer une catégorie (ROLE_ADMIN)
- `PATCH /api/categories/{id}` - Modifier une catégorie (ROLE_ADMIN)
- `DELETE /api/categories/{id}` - Supprimer une catégorie (ROLE_ADMIN)
- `GET /api/users` - Liste des utilisateurs (ROLE_ADMIN)
- `POST /api/users` - Créer un utilisateur (ROLE_ADMIN)
- `PATCH /api/users/{id}` - Modifier un utilisateur (ROLE_ADMIN)
- `DELETE /api/users/{id}` - Supprimer un utilisateur (ROLE_ADMIN)

## Développement

### Commandes utiles

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Build de production
npm run build

# Prévisualiser le build
npm run preview

# Lancer Cypress en mode interactif
npm run test:e2e

# Lancer les tests Cypress en headless
npm run test:e2e:headless
```

### Style et conventions

- **Composition API** - Utilisation de `<script setup>` pour tous les composants
- **TailwindCSS** - Classes utilitaires pour le styling
- **data-cy** - Attributs pour les sélecteurs Cypress
- **Reactive refs** - Utilisation de `ref()` et `reactive()` pour la réactivité

## Déploiement

1. Build de production :
```bash
npm run build
```

2. Les fichiers générés dans `dist/` peuvent être déployés sur n'importe quel serveur web statique (Nginx, Apache, Netlify, Vercel, etc.)

3. Configuration nécessaire pour Vue Router en mode history :
   - Nginx : rediriger toutes les requêtes vers `index.html`
   - Apache : utiliser `.htaccess` avec `mod_rewrite`

## Auteur

Projet WR505D - Formation BTS SIO

## Licence

Projet éducatif - Tous droits réservés
