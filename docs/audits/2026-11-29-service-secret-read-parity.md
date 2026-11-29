# Service-role secret read parity — 29 November 2026

Clean replay at abdc8273 reproduced three failing assertions in the existing
secret_table_select_hardening.test.sql: service_role lacked SELECT on
public.dupr_user_tokens, public.dupr_partner_tokens and public.registration_secrets.
RLS bypass does not confer table privileges. The additive migration restores
only service_role SELECT; browser denials and metadata access remain unchanged.

Local isolated validation: 445 pinned migrations replayed; cron launcher off,
all Docker networks disconnected. After this patch, direct psql/TAP execution
passed 62 files / 1,877 assertions without skips; plan/number/failure checks
were enforced. Existing ten-assertion secret-table regression passes, including
browser denials and the three service reads. Migration duplicate guard passes
446 migrations. This is local source-plus-patch evidence, not production rollout.

The branch was advanced to fetched main f6659ddd before committing; the sole
intervening commit is iOS feed UI work, with no database migration/test changes.
CI remains required. No hosted database mutation was performed.
