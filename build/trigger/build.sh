#!/bin/bash

# Nom du projet pour les logs
PROJECT_NAME="Trigger Automation"

echo "--- Démarrage de la construction du $PROJECT_NAME ---"

# 1. création de l'achitecture racine
mkdir build public src srv
mkdir src/html src/css src/js src/js src/img src/scripts src/components src/pages
touch readme.md database.json Makefile
touch public/{index.html,script.js,style.css}
touch srv/serveur.js
touch build/trigger.js

# 1. Installation des dépendances Node.js
echo "1. Installation des dépendances Node.js (package.json requis)..."
npm install express groq-sdk sass dotenv

if [ $? -eq 0 ]; then
    echo "   -> Dépendances installées avec succès."
else
    echo "   -> ERREUR: L'installation des dépendances a échoué."
    exit 1
fi

# 2. Compilation SASS (Simulation)
# Dans un projet réel, cette étape compilerait tous les fichiers .scss en public/style.css
echo "2. Simulation de la compilation SASS..."
# Le code SASS réel n'est pas inclus ici, mais la commande ressemblerait à:
# npx sass --style compressed src/scss:public/css

echo "   -> Fichiers SASS (simulés) prêts. (Le frontend utilise Tailwind CSS intégré pour cette démo)."

echo "--- Construction terminée avec succès ---"


