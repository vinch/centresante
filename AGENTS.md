# Centre Santé : comment travailler

Site de deux cabinets (kinésithérapie à Chapelle-lez-Herlaimont, centre paramédical à Godarville), avec une administration pour les praticiens et les implantations. Il ne vaut plus rien si un horaire, un numéro ou un nom est faux, si un message de patient se perd ou s'il fuit.

## Langue

Site, commentaires, commits et pull requests en français. Noms dans le code et dans la base en anglais.

## Où vit quoi

- `src/lib/data/content.ts` : toutes les lectures publiques. `seed.ts` est le contenu de secours quand Supabase ne répond pas : une adresse ou un numéro qui change se corrige aussi là.
- `src/env.ts` : les variables d'environnement. Une nouvelle se déclare là et dans `.env.example`. `public: true` la publie dans la page : jamais pour un secret.
- `src/routes/admin/` : l'administration écrit dans Supabase depuis le navigateur. Ce sont les règles d'accès de la base (`is_admin()`) qui protègent, pas les pages.
- `src/lib/contact.ts` : les longueurs maximales du formulaire, répétées dans la policy `contact_insert_anon`. Les deux changent ensemble.
- `supabase/migrations/` : tout changement de la base. Une migration appliquée ne se modifie plus, on en ajoute une.
- `src/lib/supabase/types.ts` est généré depuis la base.

## Données

- Base Supabase propre au projet (`dajyjjogenpgkekgzxou`), et c'est la production : pas d'essai d'écriture dessus, ni de vrai envoi du formulaire.
- `contact_messages` contient des messages de patients : ne jamais les afficher, les copier ni les écrire dans un journal.
- Le dépôt est public : aucun e-mail d'administrateur ni secret dans les fichiers, les commits ou les pull requests.

## Commandes

- `npm install`, `npm run dev -- --port <port>` : npm, et non pnpm (`package-lock.json`).
- `npm run verify` : types puis build. Doit passer avant toute pull request. Sur le Mac de Vincent : `take-turns npm run verify`.
- TypeScript 7 ne vérifie pas les options de route (`prerender`, `ssr`…) : leur donner leur type (`PrerenderOption`…).

## En ligne

Fusionner dans `main` met en ligne sur https://www.centresante.be (Vercel, équipe Diogeno). Une migration s'applique à la main, **avant** la fusion du code qui en dépend.

Rules common to every project: rules/every-project.md in vinch/toolbox.
