# YAKA Energies — site web

Site vitrine statique (HTML / CSS / JS, aucun framework, aucune dépendance à
installer) prêt à héberger gratuitement sur **GitHub Pages** et à relier à un
domaine acheté chez **IONOS**.

## Contenu du dossier

```
*.html              → les pages (voir tableau ci-dessous)
assets/img/         → visuels des activités (photos du site)
styles.css           → tous les styles
script.js            → menu mobile, année du footer, apparition douce des blocs
CNAME                → nom de domaine personnalisé pour GitHub Pages
README.md            → ce fichier
assets/logo-icon.png → logo recadré (utilisé dans le header, le footer et le favicon)
assets/logo-full.png → logo complet avec texte (disponible pour d'autres usages)
```

## Palette de couleurs (extraite du logo)

| Couleur | Hex | Usage |
|---|---|---|
| Navy | `#002247` | fond du bandeau d'accueil, textes, titres |
| Vert | `#72AE15` | accent principal, boutons, liens actifs |
| Orange | `#F7A004` | accent secondaire, impulsion animée |

Ces valeurs sont définies une seule fois en haut de `styles.css` (`:root { --navy / --green / --orange }`) : les changer là suffit à mettre à jour toute la palette du site.

## Pages du site

| Fichier | Contenu |
|---|---|
| `index.html` | Accueil : positionnement, engagements, 6 prestations (chacune renvoie vers sa page), schéma des étapes, contact |
| `conseil-ingenierie.html` | Conseil en ingénierie |
| `etudes-bt-hta-htb.html` | Études BT / HTA / HTB |
| `protection-relais.html` | Protection & relais |
| `stabilite-reseau.html` | Stabilité réseau et performance |
| `essais-demarrage-supervision.html` | Essais, démarrage & supervision |
| `energies-renouvelables.html` | Énergies renouvelables |
| `a-propos.html` | Qui sommes-nous ? (fondateur, parcours) |

## Remplacer les visuels par de vraies photos

Chaque visuel est un fichier `.jpg` de `assets/img/`. Pour en changer, remplacez le fichier
par une photo portant **le nom exact** ci-dessous, sans modifier le HTML.
Une même photo sert sur l'accueil et sur la page de la prestation.
Si `fondateur.jpg` est absent, la page « Qui sommes-nous » affiche le logo à la place.

| Fichier à déposer | Emplacement | Sujets de photo suggérés |
|---|---|---|
| `hero-poste-htb.jpg` | Accueil et « Qui sommes-nous » (déjà en place : photo de la plaquette) | poste HTB, transformateur de puissance |
| `service-conseil.jpg` | Conseil en ingénierie | ingénieur sur plans / schémas, revue de projet |
| `service-etudes.jpg` | Études BT / HTA / HTB | TGBT / MCC, cellules MT, local électrique |
| `service-protection.jpg` | Protection & relais | relais de protection numériques, mallette d'essais |
| `service-stabilite.jpg` | Stabilité réseau | réseau de transport, salle de conduite, écran de simulation |
| `service-essais.jpg` | Essais, démarrage & supervision | essais en usine (FAT), essais sur site |
| `service-renouvelables.jpg` | Énergies renouvelables | centrale solaire, éoliennes, stockage |
| `fondateur.jpg` | Page « Qui sommes-nous » | portrait (min. 560 x 620 px) |

Recommandations : format paysage 3:2 (par ex. 1200 x 800 px), JPG de moins de
300 Ko, photos dont vous détenez les droits ou issues d'une banque d'images libre
de droits à usage commercial (vérifier la licence et conserver la preuve). Pour des
photos de chantier ou de clients, obtenir l'accord du client et masquer toute
donnée confidentielle.

## 1. Mettre le site sur GitHub

1. Créez un compte GitHub si vous n'en avez pas : https://github.com
2. Créez un nouveau dépôt (bouton **New repository**), par exemple nommé
   `yaka-energies`. Laissez-le **public** (nécessaire pour GitHub Pages gratuit).
3. Sur votre ordinateur, dans le dossier contenant ces fichiers :

```bash
git init
git add .
git commit -m "Site YAKA Energies"
git branch -M main
git remote add origin https://github.com/VOTRE-UTILISATEUR/yaka-energies.git
git push -u origin main
```

(Vous pouvez aussi glisser-déposer les fichiers directement sur la page du
dépôt via l'interface web de GitHub, sans utiliser de ligne de commande.)

## 2. Activer GitHub Pages

1. Dans le dépôt GitHub → **Settings** → **Pages**.
2. Sous **Build and deployment** → **Source**, choisissez **Deploy from a branch**.
3. Branch : `main`, dossier : `/ (root)`. Cliquez **Save**.
4. GitHub vous donne une URL du type `https://VOTRE-UTILISATEUR.github.io/yaka-energies/`.
   Vérifiez que le site s'affiche correctement avant de continuer.

## 3. Modifier le fichier CNAME

Ouvrez le fichier `CNAME` et remplacez `votre-domaine.com` par votre vrai nom
de domaine (par exemple `yaka-energies.com`), sans `http://` ni `www.` :

```
yaka-energies.com
```

Commitez et poussez ce changement.

Dans **Settings → Pages**, le champ **Custom domain** doit afficher ce même
domaine (GitHub le détecte automatiquement à partir du fichier CNAME, ou vous
pouvez le saisir manuellement puis cliquer **Save**).

## 4. Configurer le domaine chez IONOS

Dans votre espace client IONOS → **Domaines & SSL** → sélectionnez votre
domaine → **DNS**.

**Pour un domaine racine (`yaka-energies.com`)** — ajoutez 4 enregissements A
pointant vers les serveurs de GitHub Pages :

| Type | Nom | Valeur          |
|------|-----|-----------------|
| A    | @   | 185.199.108.153 |
| A    | @   | 185.199.109.153 |
| A    | @   | 185.199.110.153 |
| A    | @   | 185.199.111.153 |

**Pour le sous-domaine `www`** — ajoutez un enregistrement CNAME :

| Type  | Nom | Valeur                          |
|-------|-----|----------------------------------|
| CNAME | www | VOTRE-UTILISATEUR.github.io.     |

Supprimez les enregistrements A ou CNAME "par défaut" d'IONOS (souvent liés à
une page de parking) qui entreraient en conflit sur `@` ou `www`.

La propagation DNS peut prendre de quelques minutes à 24-48h.

## 5. Activer le HTTPS

Une fois le DNS propagé, retournez dans **Settings → Pages** sur GitHub :
cochez **Enforce HTTPS** (l'option apparaît dès que GitHub a validé le
certificat pour votre domaine — cela peut prendre jusqu'à quelques heures).

## À personnaliser avant mise en ligne

- `index.html` : adresse email, téléphone et zone d'intervention réels
  (section `#contact`), actuellement en placeholders.
- Formulaire de contact : il est désormais hébergé sur Systeme.io
  (`https://contact.yaka-energies.fr`, enregistrement CNAME chez IONOS). Le site
  ne contient plus de code de formulaire.
- `CNAME` : `yaka-energies.fr` (déjà renseigné).
- Le texte de présentation du fondateur peut être ajusté ou raccourci selon
  vos préférences.


## Versions linguistiques (FR / EN / SP)

Le site existe en trois langues, avec la même mise en page et les mêmes couleurs :

| Langue | Emplacement | Exemple |
|---|---|---|
| Français (langue de référence) | racine | `index.html`, `conseil-ingenierie.html` … |
| Anglais | dossier `en/` | `en/index.html`, `en/engineering-consulting.html` … |
| Espagnol | dossier `es/` | `es/index.html`, `es/consultoria-ingenieria.html` … |

- Le sélecteur **FR / EN / SP** est en haut à droite de chaque page et renvoie vers la page équivalente.
- Chaque page porte `<html lang>`, un `canonical` et des balises `hreflang` (référencement par langue).
- Les images, `styles.css` et `script.js` sont partagés (les pages `en/` et `es/` les appellent via `../`).
- Les pages légales (mentions légales, CGU, vie privée) sont traduites à titre indicatif : **la version française fait foi**.
- La page de contact (`contact.yaka-energies.fr`, Systeme.io) reste dans la langue configurée sur Systeme.io.

### Modifier un texte
Tout texte modifié dans une page française doit être reporté dans les pages `en/` et `es/` correspondantes
(les noms de fichiers EN/ES sont traduits : voir le dossier de chaque langue).


## File d'actualité (accueil, encart « Une expertise dédiée pour vos projets »)

3 fenêtres défilant vers la gauche (réglages en haut du bloc « File d'actualité » de `script.js`) :
1. Carte animée de voeux de Noël (`assets/noel/noel-fr.html`, `noel-en.html`, `noel-es.html`, une par langue, chargée dans une iframe). Elle dure ~22 s : cette fenêtre reste affichée `CARD_MAX` = 23 s, et la carte est rejouée à chaque tour. Pour la retirer après les fêtes : supprimer la 1re fenêtre (et le clone final `news-clone`) dans les 3 `index.html`.
2. `assets/img/actu-linkedin.jpg` : renvoie vers https://www.linkedin.com/company/yaka-energies/
3. Le schéma des missions (onde animée).

Les fenêtres 2 et 3 restent affichées `DELAY` = 7 s.
