# Template Hono + ORPC + Better Auth

Ce repository est un template pour créer rapidement des projets avec une stack moderne TypeScript.

## 🚀 Utilisation du template

### Méthode 1: Via GitHub (Recommandée)

1. **Créer un nouveau repository à partir du template :**

   - Allez sur GitHub et créez un nouveau repository
   - Sélectionnez "Use this template"
   - Nommez votre nouveau projet

2. **Cloner et configurer :**

   ```bash
   git clone https://github.com/votre-username/votre-nouveau-projet.git
   cd votre-nouveau-projet
   ```

3. **Remplacer les variables template :**

   ```bash
   # Remplacer {{PROJECT_NAME}} par le nom de votre projet
   find . -type f -name "*.json" -o -name "*.md" -o -name "*.ts" | xargs sed -i 's/{{PROJECT_NAME}}/votre-projet/g'
   find . -type f -name "*.json" -o -name "*.md" -o -name "*.ts" | xargs sed -i 's/{{PROJECT_TITLE}}/Votre Titre de Projet/g'
   find . -type f -name "*.json" -o -name "*.md" -o -name "*.ts" | xargs sed -i 's/{{PROJECT_DESCRIPTION}}/Description de votre projet/g'
   ```

4. **Installer les dépendances :**
   ```bash
   bun install
   ```

### Méthode 2: Script automatisé

```bash
# Cloner le template
git clone https://github.com/votre-username/hono-template.git mon-nouveau-projet
cd mon-nouveau-projet

# Exécuter le script de création
bun run create-project "mon-nouveau-projet" "Mon Nouveau Projet" "Description de mon projet"
```

## 📦 Gestion des versions des packages

### Stratégie recommandée

1. **Versions fixes pour la stabilité :**

   - Utilisez des versions exactes (sans `^` ou `~`) pour les packages critiques
   - Mettez à jour manuellement et testez avant de déployer

2. **Versions flexibles pour les outils de développement :**

   - Utilisez `^` pour les outils de build et de développement
   - Permet les mises à jour mineures automatiques

3. **Script de mise à jour :**

   ```bash
   # Vérifier les mises à jour disponibles
   bun outdated

   # Mettre à jour tous les packages
   bun update

   # Ou mettre à jour un package spécifique
   bun add package@latest
   ```

### Configuration recommandée dans package.json

```json
{
	"dependencies": {
		// Versions exactes pour la stabilité
		"hono": "4.8.2",
		"better-auth": "1.3.4",
		"drizzle-orm": "0.44.2"
	},
	"devDependencies": {
		// Versions flexibles pour les outils
		"typescript": "^5.8.2",
		"drizzle-kit": "^0.31.2"
	}
}
```

## 🔧 Configuration initiale

1. **Variables d'environnement :**

   ```bash
   cp apps/server/env.example apps/server/.env
   # Éditer le fichier .env avec vos configurations
   ```

2. **Base de données :**

   ```bash
   # Démarrer la base de données locale
   cd apps/server && bun db:local

   # Appliquer le schéma
   bun db:push
   ```

3. **Démarrer le serveur :**
   ```bash
   bun dev
   ```

## 📁 Structure du projet

```
votre-projet/
├── apps/
│   └── server/          # API Backend (Hono + ORPC)
│       ├── src/
│       │   ├── db/      # Configuration base de données
│       │   ├── lib/     # Utilitaires et configuration
│       │   ├── routers/ # Routes API
│       │   └── schemas/ # Schémas de validation
│       └── package.json
├── scripts/             # Scripts d'automatisation
├── package.json         # Configuration monorepo
└── README.md
```

## 🛠️ Scripts disponibles

- `bun dev` - Démarrer en mode développement
- `bun build` - Construire le projet
- `bun db:push` - Appliquer les changements de schéma
- `bun db:studio` - Ouvrir l'interface de gestion de base de données
- `bun create-project` - Créer un nouveau projet à partir du template

## 🔄 Mise à jour du template

Pour maintenir le template à jour :

1. **Tester les nouvelles versions :**

   ```bash
   # Créer un projet de test
   bun run create-project "test-update" "Test Update"
   cd test-update
   bun install
   bun dev
   ```

2. **Mettre à jour les versions :**

   - Tester chaque mise à jour individuellement
   - Mettre à jour la documentation si nécessaire
   - Commiter les changements

3. **Taguer les versions :**
   ```bash
   git tag v1.0.0
   git push origin v1.0.0
   ```

## 📝 Personnalisation

### Ajouter de nouvelles fonctionnalités

1. **Nouveaux packages :**

   - Ajouter dans `apps/server/package.json`
   - Documenter dans `TEMPLATE.md`

2. **Nouvelles routes :**

   - Créer dans `apps/server/src/routers/`
   - Exporter dans `apps/server/src/routers/index.ts`

3. **Nouveaux schémas :**
   - Créer dans `apps/server/src/schemas/`
   - Utiliser dans les routes

### Variables template disponibles

- `{{PROJECT_NAME}}` - Nom du projet (kebab-case)
- `{{PROJECT_TITLE}}` - Titre affiché dans l'API
- `{{PROJECT_DESCRIPTION}}` - Description du projet

## 🐛 Dépannage

### Problèmes courants

1. **Erreur de base de données :**

   ```bash
   # Redémarrer la base de données
   cd apps/server && bun db:local
   bun db:push
   ```

2. **Problèmes de dépendances :**

   ```bash
   # Nettoyer et réinstaller
   rm -rf node_modules bun.lockb
   bun install
   ```

3. **Erreurs TypeScript :**
   ```bash
   # Vérifier les types
   bun run check-types
   ```

## 📞 Support

Pour toute question ou problème :

- Ouvrir une issue sur GitHub
- Consulter la documentation des packages utilisés
- Vérifier les logs de développement
