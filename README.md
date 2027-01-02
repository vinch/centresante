# Centre Santé

Site marketing multi-implantations pour [Centre Santé](https://www.centresante.be).

## Stack

- SvelteKit 3 + Svelte 5 + TypeScript, Node 26
- Supabase (Postgres, Auth OTP, Storage)
- Resend (emails formulaire contact)
- Vercel

## Démarrage

```sh
npm install
cp .env.example .env
npm run dev
```

Projet Supabase : `https://dajyjjogenpgkekgzxou.supabase.co` (ref `dajyjjogenpgkekgzxou`).

Dans `.env` :

- `PUBLIC_SUPABASE_URL` — déjà renseigné
- `PUBLIC_SUPABASE_ANON_KEY` — clé **anon** / publishable (Settings → API)
- `RESEND_API_KEY` — pour l’envoi du formulaire (optionnel en local)

Sans clé anon, le site retombe sur les données de secours (`src/lib/data/seed.ts`).

Dans Auth → URL Configuration :

- Site URL : `http://localhost:5173`
- Redirect URLs : `http://localhost:5173/auth/callback` et `https://www.centresante.be/auth/callback`

## Admin

1. Inviter un utilisateur dans Authentication → Users (seuls ces emails peuvent se connecter).
2. Copier son **User UID** et lui donner les droits d’administration dans SQL Editor (sans cette ligne, il peut se connecter mais n’accède à rien) :

   ```sql
   insert into public.admins (user_id) values ('<User UID>');
   ```

   Pour les retirer : `delete from public.admins where user_id = '<User UID>';`
3. Vérifier que **Allow new users to sign up** est désactivé dans Authentication (`supabase/config.toml` ne règle pas le projet en ligne à lui seul).
4. Ouvrir `/admin/login` et demander un magic link.

## Migrations

Le schéma initial a été poussé (`supabase/migrations/20260812150000_init.sql`) : tables `locations`, `practitioners`, `contact_messages`, bucket `practitioner-photos`, seed des 2 implantations.
