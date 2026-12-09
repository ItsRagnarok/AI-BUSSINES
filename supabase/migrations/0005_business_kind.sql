-- O „afacere” din selector e fie a utilizatorului (proprie), fie a unui client
-- pentru care el lucrează (SEO, mentenanță, platforme, magazine...).
-- Pentru un client, sfaturile sunt pentru utilizator ca furnizor.

alter table public.businesses
  add column if not exists kind text not null default 'proprie' check (kind in ('proprie', 'client'));
