-- Where a signed-in person is in the sign-up flow, so the app can resume it after a restart.
alter table public.profiles
  add column onboarding_step text not null default 'done' check (onboarding_step in ('creator', 'joiner', 'done'));
grant update (onboarding_step) on public.profiles to authenticated;
