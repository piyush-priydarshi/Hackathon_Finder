export type UserType =
  | "college_student"
  | "university_student"
  | "recent_grad"
  | "independent_dev"
  | "other";

export type ExperienceLevel =
  | "beginner"
  | "intermediate"
  | "advanced"
  | "veteran";

export type AvailabilityType =
  | "weekends"
  | "evenings_weekends"
  | "full_time_sprint"
  | "flexible";

export type SkillCategory = "technical" | "non_technical";
export type SkillProficiency = "learning" | "intermediate" | "advanced";

export interface ProjectEntry {
  title: string;
  description: string;
  tech_stack: string;
  link?: string;
}

export interface HackathonEntry {
  name: string;
  role: string;
  outcome?: string;
  year?: string;
}

export interface Profile {
  id: string;
  full_name: string;
  avatar_url: string | null;
  user_type: UserType;
  college_name: string | null;
  college_normalized: string | null;
  degree: string | null;
  department: string | null;
  year_of_study: string | null;
  country: string | null;
  state: string | null;
  city: string | null;
  experience_level: ExperienceLevel;
  preferred_roles: string[];
  availability: AvailabilityType;
  looking_for_team: boolean;
  looking_for_teammates: boolean;
  github_url: string | null;
  linkedin_url: string | null;
  portfolio_url: string | null;
  previous_projects: ProjectEntry[];
  previous_hackathons: HackathonEntry[];
  bio: string | null;
  onboarding_completed: boolean;
  is_sample: boolean;
  created_at: string;
  updated_at: string;
}

export interface Skill {
  id: string;
  name: string;
  slug: string;
  category: SkillCategory;
  created_at: string;
}

export interface UserSkill {
  id: string;
  user_id: string;
  skill_id: string;
  proficiency: SkillProficiency;
  created_at: string;
  skill?: Skill;
}

export interface Interest {
  id: string;
  name: string;
  slug: string;
  created_at: string;
}

export interface UserInterest {
  id: string;
  user_id: string;
  interest_id: string;
  created_at: string;
  interest?: Interest;
}

export interface BuilderProfileFull extends Profile {
  skills: Array<{
    id: string;
    name: string;
    category: SkillCategory;
    proficiency: SkillProficiency;
  }>;
  interests: Array<{
    id: string;
    name: string;
  }>;
}

export interface Hackathon {
  id: string;
  title: string;
  slug: string;
  description: string;
  organizer: string | null;
  mode: "in_person" | "online" | "hybrid";
  location: string | null;
  start_date: string;
  end_date: string;
  registration_deadline: string | null;
  requirements: string | null;
  tracks: string[];
  website_url: string | null;
  is_sample: boolean;
  created_by: string | null;
  created_at: string;
  updated_at: string;
}

export interface Team {
  id: string;
  name: string;
  description: string;
  creator_id: string;
  hackathon_id: string | null;
  max_members: number;
  open_positions: number;
  required_skills: string[];
  preferred_roles: string[];
  is_cross_college: boolean;
  status: "recruiting" | "full" | "archived";
  created_at: string;
  updated_at: string;
}

export interface TeamMember {
  id: string;
  team_id: string;
  user_id: string;
  role: string;
  is_leader: boolean;
  joined_at: string;
}

export interface TeamInvitation {
  id: string;
  team_id: string;
  inviter_id: string;
  invitee_id: string;
  role: string;
  message: string | null;
  status: "pending" | "accepted" | "declined" | "cancelled";
  created_at: string;
  responded_at: string | null;
}

export interface TeamJoinRequest {
  id: string;
  team_id: string;
  requester_id: string;
  preferred_role: string;
  message: string | null;
  status: "pending" | "accepted" | "rejected" | "withdrawn";
  created_at: string;
  responded_at: string | null;
}

export interface Connection {
  id: string;
  requester_id: string;
  recipient_id: string;
  status: "pending" | "accepted" | "rejected";
  message: string | null;
  created_at: string;
  updated_at: string;
}

export interface HackathonTeam {
  id: string;
  hackathon_id: string;
  team_id: string;
  registered_by: string;
  status: "interested" | "registered" | "competing";
  created_at: string;
}

export interface Conversation {
  id: string;
  type: "direct" | "team";
  team_id: string | null;
  title: string | null;
  created_at: string;
  updated_at: string;
}

export interface ConversationMember {
  id: string;
  conversation_id: string;
  user_id: string;
  last_read_at: string;
  joined_at: string;
}

export interface Message {
  id: string;
  conversation_id: string;
  sender_id: string;
  content: string;
  created_at: string;
}

export interface Notification {
  id: string;
  user_id: string;
  type: string;
  title: string;
  body: string | null;
  link: string | null;
  is_read: boolean;
  created_at: string;
}
