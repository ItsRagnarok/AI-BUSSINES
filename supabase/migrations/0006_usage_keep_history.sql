-- Costurile rămân în istoric și după ștergerea unei conversații:
-- legăturile devin null în loc să șteargă rândurile de cost.

alter table public.usage_events drop constraint if exists usage_events_conversation_id_fkey;
alter table public.usage_events drop constraint if exists usage_events_message_id_fkey;
alter table public.usage_events alter column conversation_id drop not null;
alter table public.usage_events
  add constraint usage_events_conversation_id_fkey foreign key (conversation_id) references public.conversations(id) on delete set null;
alter table public.usage_events
  add constraint usage_events_message_id_fkey foreign key (message_id) references public.messages(id) on delete set null;
