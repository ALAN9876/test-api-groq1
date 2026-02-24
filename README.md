# 🏄 Finder de Spots de Surf en Europe

Un site web moderne pour découvrir les meilleurs spots de surf en Europe en utilisant l'IA Groq.

## 🎯 Vue d'ensemble

Ce projet crée une interface complète pour rechercher les meilleurs spots de surf en Europe. Il exploite la puissance de l'IA Groq pour fournir des recommandations personnalisées basées sur vos critères.

**Fonctionnalités clés:**
- 🌐 Interface web moderne et responsive
- 🤖 Recherche alimentée par l'IA Groq
- 🔐 Architecture sécurisée (API key côté serveur)
- 📱 Compatible desktop, tablette et mobile
- ⚡ Réponses rapides grâce au modèle Mixtral

## 🚀 Démarrage rapide

### Prérequis
- Node.js (v14+)
- Une clé API Groq (gratuite sur https://console.groq.com)

### Installation

1. **Clonez et installez les dépendances**
```bash
npm install
```

2. **Configurez votre clé API**
```bash
# Ouvrez .env et remplacez votre_clé_api_groq_ici par votre vrai clé
GROQ_API_KEY=gsk_votre_clé_ici...
```

3. **Lancez le serveur**
```bash
npm start
# ou en mode développement
npm run dev
```

4. **Ouvrez le site**
Allez sur `http://localhost:3000` dans votre navigateur

## 📁 Structure du Projet

```
test-api-groq1/
├── public/
│   ├── index.html        # Interface utilisateur
│   ├── styles.css        # Styling moderne
│   └── script.js         # Logique frontend
├── server.js             # Backend Express
├── package.json          # Dépendances
├── .env                  # Configuration (SECRET)
├── .gitignore           # Fichiers ignorés
├── INSTALLATION.md      # Guide d'installation détaillé
└── README.md            # Ce fichier
```

## 🔧 Comment ça fonctionne

### Flux de l'application

```
1. Utilisateur → Remplit formulaire avec région + critères
2. Frontend → Envoie via fetch() au backend
3. Backend → Appelle l'API Groq avec la clé API
4. Groq IA → Génère les meilleurs spots selon critères
5. Backend → Retourne les résultats au frontend
6. Frontend → Affiche les résultats formatés
```

### Exemple d'entrée utilisateur
- **Région**: Portugal
- **Critères**: "Vagues puissantes, peu de monde, beach breaks"

### Résultat
L'IA retourne 5 spots de surf détaillés avec:
- Localisation exacte
- Niveau de difficulté
- Meilleure saison
- Caractéristiques des vagues
- Équipements à proximité

## 🛠️ Personnalisation

### Ajouter des régions
Dans `public/index.html`, modifiez le select:
```html
<option value="Nouvelle Région">Nouvelle Région</option>
```

### Changer le modèle IA
Dans `server.js`, ligne ~50:
```javascript
model: 'mixtral-8x7b-32768'  // Autres options: llama-2, neural-chat...
```

### Modifier le style
Éditez `public/styles.css` pour personnaliser les couleurs et l'apparence

## 🔐 Sécurité

✅ **Clé API protégée**: Jamais exposée au client
✅ **Validation d'entrée**: Les paramètres sont vérifiés
✅ **CORS activé**: Limité au localhost par défaut
✅ **.env gitignored**: Les secrets ne sont jamais committés

## 📊 Technologies utilisées

**Frontend:**
- HTML5, CSS3, JavaScript ES6+
- Fetch API pour les requêtes

**Backend:**
- Node.js + Express.js
- Axios pour les requêtes HTTP
- dotenv pour la gestion des secrets

**IA:**
- API Groq (Mixtral 8x7b)
- Prompt engineering pour résultats optimaux

## 📝 Variables d'environnement

```env
# .env
GROQ_API_KEY=gsk_xxxxx...    # Votre clé API Groq
PORT=3000                     # Port du serveur (optionnel)
```

## 🐛 Résolution de problèmes

| Problème | Solution |
|----------|----------|
| "Clé API invalide" | Vérifiez votre clé sur https://console.groq.com |
| "Port déjà utilisé" | Changez le port: `PORT=3001 npm start` |
| "Localhost refuses" | Vérifiez que le serveur est bien lancé |
| "CORS error" | Redémarrez le serveur et videz le cache navigateur |

## 📚 Ressources utiles

- [Groq Console](https://console.groq.com) - Obtenez votre clé API
- [Groq Documentation](https://console.groq.com/docs) - API Reference
- [Express.js Docs](https://expressjs.com/) - Framework backend
- [Fetch API](https://developer.mozilla.org/docs/Web/API/Fetch_API) - Requêtes HTTP

## 🎓 Apprentissage

Ce projet démontre:
- Comment créer une API REST avec Express
- Gestion sécurisée des clés API
- Intégration d'une API externe (Groq)
- Développement frontend/backend fonctionnel
- Bonnes pratiques de sécurité web

## 💡 Idées d'améliorations

- 🗺️ Ajouter une carte interactive des spots
- 💾 Sauvegarder les favoris en base de données
- 📸 Afficher des photos des spots
- ⭐ Système de notation des spots
- 🌊 Intégrer des données météo/vagues en temps réel
- 📱 Application mobile avec React Native

## 📄 Licence

Libre d'utilisation. Happy Surfing! 🏄‍♂️🌊