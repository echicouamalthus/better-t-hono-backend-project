#!/usr/bin/env node

import { readFileSync, writeFileSync, existsSync } from 'fs';
import { execSync } from 'child_process';

console.log('🚀 Configuration GitHub pour le template...');

// Vérifier si nous sommes dans un repository Git
try {
  execSync('git status', { stdio: 'pipe' });
} catch (error) {
  console.log('📦 Initialisation du repository Git...');
  execSync('git init', { stdio: 'inherit' });
}

// Créer un commit initial si nécessaire
try {
  execSync('git log --oneline -1', { stdio: 'pipe' });
  console.log('ℹ️  Repository Git déjà initialisé');
} catch (error) {
  console.log('📝 Création du commit initial...');
  execSync('git add .', { stdio: 'inherit' });
  execSync('git commit -m "feat: initial template setup"', { stdio: 'inherit' });
}

// Instructions pour GitHub
console.log('\n📋 Instructions pour configurer le template sur GitHub:');
console.log('\n1. Créer un nouveau repository sur GitHub:');
console.log('   - Allez sur https://github.com/new');
console.log('   - Nommez votre repository (ex: hono-orpc-template)');
console.log('   - Ne cochez PAS "Add a README file"');
console.log('   - Cliquez sur "Create repository"');

console.log('\n2. Connecter le repository local:');
console.log('   git remote add origin https://github.com/votre-username/votre-repo.git');
console.log('   git branch -M main');
console.log('   git push -u origin main');

console.log('\n3. Configurer comme template:');
console.log('   - Allez dans Settings de votre repository');
console.log('   - Cochez "Template repository"');
console.log('   - Sauvegardez');

console.log('\n4. Tester le template:');
console.log('   - Créez un nouveau repository à partir du template');
console.log('   - Clonez-le et testez la configuration');

console.log('\n5. Documentation:');
console.log('   - Mettez à jour le README.md avec vos informations');
console.log('   - Ajoutez des exemples d\'utilisation');
console.log('   - Documentez les fonctionnalités');

console.log('\n🎉 Configuration terminée!');
console.log('\n💡 Conseils:');
console.log('- Taggez les versions importantes: git tag v1.0.0');
console.log('- Créez des releases sur GitHub pour chaque version');
console.log('- Maintenez la documentation à jour');
console.log('- Testez régulièrement le template avec de nouveaux projets');
