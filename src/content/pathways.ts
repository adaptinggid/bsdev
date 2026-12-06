import type { PathwayInput } from "@/types/content";

/**
 * Learning pathways. The curriculum is still being researched, so the only entry is an OUTLINE of the
 * cross-cutting foundations named in the BSD brief. Do not treat module order or topics as a final
 * curriculum. Replace or extend this file as pathways are approved; validation runs at build time.
 */
export const pathways: PathwayInput[] = [
  {
    id: "developer-foundations",
    slug: "developer-foundations",
    title: "Developer Foundations",
    description: "Outline of the shared skills that support every Bitcoin development pathway: programming, command line, Git and testing.",
    overview:
      "These foundations apply to every other pathway, whether you are new to programming or already write software. This page is an outline only. The learning objectives, exercises and assessment criteria are still being developed and will be reviewed before the pathway is published.",
    domain: "foundations",
    level: "all-levels",
    status: "outline",
    audience: [
      "Students with no previous programming experience",
      "Developers who are new to Bitcoin and want to check their foundations",
    ],
    modules: [
      {
        id: "programming-fundamentals",
        title: "Programming fundamentals",
        description: "Core programming concepts needed to read and write software.",
        order: 1,
      },
      {
        id: "command-line",
        title: "Command line",
        description: "Working with files and running programs from a terminal.",
        order: 2,
      },
      {
        id: "git-and-collaboration",
        title: "Git and collaboration",
        description: "Tracking changes with Git and collaborating through repositories.",
        order: 3,
        prerequisites: ["command-line"],
        resourceIds: ["git-reference-documentation", "github-learn-skills"],
      },
      {
        id: "testing-basics",
        title: "Testing basics",
        description: "Checking that software behaves as intended.",
        order: 4,
        prerequisites: ["programming-fundamentals"],
      },
    ],
  },
];
