// PM2 : une seule instance (l'API garde l'état en mémoire et sérialise les commandes ; pas de mode cluster).
// Les variables d'environnement sont lues dans .env (même dossier) par dotenv.
module.exports = {
  apps: [
    {
      name: 'sikarh-api',
      script: 'dist/serveur.js',
      cwd: __dirname,
      instances: 1,
      exec_mode: 'fork',
      node_args: '--enable-source-maps',
      max_memory_restart: '600M',
      kill_timeout: 6000,
      time: true,
    },
  ],
};
