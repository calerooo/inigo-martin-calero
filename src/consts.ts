import type { Site, Metadata, Socials } from "@types";

export const SITE: Site = {
  NAME: "Iñigo Martín-Calero",
  EMAIL: "",
  NUM_POSTS_ON_HOMEPAGE: 3,
  NUM_WORKS_ON_HOMEPAGE: 3,
  NUM_PROJECTS_ON_HOMEPAGE: 3,
};

export const HOME: Metadata = {
  TITLE: "I founded a startup, shut it down, and now work at Google",
  DESCRIPTION: "Iñigo Martín-Calero founded a startup with over 150,000 users, shut it down, and now works at Google, where he built an internal AI tool ranked #1 across EMEA. He keeps building and looking for what's next.",
};

export const BLOG: Metadata = {
  TITLE: "Writings",
  DESCRIPTION: "Reflections on building, business, and what's next.",
};

export const WORK: Metadata = {
  TITLE: "Work",
  DESCRIPTION: "Work experience of Iñigo Martín-Calero across Google, LvlUp Ventures, and Clivi.",
};

export const PROJECTS: Metadata = {
  TITLE: "Things I've Built",
  DESCRIPTION: "Things I build for fun: small products, experiments and prototypes, launched or not.",
};

export const SOCIALS: Socials = [
  {
    NAME: "twitter-x",
    HREF: "https://x.com/imcalero",
  },
  {
    NAME: "linkedin",
    HREF: "https://www.linkedin.com/in/icalero/",
  },
];
