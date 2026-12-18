# Shell — Guide des zones et du placement UI

Ce document décrit l'organisation visuelle du Shell Life is Strange et indique aux IA où placer chaque élément. Il sert de référence avant toute modification de l'interface.

## 1. Structure générale

Le Shell est composé de quatre zones persistantes et d'une zone de contenu :

1. **Topbar** — barre horizontale supérieure, contexte global et actions globales.
2. **Rail** — barre verticale d'icônes, accès rapide aux espaces transverses.
3. **Sidebar** — navigation secondaire, espaces et liste des modules.
4. **Main / Content** — contenu de la page active.
5. **Inspector** — panneau contextuel latéral droit, facultatif et repliable.
6. **Status bar** — bandeau inférieur réservé aux états globaux et raccourcis.

Schéma conceptuel :

```text
┌─────────────────────────────────────────────────────────────────────┐
│ TOPBAR : identité · contexte · recherche · notifications · actions  │
├──────┬──────────────────┬────────────────────────────┬───────────────┤
│      │                  │                            │               │
│ RAIL │ SIDEBAR          │ MAIN / CONTENT             │ INSPECTOR     │
│      │                  │                            │               │
│      │ espaces          │ page active                │ contexte      │
│      │ navigation       │ contenu du module           │ propriétés    │
│      │ modules          │                              │ détails       │
│      │                  │                            │               │
├──────┴──────────────────┴────────────────────────────┴───────────────┤
│ STATUS BAR : état global · raccourcis · informations système         │
└─────────────────────────────────────────────────────────────────────┘
```

Le schéma représente les responsabilités, pas des dimensions fixes. Le layout doit rester responsive.

## 2. Topbar — zone globale supérieure

**Rôle :** fournir l'identité de l'application, le contexte courant et les actions transverses.

Éléments qui ont leur place ici :
- identité/nom de l'application ;
- indicateur d'environnement (ex. local) ;
- titre ou contexte de la page active, si utile ;
- recherche globale ;
- notifications globales ;
- accès à l'Inspector ;
- contrôle d'affichage de la navigation ou actions globales de fenêtre.

À ne pas placer ici :
- actions propres à un document, une facture ou une tâche ;
- filtres détaillés d'une page ;
- formulaires métier ;
- commandes qui ne concernent que le contenu courant.

Les actions contextuelles d'une page restent dans l'en-tête de cette page, dans Main.

## 3. Rail — navigation primaire compacte

**Rôle :** fournir des raccourcis de premier niveau, indépendants du contenu courant.

Destinations possibles :
- Dashboard / vue d'ensemble ;
- espaces ou contextes de travail ;
- Settings ;
- aide ou support.

Le Rail ne doit pas devenir une deuxième Sidebar. Limiter le nombre d'icônes et conserver des destinations stables. Les entrées doivent avoir un libellé accessible (tooltip/label) et un état actif visible.

## 4. Sidebar — navigation secondaire

**Rôle :** permettre de parcourir les pages et les modules.

Contenu attendu :
- sélecteur d'espace de travail ;
- accès à la vue d'ensemble ;
- accès à l'ajout/découverte de modules (lorsque cette fonction existera) ;
- modules regroupés par catégories fonctionnelles ;
- raccourcis secondaires vers Profil, Settings et Maintenance.

Règles :
- les entrées de navigation sont des liens/actions de navigation, pas des boutons métier ;
- l'ordre et les catégories doivent provenir d'une définition de navigation/registre partagé, pas être dupliqués dans plusieurs composants ;
- un module désactivé ou en erreur reste identifiable, avec un état explicite et sans bloquer les autres modules ;
- ne pas placer les formulaires, widgets, tableaux métier ou outils de page dans la Sidebar ;
- sur petit écran, la Sidebar devient un panneau repliable/drawer ; elle ne doit pas simplement disparaître sans alternative de navigation.

Catégories actuelles du shell :
- Personnel & commun ;
- Personnel ;
- Professionnel ;
- Outils.

Les catégories sont des regroupements de navigation, pas des frontières d'architecture ou de permissions.

## 5. Main / Content — zone de page

**Rôle :** afficher la page sélectionnée. C'est la seule zone qui porte le contenu principal variable.

Structure recommandée d'une page :
1. fil d'Ariane ou contexte de navigation ;
2. en-tête de page : titre, description, actions principales ;
3. barre d'outils/filtres propres à la page, si nécessaire ;
4. contenu principal ;
5. états vides, chargement, erreur ou contenu.

Exemples :
- Dashboard : grille de widgets et catalogue de widgets ;
- Banque : comptes, mouvements et filtres ;
- Documents : bibliothèque, aperçu et actions documentaires ;
- Notes : liste et éditeur ;
- Tâches : vues et listes ;
- CRM : clients, opportunités et factures ;
- Settings : préférences et configuration ;
- Maintenance : diagnostic, journaux, stockage et sauvegardes ;
- Profil : informations centralisées.

Règles de placement :
- le contenu métier appartient à la page de son module, jamais dans la Topbar, le Rail ou la Sidebar ;
- les composants spécifiques à un module restent dans ce module ;
- les composants réellement réutilisables peuvent être extraits dans le Design System ou le Shell selon leur responsabilité ;
- une action principale de page se place dans le PageHeader ; les actions d'un élément sélectionné peuvent aussi être exposées dans l'Inspector ;
- ne pas surcharger une page placeholder avec des données fictives présentées comme réelles.

### Dashboard

Le Dashboard est une page de Main, pas une zone globale supplémentaire.

Direction retenue :
- widgets ajoutés explicitement depuis un catalogue ;
- grille alignée avec unité de base 1×1 et granularité de demi-cellule ;
- dimensions redimensionnables par incréments ;
- nombre de colonnes adaptatif ;
- réorganisation automatique des autres widgets en cas de déplacement/chevauchement ;
- sauvegarde automatique de l'ordre, des positions et des dimensions.

Cette grille n'est pas encore implémentée. Ne pas coder une grille ad hoc sans reprendre ces règles et définir son modèle de données.

## 6. Inspector — panneau contextuel droit

**Rôle :** afficher des informations et actions relatives à l'élément actuellement sélectionné, sans remplacer la page principale.

Exemples :
- détails d'un fichier sélectionné ;
- propriétés d'une tâche ;
- informations d'un client ;
- métadonnées d'un document ;
- détails d'un élément de Dashboard.

Règles :
- panneau facultatif, repliable ;
- son contenu dépend du contexte de sélection ;
- si aucun élément n'est sélectionné, afficher un état vide discret ;
- éviter d'y placer les réglages globaux de l'application ;
- ne pas dupliquer toute la page dans l'Inspector ;
- sur viewport réduit, utiliser un panneau superposé ou un drawer plutôt que supprimer la fonctionnalité.

## 7. Status bar — bandeau inférieur

**Rôle :** afficher des informations globales compactes et des raccourcis.

Contenu possible :
- état de connexion au Core ;
- état de synchronisation ou d'opérations longues ;
- raccourcis clavier pertinents ;
- informations techniques non intrusives.

Ne pas y placer :
- navigation principale ;
- notifications détaillées ;
- messages d'erreur persistants complets ;
- actions métier propres à une page.

L'état Core doit être présenté comme indisponible/non connecté tant qu'aucun Core réel n'est présent. Ne pas afficher un faux état « opérationnel ».

## 8. Éléments transverses superposés

Ces éléments ne doivent pas être intégrés à une zone de navigation :
- palette de commandes ;
- dialogues de confirmation ;
- menus contextuels ;
- toasts/messages temporaires ;
- modales et assistants de sélection.

Ils sont montés au niveau du Shell et invoqués par les pages ou services concernés. Les dialogues doivent rester accessibles au clavier et correctement gérés sur mobile.

## 9. Où ranger les fichiers UI

Convention cible (à appliquer progressivement, sans déplacer des fichiers inutilement) :

| Élément | Emplacement recommandé |
|---|---|
| Composition globale et layout | `src/shell/` |
| Topbar, Rail, Sidebar, Inspector, StatusBar | `src/shell/components/` |
| PageHeader, Breadcrumbs, EmptyState | `src/shell/components/` ou Design System si vraiment génériques |
| Dashboard, Settings, Maintenance, Profil | `src/shell/pages/` |
| Palette de commandes et overlays globaux | `src/shell/overlays/` |
| Tokens, boutons, champs, primitives visuelles | `packages/design-system/` |
| Pages et composants Banque | `modules/banque/` |
| Pages et composants Documents | `modules/documents/` |
| Pages et composants CRM | `modules/crm/` |
| Contrats d'enregistrement et capacités de module | `packages/module-sdk/` |
| Communication frontend ↔ Core | `packages/core-client/` |

Ne pas créer un composant partagé simplement parce qu'il est utilisé deux fois. Il doit avoir une responsabilité générique stable. Inversement, ne pas dupliquer une primitive visuelle commune dans chaque module.

## 10. État réel actuel et cible

**Actuel :**
- l'essentiel du shell est encore regroupé dans `src/shell/App.tsx` ;
- les styles sont regroupés dans `src/shell/shell.css` ;
- la Topbar, le Rail, la Sidebar, Main, l'Inspector et la Status bar existent sous forme initiale ;
- les pages sont statiques ou placeholders ;
- la recherche, les notifications et certaines actions affichent des messages temporaires ;
- le raccourci Ctrl+K est indiqué visuellement mais n'est pas encore une palette de commandes fonctionnelle.

**Cible progressive :**
- extraire les zones dans des composants dédiés ;
- isoler les pages transverses ;
- centraliser la définition des routes et des modules ;
- ajouter des états de chargement, erreur et indisponibilité ;
- rendre le responsive complet ;
- ne connecter les fonctions métier qu'après définition des contrats Core.

Toute modification doit préserver cette séparation des zones et mettre à jour ce document si leur responsabilité change.
