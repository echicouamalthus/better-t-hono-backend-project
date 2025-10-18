#!/usr/bin/env node

import { readFileSync, writeFileSync } from 'fs';
import { execSync } from 'child_process';

console.log('📦 Optimisation des versions des packages...');

// Configuration des versions recommandées
const recommendedVersions = {
  // Packages critiques - versions exactes pour la stabilité
  'hono': '4.8.2',
  'better-auth': '1.3.4',
  'drizzle-orm': '0.44.2',
  '@orpc/server': '1.5.0',
  '@orpc/client': '1.5.0',
  'zod': '4.0.2',
  
  // Outils de développement - versions flexibles
  'typescript': '^5.8.2',
  'drizzle-kit': '^0.31.2',
  'tsdown': '^0.12.9',
  '@types/bun': '^1.2.6',
  '@types/node': '^24.8.1'
};

// Fonction pour mettre à jour le package.json
function updatePackageJson(filePath) {
  try {
    const content = readFileSync(filePath, 'utf8');
    const packageJson = JSON.parse(content);
    
    let updated = false;
    
    // Mettre à jour les dépendances
    if (packageJson.dependencies) {
      for (const [packageName, version] of Object.entries(recommendedVersions)) {
        if (packageJson.dependencies[packageName]) {
          const currentVersion = packageJson.dependencies[packageName];
          if (currentVersion !== version) {
            console.log(`📝 Mise à jour ${packageName}: ${currentVersion} -> ${version}`);
            packageJson.dependencies[packageName] = version;
            updated = true;
          }
        }
      }
    }
    
    // Mettre à jour les devDependencies
    if (packageJson.devDependencies) {
      for (const [packageName, version] of Object.entries(recommendedVersions)) {
        if (packageJson.devDependencies[packageName]) {
          const currentVersion = packageJson.devDependencies[packageName];
          if (currentVersion !== version) {
            console.log(`📝 Mise à jour ${packageName}: ${currentVersion} -> ${version}`);
            packageJson.devDependencies[packageName] = version;
            updated = true;
          }
        }
      }
    }
    
    if (updated) {
      writeFileSync(filePath, JSON.stringify(packageJson, null, 2) + '\n');
      console.log(`✅ ${filePath} mis à jour`);
    } else {
      console.log(`ℹ️  ${filePath} déjà à jour`);
    }
    
  } catch (error) {
    console.error(`❌ Erreur lors de la mise à jour de ${filePath}:`, error.message);
  }
}

// Mettre à jour les package.json
updatePackageJson('package.json');
updatePackageJson('apps/server/package.json');

// Vérifier les mises à jour disponibles
console.log('\n🔍 Vérification des mises à jour disponibles...');
try {
  execSync('bun outdated', { stdio: 'inherit' });
} catch (error) {
  console.log('ℹ️  Aucune mise à jour disponible ou erreur lors de la vérification');
}

console.log('\n📋 Recommandations pour la gestion des versions:');
console.log('1. Utilisez des versions exactes pour les packages critiques (runtime)');
console.log('2. Utilisez des versions flexibles (^) pour les outils de développement');
console.log('3. Testez toujours les mises à jour dans un environnement de développement');
console.log('4. Documentez les changements de versions dans le CHANGELOG');

console.log('\n🎉 Optimisation terminée!');
