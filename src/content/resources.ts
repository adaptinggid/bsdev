import type { ResourceInput } from "@/types/content";

/**
 * Curated external resources. BSD links to the original publisher and does not host this content.
 * Every entry starts as "unreviewed" until a BSD reviewer checks it and records licence details.
 * Add resources here; the directory, filters and detail pages update automatically.
 */
export const resources: ResourceInput[] = [
  {
    id: "bitcoin-developer-guide",
    slug: "bitcoin-developer-guide",
    title: "Bitcoin Developer Guide",
    description:
      "Guide to how Bitcoin works at the technical level, covering the block chain, transactions, contracts, wallets, payment processing, operating modes, the P2P network and mining.",
    publisher: "Bitcoin Project (developer.bitcoin.org)",
    url: "https://developer.bitcoin.org/devguide/",
    type: "documentation",
    domain: "protocol-core",
    origin: "external",
    access: "open",
    verification: "unreviewed",
  },
  {
    id: "git-reference-documentation",
    slug: "git-reference-documentation",
    title: "Git Reference Documentation",
    description: "The official reference for Git commands, with manual pages for every command and related guides.",
    publisher: "Git project (git-scm.com)",
    url: "https://git-scm.com/docs",
    type: "documentation",
    domain: "open-source-practices",
    origin: "external",
    access: "open",
    relevantPathways: ["developer-foundations"],
    relevantModules: ["git-and-collaboration"],
    verification: "unreviewed",
  },
  {
    id: "github-learn-skills",
    slug: "github-learn-skills",
    title: "GitHub Learn: Skills",
    description: "GitHub's learning experience for building practical skills with GitHub.",
    publisher: "GitHub (learn.github.com)",
    url: "https://learn.github.com/skills",
    type: "tutorial",
    domain: "open-source-practices",
    origin: "external",
    access: "unknown",
    relevantPathways: ["developer-foundations"],
    relevantModules: ["git-and-collaboration"],
    verification: "unreviewed",
  },
];
