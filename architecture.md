# Architecture — Life is Strange

## 1. Objectif

Life is Strange est un environnement personnel et professionnel local-first. Il regroupe des domaines fonctionnels indépendants dans une application commune, avec un Shell transversal et un Core local destiné à gérer les services partagés et l'accès aux ressources système.

L'architecture doit permettre d'ajouter des modules sans transformer le Shell en application monolithique ni créer de dépendances directes entre domaines.

## 2. État réel du dépôt

Le dépôt est en Phase 1 — Shell Foundation.

| Zone | État actuel |
|---|---|
| Frontend | React 19, TypeScript, Vite |
| Workspace | pnpm workspace initialisé |
| Shell | première version statique dans `src/shell/App.tsx` et `shell.css` |
| Design System | dossier initialisé, pas encore une bibliothèque complète |
| Module SDK | dossier initialisé, contrats à définir |
| Core Client | dossier initialisé, client à implémenter |
| Modules | dossiers et README de domaines, interfaces placeholder |
| Desktop | squelette Tauri 2 / Rust |
| Core Server | dossier réservé, serveur Core non implémenté |
| Stockage | aucune couche métier persistante implémentée |
| Tests / CI | validation automatisée à mettre en place |

La configuration et les scripts doivent être vérifiés dans le dépôt avant chaque intervention. Un fichier README ne signifie pas que le système décrit est déjà opérationnel.

## 3. Stack actuelle

- React 19
- TypeScript
- Vite
- pnpm workspaces
- lucide-react
- Tauri 2 et Rust pour l'hôte Desktop (squelette initial)

Ne pas introduire un framework ou une dépendance supplémentaire sans bénéfice clair et vérifiable. Les versions réellement installées sont celles définies dans les manifestes et le lockfile lorsqu'il existe.

## 4. Organisation des dossiers

```text
/
├── apps/
│   ├── desktop/              # Hôte natif Tauri, intégration OS
│   │   └── src-tauri/        # Code et configuration Rust/Tauri
│   └── core-server/          # Futur serveur local Rust/Core
├── packages/
│   ├── core-client/          # Futur client frontend du Core
│   ├── design-system/        # Primitives et tokens UI partagés
│   └── module-sdk/           # Contrats et conventions des modules
├── modules/
│   ├── banque/
│   ├── documents/
│   ├── fichiers/
│   ├── notes/
│   ├── taches/
│   ├── automatisations/
│   ├── administration/
│   ├── projets/
│   └── crm/
├── src/
│   └── shell/                # Shell frontend actuel
├── docs/
│   └── architecture/         # Documentation technique
├── CLAUDE.md
├── Shell.md
└── architecture.md
```

Cette arborescence décrit le rôle des dossiers présents ou réservés. Ne pas inventer de fichiers ou de capacités absents du dépôt.

## 5. Responsabilités et frontières

### Shell — `src/shell/`

Responsable de :
- layout et zones persistantes ;
- navigation et routes ;
- composition des pages transverses ;
- états globaux de présentation ;
- overlays globaux.

Le Shell ne contient pas les règles métier des domaines, les requêtes SQL, la gestion directe des fichiers ou les intégrations propres à un fournisseur.

### Design System — `packages/design-system/`

Responsable des primitives visuelles cohérentes : boutons, champs, menus, dialogues, tokens, typographie et conventions d'accessibilité.

Il ne dépend pas des modules métier et ne contient pas de règles métier.

### Module SDK — `packages/module-sdk/`

Cible : définir les contrats communs aux modules :
- identité et métadonnées ;
- déclaration des routes et entrées de navigation ;
- capacités et services Core requis ;
- points d'intégration UI ;
- états de disponibilité et erreurs.

La découverte prévue est une découverte au build/démarrage à partir de modules présents dans le projet. Ne pas construire un système de plugins arbitraires chargés dynamiquement à l'exécution pour la première version.

### Modules — `modules/<id>/`

Chaque module possède son domaine fonctionnel, son interface, ses modèles et ses adaptateurs propres. Il déclare explicitement les services Core dont il a besoin.

Un module :
- ne doit pas importer les détails internes d'un autre module ;
- ne doit pas accéder directement aux fichiers ou à la base d'un autre module ;
- échange avec les autres domaines par contrats/services Core et événements ;
- doit pouvoir être signalé comme défectueux ou désactivé sans bloquer l'application.

### Core Client — `packages/core-client/`

Cible : client TypeScript typé utilisé par le frontend et les modules pour communiquer avec le Core. Il ne contient pas le Core lui-même ni les règles métier faisant autorité.

### Core Server — `apps/core-server/`

Cible : service local indépendant écrit en Rust. Responsabilités prévues :
- cycle de vie des ressources et services partagés ;
- accès centralisé et contrôlé au système de fichiers ;
- gestion des bases SQLite dédiées aux modules ;
- migrations et sauvegardes des bases ;
- journalisation et diagnostics ;
- API locale et événements ;
- contrôle des origines et des capacités autorisées.

Le Core doit écouter uniquement sur localhost. Les contrats réseau, mécanismes de sécurité et permissions devront être spécifiés avant implémentation.

### Desktop — `apps/desktop/`

Responsable de l'intégration native via Tauri :
- lancement et arrêt du Core ;
- intégration système autorisée ;
- cycle de vie de la fenêtre ;
- zone de notification Windows et fonctionnement en arrière-plan, lorsqu'ils seront implémentés ;
- opérations système qui ne doivent pas être confiées au navigateur.

Le frontend doit rester utilisable en mode dégradé si le Core est indisponible.

## 6. Architecture cible

La direction retenue est un monolithe modulaire, avec séparation inspirée de DDD et de l'architecture hexagonale :

- **Domain** : règles et modèles métier indépendants de l'UI et des fournisseurs.
- **Application** : cas d'usage et orchestration.
- **Ports / Contracts** : interfaces nécessaires aux cas d'usage.
- **Adapters** : SQLite, système de fichiers, API externes, OS et autres intégrations.
- **Presentation** : interfaces React propres aux modules.

Les règles métier réutilisables et les capacités transverses appartiennent au Core. Les spécificités d'un domaine restent dans son module. Le Core ne doit pas devenir un fourre-tout contenant les règles particulières de chaque module.

Cette organisation est une direction à adapter au besoin réel de chaque domaine, pas une obligation de créer artificiellement toutes les couches dans chaque dossier dès la Phase 1.

## 7. Données et stockage — décisions de conception

- Application locale par défaut.
- Racine commune de données par défaut, avec possibilité de définir des emplacements externes par module.
- Modifier un emplacement ne déplace pas automatiquement les données existantes.
- Si un emplacement devient inaccessible, garder le module visible et proposer une correction.
- Une base SQLite indépendante par module est prévue.
- Le Core gère l'ouverture sécurisée, les migrations et les sauvegardes pré-migration.
- Le module définit son schéma, ses migrations et ses repositories.
- Les fichiers sont gérés via les services centralisés du Core ; la suppression doit passer par la Corbeille Windows via Desktop lorsque nécessaire.
- Les préférences UI non sensibles peuvent être stockées localement côté frontend.
- Aucune donnée personnelle, bancaire, administrative, aucun secret ou document réel ne doit être committé.

Ces points sont des décisions de conception ; ils ne constituent pas une implémentation existante.

## 8. Communication inter-couches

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

## 9. Isolation et résilience

- Un module en erreur doit être isolé et désactivé si nécessaire.
- L'erreur doit être visible dans Maintenance, avec diagnostic exploitable.
- Les autres modules et le Shell doivent continuer à fonctionner.
- Core indisponible : Shell utilisable en mode dégradé, état explicite et reconnexion automatique lorsque cette capacité sera implémentée.
- Les erreurs ne doivent jamais être masquées par un état de succès simulé.

## 10. Règles de dépendances

Sens de dépendance cible :

```text
Applications (Shell / Desktop)
          │
          ▼
     Contracts / SDK
          │
          ▼
    Core Application
          │
          ▼
      Core Domain
          ▲
          │
       Adapters

Modules ──► SDK + Core Client
Modules -X-> internals d'autres modules
Shell  -X-> règles métier
Frontend -X-> accès direct DB / fichiers
```

Les dépendances doivent pointer vers des contrats stables, jamais vers des détails d'implémentation. Éviter les cycles.

## 11. Phasage

### Phase 1 — Shell Foundation
- Shell navigable ;
- zones et composants structurés ;
- pages transverses placeholder ;
- architecture de dossiers et documentation ;
- socle Desktop initial.

### Phase 2 — Conception statique des modules
- définir les parcours et interfaces de chaque module ;
- préciser les états vides, erreurs, chargements et actions ;
- vérifier la cohérence du Shell et du Design System.

### Phase 3 — Core et contrats
- figer les contrats ;
- implémenter le Core local ;
- mettre en place stockage, migrations, événements et journalisation ;
- intégrer le cycle de vie Desktop/Core.

### Phase 4 — Implémentation des modules
- développer les cas d'usage et adaptateurs par domaine ;
- ajouter tests, diagnostics et sauvegardes ;
- connecter progressivement les interfaces.

Le phasage peut être ajusté par décision explicite, mais éviter de commencer plusieurs systèmes métier avant d'avoir défini les contrats dont ils dépendent.

## 12. Qualité et validation

Pour chaque changement :
- inspecter les fichiers et dépendances impactés ;
- exécuter les vérifications adaptées ;
- tester les comportements modifiés ;
- documenter les limites et les migrations éventuelles ;
- vérifier le diff et les fichiers sensibles avant commit.

Ne pas affirmer qu'une compilation, un test, une intégration ou un lancement a réussi si la commande n'a pas été exécutée et son résultat observé.

## 13. Documentation associée

- `CLAUDE.md` : règles de travail des agents IA.
- `Shell.md` : zones UI et règles de placement.
- `architecture.md` : responsabilités, dépendances et architecture cible.
- `docs/architecture/PHASE-1.md` : périmètre de la Phase 1.

Toute décision durable qui modifie les frontières ou les responsabilités doit être reflétée dans cette documentation.
