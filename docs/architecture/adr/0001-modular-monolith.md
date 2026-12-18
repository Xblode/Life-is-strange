# ADR 0001 — Monolithe modulaire local-first

- Statut : accepté
- Date : 2026-12-19
- Portée : architecture globale du produit

## Contexte

Life is Strange doit réunir plusieurs domaines personnels et professionnels qui partagent des capacités techniques, tout en restant séparés pour limiter le couplage et faciliter leur évolution. Le produit est local-first et doit rester exploitable lorsque le Core n'est pas disponible.

## Décision

Adopter un monolithe modulaire :
- un Shell UI commun ;
- des modules organisés par domaine ;
- un Core Rust local indépendant pour les capacités transverses ;
- des contrats typés comme seule frontière de communication entre modules ;
- des adaptateurs isolés pour SQLite, fichiers, OS et services externes.

Les modules présents dans le dépôt sont découverts au build à partir de manifestes. Aucun plugin arbitraire chargé à l'exécution n'est requis pour la première version.

## Conséquences

- Les domaines restent indépendants et n'importent pas leurs détails internes les uns des autres.
- Le Core porte les capacités génériques, pas les règles métier spécifiques.
- Le Shell peut fonctionner en mode dégradé sans Core.
- Les frontières peuvent être testées et documentées indépendamment.
- Les contrats seront figés avant l'implémentation des fonctionnalités métier.

## Hors décision

Cet ADR ne définit pas encore les protocoles détaillés, les schémas SQLite, le mécanisme de sécurité du serveur local ni les capacités système Tauri.
