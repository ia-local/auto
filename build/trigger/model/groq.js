// aiService.js
// Ce service est un exemple de la façon dont l'IA pourrait traiter le workplan.json
// pour des fonctionnalités avancées (comme le suivi d'avancement ou des commandes VIM-like).

const fs = require('fs/promises');
const path = require('path');
const WORKPLAN_PATH = path.join(__dirname, '..', 'workplan.json');
const GROQ_MODEL = "llama3-8b-8192";

/**
 * Lit et parse le plan de travail JSON.
 * @returns {Promise<object>} Le plan de travail.
 */
async function getWorkPlan() {
    try {
        const data = await fs.readFile(WORKPLAN_PATH, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error("Erreur de lecture du workplan:", error.message);
        return { workplan: [] };
    }
}

/**
 * Simule la suggestion de commandes VIM ou CRUD basées sur une tâche.
 * @param {string} taskId L'identifiant de la tâche (ex: "1.3").
 */
async function suggestAction(taskId) {
    const plan = await getWorkPlan();
    
    // Rechercher la tâche dans le plan
    for (const phase of plan.workplan) {
        const task = phase.sprints.find(s => s.task_id === taskId);
        
        if (task) {
            const keywords = task.keywords.join(', ');
            
            // Logique de suggestion IA (simulée ici par une simple déduction)
            let suggestion = `Analyse de la tâche ${taskId} (${task.name}).`;
            
            if (keywords.includes('CRUD:U')) {
                suggestion += " **Action CRUD suggérée:** Mise à jour de l'état de la base de données. Utilisez une commande de type 'edit database.json'.";
            } else if (keywords.includes('VIM:GO')) {
                suggestion += " **Commande VIM suggérée:** Déplacez-vous vers le fichier de routage. Utilisez une commande de type 'vim srv/serveur.js'.";
            } else if (keywords.includes('BUILD')) {
                suggestion += " **Commande système suggérée:** Reconstruire l'environnement. Utilisez 'make build'.";
            }
            
            // Dans un vrai service IA (aiService.js), on enverrait ce contexte à Groq:
            /*
            const prompt = `Voici la tâche actuelle: ${task.name} et ses mots-clés: ${keywords}. Suggérez la prochaine étape de développement.`;
            const aiResponse = await generateGroqContent(prompt);
            suggestion = aiResponse;
            */
            
            console.log(suggestion);
            return suggestion;
        }
    }
    return "Tâche non trouvée. Veuillez vérifier l'ID.";
}

// Pourrait être utilisé par serveur.js dans une nouvelle route d'aide
module.exports = {
    getWorkPlan,
    suggestAction
};
