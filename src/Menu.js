// Menu.js (à la racine du projet)

const { app, shell, Menu } = require('electron'); // <-- AJOUTER 'Menu' ici !

// Détecte si nous sommes en mode développement (pour afficher les outils de dev dans le menu)
const isDev = process.env.NODE_ENV !== 'production';

const template = [
    // ... (votre code de menu existant) ...
    {
        label: '📁 Fichier',
        submenu: [
            { label: 'Nouveau', accelerator: 'CmdOrCtrl+N', click: () => console.log('Nouveau fichier') },
            { label: 'Ouvrir', accelerator: 'CmdOrCtrl+O', click: () => console.log('Ouvrir fichier') },
            { type: 'separator' },
            { label: 'Enregistrer', accelerator: 'CmdOrCtrl+S', click: () => console.log('Enregistrer') },
            { label: 'Enregistrer sous...', click: () => console.log('Enregistrer sous') },
            { type: 'separator' },
            { label: 'Quitter', accelerator: 'CmdOrCtrl+Q', click: () => app.quit() }
        ]
    },
    {
        label: '📑 Édition',
        submenu: [
            { role: 'undo', label: 'Annuler' },
            { role: 'redo', label: 'Rétablir' },
            { type: 'separator' },
            { role: 'cut', label: 'Couper' },
            { role: 'copy', label: 'Copier' },
            { role: 'paste', label: 'Coller' },
            { role: 'delete', label: 'Supprimer' },
            { type: 'separator' },
            { role: 'selectAll', label: 'Tout sélectionner' }
        ]
    },
    {
        label: '👤 Profile',
        submenu: [
            {
                label: '🔧 Config',
                click: async () => {
                    await shell.penPath('./data/image/index.html');
                }
            },
            { type: 'separator' },
            {
                label: '🧾 Cv',
                click: async () => {
                    await shell.penPath('./Config/index.html');
                }
            },

        ]
    },
        {
        label: '🤖 Model',
        submenu: [
            {
                label: 'gemini',
                click: async () => {
                    await shell.openExternal('https://aistudio.google.com/');
                }
            },
            { type: 'separator' },
            {
                label: 'groq',
                click: async () => {
                    await shell.openExternal('https://groq.com');
                }
            },
            { type: 'separator' },
            {
                label: 'GPT',
                click: async () => {
                    await shell.openExternal('https://openAi.com');
                }
            }
        ]
    },
    {
        label: '💾 Data',
        submenu: [
            {
                label: '📃 text',
                click: async () => {
                    await shell.penPath('./data/image/index.html');
                }
            },
            { type: 'separator' },
            {
                label: '🌌 image',
                click: async () => {
                    await shell.penPath('./data/image/index.html');
                }
            },
            { type: 'separator' },
            {
                label: '🎹 audio',
                click: async () => {
                    await shell.penPath('./data/image/index.html');
                }
            },
            { type: 'separator' },
            {
                label: '📹 video',
                click: async () => {
                    await shell.penPath('./data/image/index.html');
                }
            },
        ]
    },
    {
        label: '🌎 wow',
        submenu: [
            {
                label: 'Google',
                click: async () => {
                    await shell.openExternal('https://ia-local.github.io/auto/wow/wow/google.html');
                }
            },
            { type: 'separator' },
            {
                label: 'Github',
                click: async () => {
                    await shell.openExternal('https://ia-local.github.io/auto/wow/wow/telegram.html');
                }
            },
            { type: 'separator' },
            {
                label: 'Telegram',
                click: async () => {
                    await shell.openExternal('https://ia-local.github.io/auto/wow/wow/telegram.html');
                }
            },
            { type: 'separator' },
            {
                label: 'Instagram',
                click: async () => {
                    await shell.openExternal('https://ia-local.github.io/auto/wow/wow/Instagram.html');
                }
            },
            { type: 'separator' },
            {
                label: 'linkedin',
                click: async () => {
                    await shell.openExternal('https://ia-local.github.io/auto/wow/wow/linkedin.html');
                }
            },
            { type: 'separator' },
            {
                label: 'Wiki',
                click: async () => {
                    await shell.openExternal('https://ia-local.github.io/auto/wow/wow/wiki.html');
                }
            },
            
        ]
    },
    {
        label: '👀 Vue',
        submenu: [
            { role: 'reload', label: 'Recharger' },
            { role: 'forceReload', label: 'Forcer le rechargement' },
            // Gardons l'option DevTools dans le menu 'Vue' pour un accès manuel
            { role: 'toggleDevTools', label: 'Outils de développement' },
            { type: 'separator' },
            { role: 'resetZoom', label: 'Réinitialiser le zoom' },
            { role: 'zoomIn', label: 'Zoom avant' },
            { role: 'zoomOut', label: 'Zoom arrière' },
            { type: 'separator' },
            { role: 'togglefullscreen', label: 'Plein écran' }
        ]
    },    
    {
        label: '🖥️ Fenêtre',
        submenu: [
            { role: 'minimize', label: 'Réduire' },
            { role: 'close', label: 'Fermer' }
        ]
    },
    {
        label: '📡 Aide',
        submenu: [
            {
                label: 'En savoir plus sur ia-local',
                click: async () => {
                    await shell.openExternal('https://ia-local.github.io/auto');
                }
            },
            {
                label: 'GitHub du projet',
                click: async () => {
                    await shell.openExternal('https://github.com/ai-local/auto');
                }
            }
        ]
    }
];

// Menu spécifique à macOS
if (process.platform === 'darwin') {
    template.unshift({
        label: app.name,
        submenu: [
            { role: 'about', label: `À propos de ${app.name}` },
            { type: 'separator' },
            { role: 'services', submenu: [] },
            { type: 'separator' },
            { role: 'hide', label: `Masquer ${app.name}` },
            { role: 'hideOthers', label: 'Masquer les autres' },
            { role: 'unhide', label: 'Afficher tout' },
            { type: 'separator' },
            { role: 'quit', label: 'Quitter' }
        ]
    });

    // Supprimer le sous-menu "Développement" du template macOS si non souhaité
    // Ou le rendre conditionnel si vous voulez un menu "Développement" séparé pour macOS en dev
    /*
    if (isDev) {
        template.push({
            label: 'Développement',
            submenu: [
                { role: 'toggledevtools', label: 'Outils de développement' },
                { role: 'reload', label: 'Recharger' },
                { role: 'forcereload', label: 'Forcer le rechargement' }
            ]
        });
    }
    */
}

const appMenu = Menu.buildFromTemplate(template);

module.exports = appMenu;