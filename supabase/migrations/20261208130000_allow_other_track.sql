-- Lets a team pick "Other" (track_code = 'OTHER') when its venture fits none of
-- the five tracks. The live schema isn't in this repo, so this handles both ways
-- track_code may be restricted: a Postgres enum, or a check constraint.

do $$
declare
  col_type text;
  con record;
begin
  select format_type(a.atttypid, a.atttypmod) into col_type
    from pg_attribute a
   where a.attrelid = 'public.registrations'::regclass
     and a.attname = 'track_code' and not a.attisdropped;

  -- Enum column: add the value.
  if exists (
    select 1 from pg_type t
     where t.oid = (select atttypid from pg_attribute
                     where attrelid = 'public.registrations'::regclass and attname = 'track_code')
       and t.typtype = 'e'
  ) then
    execute format('alter type %s add value if not exists %L', col_type, 'OTHER');
  end if;

  -- Check constraints on track_code: replace with one that allows OTHER.
  for con in
    select c.conname
      from pg_constraint c
     where c.conrelid = 'public.registrations'::regclass
       and c.contype = 'c'
       and pg_get_constraintdef(c.oid) ilike '%track_code%'
  loop
    execute format('alter table public.registrations drop constraint %I', con.conname);
  end loop;

  if col_type in ('text', 'character varying') or col_type like 'character varying(%' then
    alter table public.registrations
      add constraint registrations_track_code_check
      check (track_code in ('TRK-01', 'TRK-02', 'TRK-03', 'TRK-04', 'TRK-05', 'OTHER'));
  end if;
end;
$$;
