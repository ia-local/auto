// server.js - Point d'entrée du serveur
const app = require('./app'); // Importe l'application configurée
const port = 3200;

// =======================================================
// A. Démarrage du serveur
// =======================================================

app.listen(port, () => {
  console.log(``);
  console.log(`╔═══════════════════════════════════════════════════════════╗`);
  console.log(`║[📗 📕 📒]┈┈┈┈┈┈┈┈┈┈{[┈⚙️ API TRIGGER┈]}┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈>║`);
  console.log(`╠═══════════════════════════════════════════════════════════╣`);
  console.log(`║ 🌐 Server is running at http://localhost:${port}             ║`);
  console.log(`║                                                           ║`);
  console.log(`║  mode [devOps]                                            ║`); 
  console.log(`║                                                           ║ `);
  console.log(`║                              API available to licence GNU ║`);
  console.log(`╠═══════════════════════════════════════════════════════════╣`);
  console.log(`║ ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ ║`);
  console.log(`╚═══════════════════════════════════════════════════════════╝`);
});
