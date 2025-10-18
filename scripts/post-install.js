#!/usr/bin/env node

import { readFileSync, writeFileSync, existsSync, copyFileSync } from 'fs';
import { join } from 'path';
import { execSync } from 'child_process';

console.log('🔧 Configuration post-installation...');

// Copier le fichier d'environnement d'exemple
const envExamplePath = 'apps/server/env.example';
const envPath = 'apps/server/.env';

if (existsSync(envExamplePath) && !existsSync(envPath)) {
  copyFileSync(envExamplePath, envPath);
  console.log('✅ Fichier .env créé à partir de env.example');
} else if (existsSync(envPath)) {
  console.log('ℹ️  Fichier .env existe déjà');
}

// Générer une clé secrète pour Better Auth
try {
  const crypto = await import('crypto');
  const secret = crypto.randomBytes(32).toString('hex');
  
  if (existsSync(envPath)) {
    let envContent = readFileSync(envPath, 'utf8');
    envContent = envContent.replace('your-secret-key-here', secret);
    writeFileSync(envPath, envContent);
    console.log('✅ Clé secrète Better Auth générée');
  }
} catch (error) {
  console.warn('⚠️  Impossible de générer la clé secrète:', error.message);
}

// Initialiser la base de données
try {
  console.log('🗄️  Initialisation de la base de données...');
  execSync('bun run db:push', { stdio: 'inherit' });
  console.log('✅ Base de données initialisée');
} catch (error) {
  console.warn('⚠️  Erreur lors de l\'initialisation de la base de données:', error.message);
}

console.log('\n🎉 Configuration terminée!');
console.log('\n📋 Pour démarrer le projet:');
console.log('1. bun dev');
console.log('2. Ouvrir http://localhost:3000');
console.log('3. Documentation API: http://localhost:3000/doc');
