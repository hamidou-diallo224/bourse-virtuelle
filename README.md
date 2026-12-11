# Gestion des investissements en bourse – Bourse virtuelle

Application mobile pédagogique de gestion d'investissements en bourse, réalisée avec React Native et Expo dans le cours *Programmation React Native* (L4 Génie logiciel, UNC).

Application de simulation : le solde et les ordres sont virtuels, aucune opération réelle n'est effectuée.

## Membres du groupe

- Diallo Hamidou (hamidou-diallo224)
- Diallo Thierno Mamadou (thierno2004)

## Lancer le projet

Le projet se développe sur [snack.expo.dev](https://snack.expo.dev).

1. Ouvrir le Snack du projet : [Ouvrir le Snack mon-app](https://snack.expo.dev/@diallohamid/mon-app)
2. Vérifier que les dépendances `react-redux`, `@reduxjs/toolkit` et `zustand` sont installées.
3. Voir l'application dans l'aperçu Web de Snack. Sur téléphone, il faut Expo Go et le QR code de Snack (le scan ne fonctionne pas encore de notre côté).

## Décisions de conception (semaine 3)

- **Source de vérité** : Redux Toolkit, avec un seul état pour le solde, les positions et les transactions.
- **Données** : fichier local d'actions fictives, prix en GNF, une seule devise pour tout.
- **Position** : `symbol`, `quantity`, `averagePrice` (une seule position par action).
- **Règles de refus d'un ordre** : quantité invalide, solde insuffisant, rien à vendre, quantité détenue insuffisante.

## État d'avancement (semaine 3)

- Code de départ fourni (exemples de l'énoncé) en place, déclaré dans le premier commit « Code de départ fourni ». Il n'a pas encore été modifié.
- Fiche de compréhension 2-A rédigée et relue.
- Document de conception 2-D et tableau d'analyse critique 2-B rédigés. Le document 2-D reste à faire valider par le professeur avant le codage des extensions.
- À faire : achat et vente, portefeuille agrégé, solde partagé, gains et pertes, historique, écrans de détail et de portefeuille.

## Suivi du travail

- `JOURNAL.md` : journal de développement hebdomadaire.
- `TODO.md` : tâches prévues, en cours et terminées.
