# Spin Rush Heroes Landing

Landing page React/Vite con due route:

- `/` — landing page
- `/privacy` — privacy policy

## Avvio locale

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

La cartella finale sarà `dist`.

## Git repo

```bash
git init -b main
git add .
git commit -m "chore: initial cloudflare pages setup"
```

## Personalizzazioni da fare

1. Sostituisci `public/rushi-mark.svg` con il logo ufficiale, mantenendo lo stesso nome,
   oppure aggiorna i riferimenti nei componenti.
2. Cerca `YOUR_EMAIL@example.com` e sostituiscilo con l'email reale.
3. Aggiorna la Privacy Policy in base ai servizi realmente attivati.
4. Modifica testi, link social e pulsanti store quando saranno disponibili.

## Deploy Cloudflare Pages

- Framework preset: `Vite`
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: `/`
- Production branch: `main`

### Deploy da Git

1. Crea un repository remoto su GitHub o GitLab.
2. Collega il repo a Cloudflare Pages.
3. In Cloudflare Pages imposta la branch `main` come production branch.
4. Ogni push su `main` genererà un nuovo deploy.

### Deploy da CLI

```bash
npm install
npm run cf:build
npm run cf:deploy
```

Se usi la CLI per la prima volta, esegui il login con:

```bash
npx wrangler login
```

Il file `public/_redirects` permette alle route React come `/privacy`
di funzionare anche aprendole direttamente dal browser.

## Dominio e TXT Epic/EOS

Gestisci il dominio in Cloudflare DNS e aggiungi il record TXT indicato
dal portale Epic:

- Type: `TXT`
- Name: il nome richiesto da Epic, spesso `@` o un prefisso specifico
- Content: il token fornito da Epic
- TTL: Auto

Non inventare nome o contenuto: copia esattamente i valori mostrati da Epic.
