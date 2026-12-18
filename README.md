# Life is Strange

Espace de travail personnel et professionnel **local-first**. Le dépôt contient le Shell commun et les fondations nécessaires à l'arrivée progressive des modules et du Core local.

**État : Phase 1 — Shell Foundation.** Les interfaces métier, le Core Rust, le stockage et les intégrations système avancées ne sont pas encore implémentés.

## Démarrage

Prérequis : Node.js 22+ et pnpm 10.28+.

~~~bash
pnpm install
pnpm dev
~~~

L'application web est servie localement sur http://127.0.0.1:5173.

## Vérifications

~~~bash
pnpm typecheck
pnpm build
~~~

L'intégration Desktop initiale est lancée avec :

~~~bash
pnpm desktop
~~~

Le shell Tauri est un hôte de développement initial avec commandes natives de fenêtre. La distribution installable, le tray Windows et le cycle de vie du Core ne sont pas encore livrés.

## Structure

- src/shell/ : composition globale, navigation, composants de zones, pages transverses et préférences.
- modules/<id>/manifest.ts : métadonnées déclaratives des modules.
- packages/module-sdk/ : contrat TypeScript partagé des manifestes.
- packages/core-client/ : emplacement réservé au futur client du Core.
- packages/design-system/ : emplacement réservé aux primitives visuelles partagées.
- apps/desktop/ : hôte natif Tauri.
- apps/core-server/ : emplacement réservé au Core Rust indépendant.
- docs/ : documentation technique.

Les manifestes des modules présents dans le dépôt sont découverts au build par Vite. Il ne s'agit pas d'un système de plugins dynamiques.

## Documents de référence

Lire CLAUDE.md avant tout travail assisté par IA, Shell.md avant toute modification d'interface et architecture.md avant toute modification structurelle. Le périmètre de la fondation est suivi dans docs/architecture/PHASE-1.md.

## Données et sécurité

Ne jamais committer de données personnelles, bancaires, administratives, identifiants, secrets, bases locales ou documents réels. Les préférences du Shell stockées dans le navigateur ne contiennent que le thème, la densité et l'affichage des panneaux.
