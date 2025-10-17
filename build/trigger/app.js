// serveur.js - Configuration du serveur Express et des routes API

// Chargement des modules
const express = require('express');
const path = require('path');
const fs = require('fs/promises'); // Pour la lecture asynchrone des fichiers
const Groq = require('groq-sdk');
// Importation des services
const aiService = require('./model/groq.js'); // Notre service pour la gestion du plan et les suggestions
const dbPath = path.join(__dirname, 'database.json');
const workplanPath = path.join(__dirname, 'workplan.json'); // Chemin vers le plan de travail
const systemLogPath = path.join(__dirname, 'system.log'); // Chemin vers le journal système

// Initialisation d'Express
const app = express();
app.use(express.json()); // Middleware pour parser le corps des requêtes en JSON
app.use(express.static(path.join(__dirname, 'public'))); // Servir les fichiers statiques du dossier 'public'

// --- Configuration Groq ---
// L'API Key doit être chargée depuis les variables d'environnement dans un vrai projet
const GROQ_API_KEY = process.env.GROQ_API_KEY || "VOTRE_CLE_API_ICI";
const groq = new Groq({ apiKey: GROQ_API_KEY });
const groqModel = "llama3-8b-8192"; // Modèle rapide pour l'automatisation

// --- Fonctions Utilitaires ---

/**
 * Enregistre un message dans le fichier system.log avec un horodatage précis.
 * @param {string} message Le message à logguer.
 */
async function logSystemMessage(message) {
    const timestamp = new Date().toISOString();
    const logEntry = `[${timestamp}] [SYSTEM] ${message}\n`;
    try {
        // Ajouter le message au fichier. Si le fichier n'existe pas, il sera créé.
        await fs.appendFile(systemLogPath, logEntry, 'utf8');
    } catch (error) {
        console.error("Erreur lors de l'écriture dans system.log:", error.message);
    }
}

/**
 * Lit et parse le fichier database.json.
 * @returns {Promise<object>} Les données de la base de données.
 */
async function loadDatabase() {
    try {
        const data = await fs.readFile(dbPath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error("Erreur lors du chargement de la base de données:", error.message);
        return { config: {}, automation_log: [], automation_models: [], last_trigger_id: 0 }; // Retourne une structure par défaut
    }
}

/**
 * Appelle l'API Groq pour générer un résultat basé sur une prompt.
 * @param {string} prompt La requête à envoyer au modèle Groq.
 * @returns {Promise<string>} Le contenu de la réponse du modèle.
 */
async function generateGroqContent(prompt) {
    if (GROQ_API_KEY === "VOTRE_CLE_API_ICI" || !GROQ_API_KEY) {
        return "Erreur: Clé API Groq manquante ou non configurée. (Réponse simulée)";
    }
    try {
        const chatCompletion = await groq.chat.completions.create({
            messages: [{
                role: "user",
                content: prompt,
            }],
            model: groqModel,
            temperature: 0.5,
        });
        return chatCompletion.choices[0]?.message?.content || "Aucune réponse de l'IA.";
    } catch (error) {
        console.error("Erreur d'appel à l'API Groq:", error.message);
        return `Erreur lors de l'appel à l'IA: ${error.message}`;
    }
}

/**
 * Module de gestion du temps: Obtient l'horodatage courant au format ISO 8601 et le log.
 * @returns {string} L'horodatage courant (ex: 2023-10-27T10:00:00.000Z).
 */
function getCurrentTimestamp() {
    const timestamp = new Date().toISOString();
    // Loguer l'accès à la fonction de gestion du temps
    logSystemMessage(`Horodatage généré pour le log du trigger: ${timestamp}`);
    return timestamp;
}

// --- Routes API ---

// Route racine pour servir l'application front-end (géré par express.static, mais ajouté pour la clarté)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Route pour obtenir les données de configuration et les modèles d'automatisation
app.get('/api/config', async (req, res) => {
    const db = await loadDatabase();
    res.json({
        port: db.config.port,
        groq_model: db.config.groq_model,
        automation_models: db.automation_models || [],
        log_count: db.automation_log.length
    });
});

// NOUVELLE ROUTE: Pour obtenir le plan de travail complet
app.get('/api/workplan', async (req, res) => {
    try {
        // Utiliser aiService pour lire le workplan.json
        const plan = await aiService.getWorkPlan();
        res.json(plan);
    } catch (error) {
        res.status(500).json({ status: 'error', message: 'Impossible de lire le workplan.' });
    }
});

// NOUVELLE ROUTE: Pour obtenir une suggestion d'action VIM/CRUD basée sur l'ID de la tâche
app.get('/api/suggest-action/:taskId', async (req, res) => {
    const taskId = req.params.taskId;
    try {
        // Utiliser aiService pour obtenir la suggestion
        const suggestion = await aiService.suggestAction(taskId);
        res.json({ status: 'ok', taskId: taskId, suggestion: suggestion });
    } catch (error) {
        console.error(`Erreur lors de la suggestion pour la tâche ${taskId}:`, error.message);
        res.status(500).json({ status: 'error', message: 'Erreur lors de la génération de suggestion.' });
    }
});


// Route principale pour le déclenchement de l'automatisation (avec IA)
app.post('/api/trigger', async (req, res) => {
    const { model_id, parameters } = req.body;
    
    // 1. Logique de validation
    if (!model_id) {
        return res.status(400).json({ status: 'error', message: 'Model ID (model_id) manquant.' });
    }

    // Rechercher le modèle pour le nom d'action
    const db = await loadDatabase();
    const model = db.automation_models.find(m => m.model_id === model_id);
    const actionName = model ? model.name : `Modèle Inconnu (${model_id})`;

    // 2. Préparation du prompt pour l'IA (exemple)
    const prompt = `Analyser l'exécution du modèle "${actionName}" (ID: ${model_id}) avec les paramètres: ${JSON.stringify(parameters)}. Fournir une analyse concise de la marche à suivre, incluant la simulation d'étapes (iterations) et des risques.`;
    
    // 3. Appel à l'IA
    const ai_response = await generateGroqContent(prompt);

    // 4. Logique d'exécution simulée
    const executionStatus = Math.random() > 0.1 ? 'Success' : 'Failure'; // 90% de succès
    const iterationCount = Math.floor(Math.random() * 5) + 2; // Entre 2 et 6 itérations
    const iterations = Array.from({ length: iterationCount }, (_, i) => ({
        iteration_id: `${db.last_trigger_id + 1}-${String.fromCharCode(65 + i)}`,
        step: `Étape ${i + 1} de l'automatisation`,
        result: (i === iterationCount - 1 && executionStatus === 'Failure') ? 'Failure' : 'OK',
        duration_ms: Math.floor(Math.random() * 500) + 50
    }));
    
    // 5. Mise à jour de la BDD (ajout au log)
    const newLogEntry = {
        id: db.last_trigger_id + 1,
        name: actionName,
        timestamp: getCurrentTimestamp(), // Utilisation du "module" de gestion du temps (et log automatique)
        status: executionStatus,
        model_id: model_id,
        iterations: iterations,
        ai_analysis: ai_response
    };
    db.last_trigger_id = newLogEntry.id;
    db.automation_log.push(newLogEntry);
    
    // Enregistrement de la BDD (simulation: dans un vrai projet, utilisez fs.writeFile ici)
    // await fs.writeFile(dbPath, JSON.stringify(db, null, 2), 'utf8');

    // 6. Réponse au client
    res.json({
        status: 'ok',
        message: `Modèle '${actionName}' traité. Statut: ${executionStatus}.`,
        ai_analysis: ai_response,
        log_entry: newLogEntry
    });
});


// Exporter l'instance de l'application Express
module.exports = app;
