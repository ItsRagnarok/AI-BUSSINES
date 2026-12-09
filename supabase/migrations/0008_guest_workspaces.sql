-- Conturi de test (GUEST_ACCOUNTS): fiecare are un spațiu propriu, o „afacere”
-- de tip „test”. Conversațiile, memoria și costurile lui stau acolo, separat
-- de datele proprietarului, iar proprietarul le poate citi alegând acel spațiu.

alter table public.businesses drop constraint if exists businesses_kind_check;
alter table public.businesses
  add constraint businesses_kind_check check (kind in ('proprie', 'client', 'test'));
