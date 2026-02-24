import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const GROQ_API_KEY = process.env.GROQ_API_KEY;

console.log('🔍 Test de l\'API Groq...\n');
console.log('Clé API présente:', !!GROQ_API_KEY);
console.log('Clé (premiers chars):', GROQ_API_KEY?.substring(0, 15) + '...');

if (!GROQ_API_KEY) {
  console.error('❌ Erreur: Clé API non définie dans .env');
  process.exit(1);
}

async function testGroqAPI() {
  try {
    console.log('\n📡 Envoi d\'une requête de test à Groq...\n');

    const response = await axios.post(
      'https://api.groq.com/openai/v1/chat/completions',
      {
        model: 'llama-3.3-70b-versatile',
        messages: [
          {
            role: 'user',
            content: 'Bonjour, comment ça marche?'
          }
        ],
        temperature: 0.7,
        max_tokens: 100
      },
      {
        headers: {
          'Authorization': `Bearer ${GROQ_API_KEY}`,
          'Content-Type': 'application/json'
        },
        timeout: 30000
      }
    );

    console.log('✅ Requête réussie!');
    console.log('Réponse:', response.data.choices[0].message.content);
    console.log('\n🎉 Votre clé API Groq fonctionne correctement!');
    
  } catch (error) {
    console.error('❌ Erreur:', error.message);
    
    if (error.response) {
      console.error('\n📋 Détails de l\'erreur:');
      console.error('Status:', error.response.status);
      console.error('Data:', JSON.stringify(error.response.data, null, 2));
      
      if (error.response.status === 400) {
        console.error('\n💡 Erreur 400 - Requête invalide');
        console.error('Possibilités:');
        console.error('  - Clé API invalide');
        console.error('  - Format de requête incorrect');
        console.error('  - Modèle inexistant');
      } else if (error.response.status === 401) {
        console.error('\n💡 Erreur 401 - Non autorisé');
        console.error('Votre clé API est invalide ou expirée');
      } else if (error.response.status === 429) {
        console.error('\n💡 Erreur 429 - Trop de requêtes');
        console.error('Vous avez dépassé le quota');
      }
    } else {
      console.error('Erreur réseau:', error.message);
    }
    
    process.exit(1);
  }
}

testGroqAPI();
