#!/usr/bin/env node

import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Configuration des variables
const variables = {
  PROJECT_NAME: process.argv[2] || 'my-hono-app',
  PROJECT_TITLE: process.argv[3] || 'Mon API Hono',
  PROJECT_DESCRIPTION: process.argv[4] || 'API moderne avec Hono, ORPC et Better Auth'
};

// Validation du nom du projet
if (!/^[a-z0-9-]+$/.test(variables.PROJECT_NAME)) {
  console.error('❌ Le nom du projet doit être en kebab-case (ex: mon-projet-api)');
  process.exit(1);
}

console.log('🚀 Création du projet:', variables.PROJECT_NAME);

// Fonction pour remplacer les variables dans un fichier
function replaceVariables(content, vars) {
  let result = content;
  for (const [key, value] of Object.entries(vars)) {
    const regex = new RegExp(`{{${key}}}`, 'g');
    result = result.replace(regex, value);
  }
  return result;
}

// Fonction pour traiter un fichier
function processFile(filePath, targetPath) {
  if (!existsSync(filePath)) {
    console.warn(`⚠️  Fichier non trouvé: ${filePath}`);
    return;
  }

  const content = readFileSync(filePath, 'utf8');
  const processedContent = replaceVariables(content, variables);
  
  // Créer le répertoire de destination si nécessaire
  const targetDir = dirname(targetPath);
  if (!existsSync(targetDir)) {
    mkdirSync(targetDir, { recursive: true });
  }
  
  writeFileSync(targetPath, processedContent);
  console.log(`✅ Traité: ${filePath} -> ${targetPath}`);
}

// Fichiers à traiter
const filesToProcess = [
  { source: 'package.json', target: 'package.json' },
  { source: 'apps/server/src/index.ts', target: 'apps/server/src/index.ts' },
  { source: 'README.md', target: 'README.md' }
];

// Traitement des fichiers
filesToProcess.forEach(({ source, target }) => {
  processFile(source, target);
});

console.log('\n🎉 Projet créé avec succès!');
console.log('\n📋 Prochaines étapes:');
console.log('1. cd', variables.PROJECT_NAME);
console.log('2. bun install');
console.log('3. Copier .env.example vers .env et configurer');
console.log('4. bun dev');
