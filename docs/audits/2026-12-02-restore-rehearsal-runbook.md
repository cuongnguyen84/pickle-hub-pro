# Synthetic restore rehearsal — 2 December 2026

## Scope and acceptance

This is recovery of the isolated synthetic migration-rehearsal database, not a production backup drill. No production RTO/RPO, storage-blob recovery or durable production key custody is certified. Source database and its grants were unchanged.

## Observed requirements

1. Confirm exact task-owned containers, no Docker network routes and cron launcher off before any restore or SQL tests.
2. Restore with a role able to preserve ownership. The local postgres role cannot SET ROLE supabase_admin; the first attempt failed closed.
3. pg_cron requires the configured database name (postgres here). Restoring into an arbitrary sibling database fails extension creation.
4. Restore to an empty database created from template0. An existing Supabase bootstrap database carries default grants that can silently expand restored function/table permissions even when row checksums match. A clean pg_restore rerun also encountered an inherited realtime partition constraint; a truly empty destination avoids both problems.
5. Restore required source runtime preloads and the isolated rehearsal Vault root key through a private channel. Never log key values. Without pgsodium preload/key recovery, Vault tests fail even when other SQL tests pass.
6. Restore roles, ownership, ACLs, extensions, schema and data. Do not use --no-acl or --no-owner to hide failures.
7. Compare complete row fingerprints and run authorization/functional tests. Aggregate row counts alone are insufficient.

## Evidence

- Backup archive size: 3,263,048 bytes; held in process memory during this execution.
- Intermediate full-row fingerprints matched across 208 tables / 1,121 rows in public, auth, storage and supabase_migrations. See 2026-12-02-restore-integrity.json. This was before the final correction and is not by itself final acceptance.
- Final task-owned destination: tph-roadmap-restore-keyed-20261202; network none; cron launcher off.
- Final restored database pgTAP checks: 62 files / 1,877 assertions, zero failures/skips. See 2026-12-02-restored-sql-tests.json.
- Failed attempts and their scoped status changes are retained in 2026-12-02-synthetic-restore-drill.json.
- Restore-only timing excludes provisioning, troubleshooting and key recovery. It must not be labeled end-to-end RTO. A real backup age and recovery point are required for RPO.

## Remaining OPS-1 gate

Repeat against an approved real backup and isolated destination, recording backup timestamp, full elapsed recovery time, permissions, storage objects, key recovery and integrity checks. Do not close OPS-1 from this synthetic rehearsal.
