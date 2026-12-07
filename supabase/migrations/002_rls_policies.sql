-- ============================================================
-- HACKFORGE — Migration 002: Row Level Security Policies
-- ============================================================

-- Security helper functions (prevent recursive RLS evaluation)
create or replace function public.is_team_leader(p_team_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.teams t
    where t.id = p_team_id and t.creator_id = auth.uid()
  ) or exists (
    select 1 from public.team_members tm
    where tm.team_id = p_team_id and tm.user_id = auth.uid() and tm.is_leader = true
  );
$$;

create or replace function public.is_conversation_member(p_conv_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.conversation_members cm
    where cm.conversation_id = p_conv_id and cm.user_id = auth.uid()
  );
$$;

-- Enable RLS on all 16 tables
alter table public.profiles enable row level security;
alter table public.skills enable row level security;
alter table public.user_skills enable row level security;
alter table public.interests enable row level security;
alter table public.user_interests enable row level security;
alter table public.hackathons enable row level security;
alter table public.teams enable row level security;
alter table public.team_members enable row level security;
alter table public.team_invitations enable row level security;
alter table public.team_join_requests enable row level security;
alter table public.connections enable row level security;
alter table public.hackathon_teams enable row level security;
alter table public.conversations enable row level security;
alter table public.conversation_members enable row level security;
alter table public.messages enable row level security;
alter table public.notifications enable row level security;

-- ------------------------------------------------------------
-- profiles
-- ------------------------------------------------------------
create policy "Authenticated users can view completed profiles and own profile"
  on public.profiles for select
  to authenticated
  using (onboarding_completed = true or auth.uid() = id);

create policy "Users can insert their own profile"
  on public.profiles for insert
  to authenticated
  with check (auth.uid() = id);

create policy "Users can update their own profile"
  on public.profiles for update
  to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- ------------------------------------------------------------
-- skills & interests (shared open catalog)
-- ------------------------------------------------------------
create policy "Authenticated users can read skills"
  on public.skills for select
  to authenticated
  using (true);

create policy "Authenticated users can add custom skills"
  on public.skills for insert
  to authenticated
  with check (auth.uid() is not null);

create policy "Authenticated users can read interests"
  on public.interests for select
  to authenticated
  using (true);

create policy "Authenticated users can add custom interests"
  on public.interests for insert
  to authenticated
  with check (auth.uid() is not null);

-- ------------------------------------------------------------
-- user_skills & user_interests
-- ------------------------------------------------------------
create policy "Authenticated users can view user skills for discovery"
  on public.user_skills for select
  to authenticated
  using (true);

create policy "Users can manage their own skills"
  on public.user_skills for all
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Authenticated users can view user interests for discovery"
  on public.user_interests for select
  to authenticated
  using (true);

create policy "Users can manage their own interests"
  on public.user_interests for all
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- ------------------------------------------------------------
-- hackathons & hackathon_teams
-- ------------------------------------------------------------
create policy "Authenticated users can browse hackathons"
  on public.hackathons for select
  to authenticated
  using (true);

create policy "Users can create hackathons"
  on public.hackathons for insert
  to authenticated
  with check (auth.uid() = created_by);

create policy "Creators can update their hackathons"
  on public.hackathons for update
  to authenticated
  using (auth.uid() = created_by)
  with check (auth.uid() = created_by);

create policy "Authenticated users can view participating hackathon teams"
  on public.hackathon_teams for select
  to authenticated
  using (true);

create policy "Team leaders can register teams for hackathons"
  on public.hackathon_teams for insert
  to authenticated
  with check (auth.uid() = registered_by and public.is_team_leader(team_id));

create policy "Team leaders can remove hackathon registrations"
  on public.hackathon_teams for delete
  to authenticated
  using (public.is_team_leader(team_id));

-- ------------------------------------------------------------
-- teams & team_members
-- ------------------------------------------------------------
create policy "Authenticated users can browse teams"
  on public.teams for select
  to authenticated
  using (true);

create policy "Users can create teams"
  on public.teams for insert
  to authenticated
  with check (auth.uid() = creator_id);

create policy "Team leaders can update their teams"
  on public.teams for update
  to authenticated
  using (public.is_team_leader(id))
  with check (public.is_team_leader(id));

create policy "Team creators can delete their teams"
  on public.teams for delete
  to authenticated
  using (auth.uid() = creator_id);

create policy "Authenticated users can view team members"
  on public.team_members for select
  to authenticated
  using (true);

create policy "Team leaders can add members or creator joins own team"
  on public.team_members for insert
  to authenticated
  with check (public.is_team_leader(team_id) or auth.uid() = user_id);

create policy "Team leaders can update member roles"
  on public.team_members for update
  to authenticated
  using (public.is_team_leader(team_id))
  with check (public.is_team_leader(team_id));

create policy "Team leaders can remove members or member can leave"
  on public.team_members for delete
  to authenticated
  using (public.is_team_leader(team_id) or auth.uid() = user_id);

-- ------------------------------------------------------------
-- team_invitations
-- ------------------------------------------------------------
create policy "Users can view invitations they sent or received"
  on public.team_invitations for select
  to authenticated
  using (auth.uid() = inviter_id or auth.uid() = invitee_id);

create policy "Team leaders can send team invitations"
  on public.team_invitations for insert
  to authenticated
  with check (auth.uid() = inviter_id and public.is_team_leader(team_id));

create policy "Invitees or inviters can update invitation status"
  on public.team_invitations for update
  to authenticated
  using (auth.uid() = invitee_id or auth.uid() = inviter_id)
  with check (auth.uid() = invitee_id or auth.uid() = inviter_id);

-- ------------------------------------------------------------
-- team_join_requests
-- ------------------------------------------------------------
create policy "Requesters and team leaders can view join requests"
  on public.team_join_requests for select
  to authenticated
  using (auth.uid() = requester_id or public.is_team_leader(team_id));

create policy "Users can submit join requests"
  on public.team_join_requests for insert
  to authenticated
  with check (auth.uid() = requester_id);

create policy "Team leaders or requesters can update join requests"
  on public.team_join_requests for update
  to authenticated
  using (auth.uid() = requester_id or public.is_team_leader(team_id))
  with check (auth.uid() = requester_id or public.is_team_leader(team_id));

-- ------------------------------------------------------------
-- connections
-- ------------------------------------------------------------
create policy "Users can view their own connections"
  on public.connections for select
  to authenticated
  using (auth.uid() = requester_id or auth.uid() = recipient_id);

create policy "Users can send connection requests"
  on public.connections for insert
  to authenticated
  with check (auth.uid() = requester_id);

create policy "Participants can update connection status"
  on public.connections for update
  to authenticated
  using (auth.uid() = requester_id or auth.uid() = recipient_id)
  with check (auth.uid() = requester_id or auth.uid() = recipient_id);

create policy "Participants can delete connections"
  on public.connections for delete
  to authenticated
  using (auth.uid() = requester_id or auth.uid() = recipient_id);

-- ------------------------------------------------------------
-- conversations, conversation_members, messages
-- ------------------------------------------------------------
create policy "Members can view their conversations"
  on public.conversations for select
  to authenticated
  using (public.is_conversation_member(id));

create policy "Authenticated users can create conversations"
  on public.conversations for insert
  to authenticated
  with check (auth.uid() is not null);

create policy "Members can view conversation participants"
  on public.conversation_members for select
  to authenticated
  using (public.is_conversation_member(conversation_id));

create policy "Users can add themselves or participants to new conversations"
  on public.conversation_members for insert
  to authenticated
  with check (auth.uid() is not null);

create policy "Members can update their own read timestamp"
  on public.conversation_members for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Members can view messages in their conversations"
  on public.messages for select
  to authenticated
  using (public.is_conversation_member(conversation_id));

create policy "Members can send messages in their conversations"
  on public.messages for insert
  to authenticated
  with check (auth.uid() = sender_id and public.is_conversation_member(conversation_id));

-- ------------------------------------------------------------
-- notifications
-- ------------------------------------------------------------
create policy "Users can view their own notifications"
  on public.notifications for select
  to authenticated
  using (auth.uid() = user_id);

create policy "Authenticated users can send notifications"
  on public.notifications for insert
  to authenticated
  with check (auth.uid() is not null);

create policy "Users can update their own notifications"
  on public.notifications for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can delete their own notifications"
  on public.notifications for delete
  to authenticated
  using (auth.uid() = user_id);
