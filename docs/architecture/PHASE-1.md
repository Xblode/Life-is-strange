# Phase 1 — Shell Foundation

## Objectif

Livrer une fondation navigable, modulaire et documentée, avant de concevoir les interfaces métier. La Phase 1 ne doit pas implémenter de logique bancaire, CRM, documentaire ou administrative, ni le Core Rust.

## Livrables

- Shell découpé en Topbar, Rail, Sidebar, Main, Inspector et Status bar.
- Pages transverses : Dashboard, Settings, Maintenance et Profil.
- Placeholders navigables pour les neuf domaines.
- Navigation construite depuis des manifestes de modules découverts au build.
- Palette de commandes accessible avec Ctrl/Cmd+K et fermeture avec Échap.
- Préférences d'affichage persistées localement (thème, densité, panneaux).
- Layout responsive et états vides explicites.
- Module SDK minimal typé pour les manifestes.
- Hôte Tauri 2 initial et configuration de développement.
- Documentation IA, Shell et architecture.
- Workflow de qualité pour typecheck/build frontend et compilation Rust Desktop sous Windows.

## Hors périmètre

- Core Rust, SQLite, migrations et stockage métier.
- Opérations fichiers réelles et Corbeille Windows.
- Tray Windows, service en arrière-plan, gestion du cycle de vie Core.
- Sauvegardes, diagnostics système approfondis et réparations.
- Fonctionnalités métier des modules.
- Dashboard à widgets configurables et grille interactive.
- Authentification, synchronisation cloud ou serveur distant.

## Critères de validation

- La navigation donne accès à toutes les pages transverses et tous les modules du registre.
- Les nouveaux modules présents avec un manifeste valide apparaissent dans la Sidebar et Settings au prochain build.
- Les préférences du Shell survivent à un rechargement et ne contiennent aucune donnée sensible.
- La palette est utilisable au clavier et par clic.
- Les panneaux restent accessibles sur écran étroit.
- Les commandes pnpm typecheck et pnpm build passent.
- Le projet Rust Desktop passe cargo check sur Windows.
- Le README et les documents IA décrivent le code réellement livré.

## État de livraison

**Phase 1 terminée — 19 décembre 2026.**

Les livrables définis dans ce document sont présents sur `main`. Validation automatisée du commit `c501add1bbe0c10df40703d802f56b7c3ab0a9ee` :

- GitHub Actions Quality, run #34 : succès.
- Installation des dépendances frontend : succès.
- TypeScript typecheck : succès.
- Build Vite : succès.
- `cargo check` de l'hôte Tauri sur Windows : succès.

Le Shell web et l'hôte natif passent donc leurs contrôles de compilation. Le lancement interactif sur un poste Windows et la création d'un installateur n'ont pas été vérifiés dans cette livraison. Le dépôt ne contient pas encore de `pnpm-lock.yaml` ; l'installation CI utilise donc `pnpm install --no-frozen-lockfile`. Ces points ne sont pas des fonctionnalités métier manquantes, mais restent des vérifications / améliorations de distribution à réaliser avant une alpha destinée à être installée.

La Phase 1 ne comprend volontairement ni Core Rust, ni stockage SQLite, ni tray Windows, ni grille de widgets interactive, ni fonctionnalités métier. Ces éléments appartiennent aux phases suivantes.
