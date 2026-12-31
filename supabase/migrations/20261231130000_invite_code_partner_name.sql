-- Partner nickname typed by the creator before the partner joins.
alter table public.profiles add column partner_name text check (char_length(partner_name) <= 40);
grant update (partner_name) on public.profiles to authenticated;

-- Returns the couple's active invitation code, creating one when none is valid.
create function public.get_invite_code()
returns text language plpgsql security definer set search_path = '' as $$
declare cid uuid; found_code text;
begin
  select couple_id into cid from public.couple_members where user_id = auth.uid();
  if cid is null then raise exception 'not in a couple'; end if;
  select code into found_code from public.invitations
    where couple_id = cid and used_at is null and expires_at > now()
    order by expires_at desc limit 1;
  if found_code is null then
    found_code := upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 10));
    insert into public.invitations (code, couple_id) values (found_code, cid);
  end if;
  return found_code;
end;
$$;
revoke execute on function public.get_invite_code() from public, anon;
grant execute on function public.get_invite_code() to authenticated;

-- Leaving deletes the whole couple space for both partners (cascade), as the app tells the user.
create or replace function public.leave_couple()
returns void language plpgsql security definer set search_path = '' as $$
declare cid uuid;
begin
  select couple_id into cid from public.couple_members where user_id = auth.uid();
  if cid is not null then delete from public.couples where id = cid; end if;
end;
$$;

-- Live updates for the partner's hellos and dates (Realtime still applies RLS).
alter publication supabase_realtime add table public.hellos, public.important_dates;
