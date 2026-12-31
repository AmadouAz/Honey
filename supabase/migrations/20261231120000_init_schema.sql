-- Honey: initial schema. Every table has RLS on; access is scoped to the user's couple.

-- ---------- Tables ----------
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  first_name text not null default '' check (char_length(first_name) <= 40),
  photo_path text,
  created_at timestamptz not null default now()
);

create table public.couples (
  id uuid primary key default gen_random_uuid(),
  since date,
  created_at timestamptz not null default now()
);

-- One couple per user (primary key on user_id), at most 2 members (enforced in join_couple).
create table public.couple_members (
  user_id uuid primary key references auth.users (id) on delete cascade,
  couple_id uuid not null references public.couples (id) on delete cascade,
  joined_at timestamptz not null default now()
);
create index on public.couple_members (couple_id);

-- No client access: only the SECURITY DEFINER functions below read or write it.
create table public.invitations (
  code text primary key,
  couple_id uuid not null references public.couples (id) on delete cascade,
  expires_at timestamptz not null default now() + interval '7 days',
  used_at timestamptz
);

create table public.invite_attempts (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);
create index on public.invite_attempts (user_id, created_at);

create table public.hellos (
  id uuid primary key default gen_random_uuid(),
  couple_id uuid not null references public.couples (id) on delete cascade,
  sender_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  strokes jsonb,
  created_at timestamptz not null default now()
);
create index on public.hellos (couple_id, created_at desc);

create table public.important_dates (
  id uuid primary key default gen_random_uuid(),
  couple_id uuid not null references public.couples (id) on delete cascade,
  created_by uuid not null default auth.uid() references auth.users (id) on delete cascade,
  type text not null,
  emoji text not null,
  name text not null check (char_length(name) <= 80),
  date date not null,
  every_year boolean not null default true,
  reminder boolean not null default false,
  created_at timestamptz not null default now()
);
create index on public.important_dates (couple_id);

create table public.quiz_answers (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  couple_id uuid not null references public.couples (id) on delete cascade,
  pack_id text not null,
  card_index int not null check (card_index >= 0),
  answer_index int not null check (answer_index in (0, 1)),
  created_at timestamptz not null default now(),
  primary key (user_id, pack_id, card_index)
);
create index on public.quiz_answers (couple_id);

create table public.push_tokens (
  token text primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  platform text not null check (platform in ('ios', 'android')),
  created_at timestamptz not null default now()
);
create index on public.push_tokens (user_id);

-- ---------- Helpers (SECURITY DEFINER, fixed search_path) ----------
create function public.is_couple_member(p_couple uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.couple_members where couple_id = p_couple and user_id = (select auth.uid()));
$$;

create function public.shares_couple(p_user uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.couple_members a
    join public.couple_members b on a.couple_id = b.couple_id
    where a.user_id = (select auth.uid()) and b.user_id = p_user
  );
$$;

-- Create the profile row when a user signs up.
create function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id) values (new.id);
  return new;
end;
$$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Creates a couple for the caller and returns an invitation code for the partner.
create function public.create_couple(p_since date default null)
returns text language plpgsql security definer set search_path = '' as $$
declare cid uuid; new_code text;
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  if exists (select 1 from public.couple_members where user_id = auth.uid()) then
    raise exception 'already in a couple';
  end if;
  insert into public.couples (since) values (p_since) returning id into cid;
  insert into public.couple_members (user_id, couple_id) values (auth.uid(), cid);
  new_code := upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 10));
  insert into public.invitations (code, couple_id) values (new_code, cid);
  return new_code;
end;
$$;

-- Joins the couple behind a valid, unused, unexpired code. Rate limited to 5 attempts per hour.
create function public.join_couple(p_code text)
returns void language plpgsql security definer set search_path = '' as $$
declare inv public.invitations;
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  if (select count(*) from public.invite_attempts where user_id = auth.uid() and created_at > now() - interval '1 hour') >= 5 then
    raise exception 'too many attempts';
  end if;
  insert into public.invite_attempts (user_id) values (auth.uid());
  if exists (select 1 from public.couple_members where user_id = auth.uid()) then
    raise exception 'already in a couple';
  end if;
  select * into inv from public.invitations
    where code = upper(trim(p_code)) and used_at is null and expires_at > now() for update;
  if not found then raise exception 'invalid code'; end if;
  if (select count(*) from public.couple_members where couple_id = inv.couple_id) >= 2 then
    raise exception 'couple is full';
  end if;
  insert into public.couple_members (user_id, couple_id) values (auth.uid(), inv.couple_id);
  update public.invitations set used_at = now() where code = inv.code;
end;
$$;

-- Leaves the couple; the couple (and its data) is deleted when nobody remains.
create function public.leave_couple()
returns void language plpgsql security definer set search_path = '' as $$
declare cid uuid;
begin
  delete from public.couple_members where user_id = auth.uid() returning couple_id into cid;
  if cid is not null and not exists (select 1 from public.couple_members where couple_id = cid) then
    delete from public.couples where id = cid;
  end if;
end;
$$;

-- ---------- Row Level Security ----------
alter table public.profiles enable row level security;
alter table public.couples enable row level security;
alter table public.couple_members enable row level security;
alter table public.invitations enable row level security;
alter table public.invite_attempts enable row level security;
alter table public.hellos enable row level security;
alter table public.important_dates enable row level security;
alter table public.quiz_answers enable row level security;
alter table public.push_tokens enable row level security;

create policy "read own or partner profile" on public.profiles for select to authenticated
  using (id = (select auth.uid()) or public.shares_couple(id));
create policy "update own profile" on public.profiles for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));

create policy "read own couple" on public.couples for select to authenticated
  using (public.is_couple_member(id));
create policy "update own couple" on public.couples for update to authenticated
  using (public.is_couple_member(id)) with check (public.is_couple_member(id));

create policy "read members of own couple" on public.couple_members for select to authenticated
  using (public.is_couple_member(couple_id));

create policy "read couple hellos" on public.hellos for select to authenticated
  using (public.is_couple_member(couple_id));
create policy "send hello as self" on public.hellos for insert to authenticated
  with check (sender_id = (select auth.uid()) and public.is_couple_member(couple_id));

create policy "read couple dates" on public.important_dates for select to authenticated
  using (public.is_couple_member(couple_id));
create policy "add couple date" on public.important_dates for insert to authenticated
  with check (created_by = (select auth.uid()) and public.is_couple_member(couple_id));
create policy "edit couple date" on public.important_dates for update to authenticated
  using (public.is_couple_member(couple_id)) with check (public.is_couple_member(couple_id));
create policy "delete couple date" on public.important_dates for delete to authenticated
  using (public.is_couple_member(couple_id));

-- ponytail: both partners can read each other's quiz answers at any time; hide until both answered if it matters.
create policy "read couple answers" on public.quiz_answers for select to authenticated
  using (public.is_couple_member(couple_id));
create policy "answer as self" on public.quiz_answers for insert to authenticated
  with check (user_id = (select auth.uid()) and public.is_couple_member(couple_id));
create policy "change own answer" on public.quiz_answers for update to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()) and public.is_couple_member(couple_id));

create policy "manage own push tokens" on public.push_tokens for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

-- ---------- Grants: nothing for anon, minimal for signed-in users ----------
revoke all on all tables in schema public from anon, authenticated;
revoke all on all functions in schema public from public, anon, authenticated;
alter default privileges in schema public revoke all on tables from anon, authenticated;
alter default privileges in schema public revoke execute on functions from public, anon, authenticated;

grant select on public.profiles, public.couples, public.couple_members, public.hellos, public.important_dates, public.quiz_answers to authenticated;
grant update (first_name, photo_path) on public.profiles to authenticated;
grant update (since) on public.couples to authenticated;
grant insert (couple_id, strokes) on public.hellos to authenticated;
grant insert (couple_id, type, emoji, name, date, every_year, reminder), update (type, emoji, name, date, every_year, reminder), delete on public.important_dates to authenticated;
grant insert (couple_id, pack_id, card_index, answer_index), update (answer_index) on public.quiz_answers to authenticated;
grant select, insert, update, delete on public.push_tokens to authenticated;

grant execute on function public.create_couple(date), public.join_couple(text), public.leave_couple() to authenticated;
grant execute on function public.is_couple_member(uuid), public.shares_couple(uuid) to authenticated;

-- ---------- Storage: private bucket, one folder per user ----------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('photos', 'photos', false, 5242880, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;

create policy "read own or partner photos" on storage.objects for select to authenticated
  using (bucket_id = 'photos' and ((storage.foldername(name))[1] = (select auth.uid())::text
         or public.shares_couple(((storage.foldername(name))[1])::uuid)));
create policy "upload own photos" on storage.objects for insert to authenticated
  with check (bucket_id = 'photos' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "replace own photos" on storage.objects for update to authenticated
  using (bucket_id = 'photos' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "delete own photos" on storage.objects for delete to authenticated
  using (bucket_id = 'photos' and (storage.foldername(name))[1] = (select auth.uid())::text);
