# Fondation des profils locaux — Wael Game Lab

## Objectif de cette étape

Préparer l'isolation de la progression par enfant sans introduire de compte, de backend, de dépendance ou de changement visuel dans les jeux.

Cette étape est volontairement invisible pour l'enfant. Le menu et les jeux continuent à fonctionner comme avant tant qu'aucun profil enfant distinct n'est activé.

## Compatibilité avec les données existantes

Le moteur de progression utilisait la clé locale :

`funislearn-progress-v1`

Le profil implicite `default` continue d'utiliser exactement cette clé. Les progressions, niveaux débloqués, étoiles et meilleurs scores existants restent donc lisibles sans migration ni copie.

Les profils nommés utilisent une clé isolée par identifiant :

`funislearn-progress-v1:<profileId>`

L'identifiant doit être un identifiant opaque (UUID recommandé), pas le prénom de l'enfant.

## API locale ajoutée

Le moteur `window.FunisProgress` expose maintenant :

- `getActiveProfileId()` — retourne le profil actif, ou `default`.
- `setActiveProfileId(profileId)` — sélectionne un profil local et émet `funis:profile-changed`.
- `getAllProgress(profileId?)` — lit la progression du profil demandé, ou du profil actif.
- `init(gameId, options)` — capture le profil actif au démarrage de la page de jeu et utilise son espace de stockage.

Exemple d'intégration future dans le menu :

```js
FunisProgress.setActiveProfileId(child.id);
window.location.reload();
```

Le rechargement est volontaire : une session de jeu ne doit jamais changer de profil en cours de partie.

## Garanties

- Aucune donnée n'est envoyée au réseau.
- Aucun compte adulte ou enfant n'est créé.
- Aucun écran de jeu n'est modifié.
- Le profil par défaut reste compatible avec les données historiques.
- Les identifiants sont validés avant d'être utilisés dans une clé de stockage.
- Le stockage reste local à un navigateur et à un appareil ; il ne synchronise pas plusieurs appareils.

## Étapes suivantes

1. Ajouter au menu une liste locale de profils enfant (création, sélection, modification et suppression).
2. Migrer l'ancien profil unique `menu-profile` vers un profil `default` sans perte de données.
3. Tester deux profils sur le même navigateur et vérifier que leurs progressions restent indépendantes.
4. Ajouter plus tard une synchronisation distante facultative, sans rendre le backend nécessaire au lancement des jeux.
