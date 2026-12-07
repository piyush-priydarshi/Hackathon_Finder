-- ============================================================
-- HACKFORGE — Migration 001: 16-Table Hackathon Team Finder Schema
-- ============================================================

create extension if not exists "pgcrypto";

-- Shared updated_at trigger helper
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ------------------------------------------------------------
-- 1. profiles (Open Community: Students, Grads, Independent Devs)
-- ------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default '',
  avatar_url text,
  user_type text not null default 'college_student'
    check (user_type in ('college_student', 'university_student', 'recent_grad', 'independent_dev', 'other')),
  college_name text,
  college_normalized text,
  degree text,
  department text,
  year_of_study text,
  country text,
  state text,
  city text,
  experience_level text not null default 'intermediate'
    check (experience_level in ('beginner', 'intermediate', 'advanced', 'veteran')),
  preferred_roles text[] not null default '{}',
  availability text not null default 'weekends'
    check (availability in ('weekends', 'evenings_weekends', 'full_time_sprint', 'flexible')),
  looking_for_team boolean not null default true,
  looking_for_teammates boolean not null default false,
  github_url text,
  linkedin_url text,
  portfolio_url text,
  previous_projects jsonb not null default '[]'::jsonb,
  previous_hackathons jsonb not null default '[]'::jsonb,
  bio text,
  onboarding_completed boolean not null default false,
  is_sample boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_profiles_college_normalized on public.profiles (college_normalized);
create index if not exists idx_profiles_country_city on public.profiles (country, state, city);
create index if not exists idx_profiles_experience on public.profiles (experience_level);
create index if not exists idx_profiles_looking on public.profiles (looking_for_team, looking_for_teammates);
create index if not exists idx_profiles_onboarding on public.profiles (onboarding_completed);

create or replace function public.sync_profile_college_normalized()
returns trigger
language plpgsql
as $$
begin
  new.college_normalized := nullif(
    lower(regexp_replace(trim(coalesce(new.college_name, '')), '\s+', ' ', 'g')),
    ''
  );
  return new;
end;
$$;

drop trigger if exists trg_profiles_college_normalized on public.profiles;
create trigger trg_profiles_college_normalized
  before insert or update on public.profiles
  for each row
  execute function public.sync_profile_college_normalized();

drop trigger if exists set_profiles_updated_at on public.profiles;
create trigger set_profiles_updated_at
  before update on public.profiles
  for each row
  execute function public.handle_updated_at();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', split_part(new.email, '@', 1)),
    new.raw_user_meta_data ->> 'avatar_url'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_user();

-- ------------------------------------------------------------
-- 2. skills & 3. user_skills
-- ------------------------------------------------------------
create table if not exists public.skills (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  category text not null default 'technical'
    check (category in ('technical', 'non_technical')),
  created_at timestamptz not null default now()
);

create index if not exists idx_skills_category on public.skills (category);

create table if not exists public.user_skills (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  skill_id uuid not null references public.skills (id) on delete cascade,
  proficiency text not null default 'intermediate'
    check (proficiency in ('learning', 'intermediate', 'advanced')),
  created_at timestamptz not null default now(),
  unique (user_id, skill_id)
);

create index if not exists idx_user_skills_user_id on public.user_skills (user_id);
create index if not exists idx_user_skills_skill_id on public.user_skills (skill_id);

-- ------------------------------------------------------------
-- 4. interests & 5. user_interests
-- ------------------------------------------------------------
create table if not exists public.interests (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  created_at timestamptz not null default now()
);

create table if not exists public.user_interests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  interest_id uuid not null references public.interests (id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (user_id, interest_id)
);

create index if not exists idx_user_interests_user_id on public.user_interests (user_id);
create index if not exists idx_user_interests_interest_id on public.user_interests (interest_id);

-- ------------------------------------------------------------
-- 6. hackathons (declared before teams for FK reference)
-- ------------------------------------------------------------
create table if not exists public.hackathons (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(trim(title)) between 2 and 140),
  slug text not null unique,
  description text not null,
  organizer text,
  mode text not null default 'hybrid'
    check (mode in ('in_person', 'online', 'hybrid')),
  location text,
  start_date date not null,
  end_date date not null,
  registration_deadline date,
  requirements text,
  tracks text[] not null default '{}',
  website_url text,
  is_sample boolean not null default false,
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_hackathons_start_date on public.hackathons (start_date asc);
create index if not exists idx_hackathons_mode on public.hackathons (mode);

drop trigger if exists set_hackathons_updated_at on public.hackathons;
create trigger set_hackathons_updated_at
  before update on public.hackathons
  for each row
  execute function public.handle_updated_at();

-- ------------------------------------------------------------
-- 7. teams (Cross-college supported)
-- ------------------------------------------------------------
create table if not exists public.teams (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 2 and 100),
  description text not null,
  creator_id uuid not null references public.profiles (id) on delete cascade,
  hackathon_id uuid references public.hackathons (id) on delete set null,
  max_members integer not null default 4 check (max_members between 2 and 10),
  open_positions integer not null default 3 check (open_positions >= 0),
  required_skills text[] not null default '{}',
  preferred_roles text[] not null default '{}',
  is_cross_college boolean not null default true,
  status text not null default 'recruiting'
    check (status in ('recruiting', 'full', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_teams_creator_id on public.teams (creator_id);
create index if not exists idx_teams_hackathon_id on public.teams (hackathon_id);
create index if not exists idx_teams_status on public.teams (status);

drop trigger if exists set_teams_updated_at on public.teams;
create trigger set_teams_updated_at
  before update on public.teams
  for each row
  execute function public.handle_updated_at();

-- ------------------------------------------------------------
-- 8. team_members
-- ------------------------------------------------------------
create table if not exists public.team_members (
  id uuid primary key default gen_random_uuid(),
  team_id uuid not null references public.teams (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  role text not null default 'Member',
  is_leader boolean not null default false,
  joined_at timestamptz not null default now(),
  unique (team_id, user_id)
);

create index if not exists idx_team_members_team_id on public.team_members (team_id);
create index if not exists idx_team_members_user_id on public.team_members (user_id);

-- ------------------------------------------------------------
-- 9. team_invitations
-- ------------------------------------------------------------
create table if not exists public.team_invitations (
  id uuid primary key default gen_random_uuid(),
  team_id uuid not null references public.teams (id) on delete cascade,
  inviter_id uuid not null references public.profiles (id) on delete cascade,
  invitee_id uuid not null references public.profiles (id) on delete cascade,
  role text not null default 'Teammate',
  message text,
  status text not null default 'pending'
    check (status in ('pending', 'accepted', 'declined', 'cancelled')),
  created_at timestamptz not null default now(),
  responded_at timestamptz
);

create index if not exists idx_team_invitations_invitee on public.team_invitations (invitee_id, status);
create index if not exists idx_team_invitations_team on public.team_invitations (team_id);

-- ------------------------------------------------------------
-- 10. team_join_requests
-- ------------------------------------------------------------
create table if not exists public.team_join_requests (
  id uuid primary key default gen_random_uuid(),
  team_id uuid not null references public.teams (id) on delete cascade,
  requester_id uuid not null references public.profiles (id) on delete cascade,
  preferred_role text not null default 'Developer',
  message text,
  status text not null default 'pending'
    check (status in ('pending', 'accepted', 'rejected', 'withdrawn')),
  created_at timestamptz not null default now(),
  responded_at timestamptz
);

create index if not exists idx_team_join_requests_team on public.team_join_requests (team_id, status);
create index if not exists idx_team_join_requests_requester on public.team_join_requests (requester_id);

-- ------------------------------------------------------------
-- 11. connections
-- ------------------------------------------------------------
create table if not exists public.connections (
  id uuid primary key default gen_random_uuid(),
  requester_id uuid not null references public.profiles (id) on delete cascade,
  recipient_id uuid not null references public.profiles (id) on delete cascade,
  status text not null default 'pending'
    check (status in ('pending', 'accepted', 'rejected')),
  message text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (requester_id <> recipient_id),
  unique (requester_id, recipient_id)
);

create index if not exists idx_connections_requester on public.connections (requester_id, status);
create index if not exists idx_connections_recipient on public.connections (recipient_id, status);

drop trigger if exists set_connections_updated_at on public.connections;
create trigger set_connections_updated_at
  before update on public.connections
  for each row
  execute function public.handle_updated_at();

-- ------------------------------------------------------------
-- 12. hackathon_teams
-- ------------------------------------------------------------
create table if not exists public.hackathon_teams (
  id uuid primary key default gen_random_uuid(),
  hackathon_id uuid not null references public.hackathons (id) on delete cascade,
  team_id uuid not null references public.teams (id) on delete cascade,
  registered_by uuid not null references public.profiles (id) on delete cascade,
  status text not null default 'interested'
    check (status in ('interested', 'registered', 'competing')),
  created_at timestamptz not null default now(),
  unique (hackathon_id, team_id)
);

create index if not exists idx_hackathon_teams_hackathon on public.hackathon_teams (hackathon_id);
create index if not exists idx_hackathon_teams_team on public.hackathon_teams (team_id);

-- ------------------------------------------------------------
-- 13. conversations, 14. conversation_members, 15. messages
-- ------------------------------------------------------------
create table if not exists public.conversations (
  id uuid primary key default gen_random_uuid(),
  type text not null default 'direct' check (type in ('direct', 'team')),
  team_id uuid references public.teams (id) on delete cascade,
  title text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists set_conversations_updated_at on public.conversations;
create trigger set_conversations_updated_at
  before update on public.conversations
  for each row
  execute function public.handle_updated_at();

create table if not exists public.conversation_members (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  last_read_at timestamptz not null default now(),
  joined_at timestamptz not null default now(),
  unique (conversation_id, user_id)
);

create index if not exists idx_conv_members_user on public.conversation_members (user_id);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations (id) on delete cascade,
  sender_id uuid not null references public.profiles (id) on delete cascade,
  content text not null check (char_length(trim(content)) between 1 and 4000),
  created_at timestamptz not null default now()
);

create index if not exists idx_messages_conversation on public.messages (conversation_id, created_at asc);

-- ------------------------------------------------------------
-- 16. notifications
-- ------------------------------------------------------------
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  type text not null,
  title text not null,
  body text,
  link text,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_notifications_user_unread on public.notifications (user_id, is_read, created_at desc);
