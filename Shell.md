# Shell — Guide des zones et du placement UI

Référence obligatoire pour toute IA qui modifie l'interface Life is Strange. Le Shell est la structure persistante de l'application ; le contenu métier appartient aux pages des modules.

## Structure visuelle

~~~text
┌─────────────────────────────────────────────────────────────────────┐
│ TOPBAR : identité · contexte · recherche globale · actions          │
├──────┬──────────────────┬────────────────────────────┬───────────────┤
│ RAIL │ SIDEBAR          │ MAIN / CONTENT             │ INSPECTOR     │
│      │ espaces          │ fil d'Ariane               │ contexte      │
│      │ pages            │ en-tête de page            │ sélection     │
│      │ modules          │ contenu de la page         │ propriétés    │
├──────┴──────────────────┴────────────────────────────┴───────────────┤
│ STATUS BAR : état du Core · raccourcis · informations de session    │
└─────────────────────────────────────────────────────────────────────┘
~~~

La Topbar et la Status bar traversent la largeur de l'application. Dans le corps, le Rail, la Sidebar, Main et Inspector sont des zones indépendantes. Sur petit écran, Sidebar et Inspector deviennent des panneaux superposés/repliables.

## Responsabilités des zones

### 1. Topbar — Topbar dans src/shell/components/ShellChrome.tsx

Réservée à l'identité de l'application, au contexte de page, à la recherche globale, aux notifications globales et aux contrôles des panneaux persistants. Dans l'hôte Tauri, elle contient également les contrôles de fenêtre (minimiser, agrandir/restaurer, fermer) et une zone de déplacement native. Ne pas y placer d'actions métier propres à un document, une facture ou une tâche.

Les contrôles système sont dans src/shell/components/WindowControls.tsx, n'apparaissent que dans Tauri et utilisent les permissions explicitement accordées à la fenêtre principale dans apps/desktop/src-tauri/capabilities/default.json.

### 2. Rail — Rail dans src/shell/components/ShellChrome.tsx

Navigation primaire compacte : vue d'ensemble, Settings, Maintenance et aide. Destinations stables, icônes avec libellés accessibles et état actif. Ne pas le transformer en seconde Sidebar.

### 3. Sidebar — Sidebar dans src/shell/components/ShellChrome.tsx

Navigation secondaire et catalogue des modules découverts. Elle contient le contexte d'espace de travail, la vue d'ensemble, le filtre des modules, les groupes fonctionnels et les liens Profil/Settings/Maintenance.

Les groupes sont définis dans src/shell/registry/moduleRegistry.ts. Les modules viennent des manifestes modules/*/manifest.ts. Ne pas recopier une liste parallèle dans un composant.

Ne pas placer de formulaires, tableaux métier, widgets ou outils de page dans cette zone.

### 4. Main / Content — src/shell/App.tsx et src/shell/pages/

Seule zone dont le contenu varie selon la destination. Elle accueille le fil d'Ariane, le titre/description de page, les actions de page et le contenu.

- Pages transverses : src/shell/pages/.
- Pages propres à un domaine : dans modules/<id>/, à mesure que le module est conçu.
- En-tête et états vides partagés : src/shell/components/PagePrimitives.tsx.

Le Dashboard est une page Main, pas une zone supplémentaire. Sa future grille doit respecter les décisions produit : grille alignée, unité 1×1 et demi-cellules, tailles par incréments, colonnes adaptatives, réorganisation automatique et sauvegarde des positions/dimensions. La grille n'est pas encore implémentée.

### 5. Inspector — Inspector dans src/shell/components/ShellChrome.tsx

Panneau droit facultatif, contextuel à la page ou à l'élément sélectionné. Ne pas l'utiliser pour les réglages globaux ni pour dupliquer une page entière. Quand aucun élément n'est sélectionné, afficher un état vide discret.

### 6. Status bar — StatusBar dans src/shell/components/ShellChrome.tsx

Informations globales compactes : état de connexion du Core et raccourcis. Le Core étant absent à cette phase, l'état doit rester « non connecté / non implémenté » et ne jamais indiquer un faux succès.

## Éléments transverses superposés

- Palette de commandes : src/shell/components/CommandPalette.tsx.
- Toasts/messages temporaires : montés par src/shell/App.tsx.
- Préférences d'affichage : src/shell/hooks/useShellPreferences.ts.
- Catalogue de manifestes : src/shell/registry/moduleRegistry.ts.

Ces éléments sont montés au niveau du Shell et ne doivent pas être rangés dans une page métier.

## Règles de placement

| Élément | Destination |
|---|---|
| Navigation globale et zones persistantes | src/shell/components/ShellChrome.tsx |
| PageHeader, EmptyState, SectionCard | src/shell/components/PagePrimitives.tsx |
| Palette globale | src/shell/components/CommandPalette.tsx |
| Dashboard, Settings, Maintenance, Profil | src/shell/pages/ |
| État global et assemblage des zones | src/shell/App.tsx |
| Préférences du Shell | src/shell/hooks/ |
| Types et métadonnées des modules | packages/module-sdk/ |
| Manifeste d'un domaine | modules/<id>/manifest.ts |
| Présentation et logique métier d'un module | modules/<id>/ |
| Primitives graphiques génériques | packages/design-system/ |
| Communication avec le Core | packages/core-client/ |

Règles supplémentaires :
- aucun composant métier dans le Shell ;
- aucun accès direct aux fichiers ou à SQLite depuis le frontend ;
- pas de composant partagé prématuré uniquement parce qu'il est utilisé deux fois ;
- pas de fausses données ou de fonctions simulées présentées comme réelles ;
- toute nouvelle zone persistante doit être documentée ici avant d'être ajoutée.

## Raccourcis et comportements déjà présents

- Ctrl+K ou Cmd+K : ouvrir la palette de commandes.
- Échap : fermer la palette.
- La palette filtre pages, modules et actions de disposition.
- Le filtre Sidebar recherche les modules.
- Thème, densité, visibilité de Sidebar et Inspector sont mémorisés dans le stockage local du navigateur.
- Les actions non implémentées (notifications, Core, stockage métier) doivent être signalées comme telles.

## Responsive

- Au-dessus de 760 px, la Sidebar est intégrée au layout et l'Inspector est latéral.
- À 760 px et moins, la Sidebar est un tiroir superposé avec fond de fermeture.
- À 900 px et moins, l'Inspector est un panneau superposé.
- Sous 520 px, les libellés secondaires de Topbar et la zone de raccourcis secondaire sont masqués pour conserver la place utile.

Toute modification de ces seuils ou de ces responsabilités doit être répercutée dans ce document.
