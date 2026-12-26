-- store_adjustments: add the adjustment columns the Adjustments page writes.
--
-- Applied to the live project (sipudzdeouzqjigyoazg) on 2026-12-26.
-- Without these columns, saving from submissions.html -> Adjustments fails with
--   42703 "column flex_hi_adj of relation store_adjustments does not exist"
-- because PostgREST cannot resolve the column in its schema cache.
--
-- Existing rows are unaffected: the new columns default to 0 and every
-- adjustment value the page shows (Flex Hi/Low, Cash, EP Lines, EP Accounts,
-- Terminal, Connectivity, ADSL) then has a home.
alter table public.store_adjustments
  add column if not exists flex_hi_adj     numeric default 0,
  add column if not exists flex_low_adj    numeric default 0,
  add column if not exists cash_adj        numeric default 0,
  add column if not exists ep_lines_adj    numeric default 0,
  add column if not exists ep_accounts_adj numeric default 0;
