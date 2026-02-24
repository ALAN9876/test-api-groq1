import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const GROQ_API_KEY = process.env.GROQ_API_KEY;

const MODELS_TO_TEST = [
  'llama-3.3-70b-versatile',
  'llama-3.2-90b-vision-preview',
  'llama-3.2-11b-vision-preview',
  'llama-3.1-405b-reasoning',
  'llama-3.1-70b-versatile',
  'llama-3.1-8b-instant',
  'llama2-70b-4096',
  'gemma-7b-it',
  'gemma2-9b-it',
  'mixtral-8x7b-32768',
  'neural-chat-7b-v3-1',
];

console.log('🔍 Test de modèles Groq disponibles...\n');

if (!GROQ_API_KEY) {
  console.error('❌ Erreur: Clé API non définie dans .env');
  process.exit(1);
}

async function testModel(model) {
  try {
    const response = await axios.post(
      'https://api.groq.com/openai/v1/chat/completions',
      {
        model: model,
        messages: [
          {
            role: 'user',
            content: 'Bonjour'
          }
        ],
        temperature: 0.7,
        max_tokens: 50
      },
      {
        headers: {
          'Authorization': `Bearer ${GROQ_API_KEY}`,
          'Content-Type': 'application/json'
        },
        timeout: 10000
      }
    );

    console.log(`✅ ${model}`);
    return true;
  } catch (error) {
    const status = error.response?.status;
    const message = error.response?.data?.error?.message || error.message;
    
    if (status === 400 && message.includes('decommissioned')) {
      console.log(`❌ ${model} - DÉPRÉCIÉ`);
    } else if (status === 400) {
      console.log(`⚠️  ${model} - Erreur 400`);
    } else if (status === 401) {
      console.log(`🔐 ${model} - Clé API invalide`);
    } else {
      console.log(`⚠️  ${model} - Erreur ${status}`);
    }
    return false;
  }
}

async function findWorkingModel() {
  console.log('Test de tous les modèles...\n');
  
  for (const model of MODELS_TO_TEST) {
    await testModel(model);
    // Petit délai pour ne pas surcharger l'API
    await new Promise(resolve => setTimeout(resolve, 500));
  }
  
  console.log('\n📖 Pour voir les modèles actuels, visitez:');
  console.log('   https://console.groq.com/docs/models');
}

findWorkingModel();
