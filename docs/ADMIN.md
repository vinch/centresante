# Formation admin — Centre Santé

## Connexion

1. Aller sur `https://www.centresante.be/admin/login`
2. Saisir l’e-mail autorisé
3. Ouvrir le lien reçu par e-mail (magic link)

## Gérer les praticiens

Menu **Praticiens** :

- Cocher **un ou les deux cabinets** (un praticien peut exercer à Chapelle et Godarville)
- **Modifier** / **Supprimer**
- Cocher **Publié** pour afficher sur le site

Les photos sont hébergées sur Supabase Storage (bucket `practitioner-photos`).

## Gérer les implantations

Menu **Implantations** :

- Adresse, textes, horaires, e-mail/téléphone
- Lien Google Maps + URL d’embed (iframe)
- Champ **URL prise de RDV** (réservé pour une intégration future)

## Formulaire de contact

Les messages sont envoyés par e-mail (Resend) vers l’adresse du cabinet choisi, et archivés en base (`contact_messages`).

## Déploiement

- Hosting : Vercel (domaine `www.centresante.be`, SSL automatique)
- Variables d’environnement : voir `.env.example`
