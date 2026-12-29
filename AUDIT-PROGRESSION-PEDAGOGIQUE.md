# Audit pédagogique — Wael Game Lab

Date : 29 décembre 2026  
Périmètre : 14 jeux HTML du dépôt.

## Constat général

Le projet possède déjà un moteur commun de progression (FunisProgress) : sauvegarde locale, niveaux débloqués, étoiles et célébration. En revanche, son intégration est hétérogène : certains jeux ont plusieurs niveaux réels, d'autres sont enregistrés comme un seul niveau. La présence d'une barre de progression ne suffit pas à garantir une progression pédagogique.

## Inventaire technique initial

| Jeu | État de progression constaté | Orientation recommandée |
|---|---|---|
| Complète la suite | 5 niveaux | Conserver ; vérifier la montée en complexité et l'aide graduelle. |
| Compte les objets | Plusieurs niveaux définis par COUNT_MAX | Conserver ; vérifier les quantités et la variété des représentations. |
| Défi de calcul | 1 niveau, 8 questions | Créer des paliers progressifs : dénombrement, additions concrètes, additions simples, petits défis. |
| Guide le petit robot | Plusieurs niveaux | Conserver ; introduire la démonstration et limiter la longueur des séquences pour les plus jeunes. |
| Héros de l’environnement | 1 niveau, 6 questions | Créer des paliers de tri : découverte des familles, tri guidé, tri autonome, situations mélangées. |
| Le jardin des formes | 5 niveaux | Conserver ; vérifier la progression forme/couleur/taille et la précision du glisser-déposer. |
| حديقة الحروف | 5 niveaux | Conserver ; garder une distinction stricte entre arabe standard et derja tunisienne. |
| La boîte à compliments | Parcours guidé, 1 validation | Garder une expérience libre et positive ; ajouter des étapes de découverte, choix et valorisation, sans score scolaire. |
| Les lettres et les mots | 1 niveau, 6 questions | Créer des paliers : écouter, reconnaître une lettre, associer image/son, identifier l'initiale. |
| Les lettres | Plusieurs niveaux | Conserver ; vérifier que le nombre de choix et les distracteurs augmentent progressivement. |
| Ma journée dans l’ordre | 5 niveaux | Conserver ; augmenter graduellement le nombre d'actions à ordonner. |
| Mémoire tunisienne | 1 niveau, 6 paires | Créer des paliers de mémoire avec moins de cartes au départ puis davantage. |
| Mon humeur du jour | Parcours guidé, 1 validation | Garder un parcours émotionnel non compétitif : identifier, nommer, choisir un besoin, essayer un outil d'apaisement. |
| Trouve l’ombre | Plusieurs niveaux définis par ROUNDS | Conserver ; vérifier la difficulté visuelle et les aides. |

## Parcours pédagogique cible

Pour les jeux d'apprentissage, appliquer une structure adaptée à l'âge :

1. **Découverte** — présenter une notion avec un exemple visuel et une consigne courte.
2. **Démonstration** — montrer une réponse ou une manipulation.
3. **Entraînement guidé** — proposer quelques essais avec un indice accessible.
4. **Défi autonome** — demander à l'enfant de réussir sans montrer la réponse.
5. **Validation positive** — célébrer les efforts, expliquer la réussite et débloquer la suite.

Cette structure est un cadre de conception, pas une obligation de cinq écrans distincts dans chaque jeu. Les jeux émotionnels et créatifs gardent une expérience non compétitive.

## Règles d'expérience communes

- Une seule consigne courte à la fois, avec pictogramme et lecture vocale quand disponible.
- Boutons et zones tactiles suffisamment grands pour les jeunes enfants.
- Retour immédiat, bienveillant et non punitif ; une erreur ne fait jamais perdre les progrès.
- Indice disponible après une difficulté, sans donner systématiquement la réponse.
- Progression conservée localement et possibilité de rejouer.
- Pas de chronomètre ni de classement compétitif par défaut.
- Interface utilisable au clavier et sur écran tactile ; états accessibles et lisibles.
- Français et arabe vérifiés séparément ; ne pas modifier la synthèse vocale française qui fonctionne déjà.

## Points techniques à traiter en priorité

1. Harmoniser les quatre jeux cognitifs actuellement configurés avec totalLevels: 1 : calcul, environnement, lettres et mots, mémoire tunisienne.
2. Vérifier les seuils de déblocage et le calcul des étoiles : les niveaux doivent être validés après une réussite réelle, pas à l'ouverture de l'écran final.
3. Vérifier le changement de langue pendant une partie, les boutons « suivant/rejouer », la remise à zéro des états et la persistance locale.
4. Auditer les contenus et réponses, notamment les associations image/mot/lettre et les catégories de tri.
5. Tester chaque jeu sur mobile et desktop, en français et en arabe, y compris avec le son désactivé.

## Critères d'acceptation

Un jeu est considéré prêt lorsque l'enfant peut comprendre le but sans explication adulte, recevoir une aide sans frustration, progresser dans une difficulté cohérente, terminer une session et retrouver sa progression après rechargement. Les parcours émotionnels sont évalués sur la clarté et la bienveillance, pas sur un score.
