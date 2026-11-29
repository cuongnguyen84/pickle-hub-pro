-- Clean replay must preserve the Edge service reads assumed by the
-- browser-grant hardening migration. RLS bypass does not imply SQL privileges.
-- Grant only SELECT to the service role; browser roles remain denied.
GRANT SELECT ON public.dupr_user_tokens TO service_role;
GRANT SELECT ON public.dupr_partner_tokens TO service_role;
GRANT SELECT ON public.registration_secrets TO service_role;
