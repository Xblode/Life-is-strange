# Cadrage du Shell — brouillon v2

> **Statut : brouillon à valider.** Ce document consolide toutes les décisions du cadrage (questions Q1 à Q111), la référence visuelle ModLab et les propositions de recadrage. Rien n'est encore implémenté. Les numéros `Qn` renvoient au cadrage d'origine.

Sources :
- le cadrage du shell (conversation d'origine, Q1 à Q111) ;
- le shell de ModLab (`ui/` du dépôt ModLab), référence visuelle et structurelle ;
- les demandes faites depuis (Settings en modale, shell réutilisable).

---

## 0. Ambition

**Life is Strange (LiS)** est un espace personnel centralisé : outils, données, documents et activités, perso et pro, avec la liberté d'ajouter des modules (Q105).

**Le shell** devient en plus un **socle réutilisable** : avec la même base, on doit pouvoir composer une application de type Discord, Claude Code ou toute autre app moderne, en changeant la configuration et les contributions, sans modifier le moteur.

Conséquence : on sépare quatre couches.

| Couche | Rôle | Connaît LiS ? |
|---|---|---|
| Design System | Tokens, thèmes, composants génériques | Non |
| Moteur du shell | Zones, navigation, historique, overlays, registres | Non |
| Composition de l'app | Zones activées, pages, thème par défaut, réglages | Oui |
| Modules | Pages, widgets, commandes, raccourcis d'un domaine | Leur domaine seulement |

---

## 1. Vision produit LiS

| Sujet | Décision | Réf. |
|---|---|---|
| Définition | Espace personnel centralisé, évolutif, modulaire | Q105 |
| Philosophie | Natif pour l'environnement personnel ; outils externes intégrés quand ils sont meilleurs ou trop coûteux à refaire ; le Core ne dépend d'aucun service externe | Q106 |
| Domaines visés | Banque, Documents et PDF, Gestion de fichiers, Notes, Tâches, Automatisations, Gestion administrative, Gestion de projets, Profil (informations importantes, identifiants administratifs), CRM et auto-entreprise (clients, factures), outils de conversion (ex. PNG → SVG), imports (relevés PDF, factures) | Q107 |
| Perso / pro | Une seule app, une navigation commune ; filtre Tout / Perso / Pro dans F des modules concernés, « Tout » par défaut ; classification des données mixtes à prévoir | Q108 |
| Outils transverses | Développés une fois dans le Core (ex. import PDF), utilisés par les modules ; listés dans Settings même sans paramètre | Q108 |
| Données sensibles | Simples et statiques au début, stockées en local ; pas de gestionnaire de secrets prématuré | Q108 |
| Utilisation | Locale, mono-utilisateur, lancée depuis le bureau | Q1, Q27 |
| Environnements | Desktop PC (tout), navigateur PC (majorité en JS), mobile/tablette (consultation légère, plus tard) | Q27, Q28 |

---

## 2. Anatomie du shell (zones)

```text
┌────────────┬──────────────────────────────────────────────────────────┐
│ A Actions  │ D Barre supérieure : contexte ········· outils · fenêtre │
│ < >  ⌕  +  ├───────────────────────────────────────┬──┬───────────────┤
├────────────┤ E Header de page (facultatif)         │  │ H Inspector   │
│ B          ├───────────────────────────────────────┤K │ onglets       │
│ Navigation │ F Toolbar de page (facultative)       │  │               │
│            ├───────────────────────────────────────┤  │               │
│            │ G Contenu (seule zone qui défile)     │  │               │
│            │                                       │  │               │
├────────────┤                                       │  │               │
│ C Bas      │                                       │  │               │
└────────────┴───────────────────────────────────────┴──┴───────────────┘
 K entre la Sidebar et le reste                  J = couche des overlays
```

| Zone | Nom de code | Rôle | Décisions | Référence ModLab |
|---|---|---|---|---|
| **A** | `sidebar.actions` | Haut de la Sidebar, aligné sur la hauteur de D | `< >` à emplacement fixe, désactivés quand impossible (Q23, Q24). Actions globales fixes (Q9) : recherche/palette (Q29), création rapide, outils transverses. Actions essentielles non supprimables + actions perso ajoutables, retirables, réordonnables, icône au choix (Q41) | `side-tools` : menu ≡ + activités ; `side-instance` : Jouer, Recherche, Partager |
| **B** | `sidebar.nav` | Navigation principale | Liste simple, séparateurs visuels possibles (Q7). Personnalisation complète : masquer, réordonner, raccourcis perso, icônes ; distinction page / raccourci (Q8). Navigation représentative (Q110). Remplacée par une navigation secondaire dans Settings / Maintenance / Profil (Q21, Q83). Module à dossier inaccessible : reste visible avec indicateur (Q67) | Sections repliables avec compteur, lignes `--row` |
| **C** | `sidebar.footer` | Zone secondaire | Réglages, Profil, Aide, À propos, Maintenance (Q11). Reste accessible Sidebar réduite (infobulles / menus) | Avatar + « Profil local » + engrenage |
| Sidebar | `sidebar` | Cadre de A, B, C | Toujours visible, réductible en icônes (Q1). Réduite par défaut ; survol = extension temporaire ; clic = déploiement permanent ; le survol ne modifie pas la préférence ; équivalent clavier (Q42). Pleine hauteur, D commence à sa droite (Q1). Redimensionnable, limites min/max (Q45) | Pleine hauteur, 200 px min, `--sb` |
| **D** | `titlebar` | Barre supérieure | Contexte à gauche (page active, fil d'Ariane), **pas de nom d'app** (Q10, Q11). Outils globaux à droite : notifications (Q16), centre d'activité à côté (Q49), outils transverses. Contrôles de fenêtre et zone de déplacement (Desktop) | 40 px ; onglets à gauche ; Web / Chat / Console à droite |
| **E** | `page.header` | Contexte de la page | Facultatif, indépendant de F (Q6) | `PageHero` : titre 20 px + grille de faits |
| **F** | `page.toolbar` | Actions, filtres, commandes de la page | Facultative, indépendante de E (Q6). Les actions propres à une page vont ici, jamais dans A (Q9) | `ShellToolbar` : se compacte selon sa largeur (container queries 940 / 700 px) |
| **G** | `page.content` | Contenu de la page | Une seule page active (Q2). Seule zone qui défile ; zones de défilement internes possibles (Q44). Mémoire de session (Q40). États communs (Q50). Erreurs isolées (Q51, Q52) | `sheet` |
| **H** | `inspector` | Détails, aperçus, outils | Ouverture auto ou manuelle selon le contexte (Q3). Adaptatif : pousse G sur grand écran, passe par-dessus quand la place manque (Q12). Onglets multiples, fermables (Q13), conservés à travers les pages (Q14), reste ouvert avec le même onglet (Q15). Redimensionnable (Q45) | `utility-col` 320 px, onglets + « + », rétrécit la colonne centrale |
| **I** | `dock` | — | **Supprimé** dans LiS (Q4) | Dock du bas (Ctrl+J) |
| **J** | `overlays` | Tout ce qui flotte | Modales, Pop, Toasts, infobulles, palette, centres (Q16, Q32 à Q39) | `overlays` de `LayoutShell` |
| **K** | `resizers` | Séparateurs | Poignées dédiées, min/max, dimensions mémorisées et adaptées à l'espace (Q45, Q46) | `col-resize`, `col-resize-utility` |

**Responsive** (Q5, Q43) : PC d'abord, référence 1920 × 1080 ; shell entièrement responsive ; le responsive réorganise les zones, il ne fait pas que réduire. Mobile et tablette : reportés, direction = barre de navigation en bas comme les apps classiques.

---

## 3. Navigation et historique

| Sujet | Décision | Réf. |
|---|---|---|
| Pages | Une seule page active, pas d'onglets de pages | Q2 |
| État des pages | Conservé en session (formulaires, filtres, sélections), perdu à la fermeture ; la page possède son état, le shell fournit le mécanisme | Q40 |
| `< >` | Historique comme un navigateur, géré par le shell, pages principales et sous-sections | Q24 |
| Branches | Revenir puis ouvrir une page remplace les entrées futures | Q25 |
| Redémarrage | Page active, historique complet et position restaurés | Q25 |
| Navigation secondaire | Mécanisme unique réutilisé par Settings, Maintenance, Profil et futurs espaces : B remplacée, G = rubrique, A et C inchangés | Q21, Q22, Q83 |
| Retour | Apparaît seulement dans une sous-section, emplacement fixe réservé | Q22, Q23 |

---

## 4. Overlays et composants

### Gestionnaire central (Q34)

Le shell possède toutes les apparitions flottantes : ouverture, fermeture, superposition, z-index, priorités, clavier (Échap, navigation), positionnement des Pop, responsive, focus, interactions simultanées. Les composants restent génériques.

### Modal

| Sujet | Décision | Réf. |
|---|---|---|
| Usage | Toute interaction supplémentaire : création, édition, confirmation, sélection de fichiers, formulaires | Q32 |
| Tailles | Petite, moyenne, grande, plein écran ; adaptées au contenu et à l'espace | Q33 |
| Base | Une base commune, des variantes | Q33 |
| Pile | Modales empilées ; chaque niveau garde son état ; fermer la confirmation revient à la modale d'avant | Q35 |
| Fermeture | Règles par instance (Échap, clic extérieur, bouton, interdite pendant une opération critique), avec défauts | Q36 |

### Pop

| Sujet | Décision | Réf. |
|---|---|---|
| Usage | Menu contextuel, Select, Popover, menu d'actions : un seul moteur | Q33 |
| Déclencheurs | Clic gauche, clic droit, survol (délai réglable), focus clavier, programmatique ; tactile à terme | Q37 |
| Fermeture | Règles par Pop (clic extérieur, sélection, sortie du curseur, Échap, manuel), défauts par variante | Q38 |
| Imbrication | Illimitée : positionnement des sous-menus, collisions avec les bords, clavier entre niveaux, fermeture parents/enfants cohérente | Q39 |

### Bibliothèque (Q33, plan Phase 1)

Peu de composants spécialisés, des composants **généralisés et standard** avec variantes et composition.

| Composant | Variantes |
|---|---|
| Button | primary, secondary, danger, ghost, icon… |
| Pop | menu contextuel, select, popover, menu d'actions |
| Modal | small, medium, large, fullscreen |
| Toast | success, error, warning, info |
| Input | text, number, search, password |
| Select | simple, multiple, searchable |
| Tooltip | positions et tailles |
| Panel, Card, Table, Tabs, Checkbox, Radio, Slider, Switch | variantes visuelles et dispositions |

Propriété (Q68) : Button, Input, Select, Pop, Modal, Table, Card, Panel, Tooltip, tokens, thèmes, navigation, Inspector, gestionnaire de fichiers = Core. Écrans et logique métier = module. Un composant spécifique reste dans son module jusqu'à ce qu'une généralisation soit justifiée.

Un **espace de démonstration des composants** est prévu (lot 2). ModLab en a un : Réglages → Design system.

---

## 5. Design System et thèmes

| Sujet | Décision | Réf. |
|---|---|---|
| Tokens | Variables pour toutes les couleurs, tokens sémantiques (background, surface, text-primary, border, accent…) ; les composants n'utilisent que des tokens | Q1, Q17 |
| Thèmes | Clair, sombre, système ; édition de chaque couleur ; création et duplication ; sauvegarde ; import/export ; application immédiate | Q17 |
| Portée | Design System complet : couleurs, typographies, tailles, espacements, arrondis, ombres, densité, animations, dimensions des composants | Q18 |
| Personnalisation | Réglages globaux + exceptions ciblées, centralisées et documentées | Q19 |
| Emplacement | Settings → Interface | Q1, Q17 |

---

## 6. Settings

| Sujet | Décision | Réf. |
|---|---|---|
| Rubriques | Ajoutées manuellement dans le menu, pas de génération automatique ni de regroupement imposé | Q20 |
| Organisation | Catégories de base (Général, Interface…), séparateur, puis petites pages précises ajoutées au fil du développement (ex. Banque, Gestion PDF), regroupées plus tard | Q20 |
| Ajouts | Un réglage lié à une page va dans une rubrique à son nom (« Banque »), sans système propre au module | Q1 |
| Catalogue | Settings liste aussi les outils transverses du Core, même sans paramètre | Q108 |
| Affichage | Q21 : les rubriques remplacent B (comme ModLab). **Demande plus récente : modale façon Claude.** À trancher (§13) | Q21 |

Rubriques déjà implicites dans les décisions : Interface (thème, éditeur), Navigation (Q8), Actions de A (Q41), Raccourcis (Q31), Emplacements (Q64 à Q66), Journaux (Q91), Sauvegardes (Q92).

---

## 7. Recherche et raccourcis

| Sujet | Décision | Réf. |
|---|---|---|
| Recherche | Tout-en-un : données, navigation, commandes, actions ; résultats par catégorie ; chaque module contribue ; accessible depuis A et par raccourci global | Q29 |
| Affichage | Palette flottante centrée au-dessus de l'app, navigation au clavier, fermeture rapide | Q30 |
| Raccourcis | Gestionnaire central : prédéfinis, personnalisables dans Settings, détection des conflits, réinitialisation, globaux et propres aux pages, enregistrables par les modules | Q31 |

---

## 8. Notifications et activité

| Sujet | Décision | Réf. |
|---|---|---|
| Notifications | Toasts temporaires + centre avec historique, accès dans D, gestion centralisée ; priorités, catégories et progression possibles plus tard | Q16 |
| Activité | Centre d'activité dédié : opérations en cours avec progression, terminées ou échouées, fichiers concernés, actions, historique | Q47 |
| Séparation | Deux systèmes indépendants ; une opération ne crée pas de notification automatiquement | Q48 |
| Accès | Icône dans D, à côté de la cloche | Q49 |

---

## 9. États et erreurs

| Sujet | Décision | Réf. |
|---|---|---|
| États communs | Chargement, erreur, vide, succès : présentation commune | Q50 |
| Erreur de page | Isolée dans la page ; Sidebar, D et le reste fonctionnent | Q51 |
| Double niveau | Error boundary de composant quand c'est possible, sinon de page | Q52 |
| Module défectueux | Isolé et désactivé, signalé dans Maintenance ; une erreur de compilation reste bloquante | Q70 |
| Core indisponible | Mode dégradé, indicateur de connexion, reconnexion automatique, pas de relance aveugle des opérations | Q82 |

---

## 10. Dashboard

| Sujet | Décision | Réf. |
|---|---|---|
| Accueil | Page affichée au premier lancement | Q53 |
| Modèle | Widgets ajoutables, retirables, déplaçables (B), architecture prête pour l'avancé (C) | Q54 |
| Contenu | Vide au départ ; chaque module déclare ses widgets | Q54 |
| Ajout | Manuel, depuis un catalogue | Q55 |
| Grille | Unité 1 × 1, incréments de 0,5 ; min/max par widget | Q56 |
| Collisions | Réorganisation automatique, jamais de chevauchement | Q57, Q58 |
| Colonnes | Nombre entièrement adaptatif | Q59 |
| Placement | Grille classique alignée, pas de Masonry | Q60 |
| Sauvegarde | Automatique et persistante | Q61 |
| Phase 1 | Vide, contrats de widgets et grille préparés | Q109 |

---

## 11. Persistance

| Élément | Au redémarrage | Réf. |
|---|---|---|
| Thème, couleurs, Design System | Conservés | Q26 |
| Sidebar réduite ou non | Conservée | Q26 |
| Dimensions des panneaux | Conservées | Q26 |
| Page active, historique, position | Restaurés | Q25 |
| Inspector H | Refermé | Q26 |
| Onglets de H | Réinitialisés | Q26 |
| Panneaux temporaires | Réinitialisés | Q26 |
| État des pages | Perdu (session) | Q40 |
| Dashboard | Conservé | Q61 |

Stockage (Q62 à Q66) : tout dans le dossier du projet, avec une politique par dossier : `config/` et `workspace/` suivis par Git ; `data/` et `documents/` locaux ; `cache/` ignoré ; politique au cas par cas, gérée centralement (Q63). Racine commune par défaut, dossiers externes possibles par module, modifiables dans Settings (Q64). Changer un chemin ne déplace rien (Q65). Dossier absent : proposer de le créer ou d'en choisir un (Q66).

Phase 1 : adaptateur local (navigateur) derrière une interface ; le Core prendra le relais avec les fichiers de `config/`.

---

## 12. Modules, Core, Desktop, Maintenance (pour mémoire)

Hors périmètre du shell statique, mais le shell doit être prêt à les recevoir.

**Modules** : découverte et activation automatiques à la compilation, pas de plugins dynamiques (Q68, Q69) ; manifeste : nom, icône, pages, raccourcis, capacités, widgets (Q68) ; communication uniquement via le Core (Q71), appels directs + événements typés (Q72) ; capacités Core déclarées obligatoires / facultatives (Q73) ; fichiers uniquement via le Core (Q74) ; suppression vers la Corbeille Windows (Q75) ; suppression désactivée dans le navigateur, avec renvoi vers Desktop (Q76).

**Core** : serveur Rust local indépendant (Q77) ; démarré par Desktop, gestion manuelle possible depuis Maintenance, fonctionne en arrière-plan (Q78) ; fermer Desktop = réduire dans la zone de notification, vrai « Quitter » dans le menu de l'icône (Q79) ; 127.0.0.1 seulement, contrôle des origines et protection DNS rebinding, pas d'authentification pour l'instant (Q80) ; HTTP JSON + SSE, API versionnée, reconnexion (Q81) ; une base SQLite par module (Q98, Q101), schéma et requêtes au module, connexions, sécurité et sauvegardes au Core (Q99, Q100) ; migrations automatiques au démarrage du module (Q102), sauvegarde avant chaque migration (Q103), conservées selon une durée et une limite réglables (Q104).

**Maintenance** : centre technique complet (Q83) ; navigation secondaire comme Settings (Q83) ; quelques rubriques fixes + outils ajoutés au fil de l'eau (Q84) ; ouvre directement le Diagnostic (Q85) ; état en direct, vérifications rapides à l'ouverture, analyses approfondies manuelles (Q86) ; diagnostic seulement, aucune réparation automatique (Q87) ; rapport copiable et exportable (texte / JSON), horodaté, avec journaux, chemins personnels masquables (Q88) ; journal central filtrable par source, niveau, date, module, opération (Q89) ; journalisation complète par défaut + mode Debug (Q90) ; conservation réglable, mode automatique par défaut (Q91) ; sauvegardes automatiques et manuelles (Q92), sélectives (Q93), restauration complète ou sélective avec aperçu (Q94), sauvegarde de sécurité avant toute restauration (Q95), complètes + incrémentales (Q96), vérification complète avec empreintes (Q97).

**Feuille de route** (Q109) : 1. shell statique → 2. interfaces statiques des pages (données fictives, Mock Services) → 3. socle fonctionnel (Core) → 4. technique des modules. Placeholders presque vides (Q111).

**Règles** (proposition d'origine) : le shell ne connaît pas les métiers ; un seul Design System ; aucune dépendance directe entre modules ; l'interface ne dépend jamais de Rust (tout passe par `CoreClient`) ; pas de plugins dynamiques ; les interfaces avant les fonctionnalités ; pas d'anticipation technique inutile.

---

## 13. Référence ModLab : ce qu'on reprend

**Principes** : sombre d'abord ; peu de traits, quatre niveaux de fond (plus clair = plus haut) ; un seul bouton principal par vue ; une seule couleur d'accent (sélection, focus, liens) ; couleurs de sens réservées aux états ; honnêteté (« pas encore branché ») ; pas de décor (ni dégradé, ni glow, ni emoji) ; mouvement discret (une courbe, deux durées, `prefers-reduced-motion`) ; le clavier compte (chaque bouton d'icône a une infobulle avec son raccourci).

**Règles de structure** :
- **Règle du cadre** : un élément utilisé sur au moins deux écrans va dans une zone du shell ; une page ne dessine que son contenu.
- **Un fait = un propriétaire** : une information ne s'affiche qu'à un seul endroit.
- Un seul propriétaire par zone (ex. la colonne de droite appartient au layout, jamais à une page).

**Tokens de départ** : surfaces `--c1` à `--c5` + `--bg-overlay` ; textes `--t1` à `--t4` ; lignes `--line`, `--line2` ; sélection `--sel`, `--sel-line` ; sens `--accent`, `--green`, `--warn`, `--danger`, `--info` ; rayons 12 / 8 / 6 px ; densité `--row`, `--ctl`, `--ctl-sm` (confortable / compact) ; texte 11 / 13 / 16 / 20 px ; grille de 4 px ; ombre `--sh-float` ; mouvement `--ease`, `--d1`, `--d2` ; Segoe UI Variable et Cascadia Code ; barres de défilement de 8 px ; noms longs qui s'estompent (pas de « … »).

**Composants de référence** : Button (défaut, ghost, sm, action, round), IconButton, Select (déclencheur + Pop), PopoverMenu (modes `dialog` et `context`, sous-menus en flyout), Dialog / ConfirmDialog, Toast (centré en bas), Tooltip (avec raccourci), SettingsRow (libellé + description à gauche, contrôle à droite), SideRow, SideBack, SideEmpty, Accordion, Panel, SideDrawer, PageHero, palette Ctrl+K (catégories à droite, aide clavier en pied).

**Ce qu'on ne reprend pas** : les onglets de pages dans D (page unique, Q2), le dock du bas (Q4), la logique métier.

---

## 14. Écarts et contradictions relevés

| # | Écart | Proposition |
|---|---|---|
| 1 | Settings : Q21 (remplace B, comme ModLab) contre la demande récente (modale façon Claude) | Voir proposition 2 |
| 2 | H : Q15 (« idéalement après redémarrage ») contre Q26 (H refermé, onglets réinitialisés) | Q26, plus récente |
| 3 | Retour : Q22 (entrée en haut de B) puis Q23 (`< >` en haut de A) | `< >` dans A + ligne « ← Titre de l'espace » en haut de B, comme ModLab |
| 4 | D : Q10 (nom de l'app à gauche) contre Q11 (pas de nom) | Q11 |
| 5 | Q62 (données dans le dépôt) contre un dépôt encore public | Politique par dossier ; aucune donnée perso committée tant que le dépôt est public |
| 6 | Q25 exige de restaurer tout l'historique, impossible avec l'historique natif du navigateur | Historique géré par l'app (pile en mémoire, persistée) |
| 7 | Plan Q109 : « Layout A, B, C, D, G et H » sans E, F, K | Les inclure (facultatives mais prévues) |
| 8 | Stack annoncée (Tailwind, Radix, TanStack Router, Zustand) jamais installée dans le dépôt | À trancher (proposition 3) |
| 9 | Dépôt actuel : Rail + Topbar pleine largeur + Status bar, Settings en page, `src/shell` à la racine | À refaire selon ce document, en gardant l'architecture du monorepo |

---

## 15. Propositions de recadrage (point de vue propriétaire)

### Proposition 1 — Un moteur de zones + des registres de contributions

Le shell ne code en dur ni les zones ni leur contenu. Il expose :
- des **zones** (A à K) qu'une app active ou non, avec leur comportement (réductible, redimensionnable, push/overlay) ;
- des **registres** que l'app et les modules remplissent : pages, entrées de navigation, commandes, raccourcis, rubriques de réglages, types d'onglets d'Inspector, widgets, actions de A, outils de D.

C'est le modèle des « points de contribution » de VS Code. LiS devient une **configuration** du shell ; une autre app = une autre configuration.

Ce que Discord et Claude Code demanderaient en plus, à prévoir comme zones **désactivées par défaut** (aucun coût si elles sont vides) :
- **Rail** : colonne d'icônes à gauche de la Sidebar (serveurs Discord, espaces) ;
- **Pied de G** : zone fixe en bas du contenu (champ de message, barre d'actions de sélection, Enregistrer / Annuler d'un formulaire) ;
- **I Dock** : reste supprimé dans LiS, mais le moteur sait l'afficher (terminal, journaux) ;
- **B en groupes ou en arbre** : LiS garde la liste simple (Q7), le moteur sait faire plus (projets de Claude Code, catégories de Discord).

### Proposition 2 — Espaces secondaires à deux présentations

Un **espace secondaire** = une liste de rubriques + une page par rubrique (Settings, Maintenance, Profil, futurs). Le même registre se présente au choix :
- **en Sidebar** : B remplacée, retour par `< >` et « ← Titre » (Q21, ModLab) ;
- **en modale** : grande modale avec sa navigation à gauche (Claude, Discord).

Proposé pour LiS : **Settings en modale**, **Maintenance en Sidebar** (centre d'outils où l'on reste longtemps), **Profil en Sidebar**. Les deux modes partagent rubriques, recherche et liens directs (ex. ouvrir « Settings → Interface » depuis la palette).

### Proposition 3 — Stack recadrée

| Besoin | Proposé | Pourquoi |
|---|---|---|
| UI | React 19 + TypeScript strict + Vite | Déjà en place, standard |
| Styles | CSS natif + variables + `@layer` (pas de Tailwind) | Thèmes éditables à chaud = variables CSS ; `@layer` porte les « exceptions ciblées » (Q19) ; même approche que ModLab |
| Pop, Tooltip, menus | Floating UI (positionnement, collisions, déclencheurs, sous-menus) + gestionnaire d'overlays maison | Couvre Q37 à Q39 et laisse au shell la maîtrise centrale (Q34) ; Radix impose ses propres couches |
| État du shell | Zustand (petits stores séparés : navigation, Inspector, overlays, notifications, activité, préférences) | Léger, persistance par adaptateur |
| Navigation | Routeur maison sur un historique applicatif persistant | Q25 impossible avec l'historique du navigateur ; un seul propriétaire de l'historique |
| Icônes | lucide-react | Déjà en place |
| Tests | Vitest + Testing Library, Playwright pour les parcours | Historique, pile d'overlays, redimensionnement testables |
| Desktop | Tauri 2 | Déjà en place |

### Arborescence cible (architecture conservée, contenu refait)

```text
apps/
  web/            composition LiS : configuration de l'app, bootstrap, point d'entrée
  desktop/        hôte Tauri
  core-server/    réservé (Phase 3)
packages/
  design-system/  tokens, thèmes, styles, composants, couche d'overlays
  shell/          moteur : layout, navigation, historique, inspector, recherche,
                  raccourcis, notifications, activité, espaces secondaires,
                  dashboard, persistance
  module-sdk/     contrat de manifeste et de contributions
  core-client/    interface CoreClient (Mock Services en Phase 1)
  core-contracts/ réservé (types partagés avec le Core)
modules/<id>/     manifeste + pages, widgets, réglages du domaine
crates/           réservé (Core Rust)
config/ data/ docs/ scripts/
```

`app-state` et `shared-utils` (proposés à l'origine) sont repliés dans `shell` tant qu'aucun besoin séparé n'apparaît (règle 7).

---

## 16. Questions ouvertes

1. **Settings** : modale (proposition 2) ou remplacement de B comme dans ModLab ?
2. **Zones optionnelles** : prévoir Rail, pied de G, Dock et B en groupes dans le moteur, désactivés pour LiS ?
3. **Stack** : CSS natif + Floating UI + Zustand + routeur maison, ou la stack d'origine (Tailwind, Radix, TanStack Router) ?
