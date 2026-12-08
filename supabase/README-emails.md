# Team update emails (Resend)

When a team registers, or an organiser changes its shortlist stage, verification
status, finale fee status or marks its deck verified, the team lead gets an email.

```
registrations row written
  → trigger notify_team_update (pg_net, async)
  → edge function notify-team-update (decides if it is mail-worthy, builds the mail)
  → Resend API
```

Profile edits and deck uploads send nothing. The demo sign-in never touches
Supabase, so it sends nothing either.

## Test mode

While `NOTIFY_OVERRIDE_TO` is set, every mail goes to that address instead of the
team lead. The subject starts with `[TEST]` and the body says who it was meant for.
Unset it to mail real teams (you will also need a verified domain in Resend and
`RESEND_FROM` set to an address on it; `onboarding@resend.dev` can only deliver
to your own Resend account address).

## Setup (once)

1. Create a Resend account and an API key at https://resend.com/api-keys.
2. Generate a webhook secret and keep it (you need it again in step 3):

```bash
openssl rand -hex 32
```

   Then deploy the function and set its secrets (Supabase CLI via `npx`):

```bash
npx supabase login
```

```bash
npx supabase link --project-ref avpornwqeiqufiyaynhe
```

```bash
npx supabase secrets set RESEND_API_KEY=re_xxx WEBHOOK_SECRET=<that value> NOTIFY_OVERRIDE_TO=you@example.com
```

```bash
npx supabase functions deploy notify-team-update --no-verify-jwt
```

`--no-verify-jwt` is needed because the database calls it, not a signed-in user;
the function rejects any call without the right `x-webhook-secret`.

3. Store the function URL and the same webhook secret in Vault (SQL editor):

```sql
select vault.create_secret('https://avpornwqeiqufiyaynhe.supabase.co/functions/v1/notify-team-update', 'notify_function_url');
select vault.create_secret('<the WEBHOOK_SECRET value>', 'notify_webhook_secret');
```

4. Apply the trigger: `npx supabase db push`, or paste
   `migrations/20261208120000_notify_team_update.sql` into the SQL editor.

## Check it

Change a test team's stage in the review desk, then look at
Supabase → Edge Functions → notify-team-update → Logs, and Resend → Emails.
`select * from net._http_response order by created desc limit 5;` shows what
the trigger got back.

## Optional secrets

- `RESEND_FROM`: sender, default `V-LaunchPad 2027 <onboarding@resend.dev>`.
- `PORTAL_URL`: link in the mail, default `https://knowyourproducts.in/portal`.
