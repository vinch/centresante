import type { Location } from "#lib/types/location.ts";
import type { PractitionerWithLocation } from "#lib/types/practitioner.ts";

/** Contenu de secours quand Supabase n'est pas encore configuré */
export const SEED_LOCATIONS: Location[] = [
  {
    id: "00000000-0000-4000-8000-000000000001",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    slug: "chapelle",
    name: "Chapelle-lez-Herlaimont",
    address: "Clos du Chêne au Bois 8",
    city: "7160 Chapelle-lez-Herlaimont",
    phone: null,
    email: "chapelle@centresante.be",
    description:
      "Notre cabinet de Chapelle-lez-Herlaimont est dédié à la kinésithérapie sportive et générale. Un cadre professionnel pour accompagner sportifs et patients au quotidien.",
    focus: "Kinésithérapie sportive et générale",
    maps_embed_url:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2535.5!2d4.28!3d50.47!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sClos%20du%20Ch%C3%AAne%20au%20Bois%208%2C%207160%20Chapelle-lez-Herlaimont!5e0!3m2!1sfr!2sbe!4v1",
    maps_link:
      "https://www.google.com/maps/search/?api=1&query=Clos+du+Chêne+au+Bois+8,+7160+Chapelle-lez-Herlaimont",
    opening_hours: "Sur rendez-vous",
    booking_url: null,
    display_order: 1,
  },
  {
    id: "00000000-0000-4000-8000-000000000002",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    slug: "godarville",
    name: "Godarville",
    address: "Rue des Communes 2",
    city: "7160 Godarville",
    phone: null,
    email: "godarville@centresante.be",
    description:
      "Centre paramédical dédié aux femmes et aux enfants : rééducation périnéale, kinésithérapie périnatale et accompagnement adapté à chaque étape de vie.",
    focus: "Centre paramédical femmes & enfants",
    maps_embed_url:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2535.5!2d4.28!3d50.47!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sRue%20des%20Communes%202%2C%207160%20Godarville!5e0!3m2!1sfr!2sbe!4v1",
    maps_link:
      "https://www.google.com/maps/search/?api=1&query=Rue+des+Communes+2,+7160+Godarville",
    opening_hours: "Sur rendez-vous",
    booking_url: null,
    display_order: 2,
  },
];

export const SEED_PRACTITIONERS: PractitionerWithLocation[] = [];
