# Judes & Rolande — site de mariage

Site React/Vite responsive du mariage de Judes et Rolande.

## Démarrage

```bash
npm install
npm run dev
```

## Chanson et paroles

Le lecteur utilise `public/chanson-judes-rolande.mp3`. Le PDF téléchargeable des paroles est `public/paroles-deux-belles-promesses-judes-rolande.pdf` ; le fichier texte source est conservé à côté pour faciliter les modifications. Les repères des légendes synchronisées sont définis dans `lyricCaptions` de `src/App.tsx`.

## Configuration Supabase

Créez un fichier `.env.local` à la racine avec :

```text
VITE_SUPABASE_URL=https://votre-projet.supabase.co
VITE_SUPABASE_ANON_KEY=votre_cle_publique
```

Créez ensuite les tables `rsvp` et `guestbook` dans Supabase :

- `rsvp` : `full_name`, `phone`, `attendance`, `guest_count`
- `guestbook` : `sender_name`, `message`, `approved`

Les tables doivent utiliser des politiques RLS autorisant uniquement les opérations nécessaires. Les réponses RSVP peuvent être protégées contre la lecture publique et les messages du livre d’or doivent être soumis avec `approved = false`.

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
