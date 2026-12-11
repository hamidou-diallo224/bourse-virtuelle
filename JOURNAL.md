# Journal de développement – Projet Bourse virtuelle

Projet : Gestion des investissements en bourse (Exercice 14), React Native, L4 Génie logiciel, UNC.
Membres : Diallo Hamidou (hamidou-diallo224) et Diallo Thierno Mamadou (thierno2004).

---

## Semaine 1 – Mise en place

Rédigé le 03/12/2026

### Ce que chaque membre a tenté

**hamidou-diallo224**

- J'ai lu l'énoncé, le protocole du professeur et le plan du support de cours.
- J'ai récupéré le dossier de départ d'une camarade : 7 petits fichiers dans `src` (Context, reducer, Redux, Zustand, données fictives, écran `HomeScreen`) qui reprennent les exemples de l'énoncé. Le dossier n'avait aucun commit Git.
- J'ai monté le projet sur Snack (snack.expo.dev). L'application s'affiche dans l'aperçu Web : écran « Marché Boursier », solde de 100000 GNF, boutons Acheter et Vendre AAPL.
- J'ai calculé à la main le scénario de la fiche 2-A (solde 100 000, achat de 10 actions à 200, achat de 10 à 220, vente de 5 à 250). Résultats : solde final 97 050, 15 actions, prix moyen 210, gain réalisé 200.
- J'ai testé l'API de l'énoncé avec la clé « demo » : erreur 401.
- J'ai créé le dépôt GitHub `bourse-virtuelle` avec le premier commit « Code de départ fourni », puis `JOURNAL.md` et `TODO.md`.

**thierno2004 (Diallo Thierno Mamadou)**

- Ajouté comme collaborateur du dépôt GitHub.
- [À compléter par Thierno, avec son propre compte : ce qu'il a tenté cette semaine.]

### Erreurs rencontrées

**1. Dépendance introuvable dans Snack**

```
package.json (11:5) Failed to resolve dependency 'use-sync-external-store@^1.2.0' (Snack does not support non-semver versic…
```

Cause : en ajoutant `react-redux` et `zustand`, Snack a ajouté lui-même cette dépendance interne, et n'arrivait pas à la résoudre.
Résolution : j'ai supprimé la ligne 11 de `package.json`. L'erreur a disparu.

**2. Fichier introuvable**

```
app.js(5,27) Cannot find file './test-api'.(Dependencies)
```

Cause : le fichier `test-api.js` n'existait pas, ou n'était pas à la racine du projet.
Résolution : je l'ai créé au même niveau que `App.js`, avec le nom exact. L'erreur a disparu.

**3. Fichiers en double dans Snack**

Constat : `App 1.js` et `Untitled file.js` à côté de `App.js` après le glisser-déposer.
Résolution : j'ai gardé le bon contenu dans `App.js` et supprimé les doublons.

**4. Code traduit par le navigateur**

Constat : le code s'affichait en français (`importer axios de « axios »`, `essaie`, `capture`), donc invalide.
Cause : Edge avait traduit toute la page, code compris.
Résolution : j'ai désactivé la traduction avec « Afficher l'original ». Le code est revenu en JavaScript normal.

**5. README refusé sur GitHub**

Constat : impossible de valider un nouveau `README.md` avec « Commit changes ».
Cause : le fichier existait déjà, il était venu de Snack avec le reste du projet.
Résolution : on le modifie avec l'icône crayon au lieu de le créer. Nous y avons ajouté le nom du projet et nos noms ; le texte d'exemple de Snack y était encore, nous le remplaçons par une version complète.

**6. API qui refuse l'accès**

```
ERREUR : Request failed with status code 401
```

Cause probable : la clé « demo » de l'énoncé n'est plus acceptée, ou l'adresse en `/api/v3` est abandonnée par le service (à vérifier).
Ce que j'ai compris : le message s'affichait plusieurs fois parce que l'appel était placé dans le corps de la fonction `App`, qui est relancée à chaque affichage. Un `useEffect` avec un tableau de dépendances vide ne le lancerait qu'une fois.
Résolution : pas encore. Il faut choisir avec mon binôme entre une clé personnelle gratuite et un fichier local d'actions fictives.

**7. Scan du QR code impossible sur le téléphone**

```
QR code scan failed
Failed to scan code
```

Constat : sur Android, la caméra d'Expo Go ne s'ouvrait pas (Expo Go en SDK 56).
Essayé : permission caméra autorisée sur le téléphone ; scan avec l'appareil photo du téléphone ; changement de la version du SDK dans Snack, de 56 à 58. Aucun de ces essais n'a fonctionné.
Résolution : **pas encore**.

**Messages ignorés** (ils viennent de l'aperçu Web de Snack, sans lien avec notre code) :

```
Failed to execute 'put' on 'IDBObjectStore': The transaction is read-only.
`activateKeepAwake` is deprecated. Use `activateKeepAwakeAsync` instead.
```

**Erreurs de calcul sur le scénario** (corrigées) :

- J'ai d'abord retiré du solde le prix d'une seule action (200) au lieu du coût des 10 actions (2 000). Le solde baisse de quantité × prix.
- J'ai calculé le gain réalisé sur 20 actions au lieu des 5 actions vendues. Le gain réalisé ne porte que sur ce qui est vendu : (250 − 210) × 5 = 200.

### Ce qui reste incompris

- Ce que j'ai bien compris : le fonctionnement de GitHub (dépôt, commit avec un message clair, un compte par membre, modifier un fichier existant au lieu de le recréer).
- À approfondir : la gestion des dépendances dans Snack, le rôle de `useEffect` pour l'appel à l'API, et les six mécanismes d'état (useState, useReducer, Context, Redux Toolkit, Zustand, Recoil), en particulier lequel sera la source de vérité du solde et du portefeuille.

### Questions pour l'enseignant

1. Un groupe de 2 est-il accepté ? Combien d'extensions, et quelle durée de soutenance ?
2. Travailler sur Snack avec un dépôt GitHub alimenté depuis le navigateur est-il accepté pour l'historique Git ?
3. Pour la démonstration, l'aperçu Web ou l'émulateur Android de Snack est-il accepté si le téléphone ne se connecte pas ?
4. Quel est le format attendu pour le rapport hebdomadaire et pour quelle date ?
5. L'API renvoie une erreur 401 : pouvons-nous utiliser un fichier local d'actions fictives ?
6. Pouvons-nous partir du dossier de départ reçu d'une camarade, déclaré dans le premier commit ?
7. Peut-on avoir par écrit la nouvelle règle sur l'usage de l'IA et la mise à jour de la déclaration d'intégrité (annexe C) ?

### Usage de l'IA (résumé)

Outil : Claude (Anthropic). Explication du protocole, des notions de finance, des messages d'erreur, aide à la mise en place de Snack et de GitHub, vérification de mes calculs. Vérifications : calculs refaits à la main, résultats testés dans Snack et sur GitHub. Détail dans le journal d'usage de l'IA.

---

## Semaine 2 – Compréhension du projet

### Ce que chaque membre a tenté

**hamidou-diallo224**

- J'ai testé le code de départ dans l'aperçu Web de Snack, avec 7 tests (A à G). Constats : le solde reste à 100000 ; chaque achat ajoute une ligne sans regrouper les actions ; le montant saisi est ignoré ; la recherche ne réagit pas ; le portefeuille du reducer (compteur « Actions dans le portefeuille ») et celui de Redux (« Portefeuille Redux ») sont deux portefeuilles séparés ; « Vendre » retire tout d'un coup.
- La fiche de compréhension 2-A a été préparée à partir de l'analyse du code (brouillon rédigé avec l'aide de l'IA), puis confrontée à mes tests : toutes ses affirmations ont été confirmées. Je l'ai ensuite relue en entier.
- Choix de la source de données : fichier local d'actions fictives, plus simple et plus sûr que l'API (erreur 401 en semaine 1). Thierno est d'accord.
- Choix provisoire des extensions : portefeuille agrégé par symbole avec quantité et prix moyen pour moi, solde partagé pour Thierno. Thierno est d'accord.
- Mis sur GitHub : `TODO.md`, `JOURNAL.md`, `README.md` (lien du Snack et état d'avancement) et la fiche 2-A.
- Lecture des chapitres 4 à 8 du cours : pas encore faite.

**thierno2004 (Diallo Thierno Mamadou)**

- [À compléter par Thierno, avec son propre compte : ce qu'il a tenté cette semaine.]

### Erreurs rencontrées

Aucune nouvelle erreur de code cette semaine. Le scan du QR code sur le téléphone reste non résolu (voir semaine 1).

### Ce qui reste incompris

- Je n'ai pas encore lu les chapitres 4 à 8 du cours, donc je ne peux pas encore relier mes observations aux notions du cours (useState, useReducer, Context, Redux).
- [À compléter après la lecture : ce qui reste flou.]

### Questions pour l'enseignant

Les questions de la semaine 1 n'ont pas encore été posées au professeur, car rien ne lui a encore été présenté : groupe de 2, Snack à la place de VS Code, démonstration sur téléphone, format du rapport, règle sur l'usage de l'IA.

### Usage de l'IA (résumé)

Outil : Claude (Anthropic). Comparaison du cahier des charges et du code de départ, brouillon de la fiche 2-A, comparaison des options pour la source de données, aide au choix des extensions, brouillons de `TODO.md` et de cette section. Vérifications : tests dans Snack, relecture de la fiche, décisions prises par moi.

---

## Semaine 3 – Conception

### Ce que chaque membre a tenté

**hamidou-diallo224**

- Source de vérité : tout dans Redux Toolkit, un seul slice qui contient le solde, les positions et les transactions. Raison : un ordre modifie le solde et le portefeuille en une seule action, donc ils restent cohérents. Quiz de compréhension : 3 sur 3.
- Structures de données : une position (`symbol`, `quantity`, `averagePrice`) et une transaction (`id`, `type`, `symbol`, `quantity`, `price`, `date`, `realizedGain`). Devise : GNF pour tout.
- Formules : prix moyen, gain réalisé, gain latent et valeur du portefeuille.
- Deuxième scénario calculé à la main (solde 100 000 ; achat de 20 à 150 ; achat de 10 à 180 ; vente de 10 à 200) : soldes 97 000, 95 200 puis 97 200 ; 20 actions ; prix moyen 160 ; gain réalisé 400.
- Quatre règles de refus d'un ordre (quantité invalide, solde insuffisant, rien à vendre, quantité détenue insuffisante) : 5 ordres testés, 5 réponses justes.
- Brouillons du document de conception 2-D et du tableau 2-B (6 limites du code de départ, avec les preuves tirées de mes tests A à G), rédigés avec l'aide de l'IA. [Relecture complète à faire.]
- Rien n'est encore sur GitHub pour la semaine 3, et le document 2-D n'a pas encore été remis au professeur pour validation.
- Thierno est d'accord avec les décisions du groupe : fichier local, extensions, document 2-D.
- Lecture des chapitres 4 à 8 du cours : pas encore faite.

**thierno2004 (Diallo Thierno Mamadou)**

- [À compléter par Thierno, avec son propre compte : ce qu'il a tenté cette semaine.]

### Erreurs rencontrées

Aucune erreur de code cette semaine, car aucun code n'a été écrit. Erreurs de calcul sur le deuxième scénario, corrigées :

- partir du mauvais solde au lieu de celui qu'avait laissé l'opération précédente ;
- donner l'argent total dépensé (4 800) comme prix moyen, au lieu de le diviser par le nombre d'actions achetées (4 800 ÷ 30 = 160) ;
- donner ce que rapporte la vente (2 000) comme gain, au lieu de le comparer au coût des actions vendues (1 600), soit 400 ;
- écrire « supérieur à 1 » pour la quantité d'un ordre, alors qu'il faut « supérieur ou égal à 1 ».

Le scan du QR code sur le téléphone reste non résolu (voir semaine 1).

### Ce qui reste incompris

- Je n'ai pas encore lu les chapitres 4 à 8 du cours, donc je ne peux pas encore relier mes décisions de conception aux notions du cours.
- [À compléter après la lecture : ce qui reste flou.]

### Questions pour l'enseignant

- Les questions précédentes n'ont pas encore été posées.
- Le document de conception 2-D est-il validé, et comment le lui remettre (courriel, en classe, GitHub) ?

### Usage de l'IA (résumé)

Outil : Claude (Anthropic). Explications de la source de vérité et des règles de refus, vérification de mes calculs, brouillons du document 2-D, du tableau 2-B et de cette section. Vérifications : quiz 3 sur 3, scénario refait à la main, 5 ordres testés, preuves du tableau 2-B tirées de mes tests dans Snack.
