-- Raise the community post body limit from 2,000 to 5,000 characters
-- (Cuong, 30/11/2026). The body CHECK on public.social_posts is the
-- unnamed inline constraint from 20261123100000_social_posts_photo_posts.sql
-- (auto-named social_posts_body_check), so it is dropped by lookup instead
-- of by a hard-coded name, then re-added under an explicit name.
-- Counting is unchanged: char_length(body), exactly as before.
-- Runbook: apply to production BEFORE merging the feature PR, then insert
-- the ledger row (separate block in the handoff message).

DO $$
DECLARE
  cname text;
BEGIN
  SELECT con.conname INTO cname
  FROM pg_constraint con
  JOIN pg_class rel ON rel.oid = con.conrelid
  JOIN pg_namespace nsp ON nsp.oid = rel.relnamespace
  WHERE nsp.nspname = 'public'
    AND rel.relname = 'social_posts'
    AND con.contype = 'c'
    AND pg_get_constraintdef(con.oid) ILIKE '%char_length(body)%'
  LIMIT 1;
  IF cname IS NOT NULL THEN
    EXECUTE format('ALTER TABLE public.social_posts DROP CONSTRAINT %I', cname);
  END IF;
END $$;

ALTER TABLE public.social_posts
  ADD CONSTRAINT social_posts_body_length
  CHECK (body IS NULL OR char_length(body) <= 5000);
