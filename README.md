# Tables

Entraînement aux tables de multiplication, pensé pour le téléphone.

- Deux intervalles réglables (premier et deuxième nombre, de 1 à 12).
- Pavé numérique intégré, validation automatique au dernier chiffre.
- Une erreur revient deux questions plus tard ; les multiplications fragiles sortent plus souvent.
- Fonctionne hors ligne une fois ouverte une première fois (service worker).

## Installer sur iPhone

1. Ouvrir https://hugolangepro.github.io/tables/ dans Safari.
2. Partager, puis « Sur l'écran d'accueil ».

## Fichiers

- `index.html` : toute l'appli (HTML, CSS, JavaScript, sans dépendance ni build).
- `sw.js` : cache hors ligne. Changer `CACHE` (`tables-v2`, `tables-v3`…) pour forcer un rafraîchissement complet.
- `manifest.webmanifest`, `icons/` : nom et icône. La police est celle du système.

La progression est enregistrée sur l'appareil (localStorage), elle n'est envoyée nulle part.
