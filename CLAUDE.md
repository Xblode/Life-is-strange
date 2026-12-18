# Instructions IA — Life is Strange

## Mission du projet

Life is Strange est un espace de travail personnel et professionnel, local-first, destiné à réunir des modules indépendants dans une application cohérente. Le dépôt est la source de vérité du code et de la documentation technique.

Le produit doit rester simple à utiliser, fiable, maintenable et extensible. Construire une base solide avant d'ajouter des fonctionnalités métier.

## À lire avant toute intervention

1. Lire ce fichier.
2. Lire `Shell.md` avant toute modification de l'interface, de la navigation ou des composants visuels.
3. Lire `architecture.md` avant toute modification de structure, de dépendances, de contrats ou de responsabilités.
4. Lire les README du dossier concerné et les décisions/documentations existantes.
5. Inspecter le code réel avant de proposer ou modifier quoi que ce soit. La documentation décrit parfois une cible : elle ne prouve pas qu'une fonctionnalité existe.

## État du projet

Le projet est en Phase 1 — Shell Foundation. La base comprend un frontend React 19 + TypeScript + Vite, un workspace pnpm, un premier shell statique et un squelette Tauri 2.

À ce stade, plusieurs éléments restent des placeholders ou des intentions d'architecture :
- les modules métier sont des espaces réservés, pas des fonctionnalités utilisables ;
- le Core Rust n'est pas encore implémenté ;
- les packages partagés et le SDK de modules ne sont pas encore des bibliothèques complètes ;
- la découverte automatique des modules n'est pas encore opérationnelle ;
- les préférences, la recherche globale, les notifications, les widgets du Dashboard, les diagnostics, les sauvegardes et la persistance ne sont pas encore implémentés ;
- l'intégration Desktop/Tauri est un squelette et son cycle de vie Windows n'est pas finalisé.

Ne jamais présenter un placeholder, une simulation ou une intention comme une fonctionnalité terminée.

## Principes non négociables

- **Inspecter avant d'agir** : vérifier les fichiers, usages, scripts, dépendances et conventions existants.
- **Architecture d'abord** : garder des responsabilités nettes. Éviter les raccourcis qui créent des dépendances circulaires ou mélangent UI, métier, stockage et système.
- **Core indépendant** : les règles métier réutilisables appartiennent au Core, pas aux composants React ni à un module particulier.
- **Modules isolés** : un module ne doit pas importer directement l'implémentation interne d'un autre module. Les échanges passent par des contrats/services du Core.
- **Local-first et confidentialité** : ne jamais committer de données personnelles, bancaires, administratives, identifiants, secrets, tokens, documents réels ou bases locales contenant ces données.
- **Pas de complexité prématurée** : préparer des frontières utiles sans construire un système de plugins dynamiques ou une infrastructure inutile à la Phase 1.
- **Pas de duplication** : rechercher un composant, service ou contrat existant avant d'en créer un nouveau.
- **Pas de régression silencieuse** : préserver les comportements existants ou documenter explicitement un changement.
- **Documentation synchronisée** : toute modification d'architecture, de navigation ou de conventions doit mettre à jour les documents concernés.

## Règles d'implémentation

- TypeScript strict ; éviter `any`. Si une exception est nécessaire, la limiter et l'expliquer.
- React : composants fonctionnels, responsabilités courtes, état local au bon niveau.
- Utiliser les dépendances déjà présentes avant d'en ajouter. Toute nouvelle dépendance doit avoir une justification concrète.
- Garder les composants d'interface génériques dans le Shell ou le Design System ; garder les composants spécifiques dans leur module.
- Ne pas mettre de logique métier dans `src/shell`.
- Ne pas accéder directement au système de fichiers depuis le frontend. À terme, passer par les services Core et les capacités Desktop autorisées.
- Ne pas stocker de données sensibles dans `localStorage`. Il peut servir à des préférences d'interface non sensibles uniquement.
- Les erreurs doivent être explicites et isolées ; un module défectueux ne doit pas empêcher le Shell ou les autres modules de fonctionner.
- Préférer des changements ciblés et cohérents plutôt qu'une réécriture générale non demandée.

## Où placer le code

- `src/shell/` : composition globale de l'application, navigation, zones persistantes et orchestration visuelle du Shell.
- `src/shell/components/` (à créer si nécessaire) : composants partagés propres au Shell, sans logique métier.
- `src/shell/pages/` (à créer si nécessaire) : pages transverses comme Dashboard, Settings, Maintenance et Profil.
- `modules/<module-id>/` : interface, logique de présentation et définition propres à un domaine métier. Respecter les frontières et conventions du module.
- `packages/core-client/` : client frontend typé pour communiquer avec le Core ; pas de règles métier.
- `packages/module-sdk/` : contrats et outils communs aux modules.
- `packages/design-system/` : primitives visuelles réutilisables et tokens de design.
- `apps/core-server/` : serveur local Rust/Core et adaptateurs système.
- `apps/desktop/` : hôte natif Tauri, intégration OS et cycle de vie de l'application.
- `docs/` : documentation durable, décisions et guides techniques.

Ne crée pas automatiquement tous ces sous-dossiers : ajoute-les lorsqu'un besoin réel apparaît. Voir `Shell.md` pour le placement des éléments visuels et `architecture.md` pour les responsabilités détaillées.

## Workflow obligatoire

1. Déterminer le périmètre et les critères d'acceptation.
2. Inspecter l'état réel du dépôt et les conventions locales.
3. Identifier la couche responsable et les impacts transverses.
4. Implémenter le plus petit changement complet.
5. Lancer les vérifications adaptées : au minimum typecheck/build pour un changement frontend lorsque l'environnement le permet.
6. Ajouter ou adapter les tests lorsque la logique le justifie.
7. Mettre à jour la documentation affectée.
8. Résumer les fichiers changés, les vérifications réellement exécutées et les limites restantes.

Si une commande n'a pas été exécutée, le dire. Ne jamais prétendre qu'un build, un test, une installation ou un lancement a réussi sans résultat vérifiable.

## Git et collaboration

- Branche de travail attendue : `main`, sauf instruction explicite contraire.
- Ne pas créer de branche ou de PR sans demande.
- Avant un commit, vérifier le diff et éviter d'inclure des fichiers locaux ou sensibles.
- Utiliser des messages de commit descriptifs, conventionnels et ciblés.
- Ne jamais écraser des changements existants ou forcer un push sans autorisation explicite.
- Après publication, vérifier le commit et les fichiers concernés.

## Direction produit

L'application est conçue pour être locale par défaut. Le Shell doit rester utilisable même si le Core est indisponible, avec un état dégradé explicite et une reconnexion ultérieure. Le Core Rust est prévu comme service local indépendant. Les données structurées sont destinées à être isolées par module, avec SQLite géré par le Core.

Ces éléments décrivent la direction cible ; ils ne doivent être implémentés que dans les phases prévues et après définition des contrats nécessaires.
