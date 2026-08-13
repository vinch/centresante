update public.locations
set maps_embed_url = 'https://maps.google.com/maps?q=Clos+du+Chêne+au+Bois+8,+7160+Chapelle-lez-Herlaimont&hl=fr&z=16&output=embed'
where slug = 'chapelle' and maps_embed_url is null;

update public.locations
set maps_embed_url = 'https://maps.google.com/maps?q=Rue+des+Communes+2,+7160+Godarville&hl=fr&z=16&output=embed'
where slug = 'godarville' and maps_embed_url is null;
