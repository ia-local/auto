// src/js/howto.js

// Définition des sections de votre kit pour la navigation et la pagination
const sectionsConfig = [
    { id: 'intro', title: '01. Introduction & Aperçu 🖼️', template: 'renderIntro' },
    { id: 'security', title: '02. Clés API & Sécurité 🔑', template: 'renderSecurity' },
    { id: 'dependencies', title: '03. Dépendances & CDN 📦', template: 'renderDependencies' },
    { id: 'storage', title: '04. Stockage & Réseau 🗄️', template: 'renderStorage' },
    { id: 'architecture', title: '05. Architecture du Projet 🏗️', template: 'renderArchitecture' },
    { id: 'code', title: '06. Code Principal (Express/IA) 💻', template: 'renderCodeSnippets' },
    { id: 'ia-task', title: '07. Tâche IA (Exemple OpenAI) ✨', template: 'renderIATask' }
];

let allData = {};
let currentPageIndex = 0;

/**
 * Fonction principale : charge les données et initialise l'UI.
 */
async function initDocumentation() {
    try {
        // 1. Chargement des données (Assurez-vous que le serveur Express sert le dossier 'src/json')
        const response = await fetch('json/data.json'); 
        allData = await response.json();

        // 2. Initialiser le menu et la première page
        renderNavMenu();
        const initialSection = sectionsConfig[currentPageIndex];
        changePage(initialSection.id);
        
    } catch (error) {
        console.error("Erreur lors du chargement des données ou de l'initialisation:", error);
        document.getElementById('content-container').innerHTML = `<div class="alert alert-danger">Erreur critique : Impossible de charger les données de configuration (data.json). Vérifiez votre serveur.</div>`;
    }
}

/**
 * Génère le menu de navigation à gauche.
 */
function renderNavMenu() {
    const navMenu = document.getElementById('main-nav-menu');
    navMenu.innerHTML = ''; // Nettoyer le contenu

    sectionsConfig.forEach((section, index) => {
        const isActive = index === currentPageIndex;
        const link = document.createElement('a');
        link.href = `#${section.id}`;
        link.className = `list-group-item list-group-item-action ${isActive ? 'active' : ''}`;
        link.innerText = section.title;
        link.dataset.sectionId = section.id;
        
        link.addEventListener('click', (e) => {
            e.preventDefault();
            currentPageIndex = index; // Mettre à jour l'index
            changePage(section.id);
        });

        navMenu.appendChild(link);
    });
}

/**
 * Change la section affichée et met à jour l'URL et les contrôles.
 * @param {string} sectionId - L'ID de la section à afficher.
 */
function changePage(sectionId) {
    // 1. Mettre à jour la classe active dans le menu
    document.querySelectorAll('#main-nav-menu a').forEach(a => {
        a.classList.remove('active');
        if (a.dataset.sectionId === sectionId) {
            a.classList.add('active');
        }
    });

    // 2. Trouver la configuration de la section
    const sectionConfig = sectionsConfig.find(s => s.id === sectionId);
    if (!sectionConfig) return;

    // 3. Rendre le contenu en utilisant la fonction de template correspondante
    const contentContainer = document.getElementById('content-container');
    const renderer = window[sectionConfig.template];
    if (typeof renderer === 'function') {
        contentContainer.innerHTML = renderer(allData);
    } else {
        contentContainer.innerHTML = `<div class="alert alert-danger">Erreur: Fonction de rendu ${sectionConfig.template} non trouvée.</div>`;
    }
    
    // 4. Mettre à jour la pagination
    renderPagination();
    
    // 5. Attacher les événements des modales pour les nouveaux boutons
    attachModalEvents();
}

/**
 * Gère les contrôles de navigation Précédent/Suivant.
 */
function renderPagination() {
    const pagination = document.getElementById('pagination-controls');
    pagination.innerHTML = '';
    
    const maxIndex = sectionsConfig.length - 1;
    
    // Bouton Précédent
    const prevItem = document.createElement('li');
    prevItem.className = `page-item ${currentPageIndex === 0 ? 'disabled' : ''}`;
    prevItem.innerHTML = `<a class="page-link" href="#" aria-label="Previous">Précédent</a>`;
    if (currentPageIndex > 0) {
        prevItem.querySelector('a').addEventListener('click', (e) => {
            e.preventDefault();
            currentPageIndex--;
            changePage(sectionsConfig[currentPageIndex].id);
        });
    }
    pagination.appendChild(prevItem);
    
    // Indicateur de page (optionnel)
    const pageIndicator = document.createElement('li');
    pageIndicator.className = 'page-item disabled';
    pageIndicator.innerHTML = `<a class="page-link" href="#">${currentPageIndex + 1} / ${sectionsConfig.length}</a>`;
    pagination.appendChild(pageIndicator);
    
    // Bouton Suivant
    const nextItem = document.createElement('li');
    nextItem.className = `page-item ${currentPageIndex === maxIndex ? 'disabled' : ''}`;
    nextItem.innerHTML = `<a class="page-link" href="#" aria-label="Next">Suivant</a>`;
    if (currentPageIndex < maxIndex) {
        nextItem.querySelector('a').addEventListener('click', (e) => {
            e.preventDefault();
            currentPageIndex++;
            changePage(sectionsConfig[currentPageIndex].id);
        });
    }
    pagination.appendChild(nextItem);
}

/**
 * Attache les écouteurs d'événements pour ouvrir les modales de code.
 */
function attachModalEvents() {
    const modal = new bootstrap.Modal(document.getElementById('codeModal'));
    
    document.querySelectorAll('[data-bs-toggle="modal"][data-code-snippet]').forEach(button => {
        button.addEventListener('click', (e) => {
            const snippetName = e.currentTarget.dataset.codeSnippet;
            const snippet = allData.code_snippets.find(s => s.name === snippetName);
            
            if (snippet) {
                document.getElementById('codeModalLabel').innerText = `Code Snippet: ${snippet.name}`;
                document.getElementById('modal-file-path').innerText = snippet.file_path;
                document.getElementById('modal-code-content').innerText = snippet.content;
                document.getElementById('modal-link-btn').href = snippet.url_link;
                modal.show();
            }
        });
    });
}


/* --------------------- FONCTIONS DE RENDU (Templates) --------------------- */

window.renderIntro = (data) => `
    <h2 class="text-success">${data.project_config.title} Starter Kit</h2>
    <p class="lead">Bienvenue dans le guide du **Codex AI Starter Kit**. Ce kit est conçu pour intégrer des modèles d'IA de pointe (Groq, Gemini) avec des technologies web modernes (Node/Express, FFmpeg, 3D/XR).</p>
    
    <div class="card mb-4">
        <div class="card-header bg-light">
            <h5 class="mb-0">${data.project_config.regme}</h5>
        </div>
        <div class="card-body">
            <pre class="ascii-header">${data.project_config.window_preview.join('\n')}</pre>
        </div>
    </div>
    
    <div class="row">
        <div class="col-md-6">
            <h3>Niveau Débutant</h3>
            <p>Concentrez-vous sur les sections **Clés API** et **Démarrage du Serveur**. L'objectif est de faire fonctionner la page d'exemple 'index.html' en appelant les modèles Groq ou Gemini.</p>
        </div>
        <div class="col-md-6">
            <h3>Niveau Expert</h3>
            <p>Explorez l'**Architecture**, modifiez les **Utils IA** et implémentez l'intégration multimédia avec ffmpeg-static et tone.js pour créer de nouvelles fonctionnalités.</p>
        </div>
    </div>
`;

window.renderSecurity = (data) => `
    <h2 class="text-success">${sectionsConfig[currentPageIndex].title}</h2>
    <p>La sécurité de vos clés est primordiale. Elles doivent être gérées via le fichier <strong><code>.env</code></strong> et jamais commises dans votre code source.</p>
    
    <h3>Clés d'API (À insérer dans .env)</h3>
    <table class="table table-striped">
        <thead>
            <tr><th>Clé d'Environnement</th><th>Service</th></tr>
        </thead>
        <tbody>
            ${data.security_and_api.api_keys.map(item => `<tr><td><code>${item.key}</code></td><td>${item.service}</td></tr>`).join('')}
        </tbody>
    </table>
    
    <h3>Informations Générales</h3>
    <p>Le projet est également configuré pour suivre les informations de contact et les métadonnées :</p>
    <ul>
        <li><strong>Informations de Compte :</strong> ${data.security_and_api.account_info['Account Name']} (${data.security_and_api.account_info.note})</li>
        <li><strong>Informations Projet :</strong> ${data.security_and_api.project_info.Projet} (${data.security_and_api.project_info.note})</li>
    </ul>
`;

window.renderDependencies = (data) => `
    <h2 class="text-success">${sectionsConfig[currentPageIndex].title}</h2>
    <p>Ce kit est riche en dépendances pour couvrir l'IA, le multimédia, et le front-end.</p>
    
    <div class="row">
        <div class="col-md-6">
            <h3>Packages Locaux (via npm)</h3>
            <p class="text-muted">Ces packages sont installés localement et gèrent la logique serveur et multimédia.</p>
            <ul class="list-group">
                ${data.dependencies.local_packages.map(pkg => `<li class="list-group-item"><code>${pkg}</code></li>`).join('')}
            </ul>
        </div>
        <div class="col-md-6">
            <h3>Bibliothèques CDN (Front-End)</h3>
            <p class="text-muted">Chargées directement dans l'HTML pour le style et les fonctionnalités client.</p>
            <ul class="list-group">
                ${data.dependencies.cdn.map(lib => `<li class="list-group-item">${lib}</li>`).join('')}
            </ul>
        </div>
    </div>
`;

window.renderStorage = (data) => `
    <h2 class="text-success">${sectionsConfig[currentPageIndex].title}</h2>
    <p>Gestion des ressources, du versionnement et de la collaboration.</p>

    <h3>Outils de Stockage 💾</h3>
    <table class="table table-bordered">
        <thead><tr><th>Outil</th><th>Usage Principal</th></tr></thead>
        <tbody>
            ${data.storage_and_network.storage.map(item => `<tr><td>${item.outil}</td><td>${item.usage}</td></tr>`).join('')}
        </tbody>
    </table>
    
    <h3>Réseau & Communication 📡</h3>
    <table class="table table-bordered">
        <thead><tr><th>Catégorie</th><th>Détails</th></tr></thead>
        <tbody>
            ${data.storage_and_network.network.map(item => `<tr><td>Sources de Données</td><td>${item.usage}</td></tr>`).join('')}
            ${data.storage_and_network.team.map(item => `<tr><td>Équipe/Communication</td><td>${item.usage}</td></tr>`).join('')}
        </tbody>
    </table>
`;

window.renderArchitecture = (data) => `
    <h2 class="text-success">${sectionsConfig[currentPageIndex].title}</h2>
    <p class="alert alert-info">${data.architecture.note}</p>
    
    <h3>Structure Racinaire Simplifiée</h3>
    <div class="code-snippet-pre">
        ${data.architecture.root_structure.map(dir => `├── ${dir}`).join('\n')}
    </div>
`;

window.renderCodeSnippets = (data) => `
    <h2 class="text-success">${sectionsConfig[currentPageIndex].title}</h2>
    <p>Les extraits de code principaux qui orchestrent le Backend et l'IA.</p>
    
    <div class="list-group">
        ${data.code_snippets.map(snippet => `
            <a href="#" 
                class="list-group-item list-group-item-action d-flex justify-content-between align-items-center"
                data-bs-toggle="modal" 
                data-bs-target="#codeModal" 
                data-code-snippet="${snippet.name}">
                
                <div>
                    <strong>${snippet.name}</strong> (${snippet.type})
                    <br><small class="text-muted">${snippet.file_path}</small>
                </div>
                <span class="badge bg-primary rounded-pill">VOIR CODE</span>
            </a>
        `).join('')}
    </div>
`;

window.renderIATask = (data) => {
    const snippet = data.ia_task.ai_response;
    return `
        <h2 class="text-success">${sectionsConfig[currentPageIndex].title}</h2>
        <p class="lead">Exemple de la façon dont le kit s'étend : ajout de l'intégration OpenAI.</p>
        
        <div class="card mb-4">
            <div class="card-header">Tâche d'Extension IA</div>
            <div class="card-body">
                ${data.ia_task.prompt_description}
            </div>
        </div>

        <h3>Implémentation Proposée (<code>${snippet.file_path}</code>)</h3>
        <div class="d-grid gap-2 mb-3">
            <button class="btn btn-primary" 
                data-bs-toggle="modal" 
                data-bs-target="#codeModal" 
                data-code-snippet="ai_task_openai_utils">
                VOIR le Code 'model/openaiUtils.js'
            </button>
        </div>
        
        <p class="text-muted">Pour activer ce code, vous devez décommenter l'import et l'appel 'openAIChat(prompt)' dans <code>model/aiService.js</code>, et installer le package <code>openai</code>.</p>
    `;
};


// Démarrer la documentation une fois le DOM chargé
document.addEventListener('DOMContentLoaded', initDocumentation);