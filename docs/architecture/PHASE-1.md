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

L'implémentation frontend, le registre de modules, les préférences et la documentation sont présents sur main. Les critères de compilation doivent être confirmés par le workflow GitHub Actions. Ne pas marquer la validation comme réussie avant d'avoir observé les résultats de ce workflow.
