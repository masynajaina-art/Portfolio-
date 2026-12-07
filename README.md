# Portfolio — Senior Software Engineer

Portfolio statique, rapide et professionnel (HTML / CSS / JavaScript pur, aucune dépendance à installer), prêt à être déployé sur **GitHub Pages**.

## ✨ Fonctionnalités
- Navigation par sections : chaque bouton du menu affiche sa propre page (Accueil, Profil, Expertises, Compétences, Expérience, Formation, Projets, Contact), avec URL dédiée (`#experience`…) et bouton « retour » du navigateur fonctionnel
- Thème sombre unique, accent champagne, typographie Inter Tight / Inter
- Animations sobres : transition entre pages, apparition progressive des éléments, indicateur de menu glissant, timeline qui se dessine, compteurs — désactivées automatiquement si l'utilisateur a choisi « réduire les animations »
- Compétences par catégorie avec niveaux Expert / Avancé / Confirmé
- Projets filtrables par catégorie
- Formulaire de contact : labels flottants, validation champ par champ, compteur de caractères, état d'envoi, anti-spam (honeypot)
- Sidebar fixe sur ordinateur, menu plein écran sur mobile
- Bouton « Télécharger le CV » : impression de toutes les sections en PDF (ou lien vers votre propre PDF)

## 🌐 Fiteny (FR · EN · MG)
- Bokotra misy saina eo amin'ny menu: Français, English, Malagasy. Miova daholo ny votoaty rehetra rehefa tsindriana.
- Tadidin'ny navigateur ny fiteny voafidy. Raha vao mitsidika voalohany, ny fitenin'ny navigateur no arahina (FR raha tsy fantatra).
- Soratra amin'ny interface (menu, lohateny, formulaire) : `assets/js/i18n.js`
- Votoatin'ny profil : `assets/js/data.js`, amin'ny endrika `{ fr: "…", en: "…", mg: "…" }`

## ⏻ Écran de démarrage KORA COMPANY
- Isaky ny miditra ao amin'ny portfolio dia misy écran toy ny fametrahana rindrankajy: mirehitra ny bokotra power ao amin'ny logo KORA, miseho tsikelikely ny litera, ary mandeha ny barre 0 → 100%.
- Azo dinganina amin'ny bokotra « Passer » na ny Échap.
- Ny logo dia ao amin'ny `assets/js/kora-logo.js` (SVG); ny rakitra tany am-boalohany ao amin'ny `assets/img/`.
- Ny famirapiratana mandalo eo amin'ny logo dia tsy hita raha sokafana mivantana amin'ny `file://` ilay `index.html`; hita kosa izy amin'ny GitHub Pages na `python3 -m http.server`.

## 📘 Facebook
Ao amin'ny `data.js` → `facebook.profile.url`, `facebook.page.url` ary `profile.socials` ny rohy Facebook.

## ✏️ Personnalisation (Fanovana)
Ovay **ny fichier `assets/js/data.js` irery ihany** : anarana, titre, email, réseaux sociaux, compétences, expériences, diplômes, certifications, projets, langues.

- Ambaratongan'ny fahaizana : `level: 3` = Expert, `2` = Avancé, `1` = Confirmé
- Sokajin'ny tetikasa : `category: "..."` (mipoitra ho azy ny bokotra filtre)
- Sary : apetraho ao amin'ny `assets/img/photo.jpg` ary soraty `photo: "assets/img/photo.jpg"`
- CV PDF : apetraho ao amin'ny `assets/cv.pdf` ary soraty `cv: "assets/cv.pdf"`
- Loko : ovay ny `--accent` ao amin'ny `assets/css/style.css`

### Formulaire (Formspree)
Raha tsy misy na inona na inona, manokatra ny logiciel mailaka (`mailto`) ny formulaire.
Mba handefasana mivantana:
1. Mamorona kaonty maimaim-poana ao amin'ny formspree.io ary mamorona « form ».
2. Adikao ny URL (ohatra `https://formspree.io/f/abcdwxyz`).
3. Apetraho ao amin'ny `data.js` : `formEndpoint: "https://formspree.io/f/abcdwxyz"`.

## 👀 Jerena eo an-toerana
Sokafy fotsiny ny `index.html` amin'ny navigateur, na:
```bash
python3 -m http.server 8000
```
dia midira amin'ny http://localhost:8000

## 🚀 Fametrahana amin'ny GitHub Pages
1. Mamorona repository vaovao amin'ny GitHub (ohatra: `votre-pseudo.github.io` mba hahazoana ny adiresy `https://votre-pseudo.github.io`).
2. Alefaso ny fichiers:
   ```bash
   git init
   git add .
   git commit -m "Portfolio initial"
   git branch -M main
   git remote add origin https://github.com/votre-pseudo/votre-pseudo.github.io.git
   git push -u origin main
   ```
3. Ao amin'ny repository: **Settings → Pages → Build and deployment → Source : GitHub Actions**.
4. Ny workflow `.github/workflows/deploy.yml` no mametraka azy ho azy isaky ny `push` amin'ny `main`. Afaka minitra vitsy dia an-tserasera ny portfolio.

## 📁 Rafitra
```
index.html
assets/
  css/style.css
  js/data.js      ← ny votoaty rehetra (fiteny 3)
  js/i18n.js      ← soratra amin'ny interface (fiteny 3)
  js/main.js
  img/favicon.svg
.github/workflows/deploy.yml
```
