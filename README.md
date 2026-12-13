# VCA Equipment Manager — dépôt `materiel`

Application interne de gestion et de traçabilité du parc matériel de Vibes Connect Academy.
Adresse : https://vibesconnectacademy-ai.github.io/materiel/

**Version actuelle : 0.2 — étape 0 (prototype de scan), 13/12/2026**

Ce dépôt est public. Il ne contient que la page web : aucune donnée, aucun nom, aucun email,
aucun mot de passe ni aucune clé. Les données seront dans le registre Google Sheets du
compte VCA, accessibles uniquement par le moteur Apps Script après vérification de l'utilisateur.

Ce dépôt est indépendant du dépôt `espace` (outil d'émargement), qui n'est pas modifié.

## Contenu

| Fichier | Rôle |
|---|---|
| `index.html` | Page de test du scanner (étape 0) |
| `jsQR.min.js` | Lecture des QR codes quand le navigateur n'a pas de détecteur intégré (jsQR 1.4.0, licence Apache 2.0) |
| `manifest.json` | Ajout à l'écran d'accueil du téléphone |
| `sw.js` | Service worker (ajout à l'écran d'accueil, copie des fichiers de la page) |
| `vca-logo.png`, `icon-192.png`, `icon-512.png` | Logo et icônes |
| `Planche_QR_test_etape0.pdf` | QR codes de test à imprimer (non nécessaire sur GitHub) |

## Mise en ligne (une seule fois)

1. Sur github.com, connecté au compte **vibesconnectacademy-ai** : bouton **New** (nouveau dépôt).
2. Nom : `materiel` · visibilité : **Public** · cocher **Add a README file** · **Create repository**.
3. Dans le dépôt : **Add file > Upload files**, glisser les 7 fichiers de la page
   (`index.html`, `jsQR.min.js`, `manifest.json`, `sw.js`, `vca-logo.png`, `icon-192.png`, `icon-512.png`)
   et ce `README.md` (il remplace celui créé par GitHub), puis **Commit changes**.
4. **Settings > Pages** : Source **Deploy from a branch**, branche **main**, dossier **/ (root)**, **Save**.
5. Attendre 1 à 2 minutes, puis ouvrir https://vibesconnectacademy-ai.github.io/materiel/.

Vérification : le fichier doit s'appeler exactement `index.html` (pas `index (1).html`).

## Protocole de test de l'étape 0

À faire d'abord sur un téléphone Android (Chrome), puis sur un iPhone (Safari).
Imprimer la planche de test à 100 % (taille réelle).

| N° | Test | Résultat attendu |
|---|---|---|
| T1 | Ouvrir la page, « Démarrer le scanner », autoriser la caméra | La caméra arrière s'affiche |
| T2 | Scanner VCA-CAM-001, puis les 4 autres étiquettes standard | Bandeau vert, bip, vibration (Android) ; 5 lignes dans la liste |
| T3 | Rescanner VCA-CAM-001 | Bandeau orange « Déjà scanné », toujours 5 lignes |
| T4 | Scanner TEST-INCONNU | Bandeau rouge « QR code non reconnu » |
| T5 | Scanner les étiquettes compactes, puis les tailles 20, 15, 12, 10 mm | Noter la plus petite taille lue en moins de 3 secondes |
| T6 | Saisir `VCA-BAT-001` à la main | Ajout dans la liste |
| T7 | Fermer la page. Scanner une étiquette avec l'appareil photo du téléphone | La page s'ouvre avec « Identifiant reçu » |
| T8 | Ajouter la page à l'écran d'accueil, l'ouvrir depuis l'icône, refaire T1 à T3 | Mêmes résultats ; noter toute image noire ou figée |
| T9 | « Copier le rapport de test » | Coller le rapport dans la conversation avec Claude |

Ajout à l'écran d'accueil : Android/Chrome, menu ⋮ > **Ajouter à l'écran d'accueil** (ou **Installer l'application**) ;
iPhone/Safari, bouton **Partager** > **Sur l'écran d'accueil**.

## Historique des versions

| Version | Date | Modifications |
|---|---|---|
| 0.2 | 13/12/2026 | Petits QR codes : caméra en plus haute résolution, zoom réglable, mise au point continue, lecture du centre de l'image en pleine résolution ; planche de test avec QR « identifiant seul » |
| 0.1 | 13/12/2026 | Étape 0 : prototype de scan (caméra, saisie manuelle, doublons, bip, vibration, diagnostic, rapport de test), manifeste et service worker |
