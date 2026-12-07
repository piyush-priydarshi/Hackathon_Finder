-- ============================================================
-- HACKFORGE — Migration 005: Performance Indexes & RLS InitPlan
-- ============================================================

-- 1. Additional indexes for joins, filters, and RLS subqueries
create index if not exists idx_profiles_id_onboarding
  on public.profiles (id, onboarding_completed);

create index if not exists idx_teams_created_at
  on public.teams (created_at desc);

create index if not exists idx_team_members_team_leader
  on public.team_members (team_id, user_id, is_leader);

create index if not exists idx_team_invitations_inviter
  on public.team_invitations (inviter_id, status);

create index if not exists idx_team_join_requests_status
  on public.team_join_requests (team_id, requester_id, status);

create index if not exists idx_hackathon_teams_registered_by
  on public.hackathon_teams (registered_by);

create index if not exists idx_messages_sender_id
  on public.messages (sender_id);

create index if not exists idx_notifications_user_created
  on public.notifications (user_id, created_at desc);

-- 2. Optimize RLS helper functions to cache auth.uid() per statement
create or replace function public.is_team_leader(p_team_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.teams t
    where t.id = p_team_id and t.creator_id = (select auth.uid())
  ) or exists (
    select 1 from public.team_members tm
    where tm.team_id = p_team_id
      and tm.user_id = (select auth.uid())
      and tm.is_leader = true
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
    where cm.conversation_id = p_conv_id
      and cm.user_id = (select auth.uid())
  );
$$;

-- 3. Replace bare auth.uid() with (select auth.uid()) for InitPlan caching
drop policy if exists "Authenticated users can view completed profiles and own profile" on public.profiles;
create policy "Authenticated users can view completed profiles and own profile"
  on public.profiles for select
  to authenticated
  using (onboarding_completed = true or (select auth.uid()) = id);

drop policy if exists "Users can insert their own profile" on public.profiles;
create policy "Users can insert their own profile"
  on public.profiles for insert
  to authenticated
  with check ((select auth.uid()) = id);

drop policy if exists "Users can update their own profile" on public.profiles;
create policy "Users can update their own profile"
  on public.profiles for update
  to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

drop policy if exists "Users can manage their own skills" on public.user_skills;
create policy "Users can manage their own skills"
  on public.user_skills for all
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can manage their own interests" on public.user_interests;
create policy "Users can manage their own interests"
  on public.user_interests for all
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can create teams" on public.teams;
create policy "Users can create teams"
  on public.teams for insert
  to authenticated
  with check ((select auth.uid()) = creator_id);

drop policy if exists "Team creators can delete their teams" on public.teams;
create policy "Team creators can delete their teams"
  on public.teams for delete
  to authenticated
  using ((select auth.uid()) = creator_id);

drop policy if exists "Team leaders can add members or creator joins own team" on public.team_members;
create policy "Team leaders can add members or creator joins own team"
  on public.team_members for insert
  to authenticated
  with check (public.is_team_leader(team_id) or (select auth.uid()) = user_id);

drop policy if exists "Team leaders can remove members or member can leave" on public.team_members;
create policy "Team leaders can remove members or member can leave"
  on public.team_members for delete
  to authenticated
  using (public.is_team_leader(team_id) or (select auth.uid()) = user_id);

drop policy if exists "Users can view invitations they sent or received" on public.team_invitations;
create policy "Users can view invitations they sent or received"
  on public.team_invitations for select
  to authenticated
  using ((select auth.uid()) = inviter_id or (select auth.uid()) = invitee_id);

drop policy if exists "Team leaders can send team invitations" on public.team_invitations;
create policy "Team leaders can send team invitations"
  on public.team_invitations for insert
  to authenticated
  with check ((select auth.uid()) = inviter_id and public.is_team_leader(team_id));

drop policy if exists "Invitees or inviters can update invitation status" on public.team_invitations;
create policy "Invitees or inviters can update invitation status"
  on public.team_invitations for update
  to authenticated
  using ((select auth.uid()) = invitee_id or (select auth.uid()) = inviter_id)
  with check ((select auth.uid()) = invitee_id or (select auth.uid()) = inviter_id);

drop policy if exists "Requesters and team leaders can view join requests" on public.team_join_requests;
create policy "Requesters and team leaders can view join requests"
  on public.team_join_requests for select
  to authenticated
  using ((select auth.uid()) = requester_id or public.is_team_leader(team_id));

drop policy if exists "Users can submit join requests" on public.team_join_requests;
create policy "Users can submit join requests"
  on public.team_join_requests for insert
  to authenticated
  with check ((select auth.uid()) = requester_id);

drop policy if exists "Team leaders or requesters can update join requests" on public.team_join_requests;
create policy "Team leaders or requesters can update join requests"
  on public.team_join_requests for update
  to authenticated
  using ((select auth.uid()) = requester_id or public.is_team_leader(team_id))
  with check ((select auth.uid()) = requester_id or public.is_team_leader(team_id));

drop policy if exists "Users can view their own connections" on public.connections;
create policy "Users can view their own connections"
  on public.connections for select
  to authenticated
  using ((select auth.uid()) = requester_id or (select auth.uid()) = recipient_id);

drop policy if exists "Users can send connection requests" on public.connections;
create policy "Users can send connection requests"
  on public.connections for insert
  to authenticated
  with check ((select auth.uid()) = requester_id);

drop policy if exists "Participants can update connection status" on public.connections;
create policy "Participants can update connection status"
  on public.connections for update
  to authenticated
  using ((select auth.uid()) = requester_id or (select auth.uid()) = recipient_id)
  with check ((select auth.uid()) = requester_id or (select auth.uid()) = recipient_id);

drop policy if exists "Participants can delete connections" on public.connections;
create policy "Participants can delete connections"
  on public.connections for delete
  to authenticated
  using ((select auth.uid()) = requester_id or (select auth.uid()) = recipient_id);

drop policy if exists "Members can update their own read timestamp" on public.conversation_members;
create policy "Members can update their own read timestamp"
  on public.conversation_members for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "Members can send messages in their conversations" on public.messages;
create policy "Members can send messages in their conversations"
  on public.messages for insert
  to authenticated
  with check ((select auth.uid()) = sender_id and public.is_conversation_member(conversation_id));

drop policy if exists "Users can view their own notifications" on public.notifications;
create policy "Users can view their own notifications"
  on public.notifications for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Users can update their own notifications" on public.notifications;
create policy "Users can update their own notifications"
  on public.notifications for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can delete their own notifications" on public.notifications;
create policy "Users can delete their own notifications"
  on public.notifications for delete
  to authenticated
  using ((select auth.uid()) = user_id);
