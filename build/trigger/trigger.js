// trigger.js - Fichier d'entrée principal pour démarrer le serveur

const app = require('./serveur');
const path = require('path');
const fs = require('fs');

// Fonction pour charger la configuration initiale (port)
function loadConfig() {
    try {
        const dbPath = path.join(__dirname, 'database.json');
        const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
        return db.config.port || 3000;
    } catch (e) {
        console.warn("Avertissement: Impossible de lire database.json ou port non trouvé. Utilisation du port par défaut 3000.");
        return 3000;
    }
}

const PORT = loadConfig();

// Démarrage du serveur
app.listen(PORT, () => {
    console.log(`Serveur démarré avec succès sur le port ${PORT}`);
    console.log(`Accédez à l'application via http://localhost:${PORT}`);
});
