# Architecture — Life is Strange

## 1. Vision et état

Life is Strange est un environnement personnel et professionnel **local-first**. Il regroupe des domaines fonctionnels indépendants dans une application commune, avec un Shell transversal et un Core local destiné à gérer les services partagés et l'accès aux ressources système.

Le dépôt contient les fondations de la Phase 1 : frontend React, Shell découpé, registre déclaratif de modules, préférences d'interface, documentation et hôte Tauri initial.

Ne pas confondre la structure prête à accueillir une fonction avec l'implémentation de cette fonction. Le Core Rust, les bases de données métier, les sauvegardes, les opérations sur les fichiers et les interfaces métier restent hors de cette phase.

## 2. Stack

- React 19 et TypeScript strict.
- Vite pour le serveur de développement et le build frontend.
- pnpm workspaces.
- lucide-react pour les icônes.
- Tauri 2 / Rust pour le wrapper Desktop initial.

Les versions sont définies dans package.json et les manifestes. Le dépôt ne fournit pas encore de lockfile pnpm ; l'installation CI est donc effectuée sans mode frozen. Ajouter un lockfile généré par pnpm lors d'une exécution locale validée.

## 3. Arborescence et responsabilités

~~~text
/
├── apps/
│   ├── desktop/
│   │   ├── README.md
│   │   └── src-tauri/             # Hôte natif Tauri / Rust
│   └── core-server/               # Réservé au futur Core Rust
├── packages/
│   ├── core-client/               # Réservé au futur client frontend du Core
│   ├── design-system/             # Réservé aux primitives UI partagées
│   └── module-sdk/
│       ├── package.json
│       └── src/index.ts           # Contrat ModuleManifest
├── modules/
│   └── <id>/
│       ├── README.md
│       └── manifest.ts            # Métadonnées déclaratives du module
├── src/
│   ├── main.tsx
│   └── shell/
│       ├── App.tsx                # Composition et orchestration du Shell
│       ├── components/            # Chrome, primitives, overlays
│       ├── hooks/                 # Préférences de l'interface
│       ├── pages/                 # Pages transverses
│       └── registry/              # Découverte build-time des modules
├── docs/architecture/
├── CLAUDE.md
├── Shell.md
└── architecture.md
~~~

### Shell — src/shell/

Responsable du layout, de la navigation, de la composition des pages transverses, des préférences de présentation et des overlays globaux. Il ne contient pas les règles métier des domaines, les requêtes SQL, la gestion directe des fichiers ou les intégrations propres à un fournisseur.

### Module SDK — packages/module-sdk/

Contrat TypeScript léger qui décrit l'identité d'un module, son libellé, sa catégorie, son icône, son ordre, son état de cycle de vie et les services Core requis.

### Modules — modules/<id>/

Chaque dossier est un domaine indépendant. En Phase 1, il contient un README et un manifeste déclaratif. Les interfaces métier, modèles et adaptateurs seront ajoutés par domaine dans les phases suivantes.

Un module ne doit pas importer les détails internes d'un autre module, accéder directement à sa base ou échanger directement avec lui. Les interactions futures passeront par les contrats et services du Core.

### Core Client — packages/core-client/

Emplacement réservé au client TypeScript typé qui permettra au frontend et aux modules de communiquer avec le Core. Aucun client réel n'est implémenté pour l'instant.

### Core Server — apps/core-server/

Emplacement réservé au service local indépendant écrit en Rust. La cible comprend notamment le cycle de vie des ressources, l'accès contrôlé au système de fichiers, les bases SQLite isolées par module, les migrations, les sauvegardes, la journalisation, les diagnostics, l'API locale et les événements. Aucun serveur Core n'est implémenté.

### Desktop — apps/desktop/

Hôte natif Tauri 2 : configuration de fenêtre, titrebar sans bordure avec commandes natives minimales et lancement du frontend web. Les permissions de fenêtre sont définies explicitement dans apps/desktop/src-tauri/capabilities/default.json. Le tray Windows, le démarrage du Core, le mode arrière-plan, les opérations système et les bundles installables ne sont pas encore livrés.

## 4. Découverte des modules

La découverte de Phase 1 est volontairement simple et effectuée au build :

1. Chaque domaine expose modules/<id>/manifest.ts.
2. Les manifests respectent le type ModuleManifest du Module SDK.
3. src/shell/registry/moduleRegistry.ts utilise import.meta.glob avec chargement eager.
4. Le registre détecte les identifiants dupliqués puis trie les modules par groupe et ordre.
5. La Sidebar et Settings consomment ce registre ; aucune liste métier parallèle n'est maintenue.

Ce mécanisme n'est pas un système de plugins chargés dynamiquement à l'exécution. Il suppose que les modules sont présents dans le code au moment du build.

Un manifeste invalide provoque une erreur de type/build plutôt qu'une activation silencieuse. L'isolation des modules runtime sera définie lorsque les modules auront une implémentation réelle.

## 5. Préférences du Shell

src/shell/hooks/useShellPreferences.ts persiste uniquement :
- thème clair/sombre ;
- densité confortable/compacte ;
- visibilité de la Sidebar ;
- visibilité de l'Inspector.

La clé de stockage est versionnée. La lecture et l'écriture sont protégées pour que le Shell reste utilisable lorsque le stockage navigateur est indisponible. Aucune donnée personnelle ou métier n'y est enregistrée.

## 6. Architecture cible

La direction retenue est un **monolithe modulaire**, avec séparation inspirée de DDD et de l'architecture hexagonale :

- **Domain** : règles et modèles métier indépendants de l'UI et des fournisseurs.
- **Application** : cas d'usage et orchestration.
- **Ports / Contracts** : interfaces nécessaires aux cas d'usage.
- **Adapters** : SQLite, système de fichiers, API externes, OS et autres intégrations.
- **Presentation** : interfaces React propres aux modules.

Les règles métier réutilisables et capacités transverses appartiennent au Core. Les spécificités d'un domaine restent dans son module. Le Core ne doit pas devenir un fourre-tout.

Cette organisation est une direction à adapter au besoin réel ; elle ne justifie pas de créer artificiellement toutes les couches avant l'implémentation du domaine.

## 7. Stockage et confidentialité — décisions cible

- Application locale par défaut.
- Racine commune de données par défaut, avec emplacements externes possibles par module.
- Changer un emplacement ne déplace pas automatiquement les données existantes.
- Une base SQLite indépendante par module est prévue.
- Le Core gérera l'ouverture sécurisée, les migrations et les sauvegardes pré-migration.
- Le module définira son schéma, ses migrations et ses repositories.
- Les fichiers passeront par les services centralisés du Core ; la suppression système passera par Desktop vers la Corbeille Windows.
- Les préférences UI non sensibles peuvent être stockées localement côté frontend.

Aucune donnée personnelle, bancaire, administrative, aucun secret, identifiant, document réel ou base utilisateur ne doit être committé.

## 8. Communication et dépendances

Direction retenue :
- appels directs aux services Core pour les requêtes ;
- événements pour notifier les changements ;
- contrats typés communs ;
- déclaration explicite des services Core requis par chaque module.

Interdit :
- import direct des composants ou repositories internes d'un autre module ;
- accès direct depuis le frontend à SQLite ou au système de fichiers ;
- dépendance d'un module à l'implémentation concrète d'un autre module ;
- logique métier dans les composants Shell.

## 9. Résilience

- Le Shell doit rester navigable sans Core.
- L'état Core absent doit être explicite.
- Un module défectueux devra pouvoir être désactivé sans bloquer le Shell ou les autres modules.
- Les erreurs futures devront être consignées et rendues exploitables dans Maintenance.
- Aucun état de succès ne doit être simulé.

La gestion des erreurs runtime des modules n'est pas implémentée à cette phase, puisque les modules ne fournissent encore que des manifestes.

## 10. Qualité

Le workflow GitHub Actions .github/workflows/quality.yml lance :
- installation pnpm ;
- TypeScript typecheck ;
- build Vite ;
- vérification de compilation de l'hôte Rust sur Windows.

Un lockfile pnpm reste à générer dans un environnement avec pnpm. La compilation et le lancement Desktop doivent être confirmés par les résultats du workflow ; ils ne sont pas validés par la simple présence des fichiers.

## 11. Phasage

### Phase 1 — Shell Foundation
- Shell découpé et navigable ;
- zones documentées et responsive ;
- pages transverses placeholder ;
- palette de commandes et préférences d'affichage fonctionnelles ;
- registre build-time des modules ;
- hôte Desktop Tauri initial ;
- qualité automatisée et documentation IA.

### Phase 2 — Conception statique des modules
- définir parcours et interfaces de chaque module ;
- préciser les états vides, chargements, erreurs et actions ;
- stabiliser les primitives du Design System.

### Phase 3 — Core et contrats
- figer les contrats ;
- implémenter le Core local ;
- mettre en place stockage, migrations, événements et journalisation ;
- intégrer le cycle de vie Desktop/Core.

### Phase 4 — Implémentation des modules
- développer cas d'usage et adaptateurs par domaine ;
- ajouter diagnostics, sauvegardes et tests ;
- connecter progressivement les interfaces.
