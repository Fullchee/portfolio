import type { CaseStudyFields } from "#lib/caseStudy";
import type { SiteImage } from "#lib/metadata";
import type { SkillId } from "#lib/skills";

export type Project = CaseStudyFields & {
  kind: "project";
  hero?: SiteImage;
  demoUrl?: string;
  githubProject?: string;
  skills?: SkillId[];
};

const hongFaGraniteImage: SiteImage = {
  alt: "Hong fa granite.com home page",
  path: "https://res.cloudinary.com/dnboci3v7/image/upload/v1650223661/portfolio/hong-fa-granite/hong-fa-granite_zgtsd1.png",
  width: 960,
  height: 601,
};

const remindersImage: SiteImage = {
  alt: "screenshot of the reminders project",
  path: "https://res.cloudinary.com/dnboci3v7/image/upload/v1650224525/portfolio/reminders/reminders_ayjw5d.png",
  width: 960,
  height: 596,
};

const batchCalendarEventsImage: SiteImage = {
  alt: "Screenshot of the batch calendar events project on a mobile and desktop",
  path: "https://res.cloudinary.com/dnboci3v7/image/upload/v1650224576/portfolio/batch-calendar-events/batch-calendar-events_x1fjcv.png",
  width: 960,
  height: 596,
};

export const projects: Project[] = [
  {
    kind: "project",
    slug: "toronto-water-monitor",
    title: "Toronto water monitor",
    description: "Check your Toronto water usage and send an email if usage spikes",
    image: {
      alt: "screenshot of my Toronto water monitor project",
      path: "https://res.cloudinary.com/dnboci3v7/image/upload/v1650224465/portfolio/toronto-water-monitor/toronto-water-monitor_nogsmd.png",
      width: 500,
      height: 300,
    },
    hero: {
      alt: "Screenshot of toronto water monitor project on the Safari browser",
      path: "https://res.cloudinary.com/dnboci3v7/image/upload/v1650224467/portfolio/toronto-water-monitor/desktop_shadow_kn9zco.png",
      width: 960,
      height: 624,
    },
    demoUrl: "https://toronto-water-monitor.netlify.app/",
    githubProject: "toronto-water-monitor-backend",
    skills: ["react", "typescript", "sass", "node", "sql"],
  },
  {
    kind: "project",
    slug: "hong-fa-granite",
    title: "Hong Fa Granite website",
    description: "Static site for a local business in English and Chinese",
    image: hongFaGraniteImage,
    hero: hongFaGraniteImage,
    demoUrl: "https://www.hongfagranite.com",
    skills: ["gatsby", "react", "javascript", "sass"],
  },
  {
    kind: "project",
    slug: "reminders",
    title: "Reminders",
    description: "Save and play videos and podcasts with personal notes",
    image: remindersImage,
    hero: remindersImage,
    demoUrl: "https://fullchee-reminders.netlify.app/",
    githubProject: "reminders-frontend",
    skills: ["react", "javascript", "sass", "node", "sql"],
  },
  {
    kind: "project",
    slug: "batch-calendar-events",
    title: "Batch calendar events",
    description: "Project to create batch calendar events in less than 30 seconds",
    image: batchCalendarEventsImage,
    hero: batchCalendarEventsImage,
    demoUrl: "https://calendar-shifts.netlify.app/",
    githubProject: "calendar-shifts",
    skills: ["react", "javascript", "css"],
  },
];
