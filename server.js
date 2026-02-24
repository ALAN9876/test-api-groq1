import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import axios from 'axios';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Configuration du répertoire
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Route pour servir index.html
app.get('/', (req, res) => {
  res.sendFile(join(__dirname, 'public', 'index.html'));
});

// Route API pour rechercher des spots de surf
app.post('/api/search-spots', async (req, res) => {
  try {
    const { criteria, region } = req.body;
    
    if (!criteria || !region) {
      return res.status(400).json({ error: 'Critères et région requis' });
    }

    const groqApiKey = process.env.GROQ_API_KEY;
    
    if (!groqApiKey) {
      return res.status(500).json({ error: 'Clé API Groq non configurée' });
    }

    const prompt = `Tu es un expert en surf en Europe. Propose-moi les meilleurs spots de surf en ${region} basé sur ces critères: ${criteria}. 
    
    Formate ta réponse ainsi:
    1. Nom du spot
    - Localisation exacte
    - Niveau de difficulté
    - Meilleure saison
    - Caractéristiques des vagues
    - Équipements à proximité
    
    Donne-moi 5 spots détaillés.`;

    const requestData = {
      model: 'llama-3.3-70b-versatile',
      messages: [
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 2000
    };

    console.log('📡 Envoi à Groq:', {
      endpoint: 'https://api.groq.com/openai/v1/chat/completions',
      model: requestData.model,
      hasKey: !!groqApiKey
    });

    const response = await axios.post(
      'https://api.groq.com/openai/v1/chat/completions',
      requestData,
      {
        headers: {
          'Authorization': `Bearer ${groqApiKey}`,
          'Content-Type': 'application/json'
        },
        timeout: 30000
      }
    );

    const spotsList = response.data.choices[0].message.content;
    
    res.json({
      success: true,
      region: region,
      criteria: criteria,
      spots: spotsList
    });

  } catch (error) {
    console.error('Erreur API Groq:', error.message);
    console.error('Détails complètes:', error.response?.data || error);
    
    if (error.response?.status === 401) {
      return res.status(401).json({ error: 'Clé API Groq invalide' });
    }
    
    if (error.response?.status === 400) {
      return res.status(400).json({ 
        error: 'Erreur 400 - Requête invalide',
        details: error.response?.data?.error?.message || 'Vérifiez votre clé API et le format de la requête'
      });
    }
    
    res.status(500).json({ 
      error: 'Erreur lors de la recherche',
      details: error.message 
    });
  }
});

// Démarrage du serveur
app.listen(PORT, () => {
  console.log(`🏄 Serveur de spots de surf lancé sur http://localhost:${PORT}`);
  console.log('📍 Assurez-vous que la clé API Groq est définie dans .env');
});
