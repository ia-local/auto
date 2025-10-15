// server-groq.js (simplifié pour les cartes dynamiques)
// Note : Ce fichier utilise l'API Gemini (via GoogleGenerativeAI) comme dans le code fourni.
// Pour utiliser Groq, vous devrez remplacer 'GoogleGenerativeAI' et 'gemini-2.0-flash'
// par le SDK et les modèles Groq appropriés, comme discuté précédemment.

require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const cors = require('cors');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const QRCode = require('qrcode');

// Vérifiez si la clé API est définie dans les variables d'environnement
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

if (!GEMINI_API_KEY) {
    console.warn("GEMINI_API_KEY n'est pas définie dans les variables d'environnement. Le serveur ne pourra pas communiquer avec l'API Gemini.");
    console.warn("Pour un environnement local, définissez-la comme 'export GEMINI_API_KEY=YOUR_API_KEY_HERE' avant de lancer 'node server-groq.js'");
}

const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
// Modèle Gemini à utiliser.
const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

const app = express();
const PORT = process.env.PORT || 5007;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Sert les fichiers statiques du dossier 'public'
const publicPath = path.join(__dirname, 'src');
app.use(express.static(publicPath));
console.log(`Le serveur sert les fichiers statiques depuis : ${publicPath}`);

// --- Routes pour les Pages HTML (simplifiées) ---
app.get('/', (req, res) => {
    // Cela servira votre fichier index.html (qui pourrait contenir la logique pour appeler /generate-card)
    res.sendFile(path.join(__dirname, 'src', 'index.html'));
});


// Démarrage du serveur
app.listen(PORT, () => {
    console.log(`Serveur Express en cours d'exécution sur http://localhost:${PORT}`);
    console.log('\nRoutes disponibles :');
});