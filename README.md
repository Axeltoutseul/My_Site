# Site professionnel

Site d'une page, en français et en anglais. React, TypeScript et Vite.

## Lancer le site

Node 20 ou plus récent est nécessaire.

```
npm install
npm run dev
```

Ouvrir ensuite l'adresse affichée, en général http://localhost:5173.

## Modifier les textes

Tout se trouve dans `src/content/` :

- `profile.ts` : nom, e-mail, liens et CV, communs aux deux langues
- `fr.ts` : textes français, dont le titre de l'onglet
- `en.ts` : textes anglais, dont le titre de l'onglet

Si une rubrique manque dans une langue, `npm run build` le signale.

- **Ajouter un poste ou une formation** : copier un bloc `{ ... }` de la liste et le modifier, dans les deux langues.
- **Ajouter un CV** : déposer `cv.pdf` dans `public/`, puis mettre `cvUrl: 'cv.pdf'` dans `profile.ts`.
- **Titre avant chargement** : `index.html` contient aussi un titre et une description, lus par certains moteurs et réseaux sociaux.

## Formulaire de contact

Les messages du formulaire arrivent par e-mail à l'adresse de `profile.ts`, via le service gratuit [FormSubmit](https://formsubmit.co) (aucun compte ni serveur à gérer).

**Activation, une seule fois** : après la mise en ligne, envoyer un premier message depuis le formulaire. FormSubmit envoie alors un e-mail « Confirm your email » à cette adresse ; cliquer sur le lien. Les messages suivants arrivent directement. Si l'adresse change dans `profile.ts`, refaire cette activation.

## Modifier les couleurs

Les couleurs claires et sombres sont au début de `src/styles/global.css`.

## Publier

`npm run build` crée le dossier `dist/`, à déposer sur n'importe quel hébergement statique (Netlify, Vercel, GitHub Pages).
