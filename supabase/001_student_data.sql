begin;

create table if not exists public.quiz_attempts (
  id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  lesson_id text not null check (lesson_id ~ '^[a-z0-9-]{1,80}$'),
  score integer not null check (score >= 0),
  total integer not null check (total > 0 and score <= total),
  created_at timestamptz not null default now()
);
create index if not exists quiz_attempts_owner_date on public.quiz_attempts (user_id, created_at desc);

create table if not exists public.saved_programs (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  program_id text not null check (program_id ~ '^[a-z0-9-]{1,80}$'),
  created_at timestamptz not null default now(),
  primary key (user_id, program_id)
);

alter table public.quiz_attempts enable row level security;
alter table public.saved_programs enable row level security;
revoke all on public.quiz_attempts, public.saved_programs from anon, authenticated;
grant select, insert on public.quiz_attempts to authenticated;
grant select, insert, delete on public.saved_programs to authenticated;

drop policy if exists own_attempt_read on public.quiz_attempts;
create policy own_attempt_read on public.quiz_attempts for select to authenticated
  using ((select auth.uid()) = user_id);
drop policy if exists own_attempt_write on public.quiz_attempts;
create policy own_attempt_write on public.quiz_attempts for insert to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists own_bookmark_read on public.saved_programs;
create policy own_bookmark_read on public.saved_programs for select to authenticated
  using ((select auth.uid()) = user_id);
drop policy if exists own_bookmark_write on public.saved_programs;
create policy own_bookmark_write on public.saved_programs for insert to authenticated
  with check ((select auth.uid()) = user_id);
drop policy if exists own_bookmark_delete on public.saved_programs;
create policy own_bookmark_delete on public.saved_programs for delete to authenticated
  using ((select auth.uid()) = user_id);

commit;
