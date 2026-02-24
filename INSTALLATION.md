# 🏄 Finder de Spots de Surf en Europe

Un site web moderne pour découvrir les meilleurs spots de surf en Europe en utilisant l'IA Groq.

## 📋 Architecture du Projet

```
├── server.js              # Backend Node.js/Express
├── package.json           # Dépendances du projet
├── .env                   # Configuration (CLÉ API)
├── .gitignore            # Fichiers à ignorer
└── public/               # Frontend (static files)
    ├── index.html        # Page HTML principale
    ├── styles.css        # Styles CSS
    └── script.js         # JavaScript côté client
```

## 🚀 Installation et Démarrage

### 1. **Installer les dépendances**
```bash
npm install
```

### 2. **Configurer la clé API Groq**
- Modifiez le fichier `.env` et remplacez `votre_clé_api_groq_ici` par votre clé API réelle
- Vous pouvez obtenir une clé sur https://console.groq.com

```bash
# .env
GROQ_API_KEY=gsk_votre_clé_ici...
```

### 3. **Démarrer le serveur**
```bash
# Mode production
npm start

# Ou mode développement (auto-reload)
npm run dev
```

Le serveur démarre sur `http://localhost:3000`

## 🎯 Fonctionnalités

✅ **Interface intuitive** - Sélectionnez une région et décrivez vos critères
✅ **Recherche IA** - Utilise Groq pour trouver les meilleurs spots
✅ **Design responsive** - Fonctionne sur desktop, tablette et mobile
✅ **Sécurité** - Clé API protégée côté serveur (jamais exposée au client)
✅ **Détails complets** - Localisation, niveau, saison, caractéristiques des vagues

## 📝 Comment utiliser

1. Ouvrez `http://localhost:3000` dans votre navigateur
2. Sélectionnez une région (Portugal, France, Espagne, etc.)
3. Entrez vos critères (Ex: "Vagues puissantes, peu de monde, bon pour les débutants")
4. Cliquez sur "Rechercher"
5. Attendez que l'IA vous propose les 5 meilleurs spots !

## 🔧 Architecture Technique

### Frontend
- **HTML5** pour la structure
- **CSS3** avec animations et gradients
- **JavaScript Vanilla** pour les interactions
- Requêtes `fetch` API pour communiquer avec le serveur

### Backend
- **Node.js** avec **Express** pour le serveur
- **Axios** pour faire les requêtes à l'API Groq
- **CORS** activé pour les requêtes cross-origin
- **dotenv** pour gérer les variables d'environnement

### API Groq
- Modèle: `mixtral-8x7b-32768`
- Endpoint: `https://api.groq.com/openai/v1/chat/completions`

## 🔐 Sécurité

⚠️ **Important**: La clé API Groq ne doit JAMAIS être exposée au client. C'est pourquoi:
- .env est dans .gitignore
- La clé API est stockée uniquement côté serveur
- Le frontend envoie les requêtes au backend qui se charge de l'authentification

## 🎨 Personnalisation

### Ajouter d'autres régions
Modifiez le select dans `public/index.html`:
```html
<option value="Nouvelle Région">Nouvelle Région</option>
```

### Changer le modèle Groq
Modifiez `server.js` ligne ~50:
```javascript
model: 'mixtral-8x7b-32768'  // Changez par un autre modèle
```

### Modifier le prompt
Changez le prompt dans `server.js` pour obtenir d'autres types d'informations

## 🐛 Dépannage

**Erreur: "Clé API Groq invalide"**
- Vérifiez votre clé dans .env
- Assurez-vous qu'elle est correcte sur https://console.groq.com

**Erreur: "Clé API Groq non configurée"**
- Assurez-vous que le fichier .env existe
- Redémarrez le serveur après modification du .env

**Localhost refuses de se connecter**
- Vérifiez que le port 3000 n'est pas utilisé
- Changez le port: `PORT=3001 npm start`

## 📚 Ressources

- [Documentation Groq](https://console.groq.com/docs)
- [Documentation Express](https://expressjs.com/)
- [API Fetch JavaScript](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)

## 📄 Licence

Libre d'utilisation. Amusez-vous bien ! 🏄‍♂️🌊
