import { z } from "zod";

const optionalUrlSchema = z
  .string()
  .trim()
  .max(300, "URL is too long.")
  .refine(
    (val) => {
      if (!val) return true;
      try {
        const parsed = new URL(val);
        return parsed.protocol === "https:" || parsed.protocol === "http:";
      } catch {
        return false;
      }
    },
    { message: "Enter a valid URL starting with https:// or http://" }
  );

export const projectEntrySchema = z.object({
  title: z.string().trim().min(1, "Project title required").max(100),
  description: z.string().trim().min(1, "Short description required").max(400),
  tech_stack: z.string().trim().max(160).default(""),
  link: optionalUrlSchema.optional().default(""),
});

export const hackathonEntrySchema = z.object({
  name: z.string().trim().min(1, "Hackathon name required").max(100),
  role: z.string().trim().min(1, "Role required").max(80),
  outcome: z.string().trim().max(100).optional().default(""),
  year: z.string().trim().max(12).optional().default(""),
});

export const onboardingProfileSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters.")
    .max(80, "Full name must be 80 characters or fewer."),
  userType: z.enum([
    "college_student",
    "university_student",
    "recent_grad",
    "independent_dev",
    "other",
  ]),
  collegeName: z.string().trim().max(140).optional().default(""),
  degree: z.string().trim().max(100).optional().default(""),
  department: z.string().trim().max(100).optional().default(""),
  yearOfStudy: z.string().trim().max(40).optional().default(""),
  country: z.string().trim().min(2, "Country is required.").max(80),
  state: z.string().trim().max(80).optional().default(""),
  city: z.string().trim().max(80).optional().default(""),
  experienceLevel: z.enum([
    "beginner",
    "intermediate",
    "advanced",
    "veteran",
  ]),
  preferredRoles: z
    .array(z.string().trim().min(1).max(60))
    .min(1, "Select at least one preferred team role.")
    .max(6, "Select up to 6 preferred roles."),
  availability: z.enum([
    "weekends",
    "evenings_weekends",
    "full_time_sprint",
    "flexible",
  ]),
  lookingForTeam: z.boolean(),
  lookingForTeammates: z.boolean(),
  githubUrl: optionalUrlSchema.optional().default(""),
  linkedinUrl: optionalUrlSchema.optional().default(""),
  portfolioUrl: optionalUrlSchema.optional().default(""),
  bio: z
    .string()
    .trim()
    .min(20, "Write at least 20 characters introducing yourself.")
    .max(600, "Introduction must be 600 characters or fewer."),
  selectedSkills: z
    .array(
      z.object({
        name: z.string().trim().min(1).max(50),
        category: z.enum(["technical", "non_technical"]),
        proficiency: z.enum(["learning", "intermediate", "advanced"]),
      })
    )
    .min(1, "Add at least one technical or non-technical skill.")
    .max(25),
  selectedInterests: z
    .array(z.string().trim().min(1).max(60))
    .min(1, "Select at least one interest or domain.")
    .max(12),
  previousProjects: z.array(projectEntrySchema).max(6).default([]),
  previousHackathons: z.array(hackathonEntrySchema).max(8).default([]),
});

export type OnboardingProfileInput = z.infer<typeof onboardingProfileSchema>;
