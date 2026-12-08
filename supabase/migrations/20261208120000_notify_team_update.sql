-- Emails a team when its registration is created or its review status changes.
-- Posts the row change to the `notify-team-update` edge function through pg_net.
-- The function decides whether anything mail-worthy changed and sends via Resend.
--
-- Needs two Vault secrets (create once, see supabase/README-emails.md):
--   notify_function_url    https://<project-ref>.supabase.co/functions/v1/notify-team-update
--   notify_webhook_secret  same value as the function's WEBHOOK_SECRET

create extension if not exists pg_net with schema extensions;

create or replace function public.notify_team_update()
returns trigger
language plpgsql
security definer
set search_path = public, extensions, vault
as $$
declare
  fn_url text;
  fn_secret text;
begin
  -- Only status fields matter on UPDATE; skip profile edits and deck uploads here
  -- so the function isn't called for nothing.
  if tg_op = 'UPDATE'
     and new.shortlist_stage is not distinct from old.shortlist_stage
     and new.verification_status is not distinct from old.verification_status
     and new.finale_fee_status is not distinct from old.finale_fee_status
     and new.pitch_deck_verified is not distinct from old.pitch_deck_verified then
    return new;
  end if;

  select decrypted_secret into fn_url
    from vault.decrypted_secrets where name = 'notify_function_url';
  select decrypted_secret into fn_secret
    from vault.decrypted_secrets where name = 'notify_webhook_secret';

  if fn_url is null or fn_secret is null then
    raise warning 'notify_team_update: vault secrets missing, no email sent';
    return new;
  end if;

  -- Async: never blocks or fails the registration write.
  perform net.http_post(
    url := fn_url,
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'x-webhook-secret', fn_secret
    ),
    body := jsonb_build_object(
      'type', tg_op,
      'table', tg_table_name,
      'record', to_jsonb(new),
      'old_record', case when tg_op = 'UPDATE' then to_jsonb(old) else null end
    )
  );

  return new;
end;
$$;

revoke all on function public.notify_team_update() from public, anon, authenticated;

drop trigger if exists notify_team_update on public.registrations;
create trigger notify_team_update
  after insert or update on public.registrations
  for each row execute function public.notify_team_update();
